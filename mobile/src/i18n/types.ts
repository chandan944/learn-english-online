export type SourceLanguage = 'en' | 'hi' | 'de';

export interface LanguageTrackMeta {
  code: SourceLanguage;
  badge: string;
  nativeTitle: string;
  englishTitle: string;
  subtitle: string;
  bcp47: 'en-US' | 'hi-IN' | 'de-DE';
  accent: string;
  soft: string;
  sampleTarget: string;
  sampleNative: string;
}

export interface LocalizedVocabGloss {
  native: string;
  translit?: string;
  hint: string;
  bridge?: string;
}

export interface LocalizedChapterText {
  title: string;
  shortTitle: string;
  summary: string;
}

export interface UnitBridgeInfo {
  title: string;
  rule: string;
  exampleEn: string;
  exampleNative: string;
}

export interface LocalizedUnitText {
  title: string;
  subtitle: string;
  skill?: string;
  chatPrompt: string;
  bridge: UnitBridgeInfo;
}

export const LANGUAGE_TRACKS: Record<SourceLanguage, LanguageTrackMeta> = {
  en: {
    code: 'en',
    badge: 'EN',
    nativeTitle: 'English (Direct)',
    englishTitle: 'English Immersion',
    subtitle: 'Learn directly in simple English with visuals and audio.',
    bcp47: 'en-US',
    accent: '#0F766E',
    soft: '#E7F4F2',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: 'Clear pictures and natural speech.',
  },
  hi: {
    code: 'hi',
    badge: 'HI -> EN',
    nativeTitle: 'हिन्दी -> English',
    englishTitle: 'Hindi to English',
    subtitle: 'हिन्दी अर्थ, उच्चारण और आसान ग्रामर टिप्स के साथ सीखें।',
    bcp47: 'hi-IN',
    accent: '#C2410C',
    soft: '#FCF0E9',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: 'सुप्रभात! सीखने के लिए तैयार।',
  },
  de: {
    code: 'de',
    badge: 'DE -> EN',
    nativeTitle: 'Deutsch -> English',
    englishTitle: 'German to English',
    subtitle: 'Mit deutschen Erklärungen, Artikeln und Alltagstipps.',
    bcp47: 'de-DE',
    accent: '#4338CA',
    soft: '#E0E7FF',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: 'Guten Morgen! Bereit zum Lernen.',
  },
};
