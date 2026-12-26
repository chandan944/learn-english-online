import { ALL_AVATARS, type AvatarId } from '../components/AvatarSvg';
import type { ChatMsg, CloudSession, MyProfile, PeerProfile } from '../data/social';
import { loadJson, saveJson } from './adapters';

export const CLOUD_KEY = 'leo.cloud.v1';

export const DEFAULT_FIREBASE_API_KEY =
  process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '';

export const DEFAULT_EDGE_URL =
  process.env.EXPO_PUBLIC_EDGE_URL ?? '';

export const DEFAULT_GOOGLE_CLIENT_ID =
  process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID ||
  '25398261669-8fbdbp0dssk1sdmps9oub9u98f92g996.apps.googleusercontent.com';

interface RawLearnerRow {
  id: string;
  handle: string;
  display_name: string;
  avatar_id?: string;
  level?: number;
  unit_code?: string;
  xp?: number;
}

interface RawMessageRow {
  id: string;
  sender_id: string;
  recipient_id: string;
  body: string;
  created_at: number;
}

const safeAvatar = (raw?: string): AvatarId =>
  ALL_AVATARS.includes(raw as AvatarId) ? (raw as AvatarId) : 'devon';

export const normalizeEdgeUrl = (url: string): string =>
  url.trim().replace(/\/+$/, '');

export const loadCloudSession = (): Promise<CloudSession | null> =>
  loadJson<CloudSession | null>(CLOUD_KEY, null);

export const saveCloudSession = (session: CloudSession | null): Promise<void> =>
  saveJson(CLOUD_KEY, session);

const mapAuthError = (msg?: string): string => {
  if (!msg) return 'Sign-in could not be completed right now.';
  if (msg.includes('EMAIL_EXISTS')) return 'That email is already registered. Switch to Sign In or reset your password.';
  if (msg.includes('INVALID_EMAIL')) return 'Please enter a valid email address.';
  if (msg.includes('INVALID_LOGIN_CREDENTIALS') || msg.includes('INVALID_PASSWORD') || msg.includes('EMAIL_NOT_FOUND')) {
    return 'Incorrect email or password.';
  }
  if (msg.includes('USER_DISABLED')) return 'This account has been disabled.';
  if (msg.includes('TOO_MANY_ATTEMPTS_TRY_LATER')) {
    return 'Too many attempts. Please wait a few minutes before trying again.';
  }
  if (msg.includes('WEAK_PASSWORD')) return 'Password is too weak. Use 8+ characters with a letter and a number.';
  if (msg.includes('INVALID_IDP_RESPONSE')) return 'Google sign-in token expired or was rejected. Please try again.';
  if (msg.includes('OPERATION_NOT_ALLOWED') || msg.includes('ADMIN_ONLY_OPERATION')) {
    return 'This sign-in provider is not enabled in Firebase Console yet. Use Email or Guest below.';
  }
  if (msg.includes('API_KEY_INVALID')) return 'Cloud sign-in service is not configured yet.';
  return msg.replace(/_/g, ' ');
};

export const authenticateFirebase = async (params: {
  mode: 'anonymous' | 'signup' | 'signin';
  apiKey?: string;
  edgeUrl?: string;
  email?: string;
  password?: string;
  displayName?: string;
}): Promise<CloudSession> => {
  const apiKey = (params.apiKey ?? '').trim() || DEFAULT_FIREBASE_API_KEY;
  const edgeUrl = normalizeEdgeUrl((params.edgeUrl ?? '').trim() || DEFAULT_EDGE_URL);
  if (!apiKey) {
    throw new Error('Cloud sign-in is unavailable offline. Continue as Guest to learn offline.');
  }

  const endpoint =
    params.mode === 'signin'
      ? `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`
      : `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`;

  const payload =
    params.mode === 'anonymous'
      ? { returnSecureToken: true }
      : {
          email: (params.email ?? '').trim(),
          password: params.password ?? '',
          returnSecureToken: true,
        };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as {
    localId?: string;
    email?: string;
    idToken?: string;
    refreshToken?: string;
    expiresIn?: string;
    error?: { message?: string };
  };

  if (!res.ok || !data.idToken || !data.localId) {
    throw new Error(mapAuthError(data.error?.message));
  }

  const ttlMs = (Number(data.expiresIn) || 3600) * 1000;
  const cleanDisplayName = params.displayName?.trim();
  if (params.mode === 'signup' && cleanDisplayName) {
    void fetch(`https://identitytoolkit.googleapis.com/v1/accounts:update?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        idToken: data.idToken,
        displayName: cleanDisplayName.slice(0, 40),
        returnSecureToken: false,
      }),
    }).catch(() => {});
  }

  return {
    uid: data.localId,
    email: data.email ?? null,
    displayName: cleanDisplayName ?? null,
    isAnonymous: params.mode === 'anonymous',
    idToken: data.idToken,
    refreshToken: data.refreshToken ?? '',
    expiresAt: Date.now() + ttlMs,
    edgeUrl,
    firebaseApiKey: apiKey,
    lastSyncedAt: 0,
  };
};

export const sendPasswordResetEmail = async (email: string): Promise<void> => {
  const apiKey = DEFAULT_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('Cloud password reset is unavailable offline.');
  }
  const cleanEmail = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Enter a valid email address first.');
  }
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestType: 'PASSWORD_RESET',
        email: cleanEmail,
      }),
    }
  );
  const data = (await res.json()) as { email?: string; error?: { message?: string } };
  if (!res.ok) {
    throw new Error(mapAuthError(data.error?.message));
  }
};

export const signInWithGoogleIdToken = async (
  googleIdToken: string
): Promise<CloudSession> => {
  const apiKey = DEFAULT_FIREBASE_API_KEY;
  const edgeUrl = normalizeEdgeUrl(DEFAULT_EDGE_URL);
  if (!apiKey) {
    throw new Error('Cloud sign-in is unavailable offline.');
  }
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        postBody: `id_token=${encodeURIComponent(googleIdToken)}&providerId=google.com`,
        requestUri: 'https://learn-english-online-c409f.firebaseapp.com',
        returnSecureToken: true,
      }),
    }
  );
  const data = (await res.json()) as {
    localId?: string;
    email?: string;
    displayName?: string;
    fullName?: string;
    idToken?: string;
    refreshToken?: string;
    expiresIn?: string;
    error?: { message?: string };
  };
  if (!res.ok || !data.idToken || !data.localId) {
    throw new Error(mapAuthError(data.error?.message));
  }
  const ttlMs = (Number(data.expiresIn) || 3600) * 1000;
  return {
    uid: data.localId,
    email: data.email ?? null,
    displayName: data.displayName || data.fullName || null,
    isAnonymous: false,
    idToken: data.idToken,
    refreshToken: data.refreshToken ?? '',
    expiresAt: Date.now() + ttlMs,
    edgeUrl,
    firebaseApiKey: apiKey,
    lastSyncedAt: 0,
  };
};

export const ensureFreshSession = async (session: CloudSession): Promise<CloudSession> => {
  if (Date.now() < session.expiresAt - 60_000) {
    return session;
  }
  const apiKey = session.firebaseApiKey || DEFAULT_FIREBASE_API_KEY;
  if (!apiKey || !session.refreshToken) {
    return session;
  }
  const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(session.refreshToken)}`,
  });
  if (!res.ok) return session;
  const data = (await res.json()) as {
    id_token?: string;
    refresh_token?: string;
    expires_in?: string;
  };
  if (!data.id_token) return session;
  const next: CloudSession = {
    ...session,
    idToken: data.id_token,
    refreshToken: data.refresh_token ?? session.refreshToken,
    expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000,
  };
  await saveCloudSession(next);
  return next;
};

const edgeFetch = async <T>(
  session: CloudSession,
  path: string,
  init?: RequestInit
): Promise<{ data: T; session: CloudSession }> => {
  const base = normalizeEdgeUrl(session.edgeUrl);
  if (!base) {
    throw new Error('Cloudflare Worker URL is empty.');
  }
  const fresh = await ensureFreshSession(session);
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${fresh.idToken}`,
      ...(init?.headers ?? {}),
    },
  });
  const text = await res.text();
  const parsed = text ? (JSON.parse(text) as T & { error?: string }) : ({} as T & { error?: string });
  if (!res.ok) {
    throw new Error(parsed.error || `Edge API returned ${res.status}`);
  }
  return { data: parsed, session: fresh };
};

const rowToPeer = (
  row: RawLearnerRow,
  relation: PeerProfile['relation']
): PeerProfile => ({
  id: row.id,
  displayName: row.display_name || row.handle,
  handle: row.handle,
  avatarId: safeAvatar(row.avatar_id),
  unitCode: row.unit_code || '01',
  focus: `Cloud learner · Level ${row.level ?? 1}`,
  xp: row.xp ?? 120,
  relation,
  isCloud: true,
});

export interface CloudSyncResult {
  session: CloudSession;
  remotePeers: PeerProfile[];
  directoryPeers: PeerProfile[];
  leaderboard: Array<{ id: string; name: string; avatarId: AvatarId; xp: number }>;
  newMessages: ChatMsg[];
  syncedAt: number;
}

export const syncCloudAll = async (
  rawSession: CloudSession,
  profile: MyProfile,
  completedCodes: string[]
): Promise<CloudSyncResult> => {
  const highestCode = completedCodes[completedCodes.length - 1] ?? '01';
  const upserted = await edgeFetch<{ ok: boolean; handle?: string }>(
    rawSession,
    '/profiles/upsert',
    {
      method: 'POST',
      body: JSON.stringify({
        handle: profile.handle,
        displayName: profile.displayName,
        avatarId: profile.avatarId,
        level: 1,
        unitCode: highestCode,
        dailyGoal: profile.dailyGoal,
        xp: profile.xp ?? Math.max(120, completedCodes.length * 50),
        streakDays: profile.streakDays ?? 1,
        progressMask: completedCodes.join(','),
      }),
    }
  );

  const session = upserted.session;
  const base = normalizeEdgeUrl(session.edgeUrl);

  const [friendsRes, lbRes, dirRes, pullRes] = await Promise.all([
    edgeFetch<{
      friends: RawLearnerRow[];
      incoming: RawLearnerRow[];
      outgoing: RawLearnerRow[];
    }>(session, '/friends/list'),
    fetch(`${base}/leaderboard`).then((r) => r.json() as Promise<{ items?: RawLearnerRow[] }>),
    fetch(`${base}/profiles/search?q=`).then((r) => r.json() as Promise<{ items?: RawLearnerRow[] }>),
    edgeFetch<{ messages: RawMessageRow[] }>(
      session,
      `/chat/pull?since=${session.lastSyncedAt || 0}`
    ),
  ]);

  const remotePeers: PeerProfile[] = [
    ...(friendsRes.data.friends ?? []).map((r) => rowToPeer(r, 'friend')),
    ...(friendsRes.data.incoming ?? []).map((r) => rowToPeer(r, 'incoming')),
    ...(friendsRes.data.outgoing ?? []).map((r) => rowToPeer(r, 'outgoing')),
  ];

  const knownIds = new Set([session.uid, ...remotePeers.map((p) => p.id)]);
  const directoryPeers: PeerProfile[] = (dirRes.items ?? [])
    .filter((r) => !knownIds.has(r.id))
    .map((r) => rowToPeer(r, 'suggested'));

  const leaderboard = (lbRes.items ?? []).map((r) => ({
    id: r.id,
    name: r.display_name || r.handle,
    avatarId: safeAvatar(r.avatar_id),
    xp: r.xp ?? 120,
  }));

  let maxTime = session.lastSyncedAt || 0;
  const newMessages: ChatMsg[] = (pullRes.data.messages ?? []).map((m) => {
    const mine = m.sender_id === session.uid;
    if (m.created_at > maxTime) maxTime = m.created_at;
    return {
      id: m.id,
      peerId: mine ? m.recipient_id : m.sender_id,
      sender: mine ? 'me' : 'peer',
      body: m.body,
      createdAt: m.created_at,
    };
  });

  const updatedSession: CloudSession = {
    ...pullRes.session,
    lastSyncedAt: maxTime,
  };
  await saveCloudSession(updatedSession);

  return {
    session: updatedSession,
    remotePeers,
    directoryPeers,
    leaderboard,
    newMessages,
    syncedAt: Date.now(),
  };
};

/** Lightweight delta pull used by live chat polling (no unnecessary DB writes). */
export const pullCloudDeltaOnly = async (
  rawSession: CloudSession
): Promise<{
  session: CloudSession;
  remotePeers: PeerProfile[];
  newMessages: ChatMsg[];
}> => {
  const [friendsRes, pullRes] = await Promise.all([
    edgeFetch<{
      friends: RawLearnerRow[];
      incoming: RawLearnerRow[];
      outgoing: RawLearnerRow[];
    }>(rawSession, '/friends/list'),
    edgeFetch<{ messages: RawMessageRow[] }>(
      rawSession,
      `/chat/pull?since=${rawSession.lastSyncedAt || 0}`
    ),
  ]);

  const remotePeers: PeerProfile[] = [
    ...(friendsRes.data.friends ?? []).map((r) => rowToPeer(r, 'friend')),
    ...(friendsRes.data.incoming ?? []).map((r) => rowToPeer(r, 'incoming')),
    ...(friendsRes.data.outgoing ?? []).map((r) => rowToPeer(r, 'outgoing')),
  ];

  let maxTime = pullRes.session.lastSyncedAt || 0;
  const newMessages: ChatMsg[] = (pullRes.data.messages ?? []).map((m) => {
    const mine = m.sender_id === pullRes.session.uid;
    if (m.created_at > maxTime) maxTime = m.created_at;
    return {
      id: m.id,
      peerId: mine ? m.recipient_id : m.sender_id,
      sender: mine ? 'me' : 'peer',
      body: m.body,
      createdAt: m.created_at,
    };
  });

  const updatedSession: CloudSession = {
    ...pullRes.session,
    lastSyncedAt: maxTime,
  };
  await saveCloudSession(updatedSession);
  return { session: updatedSession, remotePeers, newMessages };
};

export const searchCloudDirectory = async (
  edgeUrl: string,
  query: string,
  myUid?: string
): Promise<PeerProfile[]> => {
  const base = normalizeEdgeUrl(edgeUrl);
  if (!base) return [];
  const res = await fetch(`${base}/profiles/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) return [];
  const data = (await res.json()) as { items?: RawLearnerRow[] };
  return (data.items ?? [])
    .filter((r) => r.id !== myUid)
    .map((r) => rowToPeer(r, 'suggested'));
};

export const sendCloudFriendAction = async (
  session: CloudSession,
  action: 'request' | 'accept' | 'decline',
  peerId: string
): Promise<CloudSession> => {
  if (action === 'request') {
    const out = await edgeFetch(session, '/friends/request', {
      method: 'POST',
      body: JSON.stringify({ toId: peerId }),
    });
    return out.session;
  }
  const out = await edgeFetch(session, '/friends/respond', {
    method: 'POST',
    body: JSON.stringify({ fromId: peerId, accept: action === 'accept' }),
  });
  return out.session;
};

export const sendCloudChat = async (
  session: CloudSession,
  msgId: string,
  recipientId: string,
  body: string
): Promise<{ session: CloudSession; createdAt: number }> => {
  const out = await edgeFetch<{ ok: boolean; createdAt: number }>(session, '/chat/send', {
    method: 'POST',
    body: JSON.stringify({ id: msgId, recipientId, body }),
  });
  return { session: out.session, createdAt: out.data.createdAt };
};
