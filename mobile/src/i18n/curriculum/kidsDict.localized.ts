import { ALL_VOCAB_WORDS } from '../../data/vocabs/allWords';
import type { KidsDictSectionId } from '../../data/kidsDict';
import { LANGUAGE_TRACKS, type SourceLanguage } from '../types';
import { getVocabGloss } from '../vocabs/resolveVocab';
import { getVisualDictGloss } from './library.dict';
import {
  KIDS_DICT_CHAPTER_TITLES_DE,
  KIDS_DICT_CHAPTER_TITLES_HI,
} from './kidsDict.chapters.localized';
import {
  KIDS_DICT_EXTRA_WORDS_DE,
  KIDS_DICT_EXTRA_WORDS_HI,
} from './kidsDict.words.localized';
import {
  KIDS_DICT_CHAPTER_TITLES_ZH,
  KIDS_DICT_EXTRA_WORDS_ZH,
  KIDS_DICT_SECTIONS_ZH,
  KIDS_DICT_UI_ZH,
} from './kidsDict.zh';
import {
  KIDS_DICT_CHAPTER_TITLES_ES,
  KIDS_DICT_EXTRA_WORDS_ES,
  KIDS_DICT_SECTIONS_ES,
  KIDS_DICT_UI_ES,
} from './kidsDict.es';
import {
  KIDS_DICT_CHAPTER_TITLES_AR,
  KIDS_DICT_EXTRA_WORDS_AR,
  KIDS_DICT_SECTIONS_AR,
  KIDS_DICT_UI_AR,
} from './kidsDict.ar';
import {
  KIDS_DICT_CHAPTER_TITLES_FR,
  KIDS_DICT_EXTRA_WORDS_FR,
  KIDS_DICT_SECTIONS_FR,
  KIDS_DICT_UI_FR,
} from './kidsDict.fr';

export interface KidsDictSectionLocale {
  title: string;
  subtitle: string;
}

export interface KidsDictUiLocale {
  hubBannerKicker: string;
  hubBannerTitle: string;
  hubBannerSub: string;
  searchPlaceholder: string;
  searchEmpty: string;
  searchClear: string;
  sectionsLabel: string;
  chaptersWord: string;
  wordsWord: string;
  pagesWord: string;
  exploreMode: string;
  spotMode: string;
  cardsMode: string;
  pinsShow: string;
  pinsHide: string;
  speakBtn: string;
  tapPinHint: string;
  spotPromptPrefix: string;
  spotRoundOf: string;
  spotScoreWord: string;
  spotWonTitle: string;
  spotWonSub: string;
  spotPlayAgain: string;
  spotTooFewPins: string;
  offlineSectionPrefix: string;
  offlineChapterPrefix: string;
  prevChapter: string;
  nextChapter: string;
  allCardsTitle: string;
  diagramLabelsTitle: string;
}

const EN_KIDS_DICT_UI: KidsDictUiLocale = {
  hubBannerKicker: 'ILLUSTRATED DICTIONARY · 178 TOPICS',
  hubBannerTitle: 'Picture World Explorer',
  hubBannerSub: 'Tap any object inside colorful scenes, hear natural speech & play Spot-It',
  searchPlaceholder: 'Search 10,000+ picture words (e.g. tiger, violin)...',
  searchEmpty: 'No matching picture words found. Try another word!',
  searchClear: 'Clear',
  sectionsLabel: 'PICTURE DICTIONARY WORLDS (14)',
  chaptersWord: 'topics',
  wordsWord: 'words',
  pagesWord: 'Page',
  exploreMode: 'Explore Scene',
  spotMode: 'Spot It Game',
  cardsMode: 'Picture Cards',
  pinsShow: 'Show Pins',
  pinsHide: 'Hide Pins',
  speakBtn: 'Hear Word',
  tapPinHint: 'Tap any numbered pin on the scene above to hear & learn the word',
  spotPromptPrefix: 'Find & tap on the picture:',
  spotRoundOf: 'of',
  spotScoreWord: 'Score',
  spotWonTitle: 'Sharp Eyes! Round Complete',
  spotWonSub: 'You spotted every word on this illustrated scene.',
  spotPlayAgain: 'New Spot Round',
  spotTooFewPins: 'Switch to Explore or Picture Cards to study this scene.',
  offlineSectionPrefix: 'Save section offline',
  offlineChapterPrefix: 'Save scene offline',
  prevChapter: 'Prev Topic',
  nextChapter: 'Next Topic',
  allCardsTitle: 'Illustrated Word Cards',
  diagramLabelsTitle: 'Scene Labels',
};

const UI_STRINGS: Partial<Record<SourceLanguage, KidsDictUiLocale>> = {
  en: EN_KIDS_DICT_UI,
  hi: {
    hubBannerKicker: 'सचित्र शब्दकोश · 178 विषय',
    hubBannerTitle: 'तस्वीरों की दुनिया (Picture World)',
    hubBannerSub: 'रंगीन दृश्यों में किसी भी चीज़ पर टैप करें, उच्चारण सुनें और पहचान खेल खेलें',
    searchPlaceholder: '10,000+ चित्र शब्द खोजें (जैसे tiger, apple)...',
    searchEmpty: 'कोई मिलता-जुलता चित्र शब्द नहीं मिला। कोई और शब्द खोजें!',
    searchClear: 'हटाएँ',
    sectionsLabel: 'सचित्र शब्दकोश खंड (14)',
    chaptersWord: 'विषय',
    wordsWord: 'शब्द',
    pagesWord: 'पृष्ठ',
    exploreMode: 'दृश्य देखें',
    spotMode: 'चित्र खोजो खेल',
    cardsMode: 'चित्र कार्ड',
    pinsShow: 'पिन दिखाएँ',
    pinsHide: 'पिन छिपाएँ',
    speakBtn: 'शब्द सुनें',
    tapPinHint: 'शब्द सुनने और सीखने के लिए ऊपर तस्वीर में किसी भी नंबर पर टैप करें',
    spotPromptPrefix: 'तस्वीर में इसे खोजें और टैप करें:',
    spotRoundOf: '/',
    spotScoreWord: 'अंक',
    spotWonTitle: 'शानदार नज़र! दौर पूरा हुआ',
    spotWonSub: 'आपने इस चित्र के सभी शब्द सही पहचान लिए।',
    spotPlayAgain: 'नया खेल खेलें',
    spotTooFewPins: 'इस दृश्य के लिए दृश्य देखें या चित्र कार्ड चुनें।',
    offlineSectionPrefix: 'पूरा खंड ऑफ़लाइन सहेजें',
    offlineChapterPrefix: 'यह दृश्य ऑफ़लाइन सहेजें',
    prevChapter: 'पिछला विषय',
    nextChapter: 'अगला विषय',
    allCardsTitle: 'सचित्र शब्द कार्ड',
    diagramLabelsTitle: 'दृश्य के लेबल',
  },
  de: {
    hubBannerKicker: 'BILDWÖRTERBUCH · 178 THEMEN',
    hubBannerTitle: 'Entdecker-Bildwörterbuch',
    hubBannerSub: 'Tippe auf Gegenstände im Bild, höre die Aussprache und spiele Suchspiele',
    searchPlaceholder: 'Über 10.000 Bildwörter suchen (z. B. tiger, violin)...',
    searchEmpty: 'Kein passendes Bildwort gefunden. Probiere ein anderes Wort!',
    searchClear: 'Löschen',
    sectionsLabel: 'BILDWÖRTERBUCH-WELTEN (14)',
    chaptersWord: 'Themen',
    wordsWord: 'Wörter',
    pagesWord: 'Seite',
    exploreMode: 'Szene erkunden',
    spotMode: 'Suchspiel',
    cardsMode: 'Bildkarten',
    pinsShow: 'Punkte an',
    pinsHide: 'Punkte aus',
    speakBtn: 'Anhören',
    tapPinHint: 'Tippe oben im Bild auf einen nummerierten Punkt, um das Wort zu hören',
    spotPromptPrefix: 'Finde und tippe im Bild:',
    spotRoundOf: 'von',
    spotScoreWord: 'Punkte',
    spotWonTitle: 'Adleraugen! Runde geschafft',
    spotWonSub: 'Du hast jedes gesuchte Wort in dieser Szene gefunden.',
    spotPlayAgain: 'Neue Suchrunde',
    spotTooFewPins: 'Nutze „Szene erkunden“ oder „Bildkarten“ für diese Seite.',
    offlineSectionPrefix: 'Bereich offline speichern',
    offlineChapterPrefix: 'Szene offline speichern',
    prevChapter: 'Vorheriges',
    nextChapter: 'Nächstes',
    allCardsTitle: 'Illustrierte Wortkarten',
    diagramLabelsTitle: 'Szene-Begriffe',
  },
  zh: KIDS_DICT_UI_ZH,
  es: KIDS_DICT_UI_ES,
  ar: KIDS_DICT_UI_AR,
  fr: KIDS_DICT_UI_FR,
};

export const KIDS_DICT_SECTION_LOCALES: Partial<
  Record<Exclude<SourceLanguage, 'en'>, Record<KidsDictSectionId, KidsDictSectionLocale>>
> = {
  hi: {
    people: { title: 'लोग और जीवन', subtitle: 'परिवार, भावनाएँ और दिनचर्या' },
    appearance: { title: 'शरीर और पहनावा', subtitle: 'अंग, बाल, कपड़े और जूते' },
    health: { title: 'सेहत और देखभाल', subtitle: 'डॉक्टर, अस्पताल और पोषण' },
    home: { title: 'मेरा घर', subtitle: 'कमरे, रसोई, बगीचा और औज़ार' },
    city_life: { title: 'शहर और बाज़ार', subtitle: 'बैंक, दुकानें और इमारतें' },
    food: { title: 'खान-पान और व्यंजन', subtitle: 'फल, सब्ज़ियाँ, बेकरी और कैफ़े' },
    study: { title: 'स्कूल और पढ़ाई', subtitle: 'विषय, विज्ञान और कक्षा' },
    work: { title: 'काम और कार्यालय', subtitle: 'पेशे, मशीनें और उद्योग' },
    getting_around: { title: 'यात्रा और वाहन', subtitle: 'कार, ट्रेन, हवाई अड्डा और नक्शे' },
    sports: { title: 'खेलकूद और मैदान', subtitle: 'बॉल खेल, दौड़ और जल क्रीड़ा' },
    leisure: { title: 'संगीत, कला और मनोरंजन', subtitle: 'वाद्य यंत्र, शौक़ और रंगमंच' },
    environment: { title: 'पृथ्वी और मौसम', subtitle: 'जलवायु, ऊर्जा और भूगोल' },
    natural_world: { title: 'जीव-जगत और पौधे', subtitle: 'पालतू, वन्यजीव, फूल और पेड़' },
    reference: { title: 'दुनिया और वाक्यांश', subtitle: 'देश, समय, संख्याएँ और संवाद' },
  },
  de: {
    people: { title: 'Menschen & Alltag', subtitle: 'Familie, Gefühle & Tagesablauf' },
    appearance: { title: 'Körper & Kleidung', subtitle: 'Aussehen, Haare & Outfits' },
    health: { title: 'Gesundheit & Pflege', subtitle: 'Arzt, Krankenhaus & Ernährung' },
    home: { title: 'Zuhause & Garten', subtitle: 'Räume, Küche, Möbel & Werkzeug' },
    city_life: { title: 'Stadt & Geschäfte', subtitle: 'Bank, Läden & Gebäude' },
    food: { title: 'Essen & Trinken', subtitle: 'Obst, Gemüse, Backwaren & Café' },
    study: { title: 'Schule & Lernen', subtitle: 'Fächer, Wissenschaft & Klasse' },
    work: { title: 'Berufe & Büro', subtitle: 'Arbeit, Technik & Industrie' },
    getting_around: { title: 'Reisen & Verkehr', subtitle: 'Auto, Zug, Flughafen & Karten' },
    sports: { title: 'Sport & Spiele', subtitle: 'Ballsport, Leichtathletik & Wasser' },
    leisure: { title: 'Musik, Kunst & Freizeit', subtitle: 'Instrumente, Hobbys & Theater' },
    environment: { title: 'Erde & Wetter', subtitle: 'Klima, Energie & Landschaften' },
    natural_world: { title: 'Tiere & Pflanzen', subtitle: 'Haustiere, Wildtiere, Blumen & Bäume' },
    reference: { title: 'Welt & Redewendungen', subtitle: 'Länder, Zeit, Zahlen & Ausdrücke' },
  },
  zh: KIDS_DICT_SECTIONS_ZH,
  es: KIDS_DICT_SECTIONS_ES,
  ar: KIDS_DICT_SECTIONS_AR,
  fr: KIDS_DICT_SECTIONS_FR,
};

const CHAPTER_TITLE_REGISTRY: Partial<
  Record<Exclude<SourceLanguage, 'en'>, Record<string, string>>
> = {
  hi: { ...KIDS_DICT_CHAPTER_TITLES_HI },
  de: { ...KIDS_DICT_CHAPTER_TITLES_DE },
  zh: { ...KIDS_DICT_CHAPTER_TITLES_ZH },
  es: { ...KIDS_DICT_CHAPTER_TITLES_ES },
  ar: { ...KIDS_DICT_CHAPTER_TITLES_AR },
  fr: { ...KIDS_DICT_CHAPTER_TITLES_FR },
};

const EXTRA_DICT_WORD_GLOSSES: Partial<
  Record<
    Exclude<SourceLanguage, 'en'>,
    Record<string, { native: string; translit?: string }>
  >
> = {
  hi: { ...KIDS_DICT_EXTRA_WORDS_HI },
  de: { ...KIDS_DICT_EXTRA_WORDS_DE },
  zh: { ...KIDS_DICT_EXTRA_WORDS_ZH },
  es: { ...KIDS_DICT_EXTRA_WORDS_ES },
  ar: { ...KIDS_DICT_EXTRA_WORDS_AR },
  fr: { ...KIDS_DICT_EXTRA_WORDS_FR },
};

export function registerKidsDictUi(
  lang: SourceLanguage,
  ui: KidsDictUiLocale,
): void {
  UI_STRINGS[lang] = ui;
}

export function registerKidsDictSectionLocales(
  lang: Exclude<SourceLanguage, 'en'>,
  sections: Record<KidsDictSectionId, KidsDictSectionLocale>,
): void {
  KIDS_DICT_SECTION_LOCALES[lang] = sections;
}

export function registerKidsDictChapterTitles(
  lang: Exclude<SourceLanguage, 'en'>,
  titles: Record<string, string>,
): void {
  CHAPTER_TITLE_REGISTRY[lang] = { ...(CHAPTER_TITLE_REGISTRY[lang] ?? {}), ...titles };
}

export function registerKidsDictWordGlosses(
  lang: Exclude<SourceLanguage, 'en'>,
  glosses: Record<string, { native: string; translit?: string }>,
): void {
  EXTRA_DICT_WORD_GLOSSES[lang] = { ...(EXTRA_DICT_WORD_GLOSSES[lang] ?? {}), ...glosses };
}

export function resolveKidsDictUi(lang: SourceLanguage): KidsDictUiLocale {
  return UI_STRINGS[lang] ?? EN_KIDS_DICT_UI;
}

export function resolveKidsDictSectionLocale(
  sectionId: KidsDictSectionId,
  lang: SourceLanguage,
  fallback: KidsDictSectionLocale,
): KidsDictSectionLocale {
  if (lang === 'en') return fallback;
  return KIDS_DICT_SECTION_LOCALES[lang]?.[sectionId] ?? fallback;
}

export function resolveKidsDictChapterTitle(
  code: string,
  fallbackTitle: string,
  lang: SourceLanguage,
  showNativeHints = true,
): string {
  if (!showNativeHints || lang === 'en') return fallbackTitle;
  return CHAPTER_TITLE_REGISTRY[lang]?.[code] ?? fallbackTitle;
}

// Lazy lowercase lookup map from ALL 4,050 modular vocab words -> wordId
let vocabLowerMap: Map<string, string> | null = null;

function getVocabIdForLowerWord(lower: string): string | undefined {
  if (!vocabLowerMap) {
    vocabLowerMap = new Map<string, string>();
    for (const w of ALL_VOCAB_WORDS) {
      const k = w.word.trim().toLowerCase();
      if (!vocabLowerMap.has(k)) vocabLowerMap.set(k, w.id);
    }
  }
  return vocabLowerMap.get(lower);
}

export function resolveKidsDictWordGloss(
  cleanWord: string,
  lang: SourceLanguage,
  showTranslit = true,
): string | null {
  if (lang === 'en') return null;
  const trimmed = cleanWord.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  const bareVerb = lower.startsWith('to ') ? lower.slice(3) : lower;

  // Try candidate forms (exact, bare verb, plural/singular flip) against curated gloss maps
  const candidates = [lower, bareVerb];
  if (lower.endsWith('ies') && lower.length > 4) {
    candidates.push(`${lower.slice(0, -3)}y`);
  } else if (lower.endsWith('s') && lower.length > 3 && !lower.endsWith('ss')) {
    candidates.push(lower.slice(0, -1));
  } else if (!lower.includes(' ') && !lower.startsWith('to ')) {
    candidates.push(`${lower}s`);
  }

  const allowTranslit = Boolean(LANGUAGE_TRACKS[lang]?.supportsTranslit && showTranslit);

  // 1. Direct Kids Dictionary curated map
  for (const cand of candidates) {
    const extra = EXTRA_DICT_WORD_GLOSSES[lang]?.[cand];
    if (extra) {
      return allowTranslit && extra.translit
        ? `${extra.native} · ${extra.translit}`
        : extra.native;
    }
  }

  // 2. Match against curated 4,050 Vocab Builder entries
  for (const cand of candidates) {
    const vocabId = getVocabIdForLowerWord(cand);
    if (vocabId) {
      const g = getVocabGloss(vocabId, lang);
      if (g) {
        return allowTranslit && g.translit
          ? `${g.native} · ${g.translit}`
          : g.native;
      }
    }
  }

  // 3. Fallback to curated Visual Dictionary word map
  for (const cand of candidates) {
    const cap = cand.charAt(0).toUpperCase() + cand.slice(1);
    const vd = getVisualDictGloss(cand, lang) ?? getVisualDictGloss(cap, lang);
    if (vd) return vd.native;
  }

  return null;
}
