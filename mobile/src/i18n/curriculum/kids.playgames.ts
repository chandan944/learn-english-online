import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_KIDS_PLAY } from './kids.playgames.zh';
import { ES_KIDS_PLAY } from './kids.playgames.es';
import { AR_KIDS_PLAY } from './kids.playgames.ar';
import { FR_KIDS_PLAY } from './kids.playgames.fr';

export interface KidsPlayLocale {
  monster: {
    kicker: string;
    hearBtn: string;
    initialMsg: string;
    nextOrderMsg: string;
    foodNames: Record<'apple' | 'banana' | 'cookie' | 'strawberry', string>;
    prompts: [string, string, string, string];
    yumCountFmt: (count: number, total: number) => string;
    fullFmt: (pluralWord: string) => string;
    wantsFmt: (pluralWord: string) => string;
    finishBtn: string;
    nextOrderBtn: string;
  };
  paint: {
    kicker: string;
    coloredSuffix: string;
    initialTip: string;
    nextSceneTip: string;
    doneSpeechBubble: string;
    promptFmt: (part: string, color: string) => string;
    doneFmt: (sceneTitle: string) => string;
    stepFmt: (color: string, part: string) => string;
    wrongColorFmt: (color: string, part: string) => string;
    colors: Record<'red' | 'yellow' | 'blue' | 'green' | 'orange', string>;
    scenes: [string, string];
    parts: Record<'sun' | 'roof' | 'door' | 'tree' | 'sea' | 'sail' | 'boat', string>;
    finishBtn: string;
    nextBtn: string;
  };
  rocket: {
    kicker: string;
    fuelPrefix: string;
    step1: string;
    step2: string;
    step3: string;
    blastOffBtn: string;
    launchedMsg: string;
    collectBtn: string;
    colors: Record<'red' | 'yellow' | 'blue', string>;
    pilots: Record<'monkey' | 'puppy' | 'rabbit', string>;
    numbers: [string, string, string];
  };
  garden: {
    kicker: string;
    bloomsPrefix: string;
    allBloomed: string;
    clues: [string, string, string, string];
    colors: [string, string, string, string];
    completeBtn: string;
  };
  xylophone: {
    kicker: string;
    notesPrefix: string;
    spotlightHint: string;
    songDoneMsg: string;
    tapKeyFmt: (colorLabel: string) => string;
    keys: [
      { color: string; word: string },
      { color: string; word: string },
      { color: string; word: string },
      { color: string; word: string },
      { color: string; word: string },
      { color: string; word: string }
    ];
    completeBtn: string;
  };
  oddOneOut: {
    kicker: string;
    badge: string;
    question: string;
    wrongMsg: string;
    whyList: [string, string, string, string, string];
    wordsNative?: Record<string, string>;
    finishBtn: string;
    nextBtn: string;
  };
  peekaboo: {
    kicker: string;
    hearClue: string;
    initialHint: string;
    wrongHint: string;
    revealedFmt: (name: string) => string;
    clues: [string, string, string, string, string];
    animalsNative: Record<'puppy' | 'duck' | 'frog' | 'lion' | 'cat' | 'bear' | 'owl' | 'rabbit' | 'elephant' | 'monkey', string>;
    finishBtn: string;
    nextBtn: string;
  };
}

const EN_KIDS_PLAY: KidsPlayLocale = {
  monster: {
    kicker: 'MONSTER CAFE',
    hearBtn: 'Hear',
    initialMsg: 'Tap the food Monster asks for!',
    nextOrderMsg: 'Tap the food below!',
    foodNames: {
      apple: 'Apple',
      banana: 'Banana',
      cookie: 'Cookie',
      strawberry: 'Strawberry',
    },
    prompts: [
      'Feed 3 Apples!',
      'Feed 2 Bananas!',
      'Feed 4 Cookies!',
      'Feed 3 Strawberries!',
    ],
    yumCountFmt: (count, total) => `Yum! ${count} of ${total}!`,
    fullFmt: (plural) => `Yay! Tummy full of ${plural}!`,
    wantsFmt: (plural) => `Monster wants ${plural}!`,
    finishBtn: 'Finish & Earn Star!',
    nextOrderBtn: 'Next Hungry Order',
  },
  paint: {
    kicker: 'COLOR SPLASH',
    coloredSuffix: 'colored',
    initialTip: 'Pick a color pot, then tap the matching shape!',
    nextSceneTip: 'Pick a color pot, then tap the shape!',
    doneSpeechBubble: 'Picture Colored!',
    promptFmt: (part, color) => `Color the ${part} ${color}!`,
    doneFmt: (title) => `Yay! You painted the ${title}!`,
    stepFmt: (color, part) => `Lovely! ${color} ${part}!`,
    wrongColorFmt: (color, part) => `Pick ${color} paint for the ${part}!`,
    colors: { red: 'Red', yellow: 'Yellow', blue: 'Blue', green: 'Green', orange: 'Orange' },
    scenes: ['Sunny Cottage', 'Happy Sailboat'],
    parts: { sun: 'Sun', roof: 'Roof', door: 'Door', tree: 'Tree', sea: 'Ocean', sail: 'Sail', boat: 'Boat' },
    finishBtn: 'Finish & Earn Star!',
    nextBtn: 'Next Coloring Scene',
  },
  rocket: {
    kicker: 'BUILD & LAUNCH ROCKET',
    fuelPrefix: 'Fuel:',
    step1: '1. Pick a color for the rocket top!',
    step2: '2. Pick a cute Animal Pilot!',
    step3: '3. Tap 1, 2, 3 to load fuel!',
    blastOffBtn: 'BLAST OFF!',
    launchedMsg: 'Zoom! Your rocket is in space!',
    collectBtn: 'Collect Star Reward!',
    colors: { red: 'Red', yellow: 'Yellow', blue: 'Blue' },
    pilots: { monkey: 'Monkey', puppy: 'Puppy', rabbit: 'Rabbit' },
    numbers: ['One', 'Two', 'Three'],
  },
  garden: {
    kicker: 'MAGIC GARDEN GROW',
    bloomsPrefix: 'Blooms:',
    allBloomed: 'Every magic flower bloomed!',
    clues: [
      'Water pot 1 with Yellow!',
      'Water pot 2 with Blue!',
      'Water pot 3 with Green!',
      'Water pot 4 with Pink!',
    ],
    colors: ['Yellow', 'Blue', 'Green', 'Pink'],
    completeBtn: 'Garden Complete! Earn Star',
  },
  xylophone: {
    kicker: 'RAINBOW XYLOPHONE',
    notesPrefix: 'Notes:',
    spotlightHint: 'Tap keys below cleanly — tap here to hear',
    songDoneMsg: 'Awesome melody! Keep playing notes or collect your star!',
    tapKeyFmt: (colorLabel) => `Tap the highlighted "${colorLabel}" key!`,
    keys: [
      { color: 'Red', word: 'Apple' },
      { color: 'Orange', word: 'Orange' },
      { color: 'Yellow', word: 'Sun' },
      { color: 'Green', word: 'Frog' },
      { color: 'Blue', word: 'Whale' },
      { color: 'Purple', word: 'Grapes' },
    ],
    completeBtn: 'Song Complete! Collect Star',
  },
  oddOneOut: {
    kicker: 'ODD ONE OUT',
    badge: '1-Tap Quiz',
    question: 'Which picture does NOT belong with the others?',
    wrongMsg: 'That one fits the group! Try another card.',
    whyList: [
      'Bus is a ride, not food!',
      'Clock is not an animal!',
      'Chair stays in a room!',
      'Bread is food, not in the sky!',
      'Whale lives in the ocean!',
    ],
    finishBtn: 'Finish & Collect Star!',
    nextBtn: 'Next Puzzle',
  },
  peekaboo: {
    kicker: 'PEEKABOO BOX',
    hearClue: 'Hear Clue',
    initialHint: 'Tap an animal below to open the box!',
    wrongHint: 'Not quite! Listen to the clue and try again!',
    revealedFmt: (name) => `Peekaboo! It is the cute ${name}!`,
    clues: [
      'Who says "Woof woof!" and wags a tail?',
      'Who swims in the pond and says "Quack!"?',
      'Who is green and jumps high: "Ribbit!"?',
      'Who has tall ears and loves crunchy carrots?',
      'Who is the king with a big golden mane?',
    ],
    animalsNative: {
      puppy: 'Puppy', duck: 'Duck', frog: 'Frog', lion: 'Lion', cat: 'Cat',
      bear: 'Bear', owl: 'Owl', rabbit: 'Rabbit', elephant: 'Elephant', monkey: 'Monkey',
    },
    finishBtn: 'Finish & Collect Star!',
    nextBtn: 'Next Peekaboo Box',
  },
};

const HI_KIDS_PLAY: KidsPlayLocale = {
  monster: {
    kicker: 'मॉन्स्टर कैफ़े',
    hearBtn: 'सुनें',
    initialMsg: 'मॉन्स्टर जो माँगे, उस खाने पर टैप करें!',
    nextOrderMsg: 'नीचे दिए खाने पर टैप करें!',
    foodNames: {
      apple: 'सेब (Apple)',
      banana: 'केला (Banana)',
      cookie: 'कुकी / बिस्कुट (Cookie)',
      strawberry: 'स्ट्रॉबेरी (Strawberry)',
    },
    prompts: [
      '3 सेब (Apples) खिलाएँ!',
      '2 केले (Bananas) खिलाएँ!',
      '4 कुकी (Cookies) खिलाएँ!',
      '3 स्ट्रॉबेरी (Strawberries) खिलाएँ!',
    ],
    yumCountFmt: (count, total) => `स्वादिष्ट! ${total} में से ${count}!`,
    fullFmt: (plural) => `वाह! मॉन्स्टर का पेट ${plural} से भर गया!`,
    wantsFmt: (plural) => `मॉन्स्टर को ${plural} चाहिए!`,
    finishBtn: 'पूरा करें व सितारा पाएँ!',
    nextOrderBtn: 'अगला मज़ेदार ऑर्डर',
  },
  paint: {
    kicker: 'रंगों की बौछार',
    coloredSuffix: 'रंगे गए',
    initialTip: 'पहले एक रंग का डिब्बा चुनें, फिर चित्र पर टैप करें!',
    nextSceneTip: 'रंग चुनें, फिर सही हिस्से पर टैप करें!',
    doneSpeechBubble: 'पूरा चित्र रंग गया!',
    promptFmt: (part, color) => `${part} को ${color} रंग से रंगें!`,
    doneFmt: (title) => `वाह! आपने “${title}” रंग दिया!`,
    stepFmt: (color, part) => `सुंदर! ${color} ${part}!`,
    wrongColorFmt: (color, part) => `${part} के लिए ${color} रंग चुनें!`,
    colors: { red: 'लाल', yellow: 'पीला', blue: 'नीला', green: 'हरा', orange: 'नारंगी' },
    scenes: ['धूप वाली कुटिया', 'खुशहाल नाव'],
    parts: { sun: 'सूरज', roof: 'छत', door: 'दरवाज़ा', tree: 'पेड़', sea: 'समुद्र', sail: 'पाल', boat: 'नाव' },
    finishBtn: 'पूरा करें व सितारा पाएँ!',
    nextBtn: 'अगला रंगने का दृश्य',
  },
  rocket: {
    kicker: 'रॉकेट बनाएँ और उड़ाएँ',
    fuelPrefix: 'ईंधन:',
    step1: '1. रॉकेट के ऊपरी हिस्से का रंग चुनें!',
    step2: '2. एक प्यारा पशु पायलट चुनें!',
    step3: '3. ईंधन भरने के लिए 1, 2, 3 दबाएँ!',
    blastOffBtn: 'उड़ान भरें (BLAST OFF)!',
    launchedMsg: 'धूम! आपका रॉकेट अंतरिक्ष में पहुँच गया!',
    collectBtn: 'सितारा इनाम लें!',
    colors: { red: 'लाल', yellow: 'पीला', blue: 'नीला' },
    pilots: { monkey: 'बंदर (Monkey)', puppy: 'पिल्ला (Puppy)', rabbit: 'खरगोश (Rabbit)' },
    numbers: ['एक (One)', 'दो (Two)', 'तीन (Three)'],
  },
  garden: {
    kicker: 'जादुई फूल बग़ीचा',
    bloomsPrefix: 'खिले फूल:',
    allBloomed: 'हर जादुई फूल खिल उठा!',
    clues: [
      'गमले 1 को पीले (Yellow) से सींचें!',
      'गमले 2 को नीले (Blue) से सींचें!',
      'गमले 3 को हरे (Green) से सींचें!',
      'गमले 4 को गुलाबी (Pink) से सींचें!',
    ],
    colors: ['पीला', 'नीला', 'हरा', 'गुलाबी'],
    completeBtn: 'बग़ीचा तैयार! सितारा लें',
  },
  xylophone: {
    kicker: 'इंद्रधनुषी ज़ाइलोफ़ोन',
    notesPrefix: 'सुर:',
    spotlightHint: 'नीचे चमकती पट्टी दबाएँ — शब्द सुनने यहाँ टैप करें',
    songDoneMsg: 'बहुत सुंदर धुन! और बजाएँ या अपना सितारा लें!',
    tapKeyFmt: (colorLabel) => `चमकती “${colorLabel}” पट्टी दबाएँ!`,
    keys: [
      { color: 'लाल', word: 'सेब' },
      { color: 'नारंगी', word: 'संतरा' },
      { color: 'पीला', word: 'सूरज' },
      { color: 'हरा', word: 'मेंढक' },
      { color: 'नीला', word: 'व्हेल' },
      { color: 'बैंगनी', word: 'अंगूर' },
    ],
    completeBtn: 'गीत पूरा! सितारा लें',
  },
  oddOneOut: {
    kicker: 'अलग कार्ड खोजें',
    badge: '1-टैप क्विज़',
    question: 'इनमें से कौन-सा चित्र बाक़ी समूह से अलग है?',
    wrongMsg: 'यह तो इसी समूह का है! दूसरा कार्ड आज़माएँ।',
    whyList: [
      'बस एक वाहन है, खाने की चीज़ नहीं!',
      'घड़ी कोई जानवर नहीं है!',
      'कुर्सी कमरे में रहती है (सवारी नहीं)!',
      'ब्रेड खाना है, आसमान में नहीं होता!',
      'व्हेल समुद्र में रहती है!',
    ],
    wordsNative: {
      Apple: 'सेब', Banana: 'केला', Pizza: 'पिज़्ज़ा', Bus: 'बस',
      Dog: 'कुत्ता', Lion: 'शेर', Clock: 'घड़ी', Frog: 'मेंढक',
      Train: 'ट्रेन', Airplane: 'हवाई जहाज़', Chair: 'कुर्सी',
      Sun: 'सूरज', Moon: 'चाँद', Star: 'तारा', Bread: 'ब्रेड',
      Book: 'किताब', Lamp: 'लैंप', Guitar: 'गिटार', Whale: 'व्हेल',
    },
    finishBtn: 'पूरा करें व सितारा पाएँ!',
    nextBtn: 'अगली पहेली',
  },
  peekaboo: {
    kicker: 'छुपन-छुपाई डिब्बा',
    hearClue: 'संकेत सुनें',
    initialHint: 'डिब्बा खोलने के लिए नीचे किसी जानवर पर टैप करें!',
    wrongHint: 'बिल्कुल सही नहीं! संकेत सुनकर फिर से प्रयास करें!',
    revealedFmt: (name) => `झलक मिल गई! अंदर प्यारा ${name} है!`,
    clues: [
      '“Woof woof!” कौन बोलता है और पूँछ हिलाता है?',
      'तालाब में कौन तैरती है और “Quack!” बोलती है?',
      'हरा कौन है और ऊँची छलाँग लगाकर “Ribbit!” करता है?',
      'लंबे कान किसके हैं और किसे गाजर पसंद है?',
      'सुनहरे बालों वाला जंगल का राजा कौन है?',
    ],
    animalsNative: {
      puppy: 'पिल्ला', duck: 'बतख', frog: 'मेंढक', lion: 'शेर', cat: 'बिल्ली',
      bear: 'भालू', owl: 'उल्लू', rabbit: 'खरगोश', elephant: 'हाथी', monkey: 'बंदर',
    },
    finishBtn: 'पूरा करें व सितारा पाएँ!',
    nextBtn: 'अगला डिब्बा',
  },
};

const DE_KIDS_PLAY: KidsPlayLocale = {
  monster: {
    kicker: 'MONSTER-CAFÉ',
    hearBtn: 'Anhören',
    initialMsg: 'Tippe auf das Essen, das das Monster möchte!',
    nextOrderMsg: 'Tippe unten auf das Essen!',
    foodNames: {
      apple: 'Apfel',
      banana: 'Banane',
      cookie: 'Keks',
      strawberry: 'Erdbeere',
    },
    prompts: [
      'Gib ihm 3 Äpfel (Apples)!',
      'Gib ihm 2 Bananen (Bananas)!',
      'Gib ihm 4 Kekse (Cookies)!',
      'Gib ihm 3 Erdbeeren (Strawberries)!',
    ],
    yumCountFmt: (count, total) => `Lecker! ${count} von ${total}!`,
    fullFmt: (plural) => `Super! Bauch voller ${plural}!`,
    wantsFmt: (plural) => `Das Monster möchte ${plural}!`,
    finishBtn: 'Fertig & Stern holen!',
    nextOrderBtn: 'Nächste Bestellung',
  },
  paint: {
    kicker: 'FARBKLECKS-STUDIO',
    coloredSuffix: 'ausgemalt',
    initialTip: 'Wähle zuerst einen Farbtopf, dann tippe aufs Bild!',
    nextSceneTip: 'Farbe wählen, dann auf die Form tippen!',
    doneSpeechBubble: 'Bild fertig ausgemalt!',
    promptFmt: (part, color) => `Male „${part}“ in ${color} aus!`,
    doneFmt: (title) => `Toll! Du hast „${title}“ ausgemalt!`,
    stepFmt: (color, part) => `Schön! ${color} für ${part}!`,
    wrongColorFmt: (color, part) => `Nimm die Farbe ${color} für ${part}!`,
    colors: { red: 'Rot', yellow: 'Gelb', blue: 'Blau', green: 'Grün', orange: 'Orange' },
    scenes: ['Sonniges Häuschen', 'Fröhliches Segelboot'],
    parts: { sun: 'Sonne', roof: 'Dach', door: 'Tür', tree: 'Baum', sea: 'Meer', sail: 'Segel', boat: 'Boot' },
    finishBtn: 'Fertig & Stern holen!',
    nextBtn: 'Nächstes Ausmalbild',
  },
  rocket: {
    kicker: 'RAKETE BAUEN & STARTEN',
    fuelPrefix: 'Treibstoff:',
    step1: '1. Wähle eine Farbe für die Raketenspitze!',
    step2: '2. Wähle einen süßen Tier-Piloten!',
    step3: '3. Tippe 1, 2, 3 zum Auftanken!',
    blastOffBtn: 'STARTEN (BLAST OFF)!',
    launchedMsg: 'Wusch! Deine Rakete fliegt im Weltall!',
    collectBtn: 'Stern-Belohnung holen!',
    colors: { red: 'Rot', yellow: 'Gelb', blue: 'Blau' },
    pilots: { monkey: 'Affe (Monkey)', puppy: 'Welpe (Puppy)', rabbit: 'Hase (Rabbit)' },
    numbers: ['Eins (One)', 'Zwei (Two)', 'Drei (Three)'],
  },
  garden: {
    kicker: 'ZAUBERGARTEN',
    bloomsPrefix: 'Blüten:',
    allBloomed: 'Jede Zauberblume ist aufgeblüht!',
    clues: [
      'Gieße Topf 1 mit Gelb (Yellow)!',
      'Gieße Topf 2 mit Blau (Blue)!',
      'Gieße Topf 3 mit Grün (Green)!',
      'Gieße Topf 4 mit Rosa (Pink)!',
    ],
    colors: ['Gelb', 'Blau', 'Grün', 'Rosa'],
    completeBtn: 'Garten fertig! Stern holen',
  },
  xylophone: {
    kicker: 'REGENBOGEN-XYLOPHON',
    notesPrefix: 'Töne:',
    spotlightHint: 'Leuchtende Taste spielen — hier tippen zum Hören',
    songDoneMsg: 'Tolle Melodie! Spiel weiter oder hol dir deinen Stern!',
    tapKeyFmt: (colorLabel) => `Tippe auf die markierte Taste „${colorLabel}“!`,
    keys: [
      { color: 'Rot', word: 'Apfel' },
      { color: 'Orange', word: 'Orange' },
      { color: 'Gelb', word: 'Sonne' },
      { color: 'Grün', word: 'Frosch' },
      { color: 'Blau', word: 'Wal' },
      { color: 'Lila', word: 'Trauben' },
    ],
    completeBtn: 'Lied geschafft! Stern holen',
  },
  oddOneOut: {
    kicker: 'WAS PASST NICHT?',
    badge: '1-Klick-Quiz',
    question: 'Welches Bild passt NICHT zu den anderen?',
    wrongMsg: 'Das passt zur Gruppe! Probier ein anderes Bild.',
    whyList: [
      'Ein Bus ist ein Fahrzeug, kein Essen!',
      'Eine Uhr ist kein Tier!',
      'Ein Stuhl bleibt im Zimmer!',
      'Brot ist Essen und nicht am Himmel!',
      'Der Wal lebt im Ozean!',
    ],
    wordsNative: {
      Apple: 'Apfel', Banana: 'Banane', Pizza: 'Pizza', Bus: 'Bus',
      Dog: 'Hund', Lion: 'Löwe', Clock: 'Uhr', Frog: 'Frosch',
      Train: 'Zug', Airplane: 'Flugzeug', Chair: 'Stuhl',
      Sun: 'Sonne', Moon: 'Mond', Star: 'Stern', Bread: 'Brot',
      Book: 'Buch', Lamp: 'Lampe', Guitar: 'Gitarre', Whale: 'Wal',
    },
    finishBtn: 'Fertig & Stern holen!',
    nextBtn: 'Nächstes Rätsel',
  },
  peekaboo: {
    kicker: 'GUCK-GUCK-BOX',
    hearClue: 'Tipp hören',
    initialHint: 'Tippe unten auf ein Tier, um die Box zu öffnen!',
    wrongHint: 'Knapp daneben! Hör dir den Tipp noch einmal an.',
    revealedFmt: (name) => `Kuckuck! Es ist der süße ${name}!`,
    clues: [
      'Wer macht „Woof woof!“ und wedelt mit dem Schwanz?',
      'Wer schwimmt im Teich und macht „Quack!“?',
      'Wer ist grün und hüpft hoch: „Ribbit!“?',
      'Wer hat lange Ohren und liebt knackige Karotten?',
      'Wer ist der König mit großer goldener Mähne?',
    ],
    animalsNative: {
      puppy: 'Welpe', duck: 'Ente', frog: 'Frosch', lion: 'Löwe', cat: 'Katze',
      bear: 'Bär', owl: 'Eule', rabbit: 'Hase', elephant: 'Elefant', monkey: 'Affe',
    },
    finishBtn: 'Fertig & Stern holen!',
    nextBtn: 'Nächste Box',
  },
};

export const KIDS_PLAY_BUNDLES: Partial<Record<SourceLanguage, KidsPlayLocale>> = {
  en: EN_KIDS_PLAY,
  hi: HI_KIDS_PLAY,
  de: DE_KIDS_PLAY,
  zh: ZH_KIDS_PLAY,
  es: ES_KIDS_PLAY,
  ar: AR_KIDS_PLAY,
  fr: FR_KIDS_PLAY,
};

export function useKidsPlayLocale(): KidsPlayLocale {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return EN_KIDS_PLAY;
  return KIDS_PLAY_BUNDLES[sourceLang] ?? EN_KIDS_PLAY;
}
