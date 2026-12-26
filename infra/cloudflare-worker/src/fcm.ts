import { b64UrlToUint8, uint8ToB64Url } from './auth';

interface ServiceAccountJson {
  project_id?: string;
  client_email?: string;
  private_key?: string;
}

let cachedOAuth: { token: string; expiresAt: number } | null = null;
let cachedPrivateKey: { pem: string; key: CryptoKey } | null = null;

const importPkcs8PrivateKey = async (pem: string): Promise<CryptoKey> => {
  if (cachedPrivateKey && cachedPrivateKey.pem === pem) {
    return cachedPrivateKey.key;
  }
  const body = pem
    .replace(/-----BEGIN PRIVATE KEY-----/g, '')
    .replace(/-----END PRIVATE KEY-----/g, '')
    .replace(/\s+/g, '');
  const binary = atob(body);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const key = await crypto.subtle.importKey(
    'pkcs8',
    bytes,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
  cachedPrivateKey = { pem, key };
  return key;
};

const getFcmAccessToken = async (sa: Required<ServiceAccountJson>): Promise<string | null> => {
  const now = Date.now();
  if (cachedOAuth && cachedOAuth.expiresAt > now + 60_000) {
    return cachedOAuth.token;
  }
  const nowSec = Math.floor(now / 1000);
  const enc = new TextEncoder();
  const head = uint8ToB64Url(enc.encode(JSON.stringify({ alg: 'RS256', typ: 'JWT' })));
  const claim = uint8ToB64Url(
    enc.encode(
      JSON.stringify({
        iss: sa.client_email,
        scope: 'https://www.googleapis.com/auth/firebase.messaging',
        aud: 'https://oauth2.googleapis.com/token',
        iat: nowSec,
        exp: nowSec + 3600,
      })
    )
  );
  const key = await importPkcs8PrivateKey(sa.private_key);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, enc.encode(`${head}.${claim}`));
  const assertion = `${head}.${claim}.${uint8ToB64Url(new Uint8Array(sig))}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=${encodeURIComponent('urn:ietf:params:oauth:grant-type:jwt-bearer')}&assertion=${encodeURIComponent(assertion)}`,
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!data.access_token) return null;
  cachedOAuth = {
    token: data.access_token,
    expiresAt: now + (data.expires_in ?? 3500) * 1000,
  };
  return data.access_token;
};

export interface PushDispatchResult {
  sent: boolean;
  invalidToken?: boolean;
}

/** Sends an FCM HTTP v1 notification for an offline recipient without blocking WS delivery. */
export const sendOfflineFcmPush = async (
  serviceAccountRaw: string | undefined,
  params: {
    fcmToken: string;
    senderId: string;
    msgId: string;
    preview: string;
  }
): Promise<PushDispatchResult> => {
  if (!serviceAccountRaw || !params.fcmToken) {
    return { sent: false };
  }
  try {
    const sa = JSON.parse(serviceAccountRaw) as ServiceAccountJson;
    if (!sa.project_id || !sa.client_email || !sa.private_key) {
      return { sent: false };
    }
    const accessToken = await getFcmAccessToken({
      project_id: sa.project_id,
      client_email: sa.client_email,
      private_key: sa.private_key,
    });
    if (!accessToken) return { sent: false };

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4500);
    try {
      const res = await fetch(
        `https://fcm.googleapis.com/v1/projects/${encodeURIComponent(sa.project_id)}/messages:send`,
        {
          method: 'POST',
          signal: ctrl.signal,
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: {
              token: params.fcmToken,
              notification: {
                title: 'New chat message',
                body: params.preview.slice(0, 120),
              },
              data: {
                type: 'chat_msg',
                msgId: params.msgId,
                senderId: params.senderId,
              },
              android: {
                priority: 'high',
                notification: {
                  channel_id: 'chat-messages',
                },
              },
            },
          }),
        }
      );
      if (res.ok) return { sent: true };
      const errTxt = await res.text();
      const invalidToken =
        errTxt.includes('UNREGISTERED') || errTxt.includes('INVALID_ARGUMENT');
      return { sent: false, invalidToken };
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return { sent: false };
  }
};
