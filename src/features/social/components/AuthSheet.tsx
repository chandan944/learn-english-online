import React, { useState } from 'react';
import { BottomSheet } from '../../../design-system/primitives/BottomSheet';
import { firebaseAuthService, type AuthSessionUser } from '../../../services/firebase/firebaseAuth';

interface AuthSheetProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: (user: AuthSessionUser) => void;
}

export const AuthSheet: React.FC<AuthSheetProps> = ({
  open,
  onClose,
  onAuthenticated,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user =
        mode === 'signup'
          ? await firebaseAuthService.signUpEmail(email, password, name)
          : await firebaseAuthService.signInEmail(email, password);
      onAuthenticated(user);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      const user = await firebaseAuthService.signInGoogle();
      onAuthenticated(user);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      titleId="auth-sheet-title"
      headerLeft={
        <h2 id="auth-sheet-title" className="sheet-title">
          {mode === 'signup' ? 'Create Account' : 'Sign In'}
        </h2>
      }
    >
      <p className="game-stage__instruction" style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
        Free Firebase Spark account — keeps your handle ready for friend sync. Learning works offline even without signing in.
      </p>

      <button
        type="button"
        className="btn btn--secondary btn--block"
        disabled={loading}
        onClick={handleGoogle}
      >
        Continue with Google
      </button>

      <div className="form-divider">or with email</div>

      <form className="form-stack" onSubmit={handleSubmit}>
        {mode === 'signup' && (
          <div className="field">
            <label htmlFor="auth-name">Display name</label>
            <input
              id="auth-name"
              type="text"
              placeholder="e.g. Chandan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="field">
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            placeholder="At least 6 characters"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <div className="form-error">{error}</div>}

        <button
          type="submit"
          className="btn btn--primary btn--block"
          disabled={loading}
        >
          {loading ? 'Please wait...' : mode === 'signup' ? 'Create free account' : 'Sign in'}
        </button>
      </form>

      <button
        type="button"
        className="btn btn--secondary btn--block"
        onClick={() => {
          setError(null);
          setMode((m) => (m === 'signup' ? 'signin' : 'signup'));
        }}
      >
        {mode === 'signup'
          ? 'Already have an account? Sign in'
          : 'New here? Create an account'}
      </button>
    </BottomSheet>
  );
};
