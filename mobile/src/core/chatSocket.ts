import { AppState, type AppStateStatus } from 'react-native';
import { DEMO_PEER_ID, type ChatMsg, type CloudSession } from '../data/social';
import {
  getPendingCloudOutbox,
  saveIncomingMessageIdempotent,
  upgradeMessagesStatusInDb,
} from './chatDb';
import { ensureFreshSession, normalizeEdgeUrl, saveCloudSession } from './cloudSync';

export const isChatV2Enabled = (): boolean =>
  (process.env.EXPO_PUBLIC_CHAT_V2 ?? '1') !== '0';

const BACKGROUND_GRACE_MS = 20_000;
const HEARTBEAT_MS = 25_000;
const RETRY_SWEEP_MS = 6_000;
const MAX_BACKOFF_MS = 30_000;
const MAX_CLIENT_BYTES = 3800; // Leave headroom under DO 4096-byte JSON frame limit

type ServerFrame =
  | {
      t: 'batch';
      msgs: Array<{ id: string; from: string; b: string; ts: number }>;
      rcpts: Array<{ id: string; ts: number }>;
    }
  | { t: 'msg'; id: string; from: string; b: string; ts: number }
  | { t: 'stored'; id: string; mode: 'relayed' | 'queued'; ts: number }
  | { t: 'rcpt'; id: string; st: 'delivered'; ts: number }
  | { t: 'err'; code: string; id?: string; msg: string };

export interface ChatSocketHandlers {
  onIncomingMessages: (msgs: ChatMsg[]) => void;
  onStatusUpdates: (updates: Array<{ id: string; status: 'sent' | 'delivered' }>) => void;
  onSessionUpdated: (session: CloudSession) => void;
  onFallbackNeeded?: (reason?: 'server_rejected' | 'handshake_failed') => void;
}

/** Exchanges a verified Firebase ID token once for a 14-day Edge HMAC JWT. */
export async function ensureEdgeSessionToken(session: CloudSession): Promise<CloudSession> {
  const base = normalizeEdgeUrl(session.edgeUrl);
  if (!base) return session;
  if (
    session.edgeToken &&
    session.edgeTokenExpiresAt &&
    Date.now() < session.edgeTokenExpiresAt - 300_000
  ) {
    return session;
  }

  const fresh = await ensureFreshSession(session);
  try {
    const res = await fetch(`${base}/auth/session`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${fresh.idToken}` },
    });
    if (!res.ok) return fresh;
    const data = (await res.json()) as { ok?: boolean; edgeToken?: string; expiresAt?: number };
    if (!data.edgeToken) return fresh;
    const updated: CloudSession = {
      ...fresh,
      edgeToken: data.edgeToken,
      edgeTokenExpiresAt: data.expiresAt ?? Date.now() + 14 * 24 * 60 * 60 * 1000,
    };
    await saveCloudSession(updated);
    return updated;
  } catch {
    return fresh;
  }
}

export async function registerEdgePushToken(
  session: CloudSession,
  pushToken: string,
  platform: 'android' | 'ios' | 'web' = 'android'
): Promise<void> {
  const base = normalizeEdgeUrl(session.edgeUrl);
  if (!base) return;
  const active = await ensureEdgeSessionToken(session);
  const bearer = active.edgeToken || active.idToken;
  await fetch(`${base}/push/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${bearer}`,
    },
    body: JSON.stringify({ token: pushToken, platform }),
  });
}

export class ChatSocketClient {
  private session: CloudSession;
  private handlers: ChatSocketHandlers;
  private ws: WebSocket | null = null;
  private closedManually = false;
  private retryAttempt = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private bgGraceTimer: ReturnType<typeof setTimeout> | null = null;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private retryTimer: ReturnType<typeof setInterval> | null = null;
  private appStateSub: ReturnType<typeof AppState.addEventListener> | null = null;
  private appState: AppStateStatus = (AppState.currentState ?? 'active') as AppStateStatus;
  private inFlight = new Map<string, { to: string; b: string; sentAt: number }>();
  private openedInAttempt = false;
  private consecutiveFailures = 0;

  constructor(session: CloudSession, handlers: ChatSocketHandlers) {
    this.session = session;
    this.handlers = handlers;
  }

  start(): void {
    this.closedManually = false;
    this.appStateSub = AppState.addEventListener('change', (next) => {
      this.appState = next;
      if (next === 'background') {
        this.scheduleBackgroundDisconnect();
      } else if (next === 'active') {
        if (this.bgGraceTimer) {
          clearTimeout(this.bgGraceTimer);
          this.bgGraceTimer = null;
        }
        if (!this.ws || this.ws.readyState === WebSocket.CLOSED) {
          this.retryAttempt = 0;
          void this.connect();
        }
      }
    });
    void this.connect();
  }

  updateSession(session: CloudSession): void {
    this.session = session;
  }

  stop(): void {
    this.closedManually = true;
    this.clearTimers();
    if (this.appStateSub) {
      this.appStateSub.remove();
      this.appStateSub = null;
    }
    if (this.ws) {
      try {
        this.ws.close(1000, 'client_stop');
      } catch {
        // ignore
      }
      this.ws = null;
    }
  }

  isOpen(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }

  ensureConnected(): void {
    if (this.closedManually || this.appState === 'background') return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.retryAttempt = 0;
    void this.connect();
  }

  sendMessage(msg: ChatMsg): boolean {
    if (msg.peerId === DEMO_PEER_ID) return false;
    const rawBody = msg.body.trim();
    if (!rawBody) return false;
    const truncated = rawBody.slice(0, MAX_CLIENT_BYTES);
    this.inFlight.set(msg.id, { to: msg.peerId, b: truncated, sentAt: Date.now() });
    const sent = this.tryDispatchFrame(msg.id, msg.peerId, truncated);
    if (!sent) {
      this.ensureConnected();
    }
    return sent;
  }

  private tryDispatchFrame(id: string, to: string, body: string): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    try {
      this.ws.send(JSON.stringify({ t: 'send', id, to, b: body }));
      return true;
    } catch {
      return false;
    }
  }

  private clearTimers(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.bgGraceTimer) {
      clearTimeout(this.bgGraceTimer);
      this.bgGraceTimer = null;
    }
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.retryTimer) {
      clearInterval(this.retryTimer);
      this.retryTimer = null;
    }
  }

  private scheduleBackgroundDisconnect(): void {
    if (this.bgGraceTimer) clearTimeout(this.bgGraceTimer);
    this.bgGraceTimer = setTimeout(() => {
      this.bgGraceTimer = null;
      if (this.appState === 'background' && this.ws) {
        if (this.pingTimer) {
          clearInterval(this.pingTimer);
          this.pingTimer = null;
        }
        try {
          this.ws.close(1000, 'background');
        } catch {
          // ignore
        }
      }
    }, BACKGROUND_GRACE_MS);
  }

  private scheduleReconnect(): void {
    if (this.closedManually || this.appState === 'background') return;
    if (this.reconnectTimer) return;
    const baseDelay = Math.min(MAX_BACKOFF_MS, 1000 * Math.pow(2, this.retryAttempt));
    const jitter = Math.round(Math.random() * 600);
    this.retryAttempt = Math.min(this.retryAttempt + 1, 6);
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      void this.connect();
    }, baseDelay + jitter);
  }

  private async flushOutbox(): Promise<void> {
    if (!this.isOpen()) return;
    const pendingRows = await getPendingCloudOutbox(DEMO_PEER_ID);
    for (const m of pendingRows) {
      this.inFlight.set(m.id, { to: m.peerId, b: m.body.slice(0, MAX_CLIENT_BYTES), sentAt: Date.now() });
    }
    for (const [id, payload] of this.inFlight) {
      this.tryDispatchFrame(id, payload.to, payload.b);
    }
  }

  private async connect(): Promise<void> {
    if (this.closedManually || this.appState === 'background') return;
    const base = normalizeEdgeUrl(this.session.edgeUrl);
    if (!base) return;

    const freshSession = await ensureEdgeSessionToken(this.session);
    if (freshSession !== this.session) {
      this.session = freshSession;
      this.handlers.onSessionUpdated(freshSession);
    }

    const token = freshSession.edgeToken || freshSession.idToken;
    const wsBase = base.replace(/^https:/i, 'wss:').replace(/^http:/i, 'ws:');

    try {
      this.openedInAttempt = false;
      const ws = new WebSocket(`${wsBase}/ws/chat`, [`bearer.${token}`]);
      this.ws = ws;

      ws.onopen = () => {
        if (this.ws !== ws) return;
        this.openedInAttempt = true;
        this.consecutiveFailures = 0;
        this.retryAttempt = 0;

        if (this.pingTimer) clearInterval(this.pingTimer);
        this.pingTimer = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) {
            try {
              ws.send('ping');
            } catch {
              // ignore
            }
          }
        }, HEARTBEAT_MS);

        if (this.retryTimer) clearInterval(this.retryTimer);
        this.retryTimer = setInterval(() => {
          const now = Date.now();
          for (const [id, entry] of this.inFlight) {
            if (now - entry.sentAt >= RETRY_SWEEP_MS && this.tryDispatchFrame(id, entry.to, entry.b)) {
              entry.sentAt = now;
            }
          }
        }, RETRY_SWEEP_MS);

        void this.flushOutbox();
      };

      ws.onmessage = (event) => {
        const raw = typeof event.data === 'string' ? event.data : '';
        if (!raw || raw === 'pong') return;
        try {
          const frame = JSON.parse(raw) as ServerFrame;
          void this.handleServerFrame(ws, frame);
        } catch {
          // ignore invalid JSON
        }
      };

      ws.onerror = () => {
        // handled on close
      };

      ws.onclose = (ev) => {
        if (this.ws === ws) this.ws = null;
        if (this.pingTimer) {
          clearInterval(this.pingTimer);
          this.pingTimer = null;
        }
        if (this.retryTimer) {
          clearInterval(this.retryTimer);
          this.retryTimer = null;
        }
        if (ev.code === 1008) {
          this.handlers.onFallbackNeeded?.('server_rejected');
          return;
        }
        if (ev.reason === 'background' || ev.reason === 'client_stop') {
          return;
        }
        if (!this.openedInAttempt) {
          this.consecutiveFailures += 1;
          if (this.session.edgeToken) {
            const cleared: CloudSession = {
              ...this.session,
              edgeToken: undefined,
              edgeTokenExpiresAt: undefined,
            };
            this.session = cleared;
            void saveCloudSession(cleared);
            this.handlers.onSessionUpdated(cleared);
          }
          if (this.consecutiveFailures >= 2) {
            this.handlers.onFallbackNeeded?.('handshake_failed');
            return;
          }
        }
        this.scheduleReconnect();
      };
    } catch {
      this.consecutiveFailures += 1;
      if (this.consecutiveFailures >= 2) {
        this.handlers.onFallbackNeeded?.('handshake_failed');
        return;
      }
      this.scheduleReconnect();
    }
  }

  private async handleServerFrame(ws: WebSocket, frame: ServerFrame): Promise<void> {
    if (frame.t === 'msg') {
      const msg: ChatMsg = {
        id: frame.id,
        peerId: frame.from,
        sender: 'peer',
        body: frame.b,
        createdAt: frame.ts,
        status: 'delivered',
      };
      const inserted = await saveIncomingMessageIdempotent(msg);
      if (inserted) {
        this.handlers.onIncomingMessages([msg]);
      }
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ t: 'ack_msg', items: [{ id: frame.id, from: frame.from }] }));
      }
      return;
    }

    if (frame.t === 'stored') {
      this.inFlight.delete(frame.id);
      await upgradeMessagesStatusInDb([frame.id], 'sent');
      this.handlers.onStatusUpdates([{ id: frame.id, status: 'sent' }]);
      return;
    }

    if (frame.t === 'rcpt') {
      this.inFlight.delete(frame.id);
      await upgradeMessagesStatusInDb([frame.id], 'delivered');
      this.handlers.onStatusUpdates([{ id: frame.id, status: 'delivered' }]);
      return;
    }

    if (frame.t === 'batch') {
      const newlyInserted: ChatMsg[] = [];
      const ackItems: Array<{ id: string; from: string }> = [];
      for (const m of frame.msgs) {
        const msg: ChatMsg = {
          id: m.id,
          peerId: m.from,
          sender: 'peer',
          body: m.b,
          createdAt: m.ts,
          status: 'delivered',
        };
        const inserted = await saveIncomingMessageIdempotent(msg);
        if (inserted) newlyInserted.push(msg);
        ackItems.push({ id: m.id, from: m.from });
      }
      if (newlyInserted.length > 0) {
        this.handlers.onIncomingMessages(newlyInserted);
      }
      if (ackItems.length > 0 && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ t: 'ack_msg', items: ackItems }));
      }

      if (frame.rcpts.length > 0) {
        const rcptIds = frame.rcpts.map((r) => r.id);
        for (const id of rcptIds) this.inFlight.delete(id);
        await upgradeMessagesStatusInDb(rcptIds, 'delivered');
        this.handlers.onStatusUpdates(rcptIds.map((id) => ({ id, status: 'delivered' })));
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ t: 'ack_rcpt', ids: rcptIds }));
        }
      }
    }
  }
}
