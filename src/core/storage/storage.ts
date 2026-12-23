export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/** Default zero-cost browser/WebView storage; swap for Capacitor Preferences or MMKV later. */
export const createLocalStorageAdapter = (): StorageAdapter => ({
  getItem(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // ignore quota/private-mode errors
    }
  },
  removeItem(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore storage errors
    }
  },
});
