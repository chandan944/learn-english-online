import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_ARCADE } from './arcade.zh';
import { ES_ARCADE } from './arcade.es';
import { AR_ARCADE } from './arcade.ar';
import { FR_ARCADE } from './arcade.fr';

export type ArcadeCode =
  | 'ARCADE-ODD'
  | 'ARCADE-PEEK'
  | 'ARCADE-PAINT'
  | 'ARCADE-MONSTER'
  | 'ARCADE-ROCKET'
  | 'ARCADE-GARDEN'
  | 'ARCADE-XYLO'
  | 'ARCADE-BALLOON'
  | 'ARCADE-HUNT'
  | 'ARCADE-CONNECT'
  | 'ARCADE-SORT'
  | 'ARCADE-CLOCK'
  | 'ARCADE-MEMORY'
  | 'ARCADE-SCRAMBLE'
  | 'ARCADE-SENTENCE'
  | 'ARCADE-BLITZ';

export interface ArcadeLocale {
  playgroundHeaderFmt: (count: number) => string;
  cards: Record<ArcadeCode, { title: string; sub: string }>;
  memory: {
    themes: Record<'animals' | 'food' | 'travel' | 'work', string>;
    kicker: string;
    statsFmt: (matched: number, moves: number) => string;
    newCardsBtn: string;
    collectXpBtn: string;
  };
  scramble: {
    wordFmt: (idx: number, total: number) => string;
    solvedFmt: (score: number) => string;
    hearWordBtn: string;
    clearLettersBtn: string;
    finishXpBtn: string;
    nextWordBtn: string;
  };
  sentence: {
    kickerFmt: (round: number, total: number) => string;
    listenBtn: string;
    trayHint: string;
    wrongMsg: string;
    resetBtn: string;
    checkBtn: string;
    finishXpBtn: string;
    nextSentenceBtn: string;
    sentenceHints: [string, string, string, string, string, string, string, string];
  };
  blitz: {
    kickerFmt: (round: number, total: number) => string;
    statsFmt: (hits: number, streak: number) => string;
    claimPrompt: string;
    yesBtn: string;
    noBtn: string;
    correctFmt: (word: string) => string;
    wrongFmt: (word: string) => string;
    finishXpBtn: string;
    nextPictureBtn: string;
  };
}

export const EN_ARCADE: ArcadeLocale = {
  playgroundHeaderFmt: (count) => `JOYFUL PLAYGROUND (${count} GAMES)`,
  cards: {
    'ARCADE-ODD': { title: 'Odd One Out', sub: '1-tap fun: spot the card that looks different' },
    'ARCADE-PEEK': { title: 'Peekaboo Box', sub: 'Listen to a clue and open the surprise box' },
    'ARCADE-PAINT': { title: 'Color Splash', sub: 'Tap bright paint pots to color fun pictures' },
    'ARCADE-MONSTER': { title: 'Feed Monster', sub: 'Feed the hungry monster yummy counted food' },
    'ARCADE-ROCKET': { title: 'Build & Blastoff', sub: 'Build a cosmic rocket and launch it to space' },
    'ARCADE-GARDEN': { title: 'Magic Garden', sub: 'Water seeds with matching colors to bloom' },
    'ARCADE-XYLO': { title: 'Music Xylophone', sub: 'Play rainbow bars and English melodies' },
    'ARCADE-BALLOON': { title: 'Balloon Pop', sub: 'Tap big balloons matching the word' },
    'ARCADE-HUNT': { title: 'Picture Hunt', sub: 'Find hidden objects inside illustrated scenes' },
    'ARCADE-CONNECT': { title: 'Line Connect', sub: 'Draw matching lines from pictures to words' },
    'ARCADE-SORT': { title: 'Basket Sorter', sub: 'Sort cards into Food, Animals & Objects' },
    'ARCADE-CLOCK': { title: 'Clock Spin Lab', sub: 'Spin real SVG clock hands to set the time' },
    'ARCADE-MEMORY': { title: 'Memory Flip', sub: 'Match 6 picture-word pairs by memory' },
    'ARCADE-SCRAMBLE': { title: 'Word Scramble', sub: 'Tap jumbled letters to spell words' },
    'ARCADE-SENTENCE': { title: 'Sentence Builder', sub: 'Arrange word tiles in order' },
    'ARCADE-BLITZ': { title: 'True or False', sub: 'Rapid visual check with streak combos' },
  },
  memory: {
    themes: {
      animals: 'Nature & Animals',
      food: 'Food',
      travel: 'Travel',
      work: 'Tech & Jobs',
    },
    kicker: 'MATCH PICTURE TO WORD',
    statsFmt: (matched, moves) => `Pairs: ${matched}/6 · Moves: ${moves}`,
    newCardsBtn: 'New Cards',
    collectXpBtn: 'Collect +50 XP',
  },
  scramble: {
    wordFmt: (idx, total) => `WORD ${idx} OF ${total}`,
    solvedFmt: (score) => `Solved: ${score}`,
    hearWordBtn: 'Hear Word',
    clearLettersBtn: 'Clear Letters',
    finishXpBtn: 'Finish & Collect XP',
    nextWordBtn: 'Next Word',
  },
  sentence: {
    kickerFmt: (round, total) => `SENTENCE ${round} OF ${total}`,
    listenBtn: 'Listen',
    trayHint: 'Tap words below in order...',
    wrongMsg: 'Almost! Check the word order and try again.',
    resetBtn: 'Reset',
    checkBtn: 'Check',
    finishXpBtn: 'Finish & Collect XP',
    nextSentenceBtn: 'Next Sentence',
    sentenceHints: [
      'The red apple is sweet.',
      'A blue whale swims fast.',
      'The chef bakes warm pizza.',
      'Our train leaves at nine.',
      'The teacher helps every student.',
      'Bring an umbrella for rain.',
      'She took one clear photo.',
      'Read your book every morning.',
    ],
  },
  blitz: {
    kickerFmt: (round, total) => `CHECK ${round} OF ${total}`,
    statsFmt: (hits, streak) => `Score ${hits} · Streak ${streak}x`,
    claimPrompt: 'Does this picture show:',
    yesBtn: 'YES',
    noBtn: 'NO',
    correctFmt: (word) => `Great! Picture is "${word}".`,
    wrongFmt: (word) => `Oops — picture shows "${word}".`,
    finishXpBtn: 'Finish & Collect XP',
    nextPictureBtn: 'Next Picture',
  },
};

export const HI_ARCADE: ArcadeLocale = {
  playgroundHeaderFmt: (count) => `आनंददायक खेल क्षेत्र (${count} खेल)`,
  cards: {
    'ARCADE-ODD': { title: 'अनोखा चुनें', sub: '1-टैप खेल: सबसे अलग दिखने वाला कार्ड पहचानें' },
    'ARCADE-PEEK': { title: 'पीकाबू बॉक्स', sub: 'संकेत सुनें और सरप्राइज़ डिब्बा खोलें' },
    'ARCADE-PAINT': { title: 'रंग भरें', sub: 'चमकीले रंगों से मज़ेदार चित्र रंगें' },
    'ARCADE-MONSTER': { title: 'मॉन्स्टर को खिलाएँ', sub: 'भूखे मॉन्स्टर को गिनती वाला खाना खिलाएँ' },
    'ARCADE-ROCKET': { title: 'रॉकेट प्रक्षेपण', sub: 'रॉकेट जोड़ें और अंतरिक्ष में उड़ाएँ' },
    'ARCADE-GARDEN': { title: 'जादुई बगीचा', sub: 'सही रंग के पानी से बीज और फूल खिलाएँ' },
    'ARCADE-XYLO': { title: 'संगीत ज़ाइलोफ़ोन', sub: 'इंद्रधनुषी पट्टियों पर अंग्रेज़ी धुन बजाएँ' },
    'ARCADE-BALLOON': { title: 'गुब्बारा फोड़ें', sub: 'सही अंग्रेज़ी शब्द वाला गुब्बारा टैप करें' },
    'ARCADE-HUNT': { title: 'चित्र खोज खेल', sub: 'रंगीन दृश्यों में छिपी चीज़ें ढूंढें' },
    'ARCADE-CONNECT': { title: 'रेखा मिलान', sub: 'चित्रों को सही अंग्रेज़ी शब्दों से जोड़ें' },
    'ARCADE-SORT': { title: 'टोकरी छँटाई', sub: 'खाना, जानवर और वस्तुएं अलग-अलग रखें' },
    'ARCADE-CLOCK': { title: 'घड़ी प्रयोगशाला', sub: 'घड़ी की सुइयाँ घुमाकर सही समय सेट करें' },
    'ARCADE-MEMORY': { title: 'मेमोरी कार्ड पलटें', sub: 'याददाश्त से 6 चित्र-शब्द जोड़ियाँ मिलाएँ' },
    'ARCADE-SCRAMBLE': { title: 'शब्द पहेली', sub: 'बिखरे अक्षर चुनकर सही स्पेलिंग बनाएँ' },
    'ARCADE-SENTENCE': { title: 'वाक्य निर्माण', sub: 'शब्द टाइल्स को सही क्रम में सजाएँ' },
    'ARCADE-BLITZ': { title: 'सही या गलत', sub: 'तेज़ चित्र जाँच और लगातार स्ट्रीक' },
  },
  memory: {
    themes: {
      animals: 'प्रकृति व जानवर',
      food: 'भोजन',
      travel: 'यात्रा',
      work: 'काम व तकनीक',
    },
    kicker: 'चित्र को शब्द से मिलाएँ',
    statsFmt: (matched, moves) => `जोड़ियाँ: ${matched}/6 · चालें: ${moves}`,
    newCardsBtn: 'नए कार्ड',
    collectXpBtn: '+50 XP पाएँ',
  },
  scramble: {
    wordFmt: (idx, total) => `शब्द ${idx} / ${total}`,
    solvedFmt: (score) => `सही: ${score}`,
    hearWordBtn: 'शब्द सुनें',
    clearLettersBtn: 'अक्षर हटाएँ',
    finishXpBtn: 'पूरा करें और XP पाएँ',
    nextWordBtn: 'अगला शब्द',
  },
  sentence: {
    kickerFmt: (round, total) => `वाक्य ${round} / ${total}`,
    listenBtn: 'सुनें',
    trayHint: 'नीचे से शब्द सही क्रम में टैप करें...',
    wrongMsg: 'करीब पहुँच गए! शब्दों का क्रम जांचें और फिर कोशिश करें।',
    resetBtn: 'रीसेट',
    checkBtn: 'जाँचें',
    finishXpBtn: 'पूरा करें और XP पाएँ',
    nextSentenceBtn: 'अगला वाक्य',
    sentenceHints: [
      'लाल सेब मीठा है।',
      'नीली व्हेल तेज़ तैरती है।',
      'शेफ़ गरम पिज़्ज़ा पकाते हैं।',
      'हमारी ट्रेन नौ बजे छूटती है।',
      'शिक्षक हर छात्र की मदद करते हैं।',
      'बारिश के लिए छाता लाएँ।',
      'उसने एक साफ़ फ़ोटो खींची।',
      'हर सुबह अपनी किताब पढ़ें।',
    ],
  },
  blitz: {
    kickerFmt: (round, total) => `जाँच ${round} / ${total}`,
    statsFmt: (hits, streak) => `अंक ${hits} · स्ट्रीक ${streak}x`,
    claimPrompt: 'क्या इस चित्र में यह दिखता है:',
    yesBtn: 'हाँ (YES)',
    noBtn: 'नहीं (NO)',
    correctFmt: (word) => `शाबाश! चित्र में "${word}" है।`,
    wrongFmt: (word) => `ओह — चित्र असल में "${word}" दिखाता है।`,
    finishXpBtn: 'पूरा करें और XP पाएँ',
    nextPictureBtn: 'अगला चित्र',
  },
};

export const DE_ARCADE: ArcadeLocale = {
  playgroundHeaderFmt: (count) => `SPIELE-PARADIES (${count} SPIELE)`,
  cards: {
    'ARCADE-ODD': { title: 'Finde den Ausreißer', sub: '1-Tipp-Spaß: Welches Bild sieht anders aus?' },
    'ARCADE-PEEK': { title: 'Guck-Guck-Box', sub: 'Hör dir den Tipp an und öffne die Box' },
    'ARCADE-PAINT': { title: 'Farbenzauber', sub: 'Male fröhliche Bilder mit bunten Farbtöpfen aus' },
    'ARCADE-MONSTER': { title: 'Monster füttern', sub: 'Füttere das hungrige Monster mit gezähltem Obst' },
    'ARCADE-ROCKET': { title: 'Raketenstart', sub: 'Baue eine Rakete und starte ins All' },
    'ARCADE-GARDEN': { title: 'Zaubergarten', sub: 'Gieße Samen mit den passenden Farben zum Blühen' },
    'ARCADE-XYLO': { title: 'Musik-Xylophon', sub: 'Spiele bunte Klangstäbe und englische Melodien' },
    'ARCADE-BALLOON': { title: 'Ballonplatzen', sub: 'Tippe auf den großen Ballon zum gesuchten Wort' },
    'ARCADE-HUNT': { title: 'Suchbild-Jagd', sub: 'Finde versteckte Objekte in bunten Szenen' },
    'ARCADE-CONNECT': { title: 'Linien verbinden', sub: 'Ziehe Linien von Bildern zu englischen Wörtern' },
    'ARCADE-SORT': { title: 'Korb-Sortierer', sub: 'Sortiere Karten in Essen, Tiere & Dinge' },
    'ARCADE-CLOCK': { title: 'Uhrzeit-Labor', sub: 'Drehe echte Uhrzeiger auf die gesuchte Uhrzeit' },
    'ARCADE-MEMORY': { title: 'Memory-Karten', sub: 'Finde 6 Bild-Wort-Paare aus dem Gedächtnis' },
    'ARCADE-SCRAMBLE': { title: 'Buchstabensalat', sub: 'Tippe gemischte Buchstaben in die richtige Reihe' },
    'ARCADE-SENTENCE': { title: 'Satzbaumeister', sub: 'Ordne Wortkärtchen zu einem englischen Satz' },
    'ARCADE-BLITZ': { title: 'Richtig oder Falsch', sub: 'Schnellcheck mit Bild und Serien-Bonus' },
  },
  memory: {
    themes: {
      animals: 'Natur & Tiere',
      food: 'Essen',
      travel: 'Reisen',
      work: 'Technik & Beruf',
    },
    kicker: 'BILD UND WORT VERBINDEN',
    statsFmt: (matched, moves) => `Paare: ${matched}/6 · Züge: ${moves}`,
    newCardsBtn: 'Neue Karten',
    collectXpBtn: '+50 XP sammeln',
  },
  scramble: {
    wordFmt: (idx, total) => `WORT ${idx} VON ${total}`,
    solvedFmt: (score) => `Gelöst: ${score}`,
    hearWordBtn: 'Wort anhören',
    clearLettersBtn: 'Zurücksetzen',
    finishXpBtn: 'Fertig & XP sammeln',
    nextWordBtn: 'Nächstes Wort',
  },
  sentence: {
    kickerFmt: (round, total) => `SATZ ${round} VON ${total}`,
    listenBtn: 'Anhören',
    trayHint: 'Tippe die Wörter unten in der richtigen Reihenfolge an...',
    wrongMsg: 'Fast! Prüfe die Wortstellung und versuche es noch einmal.',
    resetBtn: 'Leeren',
    checkBtn: 'Prüfen',
    finishXpBtn: 'Fertig & XP sammeln',
    nextSentenceBtn: 'Nächster Satz',
    sentenceHints: [
      'Der rote Apfel ist süß.',
      'Ein blauer Wal schwimmt schnell.',
      'Der Koch backt warme Pizza.',
      'Unser Zug fährt um neun Uhr ab.',
      'Die Lehrkraft hilft jedem Schüler.',
      'Bring einen Regenschirm für den Regen mit.',
      'Sie hat ein klares Foto gemacht.',
      'Lies dein Buch jeden Morgen.',
    ],
  },
  blitz: {
    kickerFmt: (round, total) => `CHECK ${round} VON ${total}`,
    statsFmt: (hits, streak) => `Punkte ${hits} · Serie ${streak}x`,
    claimPrompt: 'Zeigt dieses Bild wirklich:',
    yesBtn: 'JA',
    noBtn: 'NEIN',
    correctFmt: (word) => `Super! Auf dem Bild ist „${word}“.`,
    wrongFmt: (word) => `Ups — das Bild zeigt eigentlich „${word}“.`,
    finishXpBtn: 'Fertig & XP sammeln',
    nextPictureBtn: 'Nächstes Bild',
  },
};

export const ARCADE_BUNDLES: Partial<Record<SourceLanguage, ArcadeLocale>> = {
  en: EN_ARCADE,
  hi: HI_ARCADE,
  de: DE_ARCADE,
  zh: ZH_ARCADE,
  es: ES_ARCADE,
  ar: AR_ARCADE,
  fr: FR_ARCADE,
};

export function resolveArcadeLocale(lang: SourceLanguage): ArcadeLocale {
  return ARCADE_BUNDLES[lang] ?? EN_ARCADE;
}

export function useArcadeLocale(): ArcadeLocale {
  const { sourceLang } = useI18n();
  return resolveArcadeLocale(sourceLang);
}
