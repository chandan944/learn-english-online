import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

const PREFERRED_VOICE_KEY = 'leo.tts.voice.v1';

let cachedVoiceId: string | undefined;
let cachedVoiceLabel = 'Natural HD';
let cachedEnglishVoices: Speech.Voice[] = [];
const cachedLocaleVoices: Record<string, string | undefined> = {};
let manualVoiceIdx = -1;
let isSpeakingNow = false;
let utteranceSeq = 0;
let safetyResetTimer: ReturnType<typeof setTimeout> | null = null;
let sharedAudioCtx: AudioContextLike | null = null;

function isNetworkVoiceId(id: string): boolean {
  return /\bnetwork\b|-network|\bremote\b/.test(id);
}

function isLegacyRoboticVoice(id: string): boolean {
  return /compact|espeak|festival|eloquence|pico|flite|svox|microsoft david|microsoft zira|microsoft mark/.test(id);
}

function scoreVoice(v: Speech.Voice): number {
  const lang = (v.language || '').toLowerCase();
  if (!lang.startsWith('en')) return -999;

  const id = `${v.name || ''} ${v.identifier || ''}`.toLowerCase();
  let score = 0;

  if (isLegacyRoboticVoice(id)) score -= 500;

  if (Platform.OS === 'web') {
    if (/natural|aria|jenny|andrew|emma|guy|sonia|libby|ryan|ava|google us english|google uk english/.test(id)) {
      score += 180;
    }
    const webVoice = v as Speech.WebVoice;
    if (webVoice.localService) score += 15;
  } else {
    // Reject cloud -network voices on native mobile because they stall 1-3s per tap
    if (isNetworkVoiceId(id)) score -= 450;

    if (v.quality === Speech.VoiceQuality.Enhanced) score += 160;
    if (/\blocal\b|-local/.test(id)) score += 120;
    if (/tpf-local|iob-local|sfg-local|iom-local|gba-local|rjs-local/.test(id)) score += 110;
    if (/premium|enhanced|ava|zoe|samantha|allison|nicky|serena|daniel|karen|moira|siri/.test(id)) score += 130;
  }

  if (lang === 'en-us' || lang === 'en_us') score += 35;
  else if (lang === 'en-gb' || lang === 'en_gb') score += 28;
  else if (lang === 'en-au' || lang === 'en_au' || lang === 'en-ca' || lang === 'en_ca') score += 20;

  return score;
}

function formatVoiceLabel(v: Speech.Voice): string {
  const raw = v.name || v.identifier || 'English HD';
  const low = raw.toLowerCase();

  if (low.includes('tpf-local')) return 'US Warm Neural HD';
  if (low.includes('iob-local') || low.includes('iom-local')) return 'US Clear Neural HD';
  if (low.includes('sfg-local') || low.includes('tpd-local') || low.includes('iol-local')) return 'US Friendly HD';
  if (low.includes('en-gb-x-') && low.includes('-local')) return 'UK Natural HD';
  if (low.includes('en-au-x-') && low.includes('-local')) return 'AU Natural HD';
  if (low.includes('en-in-x-') && low.includes('-local')) return 'IN Natural HD';

  const cleaned = raw
    .replace(/^Microsoft\s+/i, '')
    .replace(/\s+Online\s+\(Natural\)\s*-\s*English.*$/i, ' (Natural)')
    .replace(/\s+\(Enhanced\)/i, ' HD')
    .trim();

  return cleaned.length > 24 ? `${cleaned.slice(0, 22)}..` : cleaned;
}

export async function refreshEnglishVoices(): Promise<Speech.Voice[]> {
  try {
    const [voices, savedVoiceId] = await Promise.all([
      Speech.getAvailableVoicesAsync(),
      loadJson<string | null>(PREFERRED_VOICE_KEY, null),
    ]);

    const ranked = voices
      .filter((v) => (v.language || '').toLowerCase().startsWith('en'))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a));

    cachedEnglishVoices = ranked;

    if (ranked.length > 0 && manualVoiceIdx < 0) {
      const savedIdx =
        savedVoiceId
          ? ranked.findIndex(
              (v) =>
                v.identifier === savedVoiceId &&
                (Platform.OS === 'web' || !isNetworkVoiceId(`${v.name} ${v.identifier}`.toLowerCase())),
            )
          : -1;

      const chosen = savedIdx >= 0 ? ranked[savedIdx] : ranked[0];
      cachedVoiceId = chosen.identifier;
      cachedVoiceLabel = formatVoiceLabel(chosen);
      cachedLocaleVoices.en = chosen.identifier;
      if (savedIdx >= 0) manualVoiceIdx = savedIdx;
    }

    for (const prefix of ['hi', 'de', 'zh', 'es', 'ar', 'fr'] as const) {
      const candidates = voices
        .filter((v) => (v.language || '').toLowerCase().startsWith(prefix))
        .sort((a, b) => {
          const idA = `${a.name || ''} ${a.identifier || ''}`.toLowerCase();
          const idB = `${b.name || ''} ${b.identifier || ''}`.toLowerCase();
          const localScore = (v: Speech.Voice, id: string) =>
            (Platform.OS !== 'web' && isNetworkVoiceId(id) ? -400 : 0) +
            (v.quality === Speech.VoiceQuality.Enhanced ? 150 : 0) +
            (/\blocal\b|-local|natural/.test(id) ? 100 : 0);
          return localScore(b, idB) - localScore(a, idA);
        });
      if (candidates.length > 0) {
        cachedLocaleVoices[prefix] = candidates[0].identifier;
      }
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
  const fastVoices =
    Platform.OS === 'web'
      ? cachedEnglishVoices
      : cachedEnglishVoices.filter((v) => !isNetworkVoiceId(`${v.name} ${v.identifier}`.toLowerCase()));
  const pool = fastVoices.length > 0 ? fastVoices : cachedEnglishVoices;

  if (pool.length === 0) {
    return 'Device Default';
  }
  manualVoiceIdx = (manualVoiceIdx + 1) % Math.min(6, pool.length);
  const picked = pool[manualVoiceIdx];
  cachedVoiceId = picked.identifier;
  cachedVoiceLabel = formatVoiceLabel(picked);
  void saveJson(PREFERRED_VOICE_KEY, picked.identifier);
  return cachedVoiceLabel;
}

export function getSelectedVoiceLabel(): string {
  return cachedVoiceLabel;
}

// Pre-warm native Android TextToSpeech binder & voice cache on startup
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

function humanizeSpokenText(raw: string): string {
  return raw
    .replace(/\s*[·•]\s*/g, ', ')
    .replace(/\s*->\s*/g, ', ')
    .replace(/\s*\/\s*/g, ', or ')
    .replace(/\s*\+\s*/g, ' and ')
    .replace(/\s*=\s*/g, ', equals ')
    .replace(/:\s+/g, ', ')
    .replace(/_/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function dispatchUtterance(
  seq: number,
  clean: string,
  options?: {
    lang?: 'en-US' | 'en-GB' | 'hi-IN' | 'de-DE' | 'zh-CN' | 'es-ES' | 'ar-SA' | 'fr-FR';
    rate?: number;
    pitch?: number;
  },
): void {
  if (seq !== utteranceSeq) return;
  if (safetyResetTimer) {
    clearTimeout(safetyResetTimer);
    safetyResetTimer = null;
  }

  isSpeakingNow = true;
  safetyResetTimer = setTimeout(() => {
    if (utteranceSeq === seq) {
      isSpeakingNow = false;
    }
  }, 8500);

  const doneHandler = () => {
    if (utteranceSeq === seq) {
      isSpeakingNow = false;
      if (safetyResetTimer) {
        clearTimeout(safetyResetTimer);
        safetyResetTimer = null;
      }
    }
  };

  const targetLang = options?.lang ?? 'en-US';
  const langPrefix = targetLang.slice(0, 2).toLowerCase();
  const pickedVoice =
    langPrefix === 'en' ? cachedVoiceId : cachedLocaleVoices[langPrefix];

  try {
    Speech.speak(clean, {
      language: targetLang,
      voice: pickedVoice,
      // Native neural pitch (1.0) & conversational rate (0.98) prevent metallic DSP artifacts
      rate: options?.rate ?? 0.98,
      pitch: options?.pitch ?? 1.0,
      onStart: () => {
        if (utteranceSeq === seq) isSpeakingNow = true;
      },
      onDone: doneHandler,
      onStopped: doneHandler,
      onError: doneHandler,
    });
  } catch {
    doneHandler();
  }
}

export const speakText = (
  text: string,
  options?: {
    lang?: 'en-US' | 'en-GB' | 'hi-IN' | 'de-DE' | 'zh-CN' | 'es-ES' | 'ar-SA' | 'fr-FR';
    rate?: number;
    pitch?: number;
    interrupt?: boolean;
  },
): void => {
  const clean = humanizeSpokenText(text);
  if (!clean) return;

  const seq = ++utteranceSeq;
  if (!cachedVoiceId) {
    void refreshEnglishVoices();
  }

  if (options?.interrupt !== false && isSpeakingNow) {
    // Only call Speech.stop() when audio is actually mid-utterance
    Speech.stop()
      .catch(() => {})
      .finally(() => {
        dispatchUtterance(seq, clean, options);
      });
  } else {
    dispatchUtterance(seq, clean, options);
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
