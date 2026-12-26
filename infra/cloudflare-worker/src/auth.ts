import type { Env, VerifiedClaims } from './types';

interface JwkKey {
  kid: string;
  kty: string;
  n: string;
  e: string;
  alg?: string;
  use?: string;
}

const DEFAULT_JWKS_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

let cachedJwks: { url: string; keys: JwkKey[]; expiresAt: number } | null = null;
const importedHmacKeys = new Map<string, CryptoKey>();

export const uint8ToB64Url = (bytes: Uint8Array): string => {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
};

export const b64UrlToUint8 = (input: string): Uint8Array<ArrayBuffer> => {
  const norm = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = norm.length % 4 === 0 ? '' : '='.repeat(4 - (norm.length % 4));
  const raw = atob(norm + pad);
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i += 1) {
    out[i] = raw.charCodeAt(i);
  }
  return out;
};

export const decodeJsonPart = <T>(part: string): T =>
  JSON.parse(new TextDecoder().decode(b64UrlToUint8(part))) as T;

const encodeJsonPart = (obj: unknown): string =>
  uint8ToB64Url(new TextEncoder().encode(JSON.stringify(obj)));

const getHmacKey = async (secret: string): Promise<CryptoKey> => {
  const existing = importedHmacKeys.get(secret);
  if (existing) return existing;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
  importedHmacKeys.set(secret, key);
  return key;
};

/** Mints a compact HS256 Edge Session JWT after initial Firebase Auth verification. */
export const signEdgeSessionJwt = async (
  uid: string,
  email: string | null,
  secret: string,
  ttlSeconds = 14 * 24 * 60 * 60
): Promise<{ token: string; expiresAt: number }> => {
  const nowSec = Math.floor(Date.now() / 1000);
  const expSec = nowSec + ttlSeconds;
  const head = encodeJsonPart({ alg: 'HS256', typ: 'JWT' });
  const payload = encodeJsonPart({
    iss: 'learn-english-online-edge',
    aud: 'chat-v2',
    sub: uid,
    email,
    iat: nowSec,
    exp: expSec,
  });
  const key = await getHmacKey(secret);
  const sigBuf = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(`${head}.${payload}`)
  );
  const token = `${head}.${payload}.${uint8ToB64Url(new Uint8Array(sigBuf))}`;
  return { token, expiresAt: expSec * 1000 };
};

export const verifyEdgeSessionJwt = async (
  token: string,
  secret: string
): Promise<VerifiedClaims | null> => {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const [headB64, payloadB64, sigB64] = parts;
    const header = decodeJsonPart<{ alg?: string }>(headB64);
    if (header.alg !== 'HS256') return null;

    const payload = decodeJsonPart<{
      iss?: string;
      aud?: string;
      sub?: string;
      email?: string | null;
      exp?: number;
    }>(payloadB64);

    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.iss !== 'learn-english-online-edge' || payload.aud !== 'chat-v2') return null;
    if (!payload.sub || typeof payload.sub !== 'string') return null;
    if (!payload.exp || payload.exp <= nowSec) return null;

    const key = await getHmacKey(secret);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      b64UrlToUint8(sigB64),
      new TextEncoder().encode(`${headB64}.${payloadB64}`)
    );
    if (!valid) return null;
    return { uid: payload.sub, email: payload.email ?? null, tokenKind: 'edge' };
  } catch {
    return null;
  }
};

const getGoogleJwks = async (jwksUrl: string): Promise<JwkKey[]> => {
  const now = Date.now();
  if (cachedJwks && cachedJwks.url === jwksUrl && cachedJwks.expiresAt > now) {
    return cachedJwks.keys;
  }
  const res = await fetch(jwksUrl);
  if (!res.ok) {
    throw new Error('Failed to load Firebase public JWKs');
  }
  const body = (await res.json()) as { keys?: JwkKey[] };
  const keys = body.keys ?? [];
  cachedJwks = { url: jwksUrl, keys, expiresAt: now + 30 * 60 * 1000 };
  return keys;
};

export const verifyFirebaseJwt = async (
  token: string,
  projectId: string,
  jwksUrl = DEFAULT_JWKS_URL
): Promise<VerifiedClaims | null> => {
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
    }>(payloadB64);

    const nowSec = Math.floor(Date.now() / 1000);
    if (header.alg !== 'RS256' || !header.kid) return null;
    if (payload.aud !== projectId) return null;
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) return null;
    if (!payload.sub || typeof payload.sub !== 'string') return null;
    if (!payload.exp || payload.exp <= nowSec) return null;

    const jwks = await getGoogleJwks(jwksUrl);
    const jwk = jwks.find((k) => k.kid === header.kid);
    if (!jwk) return null;

    const cryptoKey = await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const valid = await crypto.subtle.verify(
      'RSASSA-PKCS1-v1_5',
      cryptoKey,
      b64UrlToUint8(sigB64),
      new TextEncoder().encode(`${headB64}.${payloadB64}`)
    );
    if (!valid) return null;

    return { uid: payload.sub, email: payload.email ?? null, tokenKind: 'firebase' };
  } catch {
    return null;
  }
};

/** Extracts Bearer token from Authorization header or Sec-WebSocket-Protocol (`bearer.<jwt>`). */
export const extractBearerToken = (request: Request): { token: string | null; negotiatedProto?: string } => {
  const authHeader = request.headers.get('Authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    const t = authHeader.slice(7).trim();
    return { token: t || null };
  }
  const protoHeader = request.headers.get('Sec-WebSocket-Protocol') || '';
  if (protoHeader) {
    const parts = protoHeader.split(',').map((p) => p.trim());
    for (const p of parts) {
      if (p.startsWith('bearer.')) {
        return { token: p.slice(7).trim() || null, negotiatedProto: p };
      }
    }
  }
  return { token: null };
};

export const verifyRequestToken = async (
  request: Request,
  env: Env
): Promise<{ claims: VerifiedClaims; negotiatedProto?: string } | null> => {
  const { token, negotiatedProto } = extractBearerToken(request);
  if (!token) return null;

  if (env.SESSION_SECRET) {
    const edgeClaims = await verifyEdgeSessionJwt(token, env.SESSION_SECRET);
    if (edgeClaims) return { claims: edgeClaims, negotiatedProto };
  }

  const fbClaims = await verifyFirebaseJwt(
    token,
    env.FIREBASE_PROJECT_ID,
    env.FIREBASE_JWKS_URL || DEFAULT_JWKS_URL
  );
  if (fbClaims) return { claims: fbClaims, negotiatedProto };
  return null;
};
