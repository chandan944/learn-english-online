/**
 * Learn English online — Edge API Worker & ChatHub Coordinator (Cloudflare Free Tier, $0).
 * - D1 SQLite: learner profiles, friend graph, leaderboard, and legacy v1 HTTP chat fallback.
 * - ChatHub Durable Object (SQLite-backed WebSocket Hibernation): real-time routing + offline mailbox.
 * - Verifies Firebase Auth tokens (JWKs) and mints 14-day HMAC Edge Session JWTs (/auth/session)
 *   so 4,000 DAU reconnects never hit Firebase Auth Spark's 3,000 DAU cap.
 */

import { b64UrlToUint8, signEdgeSessionJwt, verifyRequestToken } from './auth';
import { ChatHub } from './chatHub';
import type { Env } from './types';

export { ChatHub };

const CHAT_HUB_SINGLETON_NAME = 'global-v1';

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

const getChatHubStub = (env: Env): DurableObjectStub =>
  env.CHAT_HUB.get(env.CHAT_HUB.idFromName(CHAT_HUB_SINGLETON_NAME));

export default {
  async fetch(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> {
    const origin = env.ALLOWED_ORIGIN || '*';
    if (request.method === 'OPTIONS') {
      return json(null, 204, origin);
    }

    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/health') {
      return json(
        {
          ok: true,
          service: 'learn-english-online-edge',
          project: env.FIREBASE_PROJECT_ID,
          chatV2: env.CHAT_V2_ENABLED !== 'false',
        },
        200,
        origin,
        60
      );
    }

    // Google OAuth browser callback trampoline (relays id_token fragment back to native/Expo Go app scheme)
    if (request.method === 'GET' && pathname === '/auth/google/callback') {
      const stateRaw = url.searchParams.get('state') || '';
      let targetReturn = '';
      if (stateRaw) {
        try {
          const decoded = new TextDecoder().decode(b64UrlToUint8(stateRaw));
          const parsed = JSON.parse(decoded) as { r?: unknown };
          if (typeof parsed.r === 'string') {
            targetReturn = parsed.r.trim();
          }
        } catch {
          // ignore malformed state
        }
      }
      const allowedScheme = /^(exp:\/\/|learnenglishonline:\/\/|http:\/\/localhost:\d+|http:\/\/127\.0\.0\.1:\d+)/i;
      if (!targetReturn || !allowedScheme.test(targetReturn) || targetReturn.length > 300) {
        return new Response('Invalid app redirect state.', {
          status: 400,
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
        });
      }
      const safeTargetJson = JSON.stringify(targetReturn);
      const html = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Signing in...</title>
<style>body{font-family:system-ui,sans-serif;background:#F4FAF6;color:#0F291E;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center}.card{background:#fff;border:1px solid #D1E7D9;border-radius:20px;padding:24px;max-width:340px}a{display:inline-block;margin-top:14px;background:#16A34A;color:#fff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:700}</style>
</head><body>
<div class="card"><h3>Returning to Learn English online...</h3><p>Tap below if the app does not reopen automatically.</p><a id="backBtn" href="#">Return to App</a></div>
<script>
(function(){
  var base = ${safeTargetJson};
  var frag = window.location.hash ? window.location.hash.slice(1) : '';
  var qs = window.location.search ? window.location.search.slice(1) : '';
  var parts = [frag, qs].filter(Boolean).join('&');
  var dest = base + (parts ? (base.indexOf('#') >= 0 ? '&' : '#') + parts : '');
  document.getElementById('backBtn').setAttribute('href', dest);
  window.location.replace(dest);
})();
</script></body></html>`;
      return new Response(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      });
    }

    // Edge-cached Top 20 Leaderboard
    if (request.method === 'GET' && pathname === '/leaderboard') {
      const { results } = await env.DB.prepare(
        `SELECT id, handle, display_name, avatar_id, level, unit_code, xp, streak_days
         FROM learners
         ORDER BY xp DESC
         LIMIT 20`
      ).all();
      return json({ items: results }, 200, origin, 60);
    }

    // Search public learner cards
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

    // WebSocket upgrade for v2 realtime chat -> forwards strictly verified uid to singleton ChatHub DO
    if (pathname === '/ws/chat') {
      if (env.CHAT_V2_ENABLED === 'false') {
        return json({ error: 'Chat v2 disabled by feature flag' }, 503, origin);
      }
      if (request.headers.get('Upgrade') !== 'websocket') {
        return json({ error: 'Expected WebSocket upgrade' }, 426, origin);
      }
      const verified = await verifyRequestToken(request, env);
      if (!verified) {
        return json({ error: 'Unauthorized: valid Firebase or Edge session token required' }, 401, origin);
      }
      const headers = new Headers(request.headers);
      headers.set('X-Verified-Uid', verified.claims.uid);
      if (verified.negotiatedProto) {
        headers.set('X-Negotiated-Proto', verified.negotiatedProto);
      }
      const stub = getChatHubStub(env);
      return stub.fetch('https://chat-hub.internal/ws', { headers });
    }

    // Internal/test diagnostics endpoint for DO metrics & retention purge verification
    if (pathname === '/ws/stats' || pathname === '/ws/purge') {
      const verified = await verifyRequestToken(request, env);
      if (!verified) {
        return json({ error: 'Unauthorized' }, 401, origin);
      }
      const stub = getChatHubStub(env);
      if (pathname === '/ws/stats') {
        const res = await stub.fetch('https://chat-hub.internal/stats');
        return json(await res.json(), res.status, origin);
      }
      const bodyText = await request.text();
      const res = await stub.fetch('https://chat-hub.internal/admin/purge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: bodyText || '{}',
      });
      return json(await res.json(), res.status, origin);
    }

    // All routes below require a cryptographically verified Firebase or Edge token
    const verified = await verifyRequestToken(request, env);
    if (!verified) {
      return json({ error: 'Unauthorized: valid Bearer token required' }, 401, origin);
    }
    const uid = verified.claims.uid;

    // Exchange verified Firebase ID token once for a 14-day HMAC Edge Session JWT
    if (request.method === 'POST' && pathname === '/auth/session') {
      if (!env.SESSION_SECRET) {
        return json({ error: 'Edge session secret not configured' }, 501, origin);
      }
      const signed = await signEdgeSessionJwt(uid, verified.claims.email, env.SESSION_SECRET);
      return json({ ok: true, uid, edgeToken: signed.token, expiresAt: signed.expiresAt }, 200, origin);
    }

    // Register or remove an FCM device token inside ChatHub push_tokens table
    if (request.method === 'POST' && pathname === '/push/register') {
      const bodyText = await request.text();
      const stub = getChatHubStub(env);
      const res = await stub.fetch('https://chat-hub.internal/push-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Verified-Uid': uid },
        body: bodyText,
      });
      return json(await res.json(), res.status, origin);
    }

    // Upsert authenticated learner profile in D1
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
      const cleanHandle =
        (body.handle.startsWith('@') ? body.handle : `@${body.handle}`)
          .toLowerCase()
          .replace(/[^a-z0-9_@]/g, '')
          .slice(0, 24) || `@learner_${uid.slice(0, 5)}`;

      const existing = await env.DB.prepare(`SELECT id FROM learners WHERE handle = ?1`)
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

    // Legacy v1 HTTP fallback routes (preserved for backward compatibility during mobile rollout)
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
      const cleanBody = body.body.trim().slice(0, 800);
      await env.DB.prepare(
        `INSERT OR IGNORE INTO messages (id, thread_id, sender_id, recipient_id, body, unit_prompt_code, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`
      )
        .bind(
          body.id,
          threadId,
          uid,
          body.recipientId,
          cleanBody,
          body.unitPromptCode || null,
          now
        )
        .run();
      if (env.CHAT_V2_ENABLED !== 'false') {
        const relayPromise = getChatHubStub(env)
          .fetch('https://chat-hub.internal/relay-v1', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Verified-Uid': uid },
            body: JSON.stringify({
              id: body.id,
              to: body.recipientId,
              b: cleanBody,
              ts: now,
            }),
          })
          .catch(() => {});
        if (ctx) ctx.waitUntil(relayPromise);
      }
      return json({ ok: true, id: body.id, threadId, createdAt: now }, 201, origin);
    }

    return json({ error: 'Not found' }, 404, origin);
  },
};
