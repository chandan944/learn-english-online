import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_LIBRARY_BASE } from './library.base.zh';
import { ES_LIBRARY_BASE } from './library.base.es';
import { AR_LIBRARY_BASE } from './library.base.ar';
import { FR_LIBRARY_BASE } from './library.base.fr';

export type BookId =
  | 'level-1'
  | 'level-2'
  | 'vocab-builder'
  | 'dictionary'
  | 'everyday-1500'
  | 'grammar-guide'
  | 'level-3'
  | 'level-4';

export type AtlasCategoryFilter =
  | 'All'
  | 'Fruit & Veg'
  | 'Body & Health'
  | 'Weather & Earth'
  | 'Animals'
  | 'Space & Travel'
  | 'Home & Food'
  | 'Clothes & Hobbies'
  | 'Tech & School';

export interface LibraryBaseLocale {
  books: Record<BookId, { title: string; subtitle: string }>;
  atlas: {
    tabs: {
      cardsFmt: (count: number) => string;
      quiz: string;
      drills: string;
      syllabus: string;
    };
    categories: Record<AtlasCategoryFilter, string>;
    ukPrefix: string;
    showMoreFmt: (remaining: number) => string;
    quizHeaderFmt: (round: number, score: number) => string;
    tapPromptFmt: (word: string) => string;
    exactMatch: string;
    streakFmt: (score: number) => string;
    drillsHeading: string;
    drillPrompts: [string, string, string, string, string, string, string, string, string, string];
    modulesPrefix: string;
    unitsCountFmt: (count: number) => string;
    sectionTitles: [
      string, string, string, string, string, string, string,
      string, string, string, string, string, string
    ];
  };
  dictionary: {
    searchPlaceholderFmt: (count: number) => string;
    filters: [string, string, string, string, string, string, string, string];
    ukPrefix: string;
    showMoreFmt: (remaining: number) => string;
  };
}

export const EN_LIBRARY_BASE: LibraryBaseLocale = {
  books: {
    'level-1': { title: 'Book 1 · First Words', subtitle: 'Hello, family, numbers and basics.' },
    'level-2': { title: 'Book 2 · Daily Life', subtitle: 'Feelings, food, travel and past stories.' },
    'vocab-builder': { title: 'Words by Topic', subtitle: '112 picture cards and quick word games.' },
    dictionary: { title: 'Picture Dictionary', subtitle: 'Tap any picture word to hear it aloud.' },
    'everyday-1500': { title: 'Everyday Phrases', subtitle: 'Real talk for cafes, travel and directions.' },
    'grammar-guide': { title: 'Visual Grammar', subtitle: 'Color blocks showing how sentences work.' },
    'level-3': { title: 'Book 3 · Conversations', subtitle: '5 playable stories and easy modal games.' },
    'level-4': { title: 'Book 4 · Fluent Speaking', subtitle: '5 advanced speaking and meeting games.' },
  },
  atlas: {
    tabs: {
      cardsFmt: (count) => `Pictures (${count})`,
      quiz: 'Picture Quiz',
      drills: 'Word Game',
      syllabus: 'All Topics',
    },
    categories: {
      All: 'All',
      'Fruit & Veg': 'Fruit & Veg',
      'Body & Health': 'Body & Health',
      'Weather & Earth': 'Weather & Earth',
      Animals: 'Animals',
      'Space & Travel': 'Space & Travel',
      'Home & Food': 'Home & Food',
      'Clothes & Hobbies': 'Clothes & Hobbies',
      'Tech & School': 'Tech & School',
    },
    ukPrefix: 'UK:',
    showMoreFmt: (remaining) => `Show More (${remaining} more)`,
    quizHeaderFmt: (round, score) => `PICTURE CHALLENGE #${round} · SCORE ${score}`,
    tapPromptFmt: (word) => `Tap the “${word}”`,
    exactMatch: 'Exact match!',
    streakFmt: (score) => `Streak score: ${score} visual hits!`,
    drillsHeading: 'Market & US/UK Vocabulary Drills',
    drillPrompts: [
      'Pick the word that does NOT belong (Fruit vs Meat):',
      'Odd one out (Fruit vs Egg part):',
      'Match UK word for "eggplant":',
      'Match UK word for bagged "chips":',
      'Match UK everyday word for "vacuum":',
      'Match UK clinic word for "bandage":',
      'Match US word for "sweetcorn":',
      'Match UK word for "couch":',
      'Match UK word for "sneakers":',
      'Match UK snack word for "cookie":',
    ],
    modulesPrefix: 'MODULES',
    unitsCountFmt: (count) => `${count} units`,
    sectionTitles: [
      'Getting Started',
      'Home',
      'People',
      'Food and Drink',
      'Work',
      'Travel',
      'The Environment',
      'Animals',
      'Activities',
      'Arts & the Media',
      'Health',
      'Around Town',
      'Science & Tech',
    ],
  },
  dictionary: {
    searchPlaceholderFmt: (count) => `Search ${count} visual words...`,
    filters: ['All', 'Body', 'Food', 'Animals', 'Travel', 'Tech', 'School', 'Weather'],
    ukPrefix: 'UK:',
    showMoreFmt: (remaining) => `Show More (${remaining} remaining)`,
  },
};

export const HI_LIBRARY_BASE: LibraryBaseLocale = {
  books: {
    'level-1': { title: 'पुस्तक 1 · शुरुआती शब्द', subtitle: 'नमस्ते, परिवार, गिनती और बुनियादी अंग्रेज़ी।' },
    'level-2': { title: 'पुस्तक 2 · दैनिक जीवन', subtitle: 'भावनाएँ, भोजन, यात्रा और भूतकाल की कहानियाँ।' },
    'vocab-builder': { title: 'विषयवार शब्दकोश', subtitle: '112 चित्र कार्ड और त्वरित शब्द खेल।' },
    dictionary: { title: 'चित्र शब्दकोश', subtitle: 'स्पष्ट उच्चारण सुनने के लिए किसी भी चित्र पर टैप करें।' },
    'everyday-1500': { title: 'रोज़मर्रा के वाक्यांश', subtitle: 'कैफ़े, यात्रा और दिशाओं की वास्तविक बातचीत।' },
    'grammar-guide': { title: 'दृश्य व्याकरण', subtitle: 'वाक्य रचना समझाने वाले रंगीन ब्लॉक।' },
    'level-3': { title: 'पुस्तक 3 · संवाद', subtitle: '5 खेलने योग्य कहानियाँ और सरल मॉडल खेल।' },
    'level-4': { title: 'पुस्तक 4 · धाराप्रवाह बोलचाल', subtitle: '5 उन्नत संवाद और मीटिंग अभ्यास खेल।' },
  },
  atlas: {
    tabs: {
      cardsFmt: (count) => `चित्र (${count})`,
      quiz: 'चित्र क्विज़',
      drills: 'शब्द खेल',
      syllabus: 'सभी विषय',
    },
    categories: {
      All: 'सभी',
      'Fruit & Veg': 'फल व सब्ज़ियाँ',
      'Body & Health': 'शरीर व स्वास्थ्य',
      'Weather & Earth': 'मौसम व धरती',
      Animals: 'जानवर',
      'Space & Travel': 'अंतरिक्ष व यात्रा',
      'Home & Food': 'घर व भोजन',
      'Clothes & Hobbies': 'कपड़े व शौक़',
      'Tech & School': 'तकनीक व स्कूल',
    },
    ukPrefix: 'ब्रिटिश (UK):',
    showMoreFmt: (remaining) => `और दिखाएँ (${remaining} शेष)`,
    quizHeaderFmt: (round, score) => `चित्र चुनौती #${round} · अंक ${score}`,
    tapPromptFmt: (word) => `“${word}” पर टैप करें`,
    exactMatch: 'बिल्कुल सही!',
    streakFmt: (score) => `लगातार स्कोर: ${score} सही चित्र!`,
    drillsHeading: 'बाज़ार और अमरीकी/ब्रिटिश (US/UK) शब्द अभ्यास',
    drillPrompts: [
      'सबसे अलग शब्द चुनें (फल बनाम मांस):',
      'अनोखा चुनें (फल बनाम अंडे का भाग):',
      '"eggplant" (बैंगन) का ब्रिटिश शब्द चुनें:',
      'पैकेट वाले "chips" के लिए ब्रिटिश शब्द चुनें:',
      '"vacuum" (सफ़ाई मशीन) के लिए आम ब्रिटिश शब्द चुनें:',
      '"bandage" (पट्टी) के लिए ब्रिटिश क्लिनिक शब्द चुनें:',
      '"sweetcorn" (भुट्टा) के लिए अमरीकी शब्द चुनें:',
      '"couch" (सोफ़ा) के लिए ब्रिटिश शब्द चुनें:',
      '"sneakers" (खेल के जूते) के लिए ब्रिटिश शब्द चुनें:',
      '"cookie" (बिस्कुट) के लिए ब्रिटिश शब्द चुनें:',
    ],
    modulesPrefix: 'अध्याय',
    unitsCountFmt: (count) => `${count} पाठ`,
    sectionTitles: [
      'शुरुआत',
      'घर',
      'लोग व रिश्ते',
      'खान-पान',
      'कार्यक्षेत्र',
      'यात्रा',
      'पर्यावरण व प्रकृति',
      'जीव-जंतु',
      'गतिविधियाँ व खेल',
      'कला व मीडिया',
      'स्वास्थ्य',
      'शहर व बाज़ार',
      'विज्ञान व तकनीक',
    ],
  },
  dictionary: {
    searchPlaceholderFmt: (count) => `${count} चित्र शब्द खोजें...`,
    filters: ['सभी', 'शरीर', 'भोजन', 'जानवर', 'यात्रा', 'तकनीक', 'स्कूल', 'मौसम'],
    ukPrefix: 'ब्रिटिश (UK):',
    showMoreFmt: (remaining) => `और दिखाएँ (${remaining} शेष)`,
  },
};

export const DE_LIBRARY_BASE: LibraryBaseLocale = {
  books: {
    'level-1': { title: 'Buch 1 · Erste Wörter', subtitle: 'Hallo, Familie, Zahlen und Grundlagen.' },
    'level-2': { title: 'Buch 2 · Alltag', subtitle: 'Gefühle, Essen, Reisen und Geschichten.' },
    'vocab-builder': { title: 'Themenwortschatz', subtitle: '112 Bildkarten und schnelle Wortspiele.' },
    dictionary: { title: 'Bildwörterbuch', subtitle: 'Tippe auf jedes Bildwort für klare Aussprache.' },
    'everyday-1500': { title: 'Alltagssätze', subtitle: 'Echte Gespräche für Café, Reise und Wegbeschreibung.' },
    'grammar-guide': { title: 'Visuelle Grammatik', subtitle: 'Farbige Satzbausteine leicht verständlich.' },
    'level-3': { title: 'Buch 3 · Gespräche', subtitle: '5 spielbare Geschichten und Modalverben.' },
    'level-4': { title: 'Buch 4 · Flüssig sprechen', subtitle: '5 fortgeschrittene Sprech- und Meeting-Spiele.' },
  },
  atlas: {
    tabs: {
      cardsFmt: (count) => `Bilder (${count})`,
      quiz: 'Bild-Quiz',
      drills: 'Wortspiel',
      syllabus: 'Alle Themen',
    },
    categories: {
      All: 'Alle',
      'Fruit & Veg': 'Obst & Gemüse',
      'Body & Health': 'Körper & Gesundheit',
      'Weather & Earth': 'Wetter & Erde',
      Animals: 'Tiere',
      'Space & Travel': 'Weltall & Reisen',
      'Home & Food': 'Zuhause & Essen',
      'Clothes & Hobbies': 'Kleidung & Hobbys',
      'Tech & School': 'Technik & Schule',
    },
    ukPrefix: 'Britisch (UK):',
    showMoreFmt: (remaining) => `Mehr anzeigen (noch ${remaining})`,
    quizHeaderFmt: (round, score) => `BILDAUFGABE #${round} · PUNKTE ${score}`,
    tapPromptFmt: (word) => `Tippe auf „${word}“`,
    exactMatch: 'Volltreffer!',
    streakFmt: (score) => `Serie: ${score} richtige Treffer!`,
    drillsHeading: 'Markt- & US/UK-Wortschatzübungen',
    drillPrompts: [
      'Was passt NICHT dazu (Obst vs. Fleisch)?',
      'Welches Wort gehört nicht dazu (Obst vs. Eibestandteil)?',
      'Finde das britische Wort für „eggplant“ (Aubergine):',
      'Finde das britische Wort für verpackte „chips“:',
      'Finde das britische Alltagswort für „vacuum“:',
      'Finde das britische Wort für „bandage“ (Pflaster):',
      'Finde das US-Wort für „sweetcorn“ (Mais):',
      'Finde das britische Wort für „couch“ (Sofa):',
      'Finde das britische Wort für „sneakers“ (Turnschuhe):',
      'Finde das britische Wort für „cookie“ (Keks):',
    ],
    modulesPrefix: 'MODULE',
    unitsCountFmt: (count) => `${count} Einheiten`,
    sectionTitles: [
      'Erste Schritte',
      'Zuhause',
      'Menschen & Beziehungen',
      'Essen & Trinken',
      'Beruf & Arbeit',
      'Reisen',
      'Umwelt & Natur',
      'Tiere',
      'Freizeit & Sport',
      'Kunst & Medien',
      'Gesundheit',
      'In der Stadt',
      'Wissenschaft & Technik',
    ],
  },
  dictionary: {
    searchPlaceholderFmt: (count) => `${count} Bildwörter durchsuchen...`,
    filters: ['Alle', 'Körper', 'Essen', 'Tiere', 'Reisen', 'Technik', 'Schule', 'Wetter'],
    ukPrefix: 'Britisch (UK):',
    showMoreFmt: (remaining) => `Mehr anzeigen (noch ${remaining})`,
  },
};

export const LIBRARY_BASE_BUNDLES: Partial<Record<SourceLanguage, LibraryBaseLocale>> = {
  en: EN_LIBRARY_BASE,
  hi: HI_LIBRARY_BASE,
  de: DE_LIBRARY_BASE,
  zh: ZH_LIBRARY_BASE,
  es: ES_LIBRARY_BASE,
  ar: AR_LIBRARY_BASE,
  fr: FR_LIBRARY_BASE,
};

export function resolveLibraryBaseLocale(lang: SourceLanguage): LibraryBaseLocale {
  return LIBRARY_BASE_BUNDLES[lang] ?? EN_LIBRARY_BASE;
}

export function useLibraryBaseLocale(): LibraryBaseLocale {
  const { sourceLang } = useI18n();
  return resolveLibraryBaseLocale(sourceLang);
}
