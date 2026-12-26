import * as AuthSession from 'expo-auth-session';
import Constants from 'expo-constants';
import * as Crypto from 'expo-crypto';
import * as WebBrowser from 'expo-web-browser';
import { Platform, TurboModuleRegistry } from 'react-native';
import { DEFAULT_EDGE_URL, DEFAULT_GOOGLE_CLIENT_ID, normalizeEdgeUrl } from './cloudSync';

WebBrowser.maybeCompleteAuthSession();

export type GoogleOAuthResult =
  | { cancelled: true }
  | { cancelled: false; idToken: string; suggestedName?: string | null };

interface NativeGoogleSigninModule {
  GoogleSignin: {
    configure: (opts: { webClientId?: string; offlineAccess?: boolean }) => void;
    hasPlayServices: (opts?: { showPlayServicesUpdateDialog?: boolean }) => Promise<boolean>;
    signIn: () => Promise<{
      type?: 'success' | 'cancelled';
      data?: {
        idToken?: string | null;
        user?: { name?: string | null; email?: string | null };
      };
      idToken?: string | null;
      user?: { name?: string | null; email?: string | null };
    }>;
  };
  statusCodes?: {
    SIGN_IN_CANCELLED?: string;
    IN_PROGRESS?: string;
    PLAY_SERVICES_NOT_AVAILABLE?: string;
  };
}

function bytesToB64Url(bytes: Uint8Array): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += chars[b0 >> 2];
    out += chars[((b0 & 3) << 4) | (b1 >> 4)];
    if (i + 1 < bytes.length) out += chars[((b1 & 15) << 2) | (b2 >> 6)];
    if (i + 2 < bytes.length) out += chars[b2 & 63];
  }
  return out;
}

function encodeB64UrlJson(obj: unknown): string {
  const str = JSON.stringify(obj);
  const bytes = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i += 1) {
    bytes[i] = str.charCodeAt(i) & 0xff;
  }
  return bytesToB64Url(bytes);
}

function decodeJwtPayload(jwt: string): { nonce?: string; name?: string } | null {
  try {
    const parts = jwt.split('.');
    if (parts.length !== 3) return null;
    const norm = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const pad = norm.length % 4 === 0 ? '' : '='.repeat(4 - (norm.length % 4));
    const b64 = norm + pad;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let bin = '';
    for (let i = 0; i < b64.length; i += 4) {
      const a = chars.indexOf(b64[i]);
      const b = chars.indexOf(b64[i + 1]);
      const c = chars.indexOf(b64[i + 2]);
      const d = chars.indexOf(b64[i + 3]);
      if (a < 0 || b < 0) return null;
      bin += String.fromCharCode((a << 2) | (b >> 4));
      if (c >= 0) bin += String.fromCharCode(((b & 15) << 4) | (c >> 2));
      if (d >= 0) bin += String.fromCharCode(((c & 3) << 6) | d);
    }
    const decoded = decodeURIComponent(
      Array.from(bin)
        .map((ch) => `%${ch.charCodeAt(0).toString(16).padStart(2, '0')}`)
        .join('')
    );
    return JSON.parse(decoded) as { nonce?: string; name?: string };
  } catch {
    return null;
  }
}

function parseParamsFromCallbackUrl(url: string): Record<string, string> {
  const out: Record<string, string> = {};
  const qIdx = url.indexOf('?');
  const hIdx = url.indexOf('#');
  const query = qIdx >= 0 ? url.slice(qIdx + 1, hIdx >= 0 && hIdx > qIdx ? hIdx : undefined) : '';
  const hash = hIdx >= 0 ? url.slice(hIdx + 1) : '';
  for (const segment of [query, hash]) {
    if (!segment) continue;
    for (const pair of segment.split('&')) {
      const eq = pair.indexOf('=');
      if (eq <= 0) continue;
      const k = decodeURIComponent(pair.slice(0, eq));
      const v = decodeURIComponent(pair.slice(eq + 1).replace(/\+/g, ' '));
      out[k] = v;
    }
  }
  return out;
}

function loadNativeGoogleModule(): NativeGoogleSigninModule | null {
  if (Platform.OS === 'web' || Constants.expoGoConfig) return null;
  if (!TurboModuleRegistry.get('RNGoogleSignin')) return null;
  try {
    // Loaded dynamically only inside native builds with RNGoogleSignin linked so Expo Go never fails at import time.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('@react-native-google-signin/google-signin') as NativeGoogleSigninModule;
  } catch {
    return null;
  }
}

/**
 * Authenticates with Google using native Google Sign-In in Android/iOS builds,
 * or browser OAuth2 via our Worker callback bridge in Expo Go / Web.
 */
export async function runGoogleSignInFlow(): Promise<GoogleOAuthResult> {
  const clientId = DEFAULT_GOOGLE_CLIENT_ID.trim();
  if (!clientId) {
    throw new Error('Google Sign-In Client ID is missing.');
  }

  const nativeMod = loadNativeGoogleModule();
  if (nativeMod) {
    const { GoogleSignin, statusCodes } = nativeMod;
    GoogleSignin.configure({ webClientId: clientId, offlineAccess: false });
    if (Platform.OS === 'android') {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    }
    try {
      const res = await GoogleSignin.signIn();
      if (res.type === 'cancelled') {
        return { cancelled: true };
      }
      const idToken = res.data?.idToken ?? res.idToken;
      const suggestedName = res.data?.user?.name ?? res.user?.name ?? null;
      if (!idToken) {
        throw new Error('Google Sign-In did not return an ID token. Check Web Client ID in google-services.json.');
      }
      return { cancelled: false, idToken, suggestedName };
    } catch (err) {
      const e = err as { code?: string; message?: string };
      if (statusCodes?.SIGN_IN_CANCELLED && e.code === statusCodes.SIGN_IN_CANCELLED) {
        return { cancelled: true };
      }
      if (e.code === '10' || /DEVELOPER_ERROR/i.test(e.message ?? '')) {
        throw new Error(
          'Google Sign-In SHA-1 fingerprint for this Android build is not added in Firebase Console yet.'
        );
      }
      throw new Error(e.message || 'Native Google Sign-In failed.');
    }
  }

  // Browser OAuth fallback for Expo Go & Web using stateless Worker HTTPS callback
  const edgeBase = normalizeEdgeUrl(DEFAULT_EDGE_URL);
  if (!edgeBase) {
    throw new Error(
      'Google Sign-In in Expo Go needs EXPO_PUBLIC_EDGE_URL configured, or install a native APK build.'
    );
  }

  const appReturnUri = AuthSession.makeRedirectUri({
    scheme: 'learnenglishonline',
    path: 'auth',
  });
  const redirectUri = `${edgeBase}/auth/google/callback`;
  const nonceBytes = await Crypto.getRandomBytesAsync(16);
  const csrfBytes = await Crypto.getRandomBytesAsync(12);
  const nonce = bytesToB64Url(nonceBytes);
  const csrf = bytesToB64Url(csrfBytes);
  const state = encodeB64UrlJson({ r: appReturnUri, c: csrf });

  const authUrl =
    'https://accounts.google.com/o/oauth2/v2/auth' +
    `?client_id=${encodeURIComponent(clientId)}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    '&response_type=id_token' +
    `&scope=${encodeURIComponent('openid email profile')}` +
    `&nonce=${encodeURIComponent(nonce)}` +
    `&state=${encodeURIComponent(state)}` +
    '&prompt=select_account';

  const result = await WebBrowser.openAuthSessionAsync(authUrl, appReturnUri);
  if (result.type === 'cancel' || result.type === 'dismiss') {
    return { cancelled: true };
  }
  if (result.type !== 'success' || !result.url) {
    throw new Error(
      `Google browser sign-in could not return to ${appReturnUri}. Make sure ${redirectUri} is in Google Cloud Console Authorized redirect URIs (or test via native APK).`
    );
  }

  const params = parseParamsFromCallbackUrl(result.url);
  if (params.state && params.state !== state) {
    throw new Error('Google Sign-In state verification failed. Please retry.');
  }
  if (params.error) {
    if (params.error === 'access_denied') {
      return { cancelled: true };
    }
    throw new Error(`Google OAuth error: ${params.error_description || params.error}`);
  }

  const idToken = params.id_token;
  if (!idToken) {
    throw new Error('Google Sign-In completed without returning an ID token.');
  }
  const claims = decodeJwtPayload(idToken);
  if (!claims || claims.nonce !== nonce) {
    throw new Error('Google Sign-In security nonce check failed. Please retry.');
  }

  return { cancelled: false, idToken, suggestedName: claims.name ?? null };
}
