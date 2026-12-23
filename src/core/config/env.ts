export type BackendMode = 'local' | 'firebase-spring';

export interface AppEnv {
  mode: BackendMode;
  springApiBaseUrl: string;
  cdnBaseUrl: string;
  springTimeoutMs: number;
  firebase: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
  };
  features: {
    offlineCache: boolean;
    speechSynthesis: boolean;
    haptics: boolean;
  };
}

export const ENV: AppEnv = {
  mode: (import.meta.env.VITE_BACKEND_MODE as BackendMode) || 'local',
  springApiBaseUrl: import.meta.env.VITE_SPRING_API_URL || '',
  cdnBaseUrl: import.meta.env.VITE_CDN_BASE_URL || '',
  // Render free tier cold starts can take up to ~45s; callers decide when to ping/wake
  springTimeoutMs: 12000,
  firebase: {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  },
  features: {
    offlineCache: true,
    speechSynthesis: true,
    haptics: true,
  },
};
