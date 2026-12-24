/**
 * Learn English online — Edge API Worker (Cloudflare Free Tier, no card).
 * Uses D1 SQLite directly for low-latency profiles, friends, leaderboard, and delta chat.
 * Verifies Firebase Auth ID tokens cryptographically at the edge via Google public JWKs.
 */

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ success: boolean }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface Env {
  DB: D1Database;
  ALLOWED_ORIGIN: string;
  FIREBASE_PROJECT_ID: string;
}

interface FirebaseClaims {
  uid: string;
  email: string | null;
}

interface JwkKey {
  kid: string;
  kty: string;
  n: string;
  e: string;
  alg?: string;
  use?: string;
}

let cachedJwks: { keys: JwkKey[]; expiresAt: number } | null = null;

const json = (data: unknown, status = 200, origin = '*', cacheSeconds = 0) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      ...(cacheSeconds > 0
        ? { 'Cache-Control': `public, max-age=${cacheSeconds}` }
        : { 'Cache-Control': 'no-store' }),
    },
  });

const makeThreadId = (a: string, b: string) => [a, b].sort().join('__');

const b64UrlToUint8 = (input: string): Uint8Array<ArrayBuffer> => {
  const norm = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = norm.length % 4 === 0 ? '' : '='.repeat(4 - (norm.length % 4));
  const raw = atob(norm + pad);
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
};

const decodeJsonPart = <T>(part: string): T =>
  JSON.parse(new TextDecoder().decode(b64UrlToUint8(part))) as T;

const getGoogleJwks = async (): Promise<JwkKey[]> => {
  const now = Date.now();
  if (cachedJwks && cachedJwks.expiresAt > now) {
    return cachedJwks.keys;
  }
  const res = await fetch(
    'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
  );
  if (!res.ok) {
    throw new Error('Failed to load Google public JWKs');
  }
  const body = (await res.json()) as { keys?: JwkKey[] };
  const keys = body.keys ?? [];
  cachedJwks = { keys, expiresAt: now + 30 * 60 * 1000 };
  return keys;
};

const verifyFirebaseBearer = async (
  request: Request,
  projectId: string
): Promise<FirebaseClaims | null> => {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const [headB64, payloadB64, sigB64] = parts;
    const header = decodeJsonPart<{ alg?: string; kid?: string }>(headB64);
    const payload = decodeJsonPart<{
      aud?: string;
      iss?: string;
      sub?: string;
      email?: string;
      exp?: number;
      iat?: number;
    }>(payloadB64);

    const nowSec = Math.floor(Date.now() / 1000);
    if (header.alg !== 'RS256' || !header.kid) return null;
    if (payload.aud !== projectId) return null;
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) return null;
    if (!payload.sub || typeof payload.sub !== 'string') return null;
    if (!payload.exp || payload.exp <= nowSec) return null;

    const jwks = await getGoogleJwks();
    const jwk = jwks.find((k) => k.kid === header.kid);
    if (!jwk) return null;

    const cryptoKey = await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const sigBytes = b64UrlToUint8(sigB64);
    const signedData = new TextEncoder().encode(`${headB64}.${payloadB64}`);
    const valid = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5',
      cryptoKey,
      sigBytes,
      signedData
    );
    if (!valid) return null;

    return { uid: payload.sub, email: payload.email ?? null };
  } catch {
    return null;
  }
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = env.ALLOWED_ORIGIN || '*';
    if (request.method === 'OPTIONS') {
      return json(null, 204, origin);
    }

    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/health') {
      return json(
        { ok: true, service: 'learn-english-online-edge', project: env.FIREBASE_PROJECT_ID },
        200,
        origin,
        60
      );
    }

    // Edge-cached Top 20 Leaderboard (absorbs 10k DAU traffic without D1 exhaustion)
    if (request.method === 'GET' && pathname === '/leaderboard') {
      const { results } = await env.DB.prepare(
        `SELECT id, handle, display_name, avatar_id, level, unit_code, xp, streak_days
         FROM learners
         ORDER BY xp DESC
         LIMIT 20`
      ).all();
      return json({ items: results }, 200, origin, 60);
    }

    // Search public learner cards (live directory lookup)
    if (request.method === 'GET' && pathname === '/profiles/search') {
      const q = (url.searchParams.get('q') || '').trim().toLowerCase();
      const pattern = `%${q}%`;
      const { results } = await env.DB.prepare(
        `SELECT id, handle, display_name, avatar_id, level, unit_code, xp, streak_days, version
         FROM learners
         WHERE lower(handle) LIKE ?1 OR lower(display_name) LIKE ?1
         ORDER BY updated_at DESC
         LIMIT 30`
      )
        .bind(pattern)
        .all();
      return json({ items: results }, 200, origin, 0);
    }

    // All routes below require a cryptographically verified Firebase Auth ID token
    const claims = await verifyFirebaseBearer(request, env.FIREBASE_PROJECT_ID);
    if (!claims) {
      return json({ error: 'Unauthorized: valid Firebase Bearer token required' }, 401, origin);
    }
    const uid = claims.uid;

    // Upsert authenticated learner profile
    if (request.method === 'POST' && pathname === '/profiles/upsert') {
      const body = (await request.json()) as {
        handle: string;
        displayName: string;
        avatarId: string;
        level: number;
        unitCode: string;
        dailyGoal: number;
        xp?: number;
        streakDays?: number;
        progressMask?: string;
      };
      if (!body.handle || !body.displayName) {
        return json({ error: 'Missing handle or displayName' }, 400, origin);
      }
      const cleanHandle = (body.handle.startsWith('@') ? body.handle : `@${body.handle}`)
        .toLowerCase()
        .replace(/[^a-z0-9_@]/g, '')
        .slice(0, 24) || `@learner_${uid.slice(0, 5)}`;

      // Disambiguate handle cleanly if another user owns it
      const existing = await env.DB.prepare(
        `SELECT id FROM learners WHERE handle = ?1`
      )
        .bind(cleanHandle)
        .first<{ id: string }>();
      const finalHandle =
        existing && existing.id !== uid ? `${cleanHandle.slice(0, 18)}_${uid.slice(0, 4)}` : cleanHandle;

      const now = Date.now();
      await env.DB.prepare(
        `INSERT INTO learners (
           id, handle, display_name, avatar_id, level, unit_code, daily_goal, xp, streak_days, progress_mask, version, updated_at
         )
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, 1, ?11)
         ON CONFLICT(id) DO UPDATE SET
           handle = excluded.handle,
           display_name = excluded.display_name,
           avatar_id = excluded.avatar_id,
           level = excluded.level,
           unit_code = excluded.unit_code,
           daily_goal = excluded.daily_goal,
           xp = MAX(learners.xp, excluded.xp),
           streak_days = MAX(learners.streak_days, excluded.streak_days),
           progress_mask = excluded.progress_mask,
           version = learners.version + 1,
           updated_at = excluded.updated_at`
      )
        .bind(
          uid,
          finalHandle,
          body.displayName.slice(0, 40),
          body.avatarId || 'devon',
          body.level || 1,
          body.unitCode || '01',
          body.dailyGoal || 3,
          body.xp ?? 120,
          body.streakDays ?? 1,
          body.progressMask || '',
          now
        )
        .run();
      return json({ ok: true, uid, handle: finalHandle, updatedAt: now }, 200, origin);
    }

    // Fetch current user's friendships and pending friend requests
    if (request.method === 'GET' && pathname === '/friends/list') {
      const { results: friendRows } = await env.DB.prepare(
        `SELECT l.id, l.handle, l.display_name, l.avatar_id, l.level, l.unit_code, l.xp, l.streak_days
         FROM friendships f
         JOIN learners l ON l.id = CASE WHEN f.user_a = ?1 THEN f.user_b ELSE f.user_a END
         WHERE f.user_a = ?1 OR f.user_b = ?1`
      )
        .bind(uid)
        .all();

      const { results: incomingRows } = await env.DB.prepare(
        `SELECT l.id, l.handle, l.display_name, l.avatar_id, l.level, l.unit_code, l.xp, l.streak_days
         FROM friend_requests r
         JOIN learners l ON l.id = r.from_id
         WHERE r.to_id = ?1 AND r.status = 'pending'`
      )
        .bind(uid)
        .all();

      const { results: outgoingRows } = await env.DB.prepare(
        `SELECT l.id, l.handle, l.display_name, l.avatar_id, l.level, l.unit_code, l.xp, l.streak_days
         FROM friend_requests r
         JOIN learners l ON l.id = r.to_id
         WHERE r.from_id = ?1 AND r.status = 'pending'`
      )
        .bind(uid)
        .all();

      return json({ friends: friendRows, incoming: incomingRows, outgoing: outgoingRows }, 200, origin);
    }

    // Send or auto-accept a friend request
    if (request.method === 'POST' && pathname === '/friends/request') {
      const body = (await request.json()) as { toId?: string };
      const toId = (body.toId || '').trim();
      if (!toId || toId === uid) {
        return json({ error: 'Valid toId required' }, 400, origin);
      }
      const now = Date.now();
      const reverse = await env.DB.prepare(
        `SELECT id FROM friend_requests WHERE from_id = ?1 AND to_id = ?2 AND status = 'pending'`
      )
        .bind(toId, uid)
        .first<{ id: string }>();

      if (reverse) {
        await env.DB.prepare(`UPDATE friend_requests SET status = 'accepted' WHERE id = ?1`)
          .bind(reverse.id)
          .run();
        const [a, b] = [uid, toId].sort();
        await env.DB.prepare(
          `INSERT OR IGNORE INTO friendships (user_a, user_b, created_at) VALUES (?1, ?2, ?3)`
        )
          .bind(a, b, now)
          .run();
        return json({ ok: true, status: 'accepted' }, 200, origin);
      }

      const reqId = `fr_${uid}_${toId}`;
      await env.DB.prepare(
        `INSERT OR IGNORE INTO friend_requests (id, from_id, to_id, status, created_at)
         VALUES (?1, ?2, ?3, 'pending', ?4)`
      )
        .bind(reqId, uid, toId, now)
        .run();
      return json({ ok: true, status: 'pending' }, 201, origin);
    }

    // Accept or decline an incoming friend request
    if (request.method === 'POST' && pathname === '/friends/respond') {
      const body = (await request.json()) as { fromId?: string; accept?: boolean };
      const fromId = (body.fromId || '').trim();
      if (!fromId) return json({ error: 'fromId required' }, 400, origin);
      const nextStatus = body.accept ? 'accepted' : 'declined';
      await env.DB.prepare(
        `UPDATE friend_requests SET status = ?1 WHERE from_id = ?2 AND to_id = ?3`
      )
        .bind(nextStatus, fromId, uid)
        .run();

      if (body.accept) {
        const [a, b] = [uid, fromId].sort();
        await env.DB.prepare(
          `INSERT OR IGNORE INTO friendships (user_a, user_b, created_at) VALUES (?1, ?2, ?3)`
        )
          .bind(a, b, Date.now())
          .run();
      }
      return json({ ok: true, status: nextStatus }, 200, origin);
    }

    // Delta-only message pull (phone stores full thread history forever locally)
    if (request.method === 'GET' && pathname === '/chat/pull') {
      const since = Number(url.searchParams.get('since') || '0');
      const windowStart = Math.max(0, since - 1000);
      const { results } = await env.DB.prepare(
        `SELECT id, thread_id, sender_id, recipient_id, body, unit_prompt_code, created_at
         FROM messages
         WHERE (recipient_id = ?1 OR sender_id = ?1) AND created_at > ?2
         ORDER BY created_at ASC
         LIMIT 100`
      )
        .bind(uid, windowStart)
        .all();
      return json({ messages: results }, 200, origin);
    }

    // Send a single message into D1 mailbox as the authenticated sender
    if (request.method === 'POST' && pathname === '/chat/send') {
      const body = (await request.json()) as {
        id: string;
        recipientId: string;
        body: string;
        unitPromptCode?: string;
      };
      if (!body.id || !body.recipientId || !body.body?.trim()) {
        return json({ error: 'Invalid message payload' }, 400, origin);
      }
      const threadId = makeThreadId(uid, body.recipientId);
      const now = Date.now();
      await env.DB.prepare(
        `INSERT OR IGNORE INTO messages (id, thread_id, sender_id, recipient_id, body, unit_prompt_code, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`
      )
        .bind(
          body.id,
          threadId,
          uid,
          body.recipientId,
          body.body.trim().slice(0, 800),
          body.unitPromptCode || null,
          now
        )
        .run();
      return json({ ok: true, id: body.id, threadId, createdAt: now }, 201, origin);
    }

    return json({ error: 'Not found' }, 404, origin);
  },
};
