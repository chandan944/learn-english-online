import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';

let cachedVoiceId: string | undefined;
let cachedVoiceLabel = 'Natural Auto';
let cachedEnglishVoices: Speech.Voice[] = [];
let manualVoiceIdx = -1;
let speakTimer: ReturnType<typeof setTimeout> | null = null;
let lastSpeakAt = 0;
let sharedAudioCtx: AudioContextLike | null = null;

function scoreVoice(v: Speech.Voice): number {
  const lang = (v.language || '').toLowerCase();
  if (!lang.startsWith('en')) return -999;

  const id = `${v.name || ''} ${v.identifier || ''}`.toLowerCase();
  let score = 0;

  if (v.quality === Speech.VoiceQuality.Enhanced) score += 120;
  if (/natural|neural|online|wavenet|studio/.test(id)) score += 110;
  if (/jenny|aria|guy|samantha|ava|zoe|allison|nicky|serena|daniel/.test(id)) score += 85;
  if (/google us english|google uk english/.test(id)) score += 90;
  if (/network|en-us-x-tpf|en-us-x-iob|en-us-x-iol|en-gb-x-gba/.test(id)) score += 75;
  if (lang === 'en-us' || lang === 'en_us') score += 25;
  else if (lang === 'en-gb' || lang === 'en_gb') score += 20;
  if (/compact|espeak|festival|eloquence|pico/.test(id)) score -= 90;

  return score;
}

export async function refreshEnglishVoices(): Promise<Speech.Voice[]> {
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    const ranked = voices
      .filter((v) => (v.language || '').toLowerCase().startsWith('en'))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a));

    cachedEnglishVoices = ranked;
    if (ranked.length > 0 && manualVoiceIdx < 0) {
      cachedVoiceId = ranked[0].identifier;
      cachedVoiceLabel = ranked[0].name || ranked[0].identifier;
    }
    return ranked;
  } catch {
    return [];
  }
}

export async function cyclePreferredVoice(): Promise<string> {
  if (cachedEnglishVoices.length === 0) {
    await refreshEnglishVoices();
  }
  if (cachedEnglishVoices.length === 0) {
    return 'Device Default';
  }
  manualVoiceIdx = (manualVoiceIdx + 1) % Math.min(8, cachedEnglishVoices.length);
  const picked = cachedEnglishVoices[manualVoiceIdx];
  cachedVoiceId = picked.identifier;
  cachedVoiceLabel = picked.name || picked.identifier;
  return cachedVoiceLabel;
}

export function getSelectedVoiceLabel(): string {
  return cachedVoiceLabel;
}

// Warm initialization at startup (plus web async voiceschanged hook)
void refreshEnglishVoices();
try {
  const g = globalThis as {
    window?: { speechSynthesis?: { addEventListener?: (e: string, cb: () => void) => void } };
  };
  g.window?.speechSynthesis?.addEventListener?.('voiceschanged', () => {
    void refreshEnglishVoices();
  });
} catch {
  // ignore in non-DOM runtime
}

function normalizeSpokenText(raw: string): string {
  return raw
    .replace(/\s*->\s*/g, ', to ')
    .replace(/\s*\/\s*/g, ', or ')
    .replace(/\s*\+\s*/g, ' and ')
    .replace(/\s*=\s*/g, ', equals ')
    .replace(/_/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export const speakText = (
  text: string,
  options?: { rate?: number; pitch?: number; interrupt?: boolean },
): void => {
  const clean = normalizeSpokenText(text);
  if (!clean) return;

  try {
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = null;
    }
    const now = Date.now();
    // Avoid blocking native Speech.stop() calls unless speech was triggered recently
    if (options?.interrupt !== false && now - lastSpeakAt < 2200) {
      void Speech.stop();
    }
    speakTimer = setTimeout(() => {
      try {
        if (!cachedVoiceId) {
          void refreshEnglishVoices();
        }
        lastSpeakAt = Date.now();
        Speech.speak(clean, {
          language: 'en-US',
          voice: cachedVoiceId,
          rate: options?.rate ?? 0.90,
          pitch: options?.pitch ?? 1.04,
        });
      } catch {
        // ignore unavailable TTS engine
      }
    }, 65);
  } catch {
    // ignore unavailable TTS engine
  }
};

function getSharedAudioContext(): AudioContextLike | null {
  try {
    if (sharedAudioCtx) {
      if (sharedAudioCtx.state === 'suspended' && sharedAudioCtx.resume) {
        void sharedAudioCtx.resume();
      }
      return sharedAudioCtx;
    }
    const g = globalThis as {
      window?: {
        AudioContext?: new () => AudioContextLike;
        webkitAudioContext?: new () => AudioContextLike;
      };
    };
    const Ctor = g.window?.AudioContext || g.window?.webkitAudioContext;
    if (!Ctor) return null;
    sharedAudioCtx = new Ctor();
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export const playNoteTone = (freqHz: number): void => {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freqHz, ctx.currentTime);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.34);
  } catch {
    // safe no-op where Web Audio API is absent
  }
};

export const playSuccessChime = (): void => {
  const notes = [523.25, 659.25, 783.99];
  notes.forEach((freq, i) => {
    setTimeout(() => playNoteTone(freq), i * 75);
  });
};

export const playGentleBoop = (): void => {
  playNoteTone(196);
};

interface AudioContextLike {
  state?: string;
  resume?: () => Promise<void>;
  currentTime: number;
  destination: unknown;
  createOscillator: () => {
    type: string;
    frequency: { setValueAtTime: (f: number, t: number) => void };
    connect: (dest: unknown) => void;
    start: () => void;
    stop: (t: number) => void;
  };
  createGain: () => {
    gain: {
      setValueAtTime: (v: number, t: number) => void;
      exponentialRampToValueAtTime: (v: number, t: number) => void;
    };
    connect: (dest: unknown) => void;
  };
}

export const tapHaptic = (style: 'light' | 'success' = 'light'): void => {
  try {
    if (style === 'success') {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  } catch {
    // ignore on devices/simulators without haptics
  }
};

export const loadJson = async <T>(key: string, fallback: T): Promise<T> => {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const saveJson = async (key: string, value: unknown): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
};
