import * as SQLite from 'expo-sqlite';
import type { ChatMsg, ChatMsgStatus } from '../data/social';

const DB_NAME = 'leo_chat_v2.db';

interface RawSqliteMsgRow {
  id: string;
  peer_id: string;
  sender: 'me' | 'peer';
  body: string;
  status: string;
  created_at: number;
}

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;
let initDonePromise: Promise<boolean> | null = null;

async function openChatDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync(DB_NAME);
  }
  return dbPromise;
}

/**
 * Initializes expo-sqlite chat store and idempotently migrates legacy AsyncStorage messages.
 * Preserves existing threads and message IDs across app upgrades.
 */
export async function initChatDatabase(legacyMessages: ChatMsg[] = []): Promise<boolean> {
  if (initDonePromise) return initDonePromise;

  initDonePromise = (async () => {
    try {
      const db = await openChatDb();
      await db.execAsync('PRAGMA journal_mode = WAL;');

      const verRow = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
      const curVer = verRow?.user_version ?? 0;

      if (curVer < 2) {
        await db.withTransactionAsync(async () => {
          if (curVer < 1) {
            await db.execAsync(`
              CREATE TABLE IF NOT EXISTS chat_messages (
                id TEXT PRIMARY KEY NOT NULL,
                peer_id TEXT NOT NULL,
                sender TEXT NOT NULL,
                body TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'delivered',
                created_at INTEGER NOT NULL
              ) WITHOUT ROWID;
              CREATE INDEX IF NOT EXISTS idx_chat_peer_ts ON chat_messages(peer_id, created_at);
              CREATE TABLE IF NOT EXISTS chat_meta (
                k TEXT PRIMARY KEY NOT NULL,
                v TEXT NOT NULL
              ) WITHOUT ROWID;
            `);
          }
          await db.execAsync(`
            DELETE FROM chat_messages WHERE peer_id IN ('demo-alex', 'peer-maya', 'peer-arun', 'peer-nora', 'peer-lucas');
            PRAGMA user_version = 2;
          `);
        });
      }

      const migrated = await db.getFirstAsync<{ v: string }>(
        "SELECT v FROM chat_meta WHERE k = 'migrated_v1'"
      );
      if (migrated?.v !== '1') {
        await db.withTransactionAsync(async () => {
          if (legacyMessages.length > 0) {
            const stmt = await db.prepareAsync(
              `INSERT OR IGNORE INTO chat_messages (id, peer_id, sender, body, status, created_at)
               VALUES ($id, $peerId, $sender, $body, $status, $createdAt)`
            );
            try {
              for (const m of legacyMessages) {
                const defaultStatus: ChatMsgStatus =
                  m.status ?? (m.sender === 'me' ? 'sent' : 'delivered');
                await stmt.executeAsync({
                  $id: m.id,
                  $peerId: m.peerId,
                  $sender: m.sender,
                  $body: m.body,
                  $status: defaultStatus,
                  $createdAt: m.createdAt,
                });
              }
            } finally {
              await stmt.finalizeAsync();
            }
          }
          await db.runAsync(
            "INSERT OR REPLACE INTO chat_meta (k, v) VALUES ('migrated_v1', '1')"
          );
        });
      }

      return true;
    } catch {
      initDonePromise = null;
      return false;
    }
  })();

  return initDonePromise;
}

export async function loadMessagesFromDb(limit = 500): Promise<ChatMsg[]> {
  try {
    const db = await openChatDb();
    const rows = await db.getAllAsync<RawSqliteMsgRow>(
      `SELECT id, peer_id, sender, body, status, created_at
       FROM chat_messages
       ORDER BY created_at DESC
       LIMIT ?`,
      limit
    );
    return rows
      .reverse()
      .map((r) => ({
        id: r.id,
        peerId: r.peer_id,
        sender: r.sender === 'me' ? 'me' : 'peer',
        body: r.body,
        createdAt: r.created_at,
        status:
          r.status === 'pending' || r.status === 'sent' || r.status === 'delivered'
            ? r.status
            : 'delivered',
      }));
  } catch {
    return [];
  }
}

export async function saveOutgoingMessageLocal(msg: ChatMsg): Promise<void> {
  try {
    const db = await openChatDb();
    await db.runAsync(
      `INSERT OR IGNORE INTO chat_messages (id, peer_id, sender, body, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      msg.id,
      msg.peerId,
      msg.sender,
      msg.body,
      msg.status ?? 'pending',
      msg.createdAt
    );
  } catch {
    // non-fatal fallback to React state
  }
}

/** Inserts an incoming or v1-pulled message idempotently; returns true only if newly inserted. */
export async function saveIncomingMessageIdempotent(msg: ChatMsg): Promise<boolean> {
  try {
    const db = await openChatDb();
    const res = await db.runAsync(
      `INSERT OR IGNORE INTO chat_messages (id, peer_id, sender, body, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      msg.id,
      msg.peerId,
      msg.sender,
      msg.body,
      msg.status ?? 'delivered',
      msg.createdAt
    );
    return res.changes > 0;
  } catch {
    return false;
  }
}

/** Monotonically upgrades delivery status: pending -> sent -> delivered. */
export async function upgradeMessagesStatusInDb(
  ids: string[],
  nextStatus: 'sent' | 'delivered'
): Promise<void> {
  if (ids.length === 0) return;
  try {
    const db = await openChatDb();
    await db.withTransactionAsync(async () => {
      const sql =
        nextStatus === 'delivered'
          ? `UPDATE chat_messages SET status = 'delivered' WHERE id = ? AND status IN ('pending', 'sent')`
          : `UPDATE chat_messages SET status = 'sent' WHERE id = ? AND status = 'pending'`;
      const stmt = await db.prepareAsync(sql);
      try {
        for (const id of ids) {
          await stmt.executeAsync(id);
        }
      } finally {
        await stmt.finalizeAsync();
      }
    });
  } catch {
    // non-fatal
  }
}

export async function getPendingCloudOutbox(): Promise<ChatMsg[]> {
  try {
    const db = await openChatDb();
    const rows = await db.getAllAsync<RawSqliteMsgRow>(
      `SELECT id, peer_id, sender, body, status, created_at
       FROM chat_messages
       WHERE sender = 'me' AND status = 'pending'
       ORDER BY created_at ASC
       LIMIT 100`
    );
    return rows.map((r) => ({
      id: r.id,
      peerId: r.peer_id,
      sender: 'me',
      body: r.body,
      createdAt: r.created_at,
      status: 'pending',
    }));
  } catch {
    return [];
  }
}
