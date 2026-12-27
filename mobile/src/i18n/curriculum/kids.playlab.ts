import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_KIDS_PLAYLAB } from './kids.playlab.zh';
import { ES_KIDS_PLAYLAB } from './kids.playlab.es';
import { AR_KIDS_PLAYLAB } from './kids.playlab.ar';
import { FR_KIDS_PLAYLAB } from './kids.playlab.fr';
import { formatGlossTitle, getVocabGloss } from '../vocabs/resolveVocab';

export type PlayLabSceneId = 'park' | 'kitchen' | 'harbor';

export type PlayLabTargetId =
  | 'sun'
  | 'kite'
  | 'tree'
  | 'dog'
  | 'bench'
  | 'flower'
  | 'clock'
  | 'fridge'
  | 'kettle'
  | 'apple'
  | 'window'
  | 'cup'
  | 'airplane'
  | 'bus'
  | 'boat'
  | 'whale'
  | 'bridge'
  | 'lighthouse';

export type PlayLabSortCategory = 'food' | 'animal' | 'thing';

export interface KidsPlayLabLocale {
  balloon: {
    kickerFmt: (round: number, total: number) => string;
    scoreFmt: (score: number) => string;
    tapPrompt: string;
    hearBtn: string;
    finishBtn: string;
    nextBtn: string;
  };
  connect: {
    kickerFmt: (round: number, total: number) => string;
    linkedFmt: (count: number, total: number) => string;
    helperTxt: string;
    wrongMsg: string;
    finishBtn: string;
    nextBtn: string;
  };
  hunt: {
    scenes: Record<PlayLabSceneId, string>;
    foundFmt: (found: number, total: number) => string;
    tapObjectPrompt: string;
    hearBtn: string;
    sceneCleared: string;
    wrongFmt: (spoken: string, target: string) => string;
    targets: Record<PlayLabTargetId, string>;
    finishBtn: string;
    nextBtn: string;
  };
  sort: {
    kickerFmt: (idx: number, total: number) => string;
    sortedFmt: (score: number) => string;
    hearBtn: string;
    tryAnotherFmt: (word: string) => string;
    bins: Record<PlayLabSortCategory, string>;
  };
  clock: {
    kickerFmt: (idx: number, total: number) => string;
    hearBtn: string;
    minusHr: string;
    plusHr: string;
    minusMin: string;
    plusMin: string;
    lockTimeBtn: string;
    nextBtn: string;
    finishBtn: string;
    matchedMsg: string;
    wrongTryMsg: string;
    goalHints: [string, string, string, string, string, string];
  };
}

export const EN_KIDS_PLAYLAB: KidsPlayLabLocale = {
  balloon: {
    kickerFmt: (round, total) => `BALLOON POP ${round} / ${total}`,
    scoreFmt: (score) => `Score: ${score}`,
    tapPrompt: 'TAP THE BALLOON FOR:',
    hearBtn: 'Hear',
    finishBtn: 'Finish & Collect +50 XP',
    nextBtn: 'Next Balloons',
  },
  connect: {
    kickerFmt: (round, total) => `CONNECT BOARD ${round} / ${total}`,
    linkedFmt: (count, total) => `${count} / ${total} linked`,
    helperTxt: 'Tap a picture on the left, then tap its matching word on the right to draw a line.',
    wrongMsg: 'Not a match! Select a picture and try another word.',
    finishBtn: 'Finish & Collect +50 XP',
    nextBtn: 'Next Connect Board',
  },
  hunt: {
    scenes: {
      park: 'Sunny Park Scene',
      kitchen: 'Cozy Kitchen Room',
      harbor: 'Town & Blue Harbor',
    },
    foundFmt: (found, total) => `${found} / ${total} found`,
    tapObjectPrompt: 'TAP THIS OBJECT IN THE PICTURE:',
    hearBtn: 'Hear',
    sceneCleared: 'Scene cleared! Every object found!',
    wrongFmt: (spoken, target) => `That is the ${spoken} — keep looking for the ${target}!`,
    targets: {
      sun: 'Sun',
      kite: 'Kite',
      tree: 'Tree',
      dog: 'Dog',
      bench: 'Bench',
      flower: 'Flower',
      clock: 'Clock',
      fridge: 'Fridge',
      kettle: 'Kettle',
      apple: 'Apple',
      window: 'Window',
      cup: 'Cup',
      airplane: 'Airplane',
      bus: 'Bus',
      boat: 'Sailboat',
      whale: 'Whale',
      bridge: 'Bridge',
      lighthouse: 'Tower',
    },
    finishBtn: 'Finish & Collect +50 XP',
    nextBtn: 'Next Picture Scene',
  },
  sort: {
    kickerFmt: (idx, total) => `SORT ${idx} / ${total}`,
    sortedFmt: (score) => `Sorted: ${score}`,
    hearBtn: 'Hear',
    tryAnotherFmt: (word) => `Try another basket for "${word}"!`,
    bins: {
      food: 'Food',
      animal: 'Animals',
      thing: 'Objects',
    },
  },
  clock: {
    kickerFmt: (idx, total) => `TIME LAB ${idx} / ${total}`,
    hearBtn: 'Hear',
    minusHr: '-1 Hr',
    plusHr: '+1 Hr',
    minusMin: '-15 Min',
    plusMin: '+15 Min',
    lockTimeBtn: 'Lock Time',
    nextBtn: 'Next Time Challenge',
    finishBtn: 'Finish & Collect +50 XP',
    matchedMsg: 'Exact time matched!',
    wrongTryMsg: 'Not quite! Adjust the hour or minute buttons.',
    goalHints: [
      'Three o’clock',
      'Half past six',
      'Quarter past nine',
      'Quarter to twelve',
      'Half past two',
      'Eight o’clock',
    ],
  },
};

export const HI_KIDS_PLAYLAB: KidsPlayLabLocale = {
  balloon: {
    kickerFmt: (round, total) => `गुब्बारा फोड़ें ${round} / ${total}`,
    scoreFmt: (score) => `अंक: ${score}`,
    tapPrompt: 'इस शब्द का गुब्बारा टैप करें:',
    hearBtn: 'सुनें',
    finishBtn: 'पूरा करें और +50 XP पाएं',
    nextBtn: 'अगले गुब्बारे',
  },
  connect: {
    kickerFmt: (round, total) => `मिलान बोर्ड ${round} / ${total}`,
    linkedFmt: (count, total) => `${count} / ${total} जुड़े`,
    helperTxt: 'बाईं ओर का चित्र टैप करें, फिर रेखा खींचने के लिए दाईं ओर सही अंग्रेज़ी शब्द टैप करें।',
    wrongMsg: 'यह सही जोड़ी नहीं है! फिर से एक चित्र चुनें और दूसरा शब्द आज़माएं।',
    finishBtn: 'पूरा करें और +50 XP पाएं',
    nextBtn: 'अगला मिलान बोर्ड',
  },
  hunt: {
    scenes: {
      park: 'धूप वाला पार्क',
      kitchen: 'आरामदायक रसोई',
      harbor: 'शहर और नीला बंदरगाह',
    },
    foundFmt: (found, total) => `${found} / ${total} मिले`,
    tapObjectPrompt: 'चित्र में यह वस्तु ढूंढकर टैप करें:',
    hearBtn: 'सुनें',
    sceneCleared: 'दृश्य पूरा हुआ! सभी वस्तुएं मिल गईं!',
    wrongFmt: (spoken, target) => `यह "${spoken}" है — अभी "${target}" को ढूंढें!`,
    targets: {
      sun: 'सूरज',
      kite: 'पतंग',
      tree: 'पेड़',
      dog: 'कुत्ता',
      bench: 'बेंच',
      flower: 'फूल',
      clock: 'घड़ी',
      fridge: 'फ्रिज',
      kettle: 'केतली',
      apple: 'सेब',
      window: 'खिड़की',
      cup: 'कप',
      airplane: 'हवाई जहाज़',
      bus: 'बस',
      boat: 'पाल नाव',
      whale: 'व्हेल',
      bridge: 'पुल',
      lighthouse: 'मीनार',
    },
    finishBtn: 'पूरा करें और +50 XP पाएं',
    nextBtn: 'अगला चित्र दृश्य',
  },
  sort: {
    kickerFmt: (idx, total) => `छँटाई ${idx} / ${total}`,
    sortedFmt: (score) => `सही छांटे: ${score}`,
    hearBtn: 'सुनें',
    tryAnotherFmt: (word) => `"${word}" के लिए दूसरी टोकरी आज़माएं!`,
    bins: {
      food: 'खाना',
      animal: 'जानवर',
      thing: 'वस्तुएं',
    },
  },
  clock: {
    kickerFmt: (idx, total) => `समय प्रयोगशाला ${idx} / ${total}`,
    hearBtn: 'सुनें',
    minusHr: '-1 घंटा',
    plusHr: '+1 घंटा',
    minusMin: '-15 मि.',
    plusMin: '+15 मि.',
    lockTimeBtn: 'समय लॉक करें',
    nextBtn: 'अगली समय चुनौती',
    finishBtn: 'पूरा करें और +50 XP पाएं',
    matchedMsg: 'सही समय मिल गया!',
    wrongTryMsg: 'अभी थोड़ा अलग है! घंटे या मिनट के बटन से समय मिलाएं।',
    goalHints: [
      'ठीक तीन बजे',
      'साढ़े छह बजे',
      'सवा नौ बजे',
      'पौने बारह बजे',
      'ढाई बजे',
      'आठ बजे',
    ],
  },
};

export const DE_KIDS_PLAYLAB: KidsPlayLabLocale = {
  balloon: {
    kickerFmt: (round, total) => `BALLONPLATZEN ${round} / ${total}`,
    scoreFmt: (score) => `Punkte: ${score}`,
    tapPrompt: 'TIPPE AUF DEN BALLON FÜR:',
    hearBtn: 'Anhören',
    finishBtn: 'Fertig & +50 XP sammeln',
    nextBtn: 'Nächste Ballons',
  },
  connect: {
    kickerFmt: (round, total) => `VERBINDEN ${round} / ${total}`,
    linkedFmt: (count, total) => `${count} / ${total} verbunden`,
    helperTxt: 'Tippe links auf ein Bild und rechts auf das passende englische Wort, um eine Linie zu ziehen.',
    wrongMsg: 'Passt leider nicht! Wähle ein Bild und versuche ein anderes Wort.',
    finishBtn: 'Fertig & +50 XP sammeln',
    nextBtn: 'Nächstes Spielbrett',
  },
  hunt: {
    scenes: {
      park: 'Sonnige Parkszene',
      kitchen: 'Gemütliche Küche',
      harbor: 'Stadt & Blauer Hafen',
    },
    foundFmt: (found, total) => `${found} / ${total} gefunden`,
    tapObjectPrompt: 'TIPPE IM BILD AUF DIESES OBJEKT:',
    hearBtn: 'Anhören',
    sceneCleared: 'Szene geschafft! Alle Objekte gefunden!',
    wrongFmt: (spoken, target) => `Das ist „${spoken}“ — such weiter nach „${target}“!`,
    targets: {
      sun: 'Sonne',
      kite: 'Drachen',
      tree: 'Baum',
      dog: 'Hund',
      bench: 'Bank',
      flower: 'Blume',
      clock: 'Uhr',
      fridge: 'Kühlschrank',
      kettle: 'Wasserkocher',
      apple: 'Apfel',
      window: 'Fenster',
      cup: 'Tasse',
      airplane: 'Flugzeug',
      bus: 'Bus',
      boat: 'Segelboot',
      whale: 'Wal',
      bridge: 'Brücke',
      lighthouse: 'Turm',
    },
    finishBtn: 'Fertig & +50 XP sammeln',
    nextBtn: 'Nächstes Suchbild',
  },
  sort: {
    kickerFmt: (idx, total) => `SORTIEREN ${idx} / ${total}`,
    sortedFmt: (score) => `Sortiert: ${score}`,
    hearBtn: 'Anhören',
    tryAnotherFmt: (word) => `Probiere einen anderen Korb für „${word}“!`,
    bins: {
      food: 'Essen',
      animal: 'Tiere',
      thing: 'Dinge',
    },
  },
  clock: {
    kickerFmt: (idx, total) => `UHRZEIT-LABOR ${idx} / ${total}`,
    hearBtn: 'Anhören',
    minusHr: '-1 Std',
    plusHr: '+1 Std',
    minusMin: '-15 Min',
    plusMin: '+15 Min',
    lockTimeBtn: 'Zeit prüfen',
    nextBtn: 'Nächste Uhrzeit',
    finishBtn: 'Fertig & +50 XP sammeln',
    matchedMsg: 'Genau die richtige Uhrzeit!',
    wrongTryMsg: 'Noch nicht ganz! Stelle Stunde oder Minute nach.',
    goalHints: [
      'Drei Uhr',
      'Halb sieben (6:30)',
      'Viertel nach neun',
      'Viertel vor zwölf',
      'Halb drei (2:30)',
      'Acht Uhr',
    ],
  },
};

export const KIDS_PLAYLAB_BUNDLES: Partial<Record<SourceLanguage, KidsPlayLabLocale>> = {
  en: EN_KIDS_PLAYLAB,
  hi: HI_KIDS_PLAYLAB,
  de: DE_KIDS_PLAYLAB,
  zh: ZH_KIDS_PLAYLAB,
  es: ES_KIDS_PLAYLAB,
  ar: AR_KIDS_PLAYLAB,
  fr: FR_KIDS_PLAYLAB,
};

export function resolveKidsPlayLabLocale(lang: SourceLanguage): KidsPlayLabLocale {
  return KIDS_PLAYLAB_BUNDLES[lang] ?? EN_KIDS_PLAYLAB;
}

export function useKidsPlayLabLocale(): KidsPlayLabLocale {
  const { sourceLang } = useI18n();
  return resolveKidsPlayLabLocale(sourceLang);
}

export function formatPlayLabWordHint(
  wordId: string,
  lang: SourceLanguage,
  showNativeHints: boolean,
  showTranslit: boolean,
  compact = false
): string | null {
  if (lang === 'en' || !showNativeHints) return null;
  const gloss = getVocabGloss(wordId, lang);
  if (!gloss) return null;
  if (compact) return gloss.native;
  return formatGlossTitle(gloss, lang, showTranslit);
}
