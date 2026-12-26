import { DurableObject } from 'cloudflare:workers';
import { sendOfflineFcmPush } from './fcm';
import type { ChatClientFrame, ChatServerFrame, Env } from './types';

const MAX_FRAME_BYTES = 4096; // Hard 4 KB limit
const RATE_WINDOW_MS = 10_000;
const RATE_MAX_MSGS = 25;
const RETENTION_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const ALARM_INTERVAL_MS = 6 * 60 * 60 * 1000;
const MAX_QUEUED_RECEIPTS_PER_SENDER = 250;

interface PendingMsgRow {
  recipient_id: string;
  msg_id: string;
  sender_id: string;
  body: string;
  created_at: number;
}

interface ReceiptItem {
  id: string;
  ts: number;
}

export class ChatHub extends DurableObject<Env> {
  private rateMap = new Map<string, { winStart: number; count: number }>();
  private measuredRowsRead = 0;
  private measuredRowsWritten = 0;
  private alarmScheduled = false;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.ctx.blockConcurrencyWhile(async () => {
      this.initSchema();
    });
    // Edge handles protocol pings at 0 wakeup, 0 duration, and 0 DO request quota
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  private execSql<T extends Record<string, SqlStorageValue>>(
    query: string,
    ...bindings: unknown[]
  ): T[] {
    const cursor = this.ctx.storage.sql.exec<T>(query, ...bindings);
    const rows = cursor.toArray();
    this.measuredRowsRead += cursor.rowsRead;
    this.measuredRowsWritten += cursor.rowsWritten;
    return rows;
  }

  private runSql(query: string, ...bindings: unknown[]): { rowsRead: number; rowsWritten: number } {
    const cursor = this.ctx.storage.sql.exec(query, ...bindings);
    this.measuredRowsRead += cursor.rowsRead;
    this.measuredRowsWritten += cursor.rowsWritten;
    return { rowsRead: cursor.rowsRead, rowsWritten: cursor.rowsWritten };
  }

  private initSchema(): void {
    this.ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS pending_msgs (
        recipient_id TEXT NOT NULL,
        msg_id TEXT NOT NULL,
        sender_id TEXT NOT NULL,
        body TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        PRIMARY KEY (recipient_id, msg_id)
      ) WITHOUT ROWID;

      CREATE TABLE IF NOT EXISTS receipt_queues (
        sender_id TEXT NOT NULL,
        acks_json TEXT NOT NULL,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (sender_id)
      ) WITHOUT ROWID;

      CREATE TABLE IF NOT EXISTS push_tokens (
        uid TEXT NOT NULL,
        token TEXT NOT NULL,
        platform TEXT NOT NULL,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (uid)
      ) WITHOUT ROWID;
    `);
  }

  private sendFrame(ws: WebSocket, frame: ChatServerFrame): void {
    ws.send(JSON.stringify(frame));
  }

  private allowRate(uid: string, now: number): boolean {
    const entry = this.rateMap.get(uid);
    if (!entry || now - entry.winStart >= RATE_WINDOW_MS) {
      this.rateMap.set(uid, { winStart: now, count: 1 });
      return true;
    }
    if (entry.count >= RATE_MAX_MSGS) {
      return false;
    }
    entry.count += 1;
    return true;
  }

  private async ensureExpiryAlarm(now: number): Promise<void> {
    if (this.alarmScheduled) return;
    this.alarmScheduled = true;
    const existing = await this.ctx.storage.getAlarm();
    if (existing === null) {
      await this.ctx.storage.setAlarm(now + ALARM_INTERVAL_MS);
    }
  }

  private queueOfflineReceiptsBatch(senderId: string, items: ReceiptItem[], now: number): void {
    if (!senderId || items.length === 0) return;
    const existing = this.execSql<{ acks_json: string }>(
      'SELECT acks_json FROM receipt_queues WHERE sender_id = ?1',
      senderId
    );

    let list: ReceiptItem[] = [];
    if (existing.length > 0) {
      try {
        const parsed = JSON.parse(existing[0].acks_json);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
    }
    const seen = new Set(list.map((r) => r.id));
    for (const item of items) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        list.push(item);
      }
    }
    if (list.length > MAX_QUEUED_RECEIPTS_PER_SENDER) {
      list = list.slice(list.length - MAX_QUEUED_RECEIPTS_PER_SENDER);
    }

    this.runSql(
      `INSERT INTO receipt_queues (sender_id, acks_json, updated_at)
       VALUES (?1, ?2, ?3)
       ON CONFLICT(sender_id) DO UPDATE SET
         acks_json = excluded.acks_json,
         updated_at = excluded.updated_at`,
      senderId,
      JSON.stringify(list),
      now
    );
  }

  private flushPendingForUser(uid: string, ws: WebSocket): void {
    const pendingRows = this.execSql<PendingMsgRow & Record<string, SqlStorageValue>>(
      'SELECT msg_id, sender_id, body, created_at FROM pending_msgs WHERE recipient_id = ?1 ORDER BY created_at ASC LIMIT 200',
      uid
    );

    const receiptRows = this.execSql<{ acks_json: string }>(
      'SELECT acks_json FROM receipt_queues WHERE sender_id = ?1',
      uid
    );

    let rcpts: ReceiptItem[] = [];
    if (receiptRows.length > 0) {
      try {
        const parsed = JSON.parse(receiptRows[0].acks_json);
        if (Array.isArray(parsed)) rcpts = parsed;
      } catch {
        rcpts = [];
      }
    }

    if (pendingRows.length > 0 || rcpts.length > 0) {
      this.sendFrame(ws, {
        t: 'batch',
        msgs: pendingRows.map((r) => ({
          id: r.msg_id,
          from: r.sender_id,
          b: r.body,
          ts: r.created_at,
        })),
        rcpts,
      });
    }
  }

  private runPurge(cutoffMs: number): { deletedMsgs: number; deletedRcpts: number; hasMore: boolean } {
    const msgRes = this.runSql('DELETE FROM pending_msgs WHERE created_at < ?1', cutoffMs);
    const rcptRes = this.runSql('DELETE FROM receipt_queues WHERE updated_at < ?1', cutoffMs);

    const remMsgs = this.execSql<{ e: number }>(
      'SELECT EXISTS(SELECT 1 FROM pending_msgs LIMIT 1) as e'
    )[0];
    const remRcpts = this.execSql<{ e: number }>(
      'SELECT EXISTS(SELECT 1 FROM receipt_queues LIMIT 1) as e'
    )[0];

    return {
      deletedMsgs: msgRes.rowsWritten,
      deletedRcpts: rcptRes.rowsWritten,
      hasMore: remMsgs?.e === 1 || remRcpts?.e === 1,
    };
  }

  async alarm(): Promise<void> {
    const now = Date.now();
    this.alarmScheduled = false;
    const res = this.runPurge(now - RETENTION_MS);
    if (res.hasMore) {
      this.alarmScheduled = true;
      await this.ctx.storage.setAlarm(now + ALARM_INTERVAL_MS);
    }
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/ws') {
      const uid = request.headers.get('X-Verified-Uid') || '';
      if (!uid) {
        return new Response('Missing verified uid', { status: 401 });
      }
      if (request.headers.get('Upgrade') !== 'websocket') {
        return new Response('Expected WebSocket upgrade', { status: 426 });
      }

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);

      this.ctx.acceptWebSocket(server, [uid]);
      server.serializeAttachment({ uid });
      this.flushPendingForUser(uid, server);

      const negotiatedProto = request.headers.get('X-Negotiated-Proto');
      const headers = new Headers();
      if (negotiatedProto) {
        headers.set('Sec-WebSocket-Protocol', negotiatedProto);
      }

      return new Response(null, { status: 101, webSocket: client, headers });
    }

    if (request.method === 'POST' && url.pathname === '/push-token') {
      const uid = request.headers.get('X-Verified-Uid') || '';
      if (!uid) return Response.json({ error: 'Unauthorized' }, { status: 401 });
      const body = (await request.json()) as { token?: string; platform?: string };
      const token = (body.token || '').trim();
      const platform = (body.platform || 'android').slice(0, 16);
      if (!token) {
        this.runSql('DELETE FROM push_tokens WHERE uid = ?1', uid);
        return Response.json({ ok: true, deleted: true });
      }
      this.runSql(
        `INSERT INTO push_tokens (uid, token, platform, updated_at)
         VALUES (?1, ?2, ?3, ?4)
         ON CONFLICT(uid) DO UPDATE SET
           token = excluded.token,
           platform = excluded.platform,
           updated_at = excluded.updated_at`,
        uid,
        token.slice(0, 512),
        platform,
        Date.now()
      );
      return Response.json({ ok: true });
    }

    if (request.method === 'GET' && url.pathname === '/stats') {
      const pendingMsgs = this.execSql<{ c: number }>('SELECT COUNT(*) as c FROM pending_msgs')[0]?.c ?? 0;
      const receiptRows = this.execSql<{ c: number }>('SELECT COUNT(*) as c FROM receipt_queues')[0]?.c ?? 0;
      const pushTokens = this.execSql<{ c: number }>('SELECT COUNT(*) as c FROM push_tokens')[0]?.c ?? 0;
      const activeSockets = this.ctx.getWebSockets().length;
      return Response.json({
        activeSockets,
        pendingMsgs,
        receiptRows,
        pushTokens,
        measuredRowsRead: this.measuredRowsRead,
        measuredRowsWritten: this.measuredRowsWritten,
      });
    }

    if (request.method === 'POST' && url.pathname === '/relay-v1') {
      const from = request.headers.get('X-Verified-Uid') || '';
      if (!from) return Response.json({ error: 'Unauthorized' }, { status: 401 });
      const body = (await request.json().catch(() => ({}))) as {
        id?: string;
        to?: string;
        b?: string;
        ts?: number;
      };
      const id = typeof body.id === 'string' ? body.id.trim().slice(0, 64) : '';
      const to = typeof body.to === 'string' ? body.to.trim().slice(0, 128) : '';
      const text = typeof body.b === 'string' ? body.b.trim() : '';
      const ts = typeof body.ts === 'number' ? body.ts : Date.now();
      if (!id || !to || to === from || !text) {
        return Response.json({ relayed: false }, { status: 400 });
      }
      const targetSockets = this.ctx.getWebSockets(to);
      let relayed = false;
      const frame: ChatServerFrame = { t: 'msg', id, from, b: text, ts };
      for (const sock of targetSockets) {
        try {
          this.sendFrame(sock, frame);
          relayed = true;
        } catch {
          // ignore stale socket
        }
      }
      return Response.json({ ok: true, relayed });
    }

    if (request.method === 'POST' && url.pathname === '/admin/purge') {
      const body = (await request.json().catch(() => ({}))) as { cutoffMs?: number };
      const cutoff = typeof body.cutoffMs === 'number' ? body.cutoffMs : Date.now() - RETENTION_MS;
      const result = this.runPurge(cutoff);
      return Response.json(result);
    }

    return new Response('Not found', { status: 404 });
  }

  async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer): Promise<void> {
    const tags = this.ctx.getTags(ws);
    const attached = ws.deserializeAttachment() as { uid?: string } | null;
    const uid = tags[0] || attached?.uid || '';
    if (!uid) {
      this.sendFrame(ws, { t: 'err', code: 'UNAUTHORIZED', msg: 'Invalid socket identity' });
      ws.close(1008, 'Unauthorized');
      return;
    }

    const byteLen =
      typeof raw === 'string' ? new TextEncoder().encode(raw).byteLength : raw.byteLength;
    if (byteLen > MAX_FRAME_BYTES) {
      this.sendFrame(ws, {
        t: 'err',
        code: 'PAYLOAD_TOO_LARGE',
        msg: 'Message exceeds 4 KB limit',
      });
      return;
    }

    const now = Date.now();
    if (!this.allowRate(uid, now)) {
      this.sendFrame(ws, { t: 'err', code: 'RATE_LIMITED', msg: 'Too many messages, slow down' });
      return;
    }

    let frame: ChatClientFrame;
    try {
      const str = typeof raw === 'string' ? raw : new TextDecoder().decode(raw);
      frame = JSON.parse(str) as ChatClientFrame;
    } catch {
      this.sendFrame(ws, { t: 'err', code: 'BAD_JSON', msg: 'Malformed frame' });
      return;
    }

    if (frame.t === 'send') {
      const msgId = typeof frame.id === 'string' ? frame.id.trim().slice(0, 64) : '';
      const to = typeof frame.to === 'string' ? frame.to.trim().slice(0, 128) : '';
      const body = typeof frame.b === 'string' ? frame.b.trim() : '';

      if (!msgId || !to || to === uid || !body) {
        this.sendFrame(ws, {
          t: 'err',
          code: 'INVALID_SEND',
          id: msgId || undefined,
          msg: 'Invalid id, recipient, or body',
        });
        return;
      }

      const targetSockets = this.ctx.getWebSockets(to);
      if (targetSockets.length > 0) {
        const outbound: ChatServerFrame = { t: 'msg', id: msgId, from: uid, b: body, ts: now };
        let deliveredToAny = false;
        for (const target of targetSockets) {
          try {
            this.sendFrame(target, outbound);
            deliveredToAny = true;
          } catch {
            // socket closed mid-send; fall back to offline storage if none left
          }
        }
        if (deliveredToAny) {
          // Receiver online: 0 DB writes
          this.sendFrame(ws, { t: 'stored', id: msgId, mode: 'relayed', ts: now });
          return;
        }
      }

      // Receiver offline: insert into WITHOUT ROWID table BEFORE sending "stored" ACK
      try {
        this.runSql(
          `INSERT OR IGNORE INTO pending_msgs (recipient_id, msg_id, sender_id, body, created_at)
           VALUES (?1, ?2, ?3, ?4, ?5)`,
          to,
          msgId,
          uid,
          body,
          now
        );
      } catch {
        this.sendFrame(ws, {
          t: 'err',
          code: 'STORAGE_WRITE_FAILED',
          id: msgId,
          msg: 'Failed to persist message',
        });
        return;
      }

      // Emit "stored" ACK strictly after SQLite write succeeds
      this.sendFrame(ws, { t: 'stored', id: msgId, mode: 'queued', ts: now });
      this.ctx.waitUntil(this.ensureExpiryAlarm(now));

      // Dispatch async FCM push if receiver has a registered device token
      const tokenRow = this.execSql<{ token: string }>(
        'SELECT token FROM push_tokens WHERE uid = ?1',
        to
      );
      if (tokenRow.length > 0 && this.env.FCM_SERVICE_ACCOUNT_JSON) {
        const fcmToken = tokenRow[0].token;
        this.ctx.waitUntil(
          sendOfflineFcmPush(this.env.FCM_SERVICE_ACCOUNT_JSON, {
            fcmToken,
            senderId: uid,
            msgId,
            preview: body,
          }).then((res) => {
            if (res.invalidToken) {
              this.runSql('DELETE FROM push_tokens WHERE uid = ?1', to);
            }
          })
        );
      }
      return;
    }

    if (frame.t === 'ack_msg') {
      const items = Array.isArray(frame.items) ? frame.items.slice(0, 100) : [];
      const offlineBySender = new Map<string, ReceiptItem[]>();

      for (const item of items) {
        const msgId = typeof item?.id === 'string' ? item.id.trim().slice(0, 64) : '';
        if (!msgId) continue;

        const deleted = this.execSql<{ sender_id: string }>(
          'DELETE FROM pending_msgs WHERE recipient_id = ?1 AND msg_id = ?2 RETURNING sender_id',
          uid,
          msgId
        );

        const targetSender =
          deleted.length > 0
            ? deleted[0].sender_id
            : typeof item.from === 'string'
              ? item.from.trim().slice(0, 128)
              : '';

        if (!targetSender || targetSender === uid) continue;

        const senderSockets = this.ctx.getWebSockets(targetSender);
        if (senderSockets.length > 0) {
          for (const s of senderSockets) {
            try {
              this.sendFrame(s, { t: 'rcpt', id: msgId, st: 'delivered', ts: now });
            } catch {
              // ignore stale socket
            }
          }
        } else {
          const bucket = offlineBySender.get(targetSender) ?? [];
          bucket.push({ id: msgId, ts: now });
          offlineBySender.set(targetSender, bucket);
        }
      }

      // Write at most ONE receipt row per offline sender per ack batch
      for (const [senderId, receiptItems] of offlineBySender) {
        this.queueOfflineReceiptsBatch(senderId, receiptItems, now);
      }
      if (offlineBySender.size > 0) {
        this.ctx.waitUntil(this.ensureExpiryAlarm(now));
      }
      return;
    }

    if (frame.t === 'ack_rcpt') {
      const ids = Array.isArray(frame.ids)
        ? frame.ids.filter((x): x is string => typeof x === 'string').slice(0, 250)
        : [];
      if (ids.length === 0) return;

      const existing = this.execSql<{ acks_json: string }>(
        'SELECT acks_json FROM receipt_queues WHERE sender_id = ?1',
        uid
      );
      if (existing.length === 0) return;

      let list: ReceiptItem[] = [];
      try {
        const parsed = JSON.parse(existing[0].acks_json);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
      const idSet = new Set(ids);
      const remaining = list.filter((r) => !idSet.has(r.id));
      if (remaining.length === 0) {
        this.runSql('DELETE FROM receipt_queues WHERE sender_id = ?1', uid);
      } else if (remaining.length !== list.length) {
        this.runSql(
          'UPDATE receipt_queues SET acks_json = ?1, updated_at = ?2 WHERE sender_id = ?3',
          JSON.stringify(remaining),
          now,
          uid
        );
      }
      return;
    }

    this.sendFrame(ws, { t: 'err', code: 'UNKNOWN_FRAME', msg: 'Unsupported message type' });
  }

  async webSocketClose(ws: WebSocket, code: number, reason: string): Promise<void> {
    try {
      ws.close(code, reason);
    } catch {
      // already closed
    }
  }

  async webSocketError(ws: WebSocket): Promise<void> {
    try {
      ws.close(1011, 'WebSocket error');
    } catch {
      // already closed
    }
  }
}
