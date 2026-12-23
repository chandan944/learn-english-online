import { ENV } from '../../core/config/env';
import { isFirebaseConfigured } from './firebaseConfig';

export interface AuthSessionUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

const mapAuthError = (err: unknown): string => {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code: unknown }).code)
      : '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email or password does not match.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in window was closed.';
    case 'auth/network-request-failed':
      return 'Network unavailable. You can keep learning offline.';
    case 'auth/operation-not-allowed':
      return 'Enable this sign-in method in Firebase Authentication settings.';
    default:
      return 'Could not complete sign-in right now. Try again shortly.';
  }
};

/**
 * Dynamically imports Firebase App + Auth ONLY when the user taps Sign In.
 * Keeps initial app launch bundle at 0 extra Firebase bytes.
 */
const loadAuth = async () => {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase Web config is missing in .env.local.');
  }
  const [{ initializeApp, getApps, getApp }, authMod] = await Promise.all([
    import('firebase/app'),
    import('firebase/auth'),
  ]);
  const app = getApps().length > 0 ? getApp() : initializeApp(ENV.firebase);
  const auth = authMod.getAuth(app);
  return { auth, authMod };
};

const toSession = (user: {
  uid: string;
  email: string | null;
  displayName: string | null;
}): AuthSessionUser => ({
  uid: user.uid,
  email: user.email,
  displayName: user.displayName,
});

export const firebaseAuthService = {
  isAvailable: () => isFirebaseConfigured(),

  async signUpEmail(email: string, password: string, displayName: string): Promise<AuthSessionUser> {
    try {
      const { auth, authMod } = await loadAuth();
      const cred = await authMod.createUserWithEmailAndPassword(auth, email.trim(), password);
      if (displayName.trim()) {
        await authMod.updateProfile(cred.user, { displayName: displayName.trim() });
      }
      return toSession(cred.user);
    } catch (err) {
      throw new Error(mapAuthError(err));
    }
  },

  async signInEmail(email: string, password: string): Promise<AuthSessionUser> {
    try {
      const { auth, authMod } = await loadAuth();
      const cred = await authMod.signInWithEmailAndPassword(auth, email.trim(), password);
      return toSession(cred.user);
    } catch (err) {
      throw new Error(mapAuthError(err));
    }
  },

  async signInGoogle(): Promise<AuthSessionUser> {
    try {
      const { auth, authMod } = await loadAuth();
      const provider = new authMod.GoogleAuthProvider();
      const cred = await authMod.signInWithPopup(auth, provider);
      return toSession(cred.user);
    } catch (err) {
      throw new Error(mapAuthError(err));
    }
  },

  async signOut(): Promise<void> {
    if (!isFirebaseConfigured()) return;
    const { auth, authMod } = await loadAuth();
    await authMod.signOut(auth);
  },

  async getIdToken(): Promise<string | null> {
    if (!isFirebaseConfigured()) return null;
    const { auth } = await loadAuth();
    return auth.currentUser ? auth.currentUser.getIdToken() : null;
  },
};
