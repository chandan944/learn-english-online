import type { KidsGameId, KidsLessonId } from '../../data/kids';
import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_KIDS_BASE } from './kids.base.zh';
import { ES_KIDS_BASE } from './kids.base.es';
import { AR_KIDS_BASE } from './kids.base.ar';
import { FR_KIDS_BASE } from './kids.base.fr';

export interface KidsBaseLocale {
  titleZone: string;
  titleLessonFallback: string;
  titleGameFallback: string;
  steps: Record<KidsLessonId, { title: string; shortDesc: string }>;
  games: Record<KidsGameId, { title: string; shortDesc: string }>;
  hub: {
    stepWord: string;
    ofWord: string;
    starsWord: string;
    startPrefix: string;
    playGamesPrefix: string;
    pathTitle: string;
  };
  lessonUi: {
    vowelTag: string;
    hearLetterPrefix: string;
    hearAll: string;
    colorKind: string;
    shapeKind: string;
    readAloud: string;
    playStepGame: string;
    nextStep: string;
    finishNext: string;
  };
  memory: {
    championKicker: string;
    matchedAllTitle: string;
    playNewAnimals: string;
    backToPath: string;
    tapToFlip: string;
    pairsPrefix: string;
  };
  scramble: {
    starKicker: string;
    spelledAllTitle: string;
    playAgain: string;
    backToPath: string;
    wordWord: string;
    ofWord: string;
    hearBtn: string;
    seeReward: string;
    nextWord: string;
    clearLetters: string;
  };
  quiz: {
    superStarKicker: string;
    youScoredPrefix: string;
    awesomeSub: string;
    playAgain: string;
    backToPath: string;
    roundWord: string;
    ofWord: string;
    starsPrefix: string;
    hearQuestion: string;
    nextBtn: string;
    seeReward: string;
    howManyDots: string;
    tapLetterFmt: (letter: string, word: string) => string;
    spellWordFmt: (masked: string) => string;
    letterOptionFmt: (letter: string) => string;
    findColorShapeFmt: (name: string) => string;
    whoSaysFmt: (sound: string) => string;
    whichRideFmt: (tag: string) => string;
    oppositeOfFmt: (leftWord: string) => string;
  };
}

export const EN_KIDS_BASE: KidsBaseLocale = {
  titleZone: 'Kids Zone',
  titleLessonFallback: 'Kids Lesson',
  titleGameFallback: 'Kids Game',
  steps: {
    abc: { title: 'ABC Alphabet', shortDesc: '26 letters with big pictures & phonics' },
    phonics: { title: 'Phonics & Sounds', shortDesc: '14 word families and 56 sound words' },
    numbers: { title: 'Numbers 1 to 100', shortDesc: 'Visual stars and tens counting blocks' },
    colors_shapes: { title: 'Colors & Shapes', shortDesc: '12 bright colors and 10 cute shapes' },
    animals: { title: 'Animal Friends', shortDesc: '18 wild, farm & ocean creatures' },
    food: { title: 'Yummy Food', shortDesc: '16 healthy fruits, meals and snacks' },
    opposites: { title: 'Opposites Match', shortDesc: '12 clear visual contrast word pairs' },
    body_clothes: { title: 'My Body & Clothes', shortDesc: '12 body parts & cozy outfits' },
    weather_nature: { title: 'Weather & Nature', shortDesc: '12 sky, seasons and garden cards' },
    vehicles: { title: 'Rides & Space', shortDesc: '10 fast cars, trains, boats & rockets' },
    sight_words: { title: 'First Sight Words', shortDesc: '16 high-frequency words & easy actions' },
    stories: { title: 'Picture Stories', shortDesc: '12 read-along short visual storybooks' },
    emotions: { title: 'Feelings & Kindness', shortDesc: '10 friendly feelings & magic polite words' },
    days_seasons: { title: 'Days & Seasons', shortDesc: 'All 7 weekdays and 4 seasonal scenes' },
    jobs_helpers: { title: 'Community Helpers', shortDesc: '8 everyday heroes helping everyone' },
  },
  games: {
    odd_one_out: { title: 'Odd One Out', shortDesc: '1-tap fun: spot which card looks silly' },
    peekaboo: { title: 'Peekaboo Box', shortDesc: 'Guess who is hiding from the clue' },
    paint_trace: { title: 'Color Splash', shortDesc: 'Tap bright paint pots to color scenes' },
    feed_monster: { title: 'Feed Monster', shortDesc: 'Feed yummy food & count to the monster' },
    rocket_launch: { title: 'Build & Blastoff', shortDesc: 'Build a rocket & count 1-2-3 launch' },
    magic_garden: { title: 'Magic Garden', shortDesc: 'Water seeds & grow blooming flowers' },
    musical_xylophone: { title: 'Music Xylophone', shortDesc: 'Tap rainbow keys to play & hear words' },
    pop_letter: { title: 'Letter Pop', shortDesc: 'Find the right ABC picture card' },
    spell_word: { title: 'Spell Word', shortDesc: 'Pick the missing phonics letter' },
    count_stars: { title: 'Count & Match', shortDesc: 'Count bright visual dots shown' },
    color_shape: { title: 'Color & Shape', shortDesc: 'Tap matching painted shape' },
    animal_sound: { title: 'Animal Safari', shortDesc: 'Match cute animals to sounds' },
    opposite_match: { title: 'Opposites Snap', shortDesc: 'Pick the opposite picture pair' },
    vehicle_ride: { title: 'Ride & Sound', shortDesc: 'Match vehicles to sounds & clues' },
    weather_pick: { title: 'Weather Helper', shortDesc: 'Pick what fits sunny or rainy sky' },
    memory_flip: { title: 'Animal Flip Pairs', shortDesc: 'Flip cute cards to find animal pairs' },
    kid_scramble: { title: 'Letter Scramble', shortDesc: 'Tap ABC letter blocks in order' },
    balloon_pop: { title: 'Balloon Sound Pop', shortDesc: 'Tap floating balloons matching voice' },
    picture_hunt: { title: 'Scene Picture Hunt', shortDesc: 'Find hidden objects inside big scenes' },
  },
  hub: {
    stepWord: 'KIDS STEP',
    ofWord: 'OF',
    starsWord: 'stars',
    startPrefix: 'Start',
    playGamesPrefix: 'PLAY & LEARN GAMES',
    pathTitle: '15-STEP KIDS LEARNING PATH',
  },
  lessonUi: {
    vowelTag: 'VOWEL',
    hearLetterPrefix: 'Hear Letter',
    hearAll: 'Hear All',
    colorKind: 'Color',
    shapeKind: 'Shape',
    readAloud: 'Read Aloud',
    playStepGame: 'Play Step Game',
    nextStep: 'Next Step',
    finishNext: 'Finish & Next',
  },
  memory: {
    championKicker: 'MEMORY CHAMPION!',
    matchedAllTitle: 'All 4 animal pairs matched!',
    playNewAnimals: 'Play New Animals',
    backToPath: 'Back to Kids Path',
    tapToFlip: 'TAP TO FLIP ANIMALS',
    pairsPrefix: 'Pairs:',
  },
  scramble: {
    starKicker: 'WORD BUILDER STAR!',
    spelledAllTitle: 'You spelled all 8 words!',
    playAgain: 'Play Again',
    backToPath: 'Back to Kids Path',
    wordWord: 'WORD',
    ofWord: 'OF',
    hearBtn: 'Hear',
    seeReward: 'See Reward',
    nextWord: 'Next Word',
    clearLetters: 'Clear Letters',
  },
  quiz: {
    superStarKicker: 'SUPER STAR!',
    youScoredPrefix: 'You scored',
    awesomeSub: 'Awesome visual English practice!',
    playAgain: 'Play Again',
    backToPath: 'Back to Kids Path',
    roundWord: 'ROUND',
    ofWord: 'OF',
    starsPrefix: 'Stars:',
    hearQuestion: 'Hear Question',
    nextBtn: 'Next',
    seeReward: 'See Reward',
    howManyDots: 'How many bright dots do you see?',
    tapLetterFmt: (letter, word) => `Tap letter ${letter} (${word})`,
    spellWordFmt: (masked) => `Spell the word: ${masked}`,
    letterOptionFmt: (letter) => `Letter ${letter}`,
    findColorShapeFmt: (name) => `Find the ${name}!`,
    whoSaysFmt: (sound) => `Who says "${sound}"?`,
    whichRideFmt: (tag) => `Which ride goes "${tag}"?`,
    oppositeOfFmt: (leftWord) => `Opposite of "${leftWord}" is...`,
  },
};

export const HI_KIDS_BASE: KidsBaseLocale = {
  titleZone: 'बाल संसार (Kids)',
  titleLessonFallback: 'बच्चों का पाठ',
  titleGameFallback: 'बच्चों का खेल',
  steps: {
    abc: { title: 'ABC वर्णमाला', shortDesc: 'बड़े चित्रों और ध्वनियों संग 26 अक्षर' },
    phonics: { title: 'फ़ोनिक्स और ध्वनियाँ', shortDesc: '14 शब्द परिवार और 56 ध्वनि शब्द' },
    numbers: { title: '1 से 100 गिनती', shortDesc: 'सितारों और दहाई ब्लॉक से मज़ेदार गिनती' },
    colors_shapes: { title: 'रंग और आकार', shortDesc: '12 चमकीले रंग और 10 प्यारे आकार' },
    animals: { title: 'नन्हे पशु दोस्त', shortDesc: 'जंगल, खेत और समुद्र के प्यारे जीव' },
    food: { title: 'स्वादिष्ट भोजन', shortDesc: 'फल, नाश्ता और पौष्टिक व्यंजन' },
    opposites: { title: 'विलोम शब्द मिलान', shortDesc: '12 आसान चित्र-आधारित उल्टे शब्द जोड़े' },
    body_clothes: { title: 'मेरा शरीर और कपड़े', shortDesc: '12 शरीर के अंग और पहनावे की चीज़ें' },
    weather_nature: { title: 'मौसम और प्रकृति', shortDesc: '12 आकाश, मौसम और बग़ीचे के कार्ड' },
    vehicles: { title: 'वाहन और अंतरिक्ष', shortDesc: '10 तेज़ कार, ट्रेन, नाव और रॉकेट' },
    sight_words: { title: 'पहले मुख्य शब्द', shortDesc: 'रोज़ बोलने वाले 16 ज़रूरी छोटे शब्द' },
    stories: { title: 'सचित्र बाल कहानियाँ', shortDesc: '12 छोटी बोलती-पढ़ती चित्र कथाएँ' },
    emotions: { title: 'भावनाएँ और अच्छे शब्द', shortDesc: '10 मन के भाव और प्यारे शिष्टाचार शब्द' },
    days_seasons: { title: 'दिन और मौसम', shortDesc: 'सप्ताह के 7 दिन और 4 सुंदर ऋतुएँ' },
    jobs_helpers: { title: 'हमारे मददगार साथी', shortDesc: 'सबकी मदद करने वाले 8 रोज़मर्रा के नायक' },
  },
  games: {
    odd_one_out: { title: 'अलग कार्ड खोजो', shortDesc: 'एक टैप: जो सबसे अलग दिखे उसे पहचानें' },
    peekaboo: { title: 'छुपन-छुपाई डिब्बा', shortDesc: 'संकेत पढ़कर छिपे हुए दोस्त को पहचानें' },
    paint_trace: { title: 'रंगों की बौछार', shortDesc: 'रंग के डिब्बे दबाकर प्यारे दृश्य रंगें' },
    feed_monster: { title: 'मॉन्स्टर को खिलाओ', shortDesc: 'नन्हे मॉन्स्टर को स्वादिष्ट फल खिलाएँ और गिनें' },
    rocket_launch: { title: 'रॉकेट बनाओ और उड़ाओ', shortDesc: 'रॉकेट जोड़ें और 1-2-3 बोलकर उड़ान भरें' },
    magic_garden: { title: 'जादुई बग़ीचा', shortDesc: 'बीज को पानी दें और सुंदर फूल उगाएँ' },
    musical_xylophone: { title: 'संगीतमय ज़ाइलोफ़ोन', shortDesc: 'इंद्रधनुषी पट्टियाँ बजाएँ और शब्द सुनें' },
    pop_letter: { title: 'अक्षर पॉप', shortDesc: 'सही ABC चित्र कार्ड ढूँढकर टैप करें' },
    spell_word: { title: 'शब्द पूरा करो', shortDesc: 'छूटा हुआ सही अंग्रेज़ी अक्षर चुनें' },
    count_stars: { title: 'गिनो और मिलाओ', shortDesc: 'स्क्रीन के चमकीले बिंदु गिनकर अंक चुनें' },
    color_shape: { title: 'रंग और आकार', shortDesc: 'पूछे गए रंग या आकार पर टैप करें' },
    animal_sound: { title: 'पशु सफ़ारी', shortDesc: 'प्यारी आवाज़ सुनकर सही जानवर चुनें' },
    opposite_match: { title: 'विलोम जोड़ी', shortDesc: 'दिए गए शब्द का उल्टा चित्र चुनें' },
    vehicle_ride: { title: 'सवारी और आवाज़', shortDesc: 'आवाज़ व संकेत से सही वाहन पहचानें' },
    weather_pick: { title: 'मौसम सहायक', shortDesc: 'धूप या बारिश के हिसाब से सही चीज़ चुनें' },
    memory_flip: { title: 'पशु जोड़ी स्मृति', shortDesc: 'कार्ड पलटकर एक जैसे जानवर मिलाएँ' },
    kid_scramble: { title: 'अक्षर सजाओ', shortDesc: 'सही क्रम में अक्षर दबाकर शब्द बनाएँ' },
    balloon_pop: { title: 'गुब्बारा ध्वनि पॉप', shortDesc: 'आवाज़ सुनकर उड़ता हुआ सही गुब्बारा फोड़ें' },
    picture_hunt: { title: 'चित्र खोज यात्रा', shortDesc: 'बड़े दृश्य में छिपी हुई चीज़ें ढूँढें' },
  },
  hub: {
    stepWord: 'बाल कदम',
    ofWord: '/',
    starsWord: 'सितारे',
    startPrefix: 'शुरू करें:',
    playGamesPrefix: 'खेल-खेल में सीखें',
    pathTitle: '15-चरणीय बाल शिक्षण पथ',
  },
  lessonUi: {
    vowelTag: 'स्वर',
    hearLetterPrefix: 'अक्षर सुनें:',
    hearAll: 'सभी सुनें',
    colorKind: 'रंग',
    shapeKind: 'आकार',
    readAloud: 'पढ़कर सुनें',
    playStepGame: 'कदम का खेल खेलें',
    nextStep: 'अगला कदम',
    finishNext: 'पूरा कर आगे बढ़ें',
  },
  memory: {
    championKicker: 'स्मृति चैंपियन!',
    matchedAllTitle: 'सभी 4 पशु जोड़े मिल गए!',
    playNewAnimals: 'नए जानवरों संग खेलें',
    backToPath: 'बाल पथ पर लौटें',
    tapToFlip: 'पशु कार्ड पलटकर मिलाएँ',
    pairsPrefix: 'जोड़े:',
  },
  scramble: {
    starKicker: 'शब्द-निर्माता सितारा!',
    spelledAllTitle: 'आपने सभी 8 शब्द सही बनाए!',
    playAgain: 'फिर से खेलें',
    backToPath: 'बाल पथ पर लौटें',
    wordWord: 'शब्द',
    ofWord: '/',
    hearBtn: 'सुनें',
    seeReward: 'इनाम देखें',
    nextWord: 'अगला शब्द',
    clearLetters: 'अक्षर साफ़ करें',
  },
  quiz: {
    superStarKicker: 'सुपर स्टार!',
    youScoredPrefix: 'आपका स्कोर:',
    awesomeSub: 'शानदार सचित्र अंग्रेज़ी अभ्यास!',
    playAgain: 'फिर से खेलें',
    backToPath: 'बाल पथ पर लौटें',
    roundWord: 'दौर',
    ofWord: '/',
    starsPrefix: 'सितारे:',
    hearQuestion: 'सवाल सुनें',
    nextBtn: 'आगे बढ़ें',
    seeReward: 'इनाम देखें',
    howManyDots: 'आपको कितने चमकीले बिंदु दिख रहे हैं?',
    tapLetterFmt: (letter, word) => `अक्षर ${letter} चुनें (${word})`,
    spellWordFmt: (masked) => `शब्द पूरा करें: ${masked}`,
    letterOptionFmt: (letter) => `अक्षर ${letter}`,
    findColorShapeFmt: (name) => `${name} खोजकर टैप करें!`,
    whoSaysFmt: (sound) => `“${sound}” कौन बोलता है?`,
    whichRideFmt: (tag) => `कौन-सी सवारी “${tag}” करती है?`,
    oppositeOfFmt: (leftWord) => `“${leftWord}” का उल्टा शब्द है...`,
  },
};

export const DE_KIDS_BASE: KidsBaseLocale = {
  titleZone: 'Kinderbereich',
  titleLessonFallback: 'Kinder-Lektion',
  titleGameFallback: 'Kinderspiel',
  steps: {
    abc: { title: 'ABC-Alphabet', shortDesc: '26 Buchstaben mit großen Bildern & Lauten' },
    phonics: { title: 'Laute & Wortfamilien', shortDesc: '14 Wortfamilien und 56 Klangwörter' },
    numbers: { title: 'Zahlen 1 bis 100', shortDesc: 'Zählen mit Sternen und Zehnerblöcken' },
    colors_shapes: { title: 'Farben & Formen', shortDesc: '12 leuchtende Farben & 10 lustige Formen' },
    animals: { title: 'Tierfreunde', shortDesc: 'Tiere aus Wald, Bauernhof und Ozean' },
    food: { title: 'Leckeres Essen', shortDesc: 'Obst, Mahlzeiten und gesunde Snacks' },
    opposites: { title: 'Gegenteile', shortDesc: '12 anschauliche Wortpaare zum Vergleichen' },
    body_clothes: { title: 'Körper & Kleidung', shortDesc: '12 Körperteile & gemütliche Outfits' },
    weather_nature: { title: 'Wetter & Natur', shortDesc: '12 Himmels-, Jahreszeiten- & Gartenkarten' },
    vehicles: { title: 'Fahrzeuge & Weltall', shortDesc: '10 schnelle Autos, Züge, Boote & Raketen' },
    sight_words: { title: 'Erste Sichtwörter', shortDesc: '16 wichtige Grundwörter & Aktionen' },
    stories: { title: 'Bildergeschichten', shortDesc: '12 kurze Mitlese-Bilderbücher' },
    emotions: { title: 'Gefühle & Höflichkeit', shortDesc: '10 Gefühle & freundliche Zauberwörter' },
    days_seasons: { title: 'Tage & Jahreszeiten', shortDesc: 'Alle 7 Wochentage und 4 Jahreszeiten' },
    jobs_helpers: { title: 'Alltagshelden', shortDesc: '8 Berufe, die allen jeden Tag helfen' },
  },
  games: {
    odd_one_out: { title: 'Was passt nicht?', shortDesc: '1-Klick-Spaß: Finde das andere Bild' },
    peekaboo: { title: 'Guck-Guck-Box', shortDesc: 'Rate anhand des Tipps, wer sich versteckt' },
    paint_trace: { title: 'Farbklecks', shortDesc: 'Tippe auf Farbtöpfe und male Szenen bunt' },
    feed_monster: { title: 'Monster füttern', shortDesc: 'Füttere das Monster & zähle leckere Snacks' },
    rocket_launch: { title: 'Raketenstart', shortDesc: 'Baue eine Rakete & starte beim Countdown' },
    magic_garden: { title: 'Zaubergarten', shortDesc: 'Gieße Samen und lass bunte Blumen blühen' },
    musical_xylophone: { title: 'Musik-Xylophon', shortDesc: 'Spiele bunte Tasten & höre englische Wörter' },
    pop_letter: { title: 'Buchstaben-Pop', shortDesc: 'Finde die richtige ABC-Bildkarte' },
    spell_word: { title: 'Wort ergänzen', shortDesc: 'Wähle den fehlenden Buchstaben aus' },
    count_stars: { title: 'Zählen & Finden', shortDesc: 'Zähle die leuchtenden Punkte im Bild' },
    color_shape: { title: 'Farbe & Form', shortDesc: 'Tippe auf die passende bunte Form' },
    animal_sound: { title: 'Tier-Safari', shortDesc: 'Ordne süße Tiere ihren Geräuschen zu' },
    opposite_match: { title: 'Gegenteile-Paar', shortDesc: 'Finde das passende Gegenbild' },
    vehicle_ride: { title: 'Fahren & Tönen', shortDesc: 'Ordne Fahrzeuge ihren Geräuschen zu' },
    weather_pick: { title: 'Wetter-Helfer', shortDesc: 'Wähle, was zu Sonne oder Regen passt' },
    memory_flip: { title: 'Tier-Memory', shortDesc: 'Decke Karten auf und finde Tierpaare' },
    kid_scramble: { title: 'Buchstabensalat', shortDesc: 'Tippe Buchstaben in der richtigen Reihenfolge' },
    balloon_pop: { title: 'Ballon-Klangspiel', shortDesc: 'Lass den Ballon zum gehörten Wort platzen' },
    picture_hunt: { title: 'Wimmelbild-Suche', shortDesc: 'Finde versteckte Dinge in großen Szenen' },
  },
  hub: {
    stepWord: 'KINDERSCHRITT',
    ofWord: 'VON',
    starsWord: 'Sterne',
    startPrefix: 'Start:',
    playGamesPrefix: 'SPIELEND LERNEN',
    pathTitle: '15-SCHRITTE-LERNPFAD FÜR KINDER',
  },
  lessonUi: {
    vowelTag: 'VOKAL',
    hearLetterPrefix: 'Buchstabe hören:',
    hearAll: 'Alle anhören',
    colorKind: 'Farbe',
    shapeKind: 'Form',
    readAloud: 'Vorlesen',
    playStepGame: 'Lernspiel starten',
    nextStep: 'Nächster Schritt',
    finishNext: 'Fertig & Weiter',
  },
  memory: {
    championKicker: 'GEDÄCHTNIS-CHAMPION!',
    matchedAllTitle: 'Alle 4 Tierpaare gefunden!',
    playNewAnimals: 'Neue Tiere spielen',
    backToPath: 'Zurück zum Kinderpfad',
    tapToFlip: 'TIPPE ZUM UMDREHEN',
    pairsPrefix: 'Paare:',
  },
  scramble: {
    starKicker: 'WORTBAU-STAR!',
    spelledAllTitle: 'Du hast alle 8 Wörter richtig buchstabiert!',
    playAgain: 'Nochmal spielen',
    backToPath: 'Zurück zum Kinderpfad',
    wordWord: 'WORT',
    ofWord: 'VON',
    hearBtn: 'Anhören',
    seeReward: 'Belohnung ansehen',
    nextWord: 'Nächstes Wort',
    clearLetters: 'Buchstaben löschen',
  },
  quiz: {
    superStarKicker: 'SUPERSTAR!',
    youScoredPrefix: 'Deine Punktzahl:',
    awesomeSub: 'Tolles visuelles Englischtraining!',
    playAgain: 'Nochmal spielen',
    backToPath: 'Zurück zum Kinderpfad',
    roundWord: 'RUNDE',
    ofWord: 'VON',
    starsPrefix: 'Sterne:',
    hearQuestion: 'Frage anhören',
    nextBtn: 'Weiter',
    seeReward: 'Belohnung ansehen',
    howManyDots: 'Wie viele bunte Punkte siehst du?',
    tapLetterFmt: (letter, word) => `Tippe auf Buchstabe ${letter} (${word})`,
    spellWordFmt: (masked) => `Buchstabiere das Wort: ${masked}`,
    letterOptionFmt: (letter) => `Buchstabe ${letter}`,
    findColorShapeFmt: (name) => `Finde: ${name}!`,
    whoSaysFmt: (sound) => `Wer macht „${sound}“?`,
    whichRideFmt: (tag) => `Welches Fahrzeug macht „${tag}“?`,
    oppositeOfFmt: (leftWord) => `Das Gegenteil von „${leftWord}“ ist...`,
  },
};

export const KIDS_BASE_BUNDLES: Partial<Record<SourceLanguage, KidsBaseLocale>> = {
  en: EN_KIDS_BASE,
  hi: HI_KIDS_BASE,
  de: DE_KIDS_BASE,
  zh: ZH_KIDS_BASE,
  es: ES_KIDS_BASE,
  ar: AR_KIDS_BASE,
  fr: FR_KIDS_BASE,
};

export function resolveKidsBaseLocale(
  lang: SourceLanguage,
  showNativeHints: boolean
): KidsBaseLocale {
  if (lang === 'en' || !showNativeHints) return EN_KIDS_BASE;
  return KIDS_BASE_BUNDLES[lang] ?? EN_KIDS_BASE;
}

export function useKidsBaseLocale(): KidsBaseLocale {
  const { sourceLang, showNativeHints } = useI18n();
  return resolveKidsBaseLocale(sourceLang, showNativeHints);
}
