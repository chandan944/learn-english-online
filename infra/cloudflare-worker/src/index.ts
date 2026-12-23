/**
 * Learn English online — Edge API Worker (Cloudflare Free Tier, no card).
 * Uses D1 SQLite directly for low-latency profiles, friends, and delta chat.
 * Before public production launch: replace ALLOWED_ORIGIN with your exact domain
 * and verify Firebase ID token JWT signatures using Google public JWKS.
 */

export interface Env {
  DB: D1Database;
  ALLOWED_ORIGIN: string;
  FIREBASE_PROJECT_ID: string;
}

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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = env.ALLOWED_ORIGIN || '*';
    if (request.method === 'OPTIONS') {
      return json(null, 204, origin);
    }

    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/health') {
      return json({ ok: true, service: 'learn-english-online-edge' }, 200, origin, 60);
    }

    // Search public learner cards (cached 60s at edge to spare D1 reads)
    if (request.method === 'GET' && pathname === '/profiles/search') {
      const q = (url.searchParams.get('q') || '').trim().toLowerCase();
      const pattern = `%${q}%`;
      const { results } = await env.DB.prepare(
        `SELECT id, handle, display_name, avatar_id, level, unit_code, version
         FROM learners
         WHERE lower(handle) LIKE ?1 OR lower(display_name) LIKE ?1
         LIMIT 20`
      )
        .bind(pattern)
        .all();
      return json({ items: results }, 200, origin, 60);
    }

    // Upsert learner profile (call only when profile changes or daily sync fires)
    if (request.method === 'POST' && pathname === '/profiles/upsert') {
      const body = (await request.json()) as {
        id: string;
        handle: string;
        displayName: string;
        avatarId: string;
        level: number;
        unitCode: string;
        dailyGoal: number;
        progressMask?: string;
      };
      if (!body.id || !body.handle || !body.displayName) {
        return json({ error: 'Missing required fields' }, 400, origin);
      }
      const now = Date.now();
      await env.DB.prepare(
        `INSERT INTO learners (id, handle, display_name, avatar_id, level, unit_code, daily_goal, progress_mask, version, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, 1, ?9)
         ON CONFLICT(id) DO UPDATE SET
           handle = excluded.handle,
           display_name = excluded.display_name,
           avatar_id = excluded.avatar_id,
           level = excluded.level,
           unit_code = excluded.unit_code,
           daily_goal = excluded.daily_goal,
           progress_mask = excluded.progress_mask,
           version = learners.version + 1,
           updated_at = excluded.updated_at`
      )
        .bind(
          body.id,
          body.handle.toLowerCase(),
          body.displayName.slice(0, 40),
          body.avatarId || 'maya',
          body.level || 1,
          body.unitCode || '01',
          body.dailyGoal || 3,
          body.progressMask || '',
          now
        )
        .run();
      return json({ ok: true, updatedAt: now }, 200, origin);
    }

    // Delta-only message pull (phone caches full thread history locally)
    if (request.method === 'GET' && pathname === '/chat/pull') {
      const recipientId = url.searchParams.get('recipientId') || '';
      const since = Number(url.searchParams.get('since') || '0');
      if (!recipientId) {
        return json({ error: 'recipientId required' }, 400, origin);
      }
      const { results } = await env.DB.prepare(
        `SELECT id, thread_id, sender_id, recipient_id, body, unit_prompt_code, created_at
         FROM messages
         WHERE recipient_id = ?1 AND created_at > ?2
         ORDER BY created_at ASC
         LIMIT 50`
      )
        .bind(recipientId, since)
        .all();
      return json({ messages: results }, 200, origin);
    }

    // Send a single message into D1 mailbox
    if (request.method === 'POST' && pathname === '/chat/send') {
      const body = (await request.json()) as {
        id: string;
        senderId: string;
        recipientId: string;
        body: string;
        unitPromptCode?: string;
      };
      if (!body.id || !body.senderId || !body.recipientId || !body.body?.trim()) {
        return json({ error: 'Invalid message payload' }, 400, origin);
      }
      const threadId = makeThreadId(body.senderId, body.recipientId);
      const now = Date.now();
      await env.DB.prepare(
        `INSERT INTO messages (id, thread_id, sender_id, recipient_id, body, unit_prompt_code, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`
      )
        .bind(
          body.id,
          threadId,
          body.senderId,
          body.recipientId,
          body.body.trim().slice(0, 800),
          body.unitPromptCode || null,
          now
        )
        .run();
      return json({ ok: true, threadId, createdAt: now }, 201, origin);
    }

    return json({ error: 'Not found' }, 404, origin);
  },
};
