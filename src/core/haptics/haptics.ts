export type HapticStyle = 'light' | 'medium' | 'success';

export interface HapticsAdapter {
  trigger(style?: HapticStyle): void;
}

/** Lightweight haptic feedback adapter; swap for Capacitor Haptics / Expo Haptics later. */
export const createWebHapticsAdapter = (): HapticsAdapter => ({
  trigger(style = 'light') {
    if (typeof navigator === 'undefined' || !('vibrate' in navigator)) return;
    try {
      const pattern = style === 'success' ? [10, 40, 14] : style === 'medium' ? 14 : 8;
      navigator.vibrate(pattern);
    } catch {
      // ignore unsupported vibration errors
    }
  },
});
