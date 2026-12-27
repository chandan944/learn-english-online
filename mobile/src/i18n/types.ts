export type SourceLanguage = 'en' | 'hi' | 'de' | 'zh' | 'es' | 'ar' | 'fr';

export type BilingualSourceLanguage = Exclude<SourceLanguage, 'en'>;

export const ALL_SOURCE_LANGUAGES: SourceLanguage[] = [
  'zh',
  'hi',
  'es',
  'ar',
  'fr',
  'de',
  'en',
];

export interface LanguageTrackMeta {
  code: SourceLanguage;
  badge: string;
  shortLabel: string;
  nativeTitle: string;
  englishTitle: string;
  subtitle: string;
  bcp47: 'en-US' | 'hi-IN' | 'de-DE' | 'zh-CN' | 'es-ES' | 'ar-SA' | 'fr-FR';
  accent: string;
  soft: string;
  sampleTarget: string;
  sampleNative: string;
  supportsTranslit?: boolean;
  isRtl?: boolean;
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
  zh: {
    code: 'zh',
    badge: 'ZH -> EN',
    shortLabel: '中文 (普通话)',
    nativeTitle: '中文 -> English',
    englishTitle: 'Mandarin to English',
    subtitle: '搭配简体中文释义、拼音辅助与实用语法对照轻松学英语。',
    bcp47: 'zh-CN',
    accent: '#B91C1C',
    soft: '#FEE2E2',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: '早上好！准备好开始学习了。',
    supportsTranslit: true,
  },
  hi: {
    code: 'hi',
    badge: 'HI -> EN',
    shortLabel: 'हिन्दी',
    nativeTitle: 'हिन्दी -> English',
    englishTitle: 'Hindi to English',
    subtitle: 'हिन्दी अर्थ, उच्चारण और आसान ग्रामर टिप्स के साथ सीखें।',
    bcp47: 'hi-IN',
    accent: '#C2410C',
    soft: '#FCF0E9',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: 'सुप्रभात! सीखने के लिए तैयार।',
    supportsTranslit: true,
  },
  es: {
    code: 'es',
    badge: 'ES -> EN',
    shortLabel: 'Español',
    nativeTitle: 'Español -> English',
    englishTitle: 'Spanish to English',
    subtitle: 'Aprende inglés con explicaciones claras, falsos amigos y ejemplos.',
    bcp47: 'es-ES',
    accent: '#0369A1',
    soft: '#E0F2FE',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: '¡Buenos días! Listo para aprender.',
  },
  ar: {
    code: 'ar',
    badge: 'AR -> EN',
    shortLabel: 'العربية',
    nativeTitle: 'العربية -> English',
    englishTitle: 'Arabic to English',
    subtitle: 'تعلّم الإنجليزية بوضوح مع معانٍ عربية وشروحات قواعد مبسطة.',
    bcp47: 'ar-SA',
    accent: '#047857',
    soft: '#D1FAE5',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: 'صباح الخير! مستعد للتعلم.',
    supportsTranslit: true,
    isRtl: true,
  },
  fr: {
    code: 'fr',
    badge: 'FR -> EN',
    shortLabel: 'Français',
    nativeTitle: 'Français -> English',
    englishTitle: 'French to English',
    subtitle: 'Maîtrisez l’anglais grâce aux explications en français et astuces.',
    bcp47: 'fr-FR',
    accent: '#6D28D9',
    soft: '#EDE9FE',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: 'Bonjour ! Prêt à apprendre.',
  },
  de: {
    code: 'de',
    badge: 'DE -> EN',
    shortLabel: 'Deutsch',
    nativeTitle: 'Deutsch -> English',
    englishTitle: 'German to English',
    subtitle: 'Mit deutschen Erklärungen, Artikeln und Alltagstipps.',
    bcp47: 'de-DE',
    accent: '#4338CA',
    soft: '#E0E7FF',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: 'Guten Morgen! Bereit zum Lernen.',
  },
  en: {
    code: 'en',
    badge: 'EN',
    shortLabel: 'English',
    nativeTitle: 'English (Direct)',
    englishTitle: 'English Immersion',
    subtitle: 'Learn directly in simple English with visuals and audio.',
    bcp47: 'en-US',
    accent: '#0F766E',
    soft: '#E7F4F2',
    sampleTarget: 'Good morning! Ready to learn.',
    sampleNative: 'Clear pictures and natural speech.',
  },
};
