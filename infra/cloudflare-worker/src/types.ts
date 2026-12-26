export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ success: boolean }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface Env {
  DB: D1Database;
  CHAT_HUB: DurableObjectNamespace;
  ALLOWED_ORIGIN: string;
  FIREBASE_PROJECT_ID: string;
  CHAT_V2_ENABLED?: string;
  SESSION_SECRET?: string;
  FCM_SERVICE_ACCOUNT_JSON?: string;
  FIREBASE_JWKS_URL?: string;
}

export interface VerifiedClaims {
  uid: string;
  email: string | null;
  tokenKind: 'firebase' | 'edge';
}

export type ChatServerFrame =
  | {
      t: 'batch';
      msgs: Array<{ id: string; from: string; b: string; ts: number }>;
      rcpts: Array<{ id: string; ts: number }>;
    }
  | { t: 'msg'; id: string; from: string; b: string; ts: number }
  | { t: 'stored'; id: string; mode: 'relayed' | 'queued'; ts: number }
  | { t: 'rcpt'; id: string; st: 'delivered'; ts: number }
  | { t: 'err'; code: string; id?: string; msg: string };

export type ChatClientFrame =
  | { t: 'send'; id: string; to: string; b: string }
  | { t: 'ack_msg'; items: Array<{ id: string; from?: string }> }
  | { t: 'ack_rcpt'; ids: string[] };
