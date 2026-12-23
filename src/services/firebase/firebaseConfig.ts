import { ENV } from '../../core/config/env';

/**
 * Firebase Spark (free) tier config check.
 * Actual `firebase` SDK packages will be lazy-loaded in Step 4 (Profiles & Chat)
 * so Step 1–3 keep minimal bundle size and instant cold launch.
 *
 * Planned division of responsibility:
 * - Firebase Auth: sign-up / login (email, Google)
 * - Firestore: realtime 1-on-1 chat threads, presence, cached learner cards
 * - Spring Boot (Render): protected validation, friend graph rules, progress sync, rate limits
 */
export const isFirebaseConfigured = (): boolean =>
  Boolean(ENV.firebase.apiKey && ENV.firebase.projectId && ENV.firebase.appId);
