import type { PlaceId, SceneryId } from '../../components/TownVisuals';
import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_CH04 } from './chapters14.zh';
import { ES_CH04 } from './chapters14.es';
import { AR_CH04 } from './chapters14.ar';
import { FR_CH04 } from './chapters14.fr';

export interface Ch04Locale {
  u20: {
    tabs: [string, string];
    groups: Record<'All' | 'Services' | 'Travel' | 'Culture', string>;
    scaleTag: string;
    ukPrefix: string;
    placesNative?: Record<PlaceId, string>;
    nextQuiz: string;
    roundWord: string;
    scoreWord: string;
    tapPromptPrefix: string;
    nextPlace: string;
    completePrefix: string;
  };
  u21: {
    tabs: [string, string, string];
    s0Title: string;
    zeroNone: string;
    zeroBtn: string;
    speakBtn: string;
    placeNative?: Record<'hospital' | 'cafe' | 'school', string>;
    nextGaps: string;
    s1Title: string;
    gapsOk: string;
    nextReading: string;
    emailHeader: string;
    emailNative?: string;
    tfLabels: { trueOpt: string; falseOpt: string };
    tfNative?: [string, string, string];
    completeBtn: string;
  };
  u22: {
    tabs: [string, string, string];
    s0Title: string;
    rules: [
      { tag: string; note: string; exNative?: string },
      { tag: string; note: string; exNative?: string },
      { tag: string; note: string; exNative?: string },
      { tag: string; note: string; exNative?: string }
    ];
    nextDrill: string;
    s1Title: string;
    gapsOk: string;
    nextShort: string;
    s2Title: string;
    completeBtn: string;
  };
  u23: {
    tabs: [string, string, string];
    s0Title: string;
    routes: Record<'cafe' | 'station' | 'hospital' | 'hotel', { label: string; guideNative?: string }>;
    nextDirs: string;
    s1Title: string;
    preps: Record<
      'next to' | 'opposite' | 'between' | 'on the corner' | 'behind' | 'in front of',
      { note: string }
    >;
    quizPrompt: string;
    nextNeg: string;
    s2Title: string;
    makeNegPrompt: string;
    negOk: string;
    completeBtn: string;
  };
  u24: {
    tabs: [string, string];
    ruleTag: string;
    ruleExNative?: string;
    all5Ok: string;
    nextCommas: string;
    s1Title: string;
    s1Rule: string;
    completeBtn: string;
  };
  u25: {
    tabs: [string, string, string];
    s0Title: string;
    pairNative?: Record<'old' | 'beautiful' | 'busy' | 'small', string>;
    orderPrompt: string;
    nextScenery: string;
    s1Title: string;
    sceneryNative?: Record<SceneryId, string>;
    nextQty: string;
    s2Title: string;
    speakBtn: string;
    qtyBtns: Record<'few' | 'some' | 'lots', string>;
    completeBtn: string;
  };
  u26: {
    kickerPrefix: string;
    scoreWord: string;
    title: string;
    rule: string;
    mainNative?: Record<string, string>;
    nextReason: string;
    completePrefix: string;
    chDoneTag: string;
  };
}

const EN_CH04: Ch04Locale = {
  u20: {
    tabs: ['20.1 Places (16)', '20.2 Town Match (4)'],
    groups: { All: 'All', Services: 'Services', Travel: 'Travel', Culture: 'Culture' },
    scaleTag: 'Village -> Town -> City',
    ukPrefix: 'UK:',
    nextQuiz: 'Next: Town Match Quiz',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapPromptPrefix: 'Tap the',
    nextPlace: 'Next Place',
    completePrefix: 'Complete Unit 20',
  },
  u21: {
    tabs: ['21.1 Town Builder', '21.2 Gap-Fill (4)', '21.3 Email Reading'],
    s0Title: 'Count buildings in your town',
    zeroNone: 'None (0)',
    zeroBtn: '0 (no)',
    speakBtn: 'Speak',
    nextGaps: 'Next: Positive & Negative Gaps',
    s1Title: 'Choose the matching form',
    gapsOk: 'All 4 sentences balanced!',
    nextReading: 'Next: Read Littleton Email',
    emailHeader: 'FROM JAMAL · OUR NEW PLACE',
    tfLabels: { trueOpt: 'True', falseOpt: 'False' },
    completeBtn: 'Complete Unit 21',
  },
  u22: {
    tabs: ['22.1 a / the / some', '22.2 Practice (5)', '22.3 Short Replies'],
    s0Title: 'General vs Specific + Plurals',
    rules: [
      { tag: 'GENERAL (A / AN)', note: 'Any library — not one specific building.' },
      { tag: 'SPECIFIC (THE)', note: 'Both speakers know which exact library.' },
      { tag: 'PLURAL STATEMENT (SOME)', note: 'Use "some" for plural positive statements.' },
      { tag: 'QUESTION / NEGATIVE (ANY)', note: 'Switch "some" to "any" in questions & negatives.' },
    ],
    nextDrill: 'Next: 5-Question Drill',
    s1Title: 'Pick the right article or word',
    gapsOk: 'All 5 articles mastered!',
    nextShort: 'Next: Short Answers',
    s2Title: 'Answer “Is there / Are there?”',
    completeBtn: 'Complete Unit 22',
  },
  u23: {
    tabs: ['23.1 Live Street Map', '23.2 Positions (6)', "23.3 Don't!"],
    s0Title: 'Tap a destination to trace directions',
    routes: {
      cafe: { label: 'Cafe' },
      station: { label: 'Station' },
      hospital: { label: 'Hospital' },
      hotel: { label: 'Hotel' },
    },
    nextDirs: 'Next: Direction Words',
    s1Title: 'Where is it?',
    preps: {
      'next to': { note: 'Right beside a building' },
      opposite: { note: 'Across the street from' },
      between: { note: 'In the middle of two places' },
      'on the corner': { note: 'Where two streets meet' },
      behind: { note: 'At the back of a place' },
      'in front of': { note: 'Facing the entrance' },
    },
    quizPrompt: 'Quiz: The post office is ___ the cafe and supermarket.',
    nextNeg: 'Next: Negative Imperatives',
    s2Title: "Add “Do not / Don't” before a base verb",
    makeNegPrompt: 'Make negative: “Take the first left.”',
    negOk: 'Exact negative imperative!',
    completeBtn: 'Complete Unit 23',
  },
  u24: {
    tabs: ['24.1 and / but (5)', '24.2 Commas in Lists (3)'],
    ruleTag: 'ADD WITH “AND” · CONTRAST WITH “BUT”',
    all5Ok: 'All 5 conjunctions spot on!',
    nextCommas: 'Next: Commas in Lists',
    s1Title: 'Pick the sentence with clean commas',
    s1Rule: 'Use commas between items, keeping “and” before the final item.',
    completeBtn: 'Complete Unit 24',
  },
  u25: {
    tabs: ['25.1 Opposites (8)', '25.2 Scenery (8)', '25.3 Quantities'],
    s0Title: 'Adjectives never change for plural or gender',
    orderPrompt: 'Order words: “This is a ___ ___.”',
    nextScenery: 'Next: Scenery Visual Deck',
    s1Title: 'Places & Scenery (tap to hear)',
    nextQty: 'Next: a few / some / lots of',
    s2Title: 'Visual Quantity Phrases',
    speakBtn: 'Speak',
    qtyBtns: {
      few: 'a few (small)',
      some: 'some (medium)',
      lots: 'lots of (many)',
    },
    completeBtn: 'Complete Unit 25',
  },
  u26: {
    kickerPrefix: 'Cause & Reason',
    scoreWord: 'Score',
    title: 'Connect the reason using “because”',
    rule: 'Use “because” to answer Why? and join a result to its reason.',
    nextReason: 'Next Reason',
    completePrefix: 'Complete Unit 26',
    chDoneTag: 'All of Ch. 4!',
  },
};

const HI_CH04: Ch04Locale = {
  u20: {
    tabs: ['20.1 नगर के स्थान (16)', '20.2 स्थान मिलान (4)'],
    groups: { All: 'सभी', Services: 'सेवाएँ', Travel: 'यात्रा', Culture: 'संस्कृति' },
    scaleTag: 'गाँव -> कस्बा -> शहर',
    ukPrefix: 'ब्रिटिश रूप:',
    placesNative: {
      hospital: 'अस्पताल',
      police: 'पुलिस थाना',
      pharmacy: 'दवाख़ाना / फ़ार्मेसी',
      bank: 'बैंक',
      post: 'डाकघर',
      school: 'स्कूल / विद्यालय',
      bus_stop: 'बस अड्डा',
      train: 'रेलवे स्टेशन',
      airport: 'हवाई अड्डा',
      supermarket: 'सुपरमार्केट',
      shop: 'दुकान',
      library: 'पुस्तकालय',
      museum: 'संग्रहालय',
      park: 'पार्क / उद्यान',
      cafe: 'कैफ़े',
      cinema: 'सिनेमाघर',
    },
    nextQuiz: 'आगे: नगर स्थान क्विज़',
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapPromptPrefix: 'सही चित्र चुनें:',
    nextPlace: 'अगला स्थान',
    completePrefix: 'पाठ 20 पूरा करें',
  },
  u21: {
    tabs: ['21.1 शहर निर्माता', '21.2 रिक्त स्थान (4)', '21.3 ईमेल पठन'],
    s0Title: 'अपने शहर की इमारतें गिनें',
    zeroNone: 'कोई नहीं (0)',
    zeroBtn: '0 (नहीं)',
    speakBtn: 'सुनें',
    placeNative: {
      hospital: 'अस्पताल',
      cafe: 'कैफ़े',
      school: 'स्कूल',
    },
    nextGaps: 'आगे: सकारात्मक व नकारात्मक जाँच',
    s1Title: 'सही रूप चुनें (is / are / isn\'t / aren\'t)',
    gapsOk: 'सभी 4 वाक्य बिल्कुल सही हैं!',
    nextReading: 'आगे: लिटलटन ईमेल पढ़ें',
    emailHeader: 'जमाल का संदेश · हमारी नई जगह',
    emailNative: 'हिंदी सार: हम लिटलटन में हैं और यह जगह बढ़िया है! शहर में तीन स्कूल और एक बड़ा स्विमिंग पूल है। हवाई अड्डा या रेलवे स्टेशन नहीं है, पर एक बस अड्डा है।',
    tfLabels: { trueOpt: 'सही (True)', falseOpt: 'ग़लत (False)' },
    tfNative: [
      'लिटलटन में दो स्कूल हैं।',
      'वहाँ एक बड़ा स्विमिंग पूल है।',
      'वहाँ एक रेलवे स्टेशन है।',
    ],
    completeBtn: 'पाठ 21 पूरा करें',
  },
  u22: {
    tabs: ['22.1 a / the / some', '22.2 अभ्यास (5)', '22.3 संक्षिप्त उत्तर'],
    s0Title: 'सामान्य बनाम विशेष + बहुवचन',
    rules: [
      { tag: 'सामान्य (A / AN)', note: 'कोई भी एक पुस्तकालय — कोई विशेष इमारत नहीं।', exNative: 'मैं किसी पुस्तकालय में काम करता हूँ।' },
      { tag: 'विशेष / निश्चित (THE)', note: 'बोलने और सुनने वाले दोनों ठीक उसी पुस्तकालय को जानते हैं।', exNative: 'मैं मेन स्ट्रीट वाले पुस्तकालय में काम करता हूँ।' },
      { tag: 'बहुवचन कथन (SOME)', note: 'सकारात्मक बहुवचन वाक्यों में "some" का प्रयोग करें।', exNative: 'शहर में कुछ होटल हैं।' },
      { tag: 'प्रश्न / नकारात्मक (ANY)', note: 'सवालों और नकारात्मक वाक्यों में "some" की जगह "any" लगाएँ।', exNative: 'क्या शहर में कोई होटल हैं?' },
    ],
    nextDrill: 'आगे: 5-प्रश्न अभ्यास',
    s1Title: 'सही आर्टिकल या शब्द चुनें',
    gapsOk: 'सभी 5 आर्टिकल बिल्कुल सही हैं!',
    nextShort: 'आगे: संक्षिप्त उत्तर',
    s2Title: '“Is there / Are there?” का उत्तर दें',
    completeBtn: 'पाठ 22 पूरा करें',
  },
  u23: {
    tabs: ['23.1 लाइव सड़क नक्शा', '23.2 स्थिति शब्द (6)', "23.3 Don't! निर्देश"],
    s0Title: 'रास्ता देखने के लिए किसी स्थान पर टैप करें',
    routes: {
      cafe: { label: 'कैफ़े', guideNative: 'पहला दायाँ मोड़ लें। कैफ़े बाईं ओर है।' },
      station: { label: 'स्टेशन', guideNative: 'दूसरा दायाँ मोड़ लें। स्टेशन बाईं ओर है।' },
      hospital: { label: 'अस्पताल', guideNative: 'दूसरा बायाँ मोड़ लें। अस्पताल दाईं ओर है।' },
      hotel: { label: 'होटल', guideNative: 'पहला बायाँ मोड़ लें। होटल दाईं ओर है।' },
    },
    nextDirs: 'आगे: दिशा व स्थिति शब्द',
    s1Title: 'वह जगह कहाँ स्थित है?',
    preps: {
      'next to': { note: 'बिल्कुल बगल / सटकर' },
      opposite: { note: 'सड़क पार ठीक सामने' },
      between: { note: 'दो जगहों के बीच में' },
      'on the corner': { note: 'जहाँ दो सड़कें मिलती हैं (कोने पर)' },
      behind: { note: 'इमारत के ठीक पीछे' },
      'in front of': { note: 'प्रवेश द्वार के ठीक सामने' },
    },
    quizPrompt: 'क्विज़: The post office is ___ the cafe and supermarket.',
    nextNeg: 'आगे: नकारात्मक आदेश वाक्य',
    s2Title: "मूल क्रिया से पहले “Do not / Don't” जोड़ें",
    makeNegPrompt: 'नकारात्मक बनाएँ: “Take the first left.” (पहली बाईं मुड़ो।)',
    negOk: 'बिल्कुल सटीक नकारात्मक आदेश वाक्य!',
    completeBtn: 'पाठ 23 पूरा करें',
  },
  u24: {
    tabs: ['24.1 and / but (5)', '24.2 सूची में अल्पविराम (3)'],
    ruleTag: '“AND” (और) से जोड़ें · “BUT” (लेकिन) से विरोध दिखाएँ',
    ruleExNative: 'एक पुस्तकालय और एक कैफ़े है, लेकिन कोई बैंक नहीं है।',
    all5Ok: 'सभी 5 संयोजक बिल्कुल सही हैं!',
    nextCommas: 'आगे: सूची में अल्पविराम',
    s1Title: 'सही अल्पविराम (comma) वाला वाक्य चुनें',
    s1Rule: 'चीज़ों के बीच अल्पविराम (,) लगाएँ और अंतिम चीज़ से पहले “and” रखें।',
    completeBtn: 'पाठ 24 पूरा करें',
  },
  u25: {
    tabs: ['25.1 विलोम विशेषण (8)', '25.2 प्राकृतिक दृश्य (8)', '25.3 मात्रा शब्द'],
    s0Title: 'अंग्रेज़ी में विशेषण बहुवचन या लिंग से नहीं बदलते',
    pairNative: {
      old: 'पुराना <-> नया',
      beautiful: 'सुंदर <-> भद्दा',
      busy: 'व्यस्त / भीड़भाड़ वाला <-> शांत',
      small: 'छोटा <-> बड़ा',
    },
    orderPrompt: 'सही क्रम चुनें: “This is a ___ ___.”',
    nextScenery: 'आगे: प्राकृतिक दृश्य कार्ड',
    s1Title: 'स्थान और प्राकृतिक दृश्य (सुनने के लिए टैप करें)',
    sceneryNative: {
      beach: 'समुद्र तट',
      sea: 'समुद्र',
      countryside: 'ग्रामीण इलाक़ा',
      tree: 'पेड़',
      hill: 'पहाड़ी',
      river: 'नदी',
      mountain: 'पर्वत',
      lake: 'झील',
    },
    nextQty: 'आगे: a few / some / lots of',
    s2Title: 'मात्रा बताने वाले शब्द (चित्र सहित)',
    speakBtn: 'सुनें',
    qtyBtns: {
      few: 'a few (थोड़े)',
      some: 'some (कुछ)',
      lots: 'lots of (बहुत सारे)',
    },
    completeBtn: 'पाठ 25 पूरा करें',
  },
  u26: {
    kickerPrefix: 'कारण और परिणाम',
    scoreWord: 'अंक',
    title: '“because” (क्योंकि) लगाकर कारण जोड़ें',
    rule: '“Why?” (क्यों) का उत्तर देने और कारण जोड़ने के लिए “because” का प्रयोग करें।',
    mainNative: {
      'I work in a theater because': 'मैं थिएटर में काम करता हूँ क्योंकि...',
      'She lives on a farm because': 'वह एक फ़ार्म (खेत) पर रहती है क्योंकि...',
      'She works in a hotel because': 'वह एक होटल में काम करती है क्योंकि...',
      'We work with children because': 'हम बच्चों के साथ काम करते हैं क्योंकि...',
      'My parents go to the countryside because': 'मेरे माता-पिता ग्रामीण इलाक़े में जाते हैं क्योंकि...',
    },
    nextReason: 'अगला कारण',
    completePrefix: 'पाठ 26 पूरा करें',
    chDoneTag: 'अध्याय 4 समाप्त!',
  },
};

const DE_CH04: Ch04Locale = {
  u20: {
    tabs: ['20.1 Orte in der Stadt (16)', '20.2 Orte zuordnen (4)'],
    groups: { All: 'Alle', Services: 'Dienste', Travel: 'Reisen', Culture: 'Kultur' },
    scaleTag: 'Dorf -> Kleinstadt -> Großstadt',
    ukPrefix: 'Britisches Englisch:',
    placesNative: {
      hospital: 'Krankenhaus',
      police: 'Polizeiwache',
      pharmacy: 'Apotheke',
      bank: 'Bank',
      post: 'Postamt',
      school: 'Schule',
      bus_stop: 'Busbahnhof',
      train: 'Bahnhof',
      airport: 'Flughafen',
      supermarket: 'Supermarkt',
      shop: 'Geschäft / Laden',
      library: 'Bibliothek',
      museum: 'Museum',
      park: 'Park',
      cafe: 'Café',
      cinema: 'Kino',
    },
    nextQuiz: 'Weiter: Stadt-Quiz',
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapPromptPrefix: 'Tippe auf:',
    nextPlace: 'Nächster Ort',
    completePrefix: 'Lektion 20 abschließen',
  },
  u21: {
    tabs: ['21.1 Stadt-Baukasten', '21.2 Lückentext (4)', '21.3 E-Mail lesen'],
    s0Title: 'Zähle Gebäude in deiner Stadt',
    zeroNone: 'Keine (0)',
    zeroBtn: '0 (keine)',
    speakBtn: 'Anhören',
    placeNative: {
      hospital: 'Krankenhaus',
      cafe: 'Café',
      school: 'Schule',
    },
    nextGaps: 'Weiter: Lückentext (±)',
    s1Title: 'Wähle die passende Form',
    gapsOk: 'Alle 4 Sätze sind ausgewogen!',
    nextReading: 'Weiter: Littleton-E-Mail lesen',
    emailHeader: 'VON JAMAL · UNSER NEUER ORT',
    emailNative: 'Übersetzung: Wir sind in Littleton und es ist toll! Es gibt drei Schulen und ein großes Schwimmbad. Es gibt keinen Flughafen und keinen Bahnhof, aber einen Busbahnhof.',
    tfLabels: { trueOpt: 'Richtig', falseOpt: 'Falsch' },
    tfNative: [
      'Es gibt zwei Schulen in Littleton.',
      'Es gibt ein großes Schwimmbad.',
      'Es gibt einen Bahnhof.',
    ],
    completeBtn: 'Lektion 21 abschließen',
  },
  u22: {
    tabs: ['22.1 a / the / some', '22.2 Übung (5)', '22.3 Kurzantworten'],
    s0Title: 'Allgemein vs. Bestimmt + Plural',
    rules: [
      { tag: 'ALLGEMEIN (A / AN)', note: 'Irgendeine Bibliothek – kein bestimmtes Gebäude.', exNative: 'Ich arbeite in einer Bibliothek.' },
      { tag: 'BESTIMMT (THE)', note: 'Beide wissen genau, welche Bibliothek gemeint ist.', exNative: 'Ich arbeite in der Bibliothek in der Main Street.' },
      { tag: 'PLURAL-AUSSAGE (SOME)', note: 'Nutze „some“ für bejahende Plural-Aussagen.', exNative: 'Es gibt einige Hotels in der Stadt.' },
      { tag: 'FRAGE / VERNEINUNG (ANY)', note: 'In Fragen und Verneinungen wird „some“ zu „any“.', exNative: 'Gibt es irgendwelche Hotels in der Stadt?' },
    ],
    nextDrill: 'Weiter: 5-Fragen-Übung',
    s1Title: 'Wähle den richtigen Artikel oder das passende Wort',
    gapsOk: 'Alle 5 Übungen gemeistert!',
    nextShort: 'Weiter: Kurzantworten',
    s2Title: 'Beantworte „Is there / Are there?“',
    completeBtn: 'Lektion 22 abschließen',
  },
  u23: {
    tabs: ['23.1 Live-Stadtplan', '23.2 Ortsangaben (6)', "23.3 Don't!"],
    s0Title: 'Tippe auf ein Ziel für den Weg',
    routes: {
      cafe: { label: 'Café', guideNative: 'Die erste rechts abbiegen. Das Café ist links.' },
      station: { label: 'Bahnhof', guideNative: 'Die zweite rechts abbiegen. Der Bahnhof ist links.' },
      hospital: { label: 'Krankenhaus', guideNative: 'Die zweite links abbiegen. Das Krankenhaus ist rechts.' },
      hotel: { label: 'Hotel', guideNative: 'Die erste links abbiegen. Das Hotel ist rechts.' },
    },
    nextDirs: 'Weiter: Orts- & Richtungswörter',
    s1Title: 'Wo befindet es sich?',
    preps: {
      'next to': { note: 'Direkt neben einem Gebäude' },
      opposite: { note: 'Gegenüber auf der anderen Straßenseite' },
      between: { note: 'In der Mitte zwischen zwei Orten' },
      'on the corner': { note: 'An der Ecke zweier Straßen' },
      behind: { note: 'Auf der Rückseite eines Ortes' },
      'in front of': { note: 'Vor dem Eingang / davor' },
    },
    quizPrompt: 'Quiz: The post office is ___ the cafe and supermarket.',
    nextNeg: 'Weiter: Verneinte Befehle',
    s2Title: "Setze „Do not / Don't“ vor die Grundform",
    makeNegPrompt: 'Verneine: „Take the first left.“ (Nimm die erste links.)',
    negOk: 'Genauer verneinter Imperativ!',
    completeBtn: 'Lektion 23 abschließen',
  },
  u24: {
    tabs: ['24.1 and / but (5)', '24.2 Kommas in Listen (3)'],
    ruleTag: 'VERBINDEN MIT „AND“ · GEGENSATZ MIT „BUT“',
    ruleExNative: 'Es gibt eine Bibliothek und ein Café, aber keine Bank.',
    all5Ok: 'Alle 5 Konjunktionen richtig!',
    nextCommas: 'Weiter: Kommas in Aufzählungen',
    s1Title: 'Wähle den Satz mit korrekten Kommas',
    s1Rule: 'Setze Kommas zwischen Aufzählungspunkte und belasse „and“ vor dem letzten.',
    completeBtn: 'Lektion 24 abschließen',
  },
  u25: {
    tabs: ['25.1 Gegenteile (8)', '25.2 Landschaften (8)', '25.3 Mengenangaben'],
    s0Title: 'Adjektive ändern sich nie nach Plural oder Geschlecht',
    pairNative: {
      old: 'alt <-> neu',
      beautiful: 'schön <-> schrecklich',
      busy: 'geschäftig / belebt <-> ruhig',
      small: 'klein <-> groß',
    },
    orderPrompt: 'Wortstellung: „This is a ___ ___.“',
    nextScenery: 'Weiter: Landschafts-Karten',
    s1Title: 'Orte & Landschaften (tippen zum Anhören)',
    sceneryNative: {
      beach: 'Strand',
      sea: 'Meer',
      countryside: 'Landschaft / Land',
      tree: 'Baum',
      hill: 'Hügel',
      river: 'Fluss',
      mountain: 'Berg',
      lake: 'See',
    },
    nextQty: 'Weiter: a few / some / lots of',
    s2Title: 'Mengenbegriffe visuell erklärt',
    speakBtn: 'Anhören',
    qtyBtns: {
      few: 'a few (wenige)',
      some: 'some (einige)',
      lots: 'lots of (viele)',
    },
    completeBtn: 'Lektion 25 abschließen',
  },
  u26: {
    kickerPrefix: 'Ursache & Grund',
    scoreWord: 'Punkte',
    title: 'Verbinde den Grund mit „because“',
    rule: 'Nutze „because“, um auf „Why?“ zu antworten und eine Folge zu begründen.',
    mainNative: {
      'I work in a theater because': 'Ich arbeite in einem Theater, weil...',
      'She lives on a farm because': 'Sie lebt auf einem Bauernhof, weil...',
      'She works in a hotel because': 'Sie arbeitet in einem Hotel, weil...',
      'We work with children because': 'Wir arbeiten mit Kindern, weil...',
      'My parents go to the countryside because': 'Meine Eltern fahren aufs Land, weil...',
    },
    nextReason: 'Nächster Grund',
    completePrefix: 'Lektion 26 abschließen',
    chDoneTag: 'Kapitel 4 komplett!',
  },
};

export const CH04_BUNDLES: Partial<Record<SourceLanguage, Ch04Locale>> = {
  en: EN_CH04,
  hi: HI_CH04,
  de: DE_CH04,
  zh: ZH_CH04,
  es: ES_CH04,
  ar: AR_CH04,
  fr: FR_CH04,
};

export function useCh04Locale(): Ch04Locale {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return EN_CH04;
  return CH04_BUNDLES[sourceLang] ?? EN_CH04;
}
