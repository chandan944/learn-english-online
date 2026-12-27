import type { BodyZone, MoodId, TransportId, WeatherId } from '../../components/Level2BodyWeatherSvg';
import type { GeoId } from '../../components/Level2Wave2Svg';
import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_L2_W1 } from './level2.zh';
import { ES_L2_W1 } from './level2.es';
import { AR_L2_W1 } from './level2.ar';
import { FR_L2_W1 } from './level2.fr';

export interface Level2Wave1Locale {
  u03: {
    tabs: [string, string, string];
    title: string;
    eyebrow: string;
    contrast: string;
    colors: Record<'red' | 'blue' | 'green' | 'purple', string>;
    garments: Record<'dress' | 'coat' | 'jacket' | 'shirt', string>;
    next1: string;
    spellHints: [string, string, string, string];
    next2: string;
    mixHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u04: {
    tabs: [string, string];
    eyebrow: string;
    gadgets: [
      { native: string; actionNative: string },
      { native: string; actionNative: string },
      { native: string; actionNative: string },
      { native: string; actionNative: string },
      { native: string; actionNative: string },
      { native: string; actionNative: string },
    ];
    next: string;
    ruleSub: string;
    fixPrefix: string;
    done: string;
    complete: string;
  };
  u05: {
    tabs: [string, string];
    eyebrow: string;
    ruleText: string;
    typeLabels: { Action: string; State: string };
    next: string;
    fixHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u06: {
    tabs: [string, string];
    eyebrow: string;
    moods: Record<MoodId, string>;
    next: string;
    roundFmt: (r: number, total: number, score: number) => string;
    oppositePromptFmt: (adjNative: string) => string;
    done: string;
  };
  u08: {
    tabs: [string, string];
    eyebrow: string;
    ukPrefix: string;
    byNoteFmt: (vehicleNative: string) => string;
    vehicles: Record<TransportId, string>;
    next: string;
    roundFmt: (r: number, total: number, score: number) => string;
    tapPromptFmt: (label: string, nativeLabel?: string) => string;
    done: string;
  };
  u09: {
    tabs: [string, string];
    eyebrow: string;
    ruleLine: string;
    exHints: [string, string, string, string];
    next: string;
    chatLines: [string, string, string];
    done: string;
    complete: string;
  };
  u10: {
    tabs: [string, string];
    title: string;
    zones: Record<BodyZone, { title: string; partsNative: string; note: string }>;
    next: string;
    symHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u12: {
    tabs: [string, string, string];
    eyebrow: string;
    nouns: Record<WeatherId, { native: string; adjNative?: string }>;
    next1: string;
    tempTitle: string;
    temps: [string, string, string, string, string];
    next2: string;
    forecastHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u15: {
    tabs: [string, string];
    eyebrow: string;
    travel: Array<{ native: string; lineNative: string }>;
    next: string;
    ruleText: string;
    compareHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u16: {
    tabs: [string, string];
    compare2: string;
    topExtreme: string;
    supHints: [string, string, string, string];
    next: string;
    blogEyebrow: string;
    blogHint: string;
    hotelQs: [string, string, string];
    done: string;
    complete: string;
  };
  u17: {
    tabs: [string, string];
    eyebrow: string;
    features: Record<GeoId, { native: string; fact: string }>;
    next: string;
    roundFmt: (r: number, total: number, score: number) => string;
    tapPromptFmt: (label: string, nativeLabel?: string) => string;
    done: string;
  };
  u18: {
    tabs: [string, string];
    choiceHints: [string, string, string, string];
    next: string;
    irregEx: [string, string, string];
    q1: string;
    q2: string;
    done: string;
    complete: string;
  };
  u19: {
    tabs: [string, string];
    title: string;
    hearBtn: string;
    numGlosses: [string, string, string, string];
    next: string;
    ukEyebrow: string;
    usEyebrow: string;
    dateSubNote: string;
    dateHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u22: {
    tabs: [string, string];
    nowPill: string;
    pastPill: string;
    gapHints: [string, string, string, string];
    next: string;
    emailEyebrow: string;
    emailNative: string;
    laQs: Array<{ q: string; note: string }>;
    trueBtn: string;
    falseBtn: string;
    done: string;
    complete: string;
  };
}

export const EN_L2_W1: Level2Wave1Locale = {
  u03: {
    tabs: ['L2.3 Outfit Studio', '-ing Spelling (4)', 'Routine vs Now (4)'],
    title: 'Usually (Simple) vs Today (Continuous)',
    eyebrow: 'PRESENT CONTINUOUS NOW',
    contrast: 'Contrast: She usually wears jeans.',
    colors: { red: 'red', blue: 'blue', green: 'green', purple: 'purple' },
    garments: { dress: 'dress', coat: 'coat', jacket: 'jacket', shirt: 'shirt' },
    next1: 'Next: Present Participle Spelling',
    spellHints: ['use (drop silent -e)', 'cut (double final t)', 'win (double final n)', 'come (drop silent -e)'],
    next2: 'Next: Illustrated Dress Quiz',
    mixHints: ['happening today -> verb + -ing', "doesn't usually -> base verb", 'Sam (singular) -> is', 'They (plural) -> are'],
    done: 'Level 2 Present Continuous nailed!',
    complete: 'Complete L2 Unit 03',
  },
  u04: {
    tabs: ['L2.4 Gadgets & Actions (6)', 'Question Flipper (4)'],
    eyebrow: 'WHAT IS HAPPENING NOW?',
    gadgets: [
      { native: 'Tablet', actionNative: 'Jack is holding his tablet.' },
      { native: 'Laptop', actionNative: 'Rochelle is carrying her laptop.' },
      { native: 'Smartphone', actionNative: 'I am using my smartphone.' },
      { native: 'Headphones', actionNative: 'You are listening to headphones.' },
      { native: 'Games console', actionNative: 'Orla is using a games console.' },
      { native: 'E-reader', actionNative: 'Jack is reading on an e-reader.' },
    ],
    next: 'Next: Fix Continuous Questions',
    ruleSub: 'Place "am / is / are" directly after the Wh- word, before the subject.',
    fixPrefix: 'FIX:',
    done: 'Present continuous questions mastered!',
    complete: 'Complete L2 Unit 04',
  },
  u05: {
    tabs: ['L2.5 Action vs State (6)', 'Spot State Errors (4)'],
    eyebrow: 'ACTION VERBS (-ing OK) · STATE VERBS (NO -ing)',
    ruleText: 'Want, love, hate, know, remember stay in Simple form.',
    typeLabels: { Action: 'Action', State: 'State' },
    next: 'Next: Fix State Verb Errors',
    fixHints: ['like expresses a feeling/state', 'have means possession -> no -ing', 'want is a mental state', 'action happening right now'],
    done: 'State vs Action verbs crystal clear!',
    complete: 'Complete L2 Unit 05',
  },
  u06: {
    tabs: ['L2.6 Mood Portraits (12)', 'Opposite Match (4)'],
    eyebrow: 'HOW ARE YOU FEELING?',
    moods: {
      happy: 'Happy', excited: 'Excited', calm: 'Calm', angry: 'Angry',
      sad: 'Sad', scared: 'Scared', bored: 'Bored', tired: 'Tired',
      hungry: 'Hungry', thirsty: 'Thirsty', cold: 'Cold', hot: 'Hot',
    },
    next: 'Next: Opposite Feelings Quiz',
    roundFmt: (r, tot, score) => `ROUND ${r}/${tot} · SCORE ${score}`,
    oppositePromptFmt: (adj) => `Opposite of ${adj.toUpperCase()}`,
    done: 'Feelings vocabulary unlocked!',
  },
  u08: {
    tabs: ['L2.8 Vehicles (12)', 'Match Quiz (4)'],
    eyebrow: 'BY TRANSPORT · ON FOOT',
    ukPrefix: 'UK:',
    byNoteFmt: (v) => `Go by ${v} (car parts: trunk/boot, hood/bonnet)`,
    vehicles: {
      car: 'Car', taxi: 'Taxi', bus: 'Bus', train: 'Train',
      subway: 'Subway', bicycle: 'Bicycle', motorbike: 'Motorcycle', airplane: 'Airplane',
      helicopter: 'Helicopter', ferry: 'Ferry / Boat', truck: 'Truck', ambulance: 'Ambulance',
    },
    next: 'Next: Transport Match',
    roundFmt: (r, tot, score) => `ROUND ${r}/${tot} · SCORE ${score}`,
    tapPromptFmt: (label) => `Tap the “${label}”`,
    done: 'All 12 transport words unlocked!',
  },
  u09: {
    tabs: ['L2.9 Routine vs Today (4)', 'Group Chat Check (3)'],
    eyebrow: 'ROUTINE (SIMPLE) + BUT + EXCEPTION NOW (CONTINUOUS)',
    ruleLine: "I usually drive to work, but today I'm walking.",
    exHints: ['usually + present simple, today + -ing', 'right now + continuous', 'tonight exception -> continuous', 'often routine -> simple'],
    next: 'Next: Friends Phone Chat',
    chatLines: [
      "Chrissy: I'm not studying tonight—I'm watching a movie!",
      "Marlow: I'm playing hockey in the park right now.",
      "Roxy: Sorry, I'm making dinner for my parents right now.",
    ],
    done: 'Routines vs exceptions mastered!',
    complete: 'Complete L2 Unit 09',
  },
  u10: {
    tabs: ['L2.10 Body Atlas (6 zones)', 'L2.11 Clinic Symptoms (4)'],
    title: 'Tap any body zone to inspect anatomy',
    zones: {
      head: { title: 'Head & Face', partsNative: 'eye, ear, nose, mouth, teeth, neck', note: 'Irregular plural: tooth -> teeth!' },
      chest: { title: 'Chest & Torso', partsNative: 'shoulder, chest, stomach, back, waist', note: 'Say "stomach ache" or "back hurts".' },
      arm: { title: 'Arms & Elbows', partsNative: 'upper arm, elbow, wrist', note: 'Say "a broken arm".' },
      hand: { title: 'Hand & Fingers', partsNative: 'palm, thumb, fingers, fingernails', note: '4 fingers + 1 thumb on each hand.' },
      leg: { title: 'Legs & Knees', partsNative: 'hip, leg, knee, ankle', note: 'Say "a pain in my knee".' },
      foot: { title: 'Feet & Toes', partsNative: 'heel, foot, toes', note: 'Irregular plural: one foot -> two feet!' },
    },
    next: 'Next: Health & Clinic Check',
    symHints: ['Use "have" + a/an + -ache', 'verb agrees with singular back -> hurts', 'irregular plural of tooth', 'polite clinic checkup opener'],
    done: 'Body & health complaints mastered!',
    complete: 'Complete L2 Units 10–11',
  },
  u12: {
    tabs: ['L2.12 Weather (16)', 'Temperature Meter', 'Weather Rules (4)'],
    eyebrow: 'NOUN -> ADJECTIVE',
    nouns: {
      sun: { native: 'Sun', adjNative: 'sunny' }, cloud: { native: 'Cloud', adjNative: 'cloudy' },
      fog: { native: 'Fog', adjNative: 'foggy' }, ice: { native: 'Ice', adjNative: 'icy' },
      snow: { native: 'Snow', adjNative: 'snowy' }, frost: { native: 'Frost', adjNative: 'frosty' },
      drizzle: { native: 'Drizzle' }, rain: { native: 'Rain', adjNative: 'rainy' },
      hail: { native: 'Hail' }, wind: { native: 'Wind', adjNative: 'windy' },
      storm: { native: 'Storm', adjNative: 'stormy' }, lightning: { native: 'Lightning' },
      hurricane: { native: 'Hurricane' }, tornado: { native: 'Tornado' },
      flood: { native: 'Flood' }, rainbow: { native: 'Rainbow' },
    },
    next1: 'Next: Live Thermometer',
    tempTitle: 'Temperature Scale',
    temps: ['Freezing', 'Cold', 'Warm', 'Hot', 'Boiling'],
    next2: 'Next: Weather Adjectives Quiz',
    forecastHints: ['short vowel + n -> double nn', 'short vowel + g -> double gg', 'drop silent -e before adding -y', 'use continuous for rain happening now'],
    done: 'Level 2 Weather & Seasons mastered!',
    complete: 'Complete L2 Units 12–13',
  },
  u15: {
    tabs: ['L2.14 Travel Pack (6)', 'L2.15 Comparisons (4)'],
    eyebrow: 'TRAVEL VOCABULARY',
    travel: [
      { native: 'Terminal', lineNative: 'Arrive at the airport terminal on time.' },
      { native: 'Passport control', lineNative: 'Show your boarding card at passport control.' },
      { native: 'Luggage', lineNative: 'Pack your luggage before check-in.' },
      { native: 'Cruise ship', lineNative: 'Go sightseeing or take a cruise.' },
      { native: 'Get on a bus', lineNative: 'Get on the bus with your ticket.' },
      { native: 'Fly on time', lineNative: 'Board a plane with zero delay.' },
    ],
    next: 'Next: Comparative Adjectives',
    ruleText: 'Short adj + -er + than · Long (2-3+ syllables): more + adj + than',
    compareHints: ['1-syllable -> -er', 'CVC short vowel -> double g + er', '3+ syllables -> more + adjective', '3 syllables -> more expensive'],
    done: 'Travel & comparatives complete!',
    complete: 'Complete L2 Units 14–15',
  },
  u16: {
    tabs: ['L2.16 Extremes (-est / most)', 'The Hotel Blog (3)'],
    compare2: 'Compare 2 (-er)',
    topExtreme: 'Top Extreme (the -est)',
    supHints: ['change -y to -iest', 'always use "the" with superlatives', '3+ syllables -> the most interesting', 'long adjective -> the most comfortable'],
    next: 'Next: The Hotel Blog Reading',
    blogEyebrow: 'THE HOTEL BLOG COMPARISON',
    blogHint: 'Compare height, beach distance, price, and rooms.',
    hotelQs: [
      'Which hotel is closest to the beach? (The Grand: <1 mile, Plaza: 1 mile, Rialto: 2 miles)',
      'Which hotel is the tallest? (Plaza 600 ft, Rialto 500 ft, Grand 300 ft)',
      'Which hotel has the most rooms? (Plaza 500, Rialto 300, Grand 200)',
    ],
    done: 'Superlatives & extreme facts mastered!',
    complete: 'Complete L2 Unit 16',
  },
  u17: {
    tabs: ['L2.17 Geography (12)', 'Nature Match (4)'],
    eyebrow: 'GEOGRAPHICAL FEATURE',
    features: {
      island: { native: 'Island', fact: 'Land completely surrounded by sea.' },
      cliff: { native: 'Cliff', fact: 'High vertical rock beside the coast.' },
      cave: { native: 'Cave', fact: 'Large hollow opening inside rock.' },
      waterfall: { native: 'Waterfall', fact: 'River dropping over a steep cliff.' },
      valley: { native: 'Valley', fact: 'Low green area between hills or peaks.' },
      canyon: { native: 'Canyon', fact: 'Deep narrow gorge carved by a river.' },
      desert: { native: 'Desert', fact: 'Dry region covered in sand dunes.' },
      oasis: { native: 'Oasis', fact: 'Fresh water and palm trees in a desert.' },
      volcano: { native: 'Volcano', fact: 'Mountain that erupts hot lava.' },
      glacier: { native: 'Glacier', fact: 'Slow-moving river of ancient ice.' },
      iceberg: { native: 'Iceberg', fact: 'Floating mountain of ice in polar seas.' },
      rainforest: { native: 'Rainforest', fact: 'Dense warm forest with heavy rain.' },
    },
    next: 'Next: Geography Match Quiz',
    roundFmt: (r, tot, score) => `ROUND ${r}/${tot} · SCORE ${score}`,
    tapPromptFmt: (label) => `Tap the “${label}”`,
    done: 'World geography visuals mastered!',
  },
  u18: {
    tabs: ['L2.18 Which / What / Or (4)', 'Irregular Better/Worst'],
    choiceHints: ['use "or" between two separate options', '"Which" when naming a small known set', '"What" when options are open / general', 'use "or" for selecting one subject'],
    next: 'Next: Irregular Comparatives',
    irregEx: [
      'John: good · Jill: better · Aziz: best!',
      'NY: bad weather · Paris: worse · London: worst!',
      'Tree: far · House: farther · Mountain: farthest!',
    ],
    q1: '1. Jill got a ___ grade than John. (good)',
    q2: '2. The Big Cahuna has the ___ food in town. (bad)',
    done: 'Choices & irregular forms locked!',
    complete: 'Complete L2 Unit 18',
  },
  u19: {
    tabs: ['L2.19 Large Numbers', 'L2.20-21 Dates & Ago (4)'],
    title: 'Saying Large Numbers Aloud',
    hearBtn: 'Hear Number',
    numGlosses: [
      'Two thousand, eight hundred and seventy-six',
      'Fifty-four thousand and forty-one',
      'Two hundred ninety-six thousand, three hundred and eight',
      'One million, ninety-eight thousand, two hundred and eighty-three',
    ],
    next: 'Next: Dates, Months & "ago"',
    ukEyebrow: 'UK DATE STYLE (TAP TO SWITCH)',
    usEyebrow: 'US DATE STYLE (TAP TO SWITCH)',
    dateSubNote: 'Spoken dates always use ordinal numbers ("tenth").',
    dateHints: ['no plural -s after exact numbers', 'say ordinal "tenth" when reading dates aloud', 'read years in two-digit pairs (nineteen / seventy-five)', '"ago" goes at the end of a time expression'],
    done: 'Large numbers, calendar & dates complete!',
    complete: 'Complete L2 Units 19–21',
  },
  u22: {
    tabs: ['L2.22 was / were (4)', 'Weekend in L.A. (3)'],
    nowPill: 'Now: is / are',
    pastPill: 'Past: was / were',
    gapHints: ['"You" always takes "were"', 'singular subject -> was', '"We" takes plural negative weren\'t', 'question inversion: Were + they'],
    next: 'Next: Weekend in L.A. Email',
    emailEyebrow: 'TO: JULES · SUBJECT: WEEKEND IN L.A.',
    emailNative: 'I was at Manhattan Beach. It was very hot and there were many cafes.',
    laQs: [
      { q: 'Annie was at Manhattan Beach.', note: 'Email: "I was at Manhattan Beach."' },
      { q: 'It was cold there.', note: 'Email says: "It was very hot there!"' },
      { q: 'She was at a cafe called Ocean View.', note: 'Malcolm was with Stacey at Ocean View cafe.' },
    ],
    trueBtn: 'True',
    falseBtn: 'False',
    done: 'Past simple "was / were" mastered!',
    complete: 'Complete L2 Unit 22',
  },
};

export const HI_L2_W1: Level2Wave1Locale = {
  u03: {
    tabs: ['L2.3 पोशाक स्टूडियो', '-ing वर्तनी (4)', 'रोज़ बनाम आज (4)'],
    title: 'आदत (Simple) बनाम आज का क्षण (Continuous)',
    eyebrow: 'अभी वर्तमान में चल रहा कार्य',
    contrast: 'तुलना करें: वह आमतौर पर जींस पहनती है (She usually wears jeans)।',
    colors: { red: 'लाल', blue: 'नीला', green: 'हरा', purple: 'बैंगनी' },
    garments: { dress: 'ड्रेस', coat: 'कोट', jacket: 'जैकेट', shirt: 'शर्ट' },
    next1: 'अगला: -ing जोड़ने की वर्तनी',
    spellHints: ['use -> अंतिम मूक -e हटाएँ', 'cut -> अंतिम अक्षर t दोगुना करें', 'win -> अंतिम n दोगुना करें', 'come -> अंतिम मूक -e हटाएँ'],
    next2: 'अगला: चित्र वस्त्र क्विज़',
    mixHints: ['Today (आज) चल रहा काम -> verb + -ing', "doesn't के साथ हमेशा मूल क्रिया (wear)", 'Sam एकवचन है -> is आएगा', 'They बहुवचन है -> are आएगा'],
    done: 'लेवल 2 का अपूर्ण वर्तमान बिल्कुल पक्का!',
    complete: 'L2 इकाई 03 पूर्ण करें',
  },
  u04: {
    tabs: ['L2.4 गैजेट्स व कार्य (6)', 'प्रश्न क्रम सुधार (4)'],
    eyebrow: 'अभी क्या हो रहा है?',
    gadgets: [
      { native: 'टैबलेट', actionNative: 'जैक ने अपना टैबलेट पकड़ा हुआ है।' },
      { native: 'लैपटॉप', actionNative: 'रोशेल अपना लैपटॉप ले जा रही है।' },
      { native: 'स्मार्टफ़ोन', actionNative: 'मैं अपना स्मार्टफ़ोन इस्तेमाल कर रहा हूँ।' },
      { native: 'हेडफ़ोन', actionNative: 'आप हेडफ़ोन से सुन रहे हैं।' },
      { native: 'गेम्स कंसोल', actionNative: 'ओरला गेम्स कंसोल चला रही है।' },
      { native: 'ई-रीडर', actionNative: 'जैक ई-रीडर पर पढ़ रहा है।' },
    ],
    next: 'अगला: प्रश्न सुधारें',
    ruleSub: 'अंग्रेज़ी सवालों में Wh- शब्द के ठीक बाद सहायक क्रिया (am/is/are), फिर कर्ता आता है।',
    fixPrefix: 'सुधारें:',
    done: 'अपूर्ण वर्तमान के सवाल अब आसान हैं!',
    complete: 'L2 इकाई 04 पूर्ण करें',
  },
  u05: {
    tabs: ['L2.5 Action बनाम State (6)', 'अशुद्धि पहचानें (4)'],
    eyebrow: 'कर्म क्रिया (-ing सही) · भाव/स्थिति क्रिया (कोई -ing नहीं)',
    ruleText: 'Want, love, hate, know, remember जैसी क्रियाएँ हमेशा Simple रूप में रहती हैं।',
    typeLabels: { Action: 'कर्म (Action)', State: 'भाव (State)' },
    next: 'अगला: भाव क्रिया सुधारें',
    fixHints: ['like एक पसंद/भावना है — -ing नहीं लगता', 'मालिकाना हक़ के लिए "have" (I am having गलत)', 'want इच्छा बताती है — हमेशा wants', 'अभी चल रहा खेल -> is playing'],
    done: 'Action बनाम State क्रियाओं का अंतर पक्का हुआ!',
    complete: 'L2 इकाई 05 पूर्ण करें',
  },
  u06: {
    tabs: ['L2.6 मनोदशा चित्र (12)', 'विलोम मिलान (4)'],
    eyebrow: 'आप कैसा महसूस कर रहे हैं?',
    moods: {
      happy: 'ख़ुश', excited: 'उत्साहित', calm: 'शांत', angry: 'गुस्से में',
      sad: 'उदास', scared: 'डरा हुआ', bored: 'बोर (ऊबा)', tired: 'थका हुआ',
      hungry: 'भूखा', thirsty: 'प्यासा', cold: 'ठंड लगना', hot: 'गर्मी लगना',
    },
    next: 'अगला: विलोम भावना क्विज़',
    roundFmt: (r, tot, score) => `चरण ${r}/${tot} · अंक ${score}`,
    oppositePromptFmt: (adj) => `${adj} का विपरीत (Opposite)`,
    done: 'भावनाओं की शब्दावली पक्की हो गई!',
  },
  u08: {
    tabs: ['L2.8 वाहन (12)', 'मिलान क्विज़ (4)'],
    eyebrow: 'यातायात साधन (BY + वाहन)',
    ukPrefix: 'ब्रिटिश (UK):',
    byNoteFmt: (v) => `${v} से जाना (पैदल चलने के लिए हमेशा "on foot", वाहन के लिए "by" बोलें)`,
    vehicles: {
      car: 'कार', taxi: 'टैक्सी', bus: 'बस', train: 'ट्रेन',
      subway: 'मेट्रो / सबवे', bicycle: 'साइकिल', motorbike: 'मोटरसाइकिल', airplane: 'हवाई जहाज़',
      helicopter: 'हेलीकॉप्टर', ferry: 'नौका / फ़ेरी', truck: 'ट्रक', ambulance: 'एम्बुलेंस',
    },
    next: 'अगला: वाहन मिलान',
    roundFmt: (r, tot, score) => `चरण ${r}/${tot} · अंक ${score}`,
    tapPromptFmt: (label, nat) => (nat ? `“${label}” (${nat}) पर टैप करें` : `“${label}” पर टैप करें`),
    done: 'सभी 12 वाहन शब्द तैयार हो गए!',
  },
  u09: {
    tabs: ['L2.9 रोज़ बनाम आज (4)', 'चैट समझ जाँच (3)'],
    eyebrow: 'आदत (Simple) + BUT + आज का अपवाद (-ing)',
    ruleLine: 'मैं आमतौर पर कार से जाता हूँ, पर आज पैदल जा रहा हूँ।',
    exHints: ['usually में Simple, लेकिन today में -ing', 'right now -> अभी हो रहा है (-ing)', 'tonight आज का अपवाद -> -ing', 'often रोज़ की आदत -> Simple (have)'],
    next: 'अगला: मित्रों की फ़ोन चैट',
    chatLines: [
      'Chrissy: मैं आज रात पढ़ नहीं रही हूँ — मैं फ़िल्म देख रही हूँ!',
      'Marlow: मैं अभी पार्क में हॉकी खेल रहा हूँ।',
      'Roxy: माफ़ करना, मैं अभी अपने माता-पिता के लिए खाना बना रही हूँ।',
    ],
    done: 'आदत बनाम आज का अपवाद समझ आ गया!',
    complete: 'L2 इकाई 09 पूर्ण करें',
  },
  u10: {
    tabs: ['L2.10 शरीर मानचित्र (6 भाग)', 'L2.11 क्लिनिक लक्षण (4)'],
    title: 'अंगों के नाम देखने के लिए किसी भी भाग पर टैप करें',
    zones: {
      head: { title: 'सिर और चेहरा', partsNative: 'आँख, कान, नाक, मुँह, दाँत, गर्दन', note: 'अनियमित बहुवचन: एक दाँत = tooth, कई दाँत = teeth!' },
      chest: { title: 'छाती और धड़', partsNative: 'कंधा, छाती, पेट, पीठ, कमर', note: '"पेट दर्द" (stomach ache) या "पीठ दुख रही है" (back hurts) कहें।' },
      arm: { title: 'बाँह और कोहनी', partsNative: 'ऊपरी बाँह, कोहनी, कलाई', note: 'टूटी हड्डी के लिए "a broken arm" बोलें।' },
      hand: { title: 'हाथ और उँगलियाँ', partsNative: 'हथेली, अँगूठा, उँगलियाँ, नाखून', note: 'प्रत्येक हाथ में 4 उँगलियाँ + 1 अँगूठा (thumb)।' },
      leg: { title: 'टाँग और घुटना', partsNative: 'कूल्हा, पैर/टाँग, घुटना, टखना', note: 'घुटने के दर्द के लिए "a pain in my knee" कहें।' },
      foot: { title: 'पाँव और पैर की उँगलियाँ', partsNative: 'एड़ी, पंजा/पाँव, पैर की उँगलियाँ (toes)', note: 'एक पाँव = foot, दोनों पाँव = feet (हाथ की उँगलियाँ fingers, पैर की toes)!' },
    },
    next: 'अगला: स्वास्थ्य और क्लिनिक जाँच',
    symHints: ['दर्द के लिए "I have a headache" ("I am" नहीं)', 'back एकवचन है -> क्रिया में -s (hurts)', 'tooth का बहुवचन "teeth"', 'डॉक्टर का मानक सवाल: "What\'s the matter?"'],
    done: 'शरीर के अंग और बीमारी बताना सीख लिया!',
    complete: 'L2 इकाई 10–11 पूर्ण करें',
  },
  u12: {
    tabs: ['L2.12 मौसम (16)', 'तापमान मीटर', 'मौसम नियम (4)'],
    eyebrow: 'संज्ञा से विशेषण बनाना',
    nouns: {
      sun: { native: 'धूप / सूरज', adjNative: 'धूप वाला (sunny)' }, cloud: { native: 'बादल', adjNative: 'बादल छाया (cloudy)' },
      fog: { native: 'कोहरा', adjNative: 'कोहरेदार (foggy)' }, ice: { native: 'बर्फ़ (जमी हुई)', adjNative: 'बर्फ़ीला फिसलन (icy)' },
      snow: { native: 'हिमपात (बर्फ़)', adjNative: 'बर्फ़ीला (snowy)' }, frost: { native: 'पाला', adjNative: 'पालेदार (frosty)' },
      drizzle: { native: 'बूंदाबांदी' }, rain: { native: 'बारिश', adjNative: 'बरसाती (rainy)' },
      hail: { native: 'ओले' }, wind: { native: 'तेज़ हवा', adjNative: 'हवादार (windy)' },
      storm: { native: 'तूफ़ान', adjNative: 'तूफ़ानी (stormy)' }, lightning: { native: 'बिजली चमकना' },
      hurricane: { native: 'समुद्री चक्रवात' }, tornado: { native: 'बवंडर' },
      flood: { native: 'बाढ़' }, rainbow: { native: 'इंद्रधनुष' },
    },
    next1: 'अगला: तापमान मीटर देखें',
    tempTitle: 'तापमान पैमाना',
    temps: ['जमा देने वाला', 'ठंडा', 'सुहावना गर्म', 'तेज़ गर्म', 'उबलता गर्म'],
    next2: 'अगला: मौसम विशेषण क्विज़',
    forecastHints: ['छोटे स्वर के बाद अंतिम n दोगुना -> sunny', 'fog -> अंतिम g दोगुना करें: foggy', 'ice में अंतिम -e हटाकर -y जोड़ें -> icy', 'अभी हो रही बारिश के लिए continuous (It\'s raining)'],
    done: 'लेवल 2 मौसम व तापमान पूर्ण!',
    complete: 'L2 इकाई 12–13 पूर्ण करें',
  },
  u15: {
    tabs: ['L2.14 यात्रा शब्द (6)', 'L2.15 तुलना -er / more (4)'],
    eyebrow: 'यात्रा शब्दावली',
    travel: [
      { native: 'टर्मिनल', lineNative: 'हवाई अड्डे के टर्मिनल पर समय से पहुँचें।' },
      { native: 'पासपोर्ट जाँच', lineNative: 'पासपोर्ट कंट्रोल पर अपना बोर्डिंग कार्ड दिखाएँ।' },
      { native: 'सामान (Luggage)', lineNative: 'चेक-इन से पहले अपना सामान पैक करें।' },
      { native: 'क्रूज़ जहाज़', lineNative: 'दर्शनीय स्थल घूमें या समुद्री क्रूज़ लें।' },
      { native: 'बस में चढ़ना', lineNative: 'अपने टिकट के साथ बस में चढ़ें।' },
      { native: 'समय पर उड़ान', lineNative: 'बिना देरी के विमान में सवार हों।' },
    ],
    next: 'अगला: तुलनात्मक विशेषण',
    ruleText: 'छोटे शब्द: adj + -er + than · लंबे शब्द (2-3+ शब्दांश): more + adj + than',
    compareHints: ['1-शब्दांश वाला शब्द -> warmer', 'छोटे स्वर के बीच g दोगुना -> bigger', 'लंबा शब्द (beautiful) -> more beautiful (कभी -er नहीं!)', 'लंबा शब्द (expensive) -> more expensive'],
    done: 'यात्रा और तुलनात्मक विशेषण पूरे हुए!',
    complete: 'L2 इकाई 14–15 पूर्ण करें',
  },
  u16: {
    tabs: ['L2.16 चरम रूप (-est / most)', 'होटल ब्लॉग जाँच (3)'],
    compare2: 'दो की तुलना (-er)',
    topExtreme: 'सबसे चरम (the -est)',
    supHints: ['heavy में -y हटाकर -iest -> the heaviest', 'सबसे बड़े के लिए हमेशा आगे "the" लगाएँ', 'लंबा शब्द -> the most interesting', 'लंबा शब्द (comfortable) -> the most comfortable'],
    next: 'अगला: होटल ब्लॉग पढ़ें',
    blogEyebrow: 'तीन होटलों की तुलना',
    blogHint: 'ऊँचाई (ft), समुद्र तट से दूरी (mi), किराया ($) और कमरे देखें।',
    hotelQs: [
      'समुद्र तट के सबसे क़रीब कौन-सा होटल है? (Grand <1 mi, Plaza 1 mi, Rialto 2 mi)',
      'सबसे ऊँचा होटल कौन-सा है? (Plaza 600 ft, Rialto 500 ft, Grand 300 ft)',
      'किस होटल में सबसे ज़्यादा कमरे हैं? (Plaza 500, Rialto 300, Grand 200)',
    ],
    done: 'Superlatives (-est / most) अच्छे से सीख लिए!',
    complete: 'L2 इकाई 16 पूर्ण करें',
  },
  u17: {
    tabs: ['L2.17 भूगोल चित्र (12)', 'प्रकृति मिलान (4)'],
    eyebrow: 'भौगोलिक आकृति',
    features: {
      island: { native: 'द्वीप (टापू)', fact: 'समुद्र से चारों तरफ़ घिरी हुई ज़मीन।' },
      cliff: { native: 'खड़ी चट्टान', fact: 'समुद्र किनारे ऊँची सीधी चट्टान।' },
      cave: { native: 'गुफा', fact: 'पहाड़ या चट्टान के भीतर बड़ी खाली जगह।' },
      waterfall: { native: 'झरना (जलप्रपात)', fact: 'ऊँची चट्टान से नीचे गिरती नदी।' },
      valley: { native: 'घाटी', fact: 'पहाड़ों या चोटियों के बीच का हरा निचला भाग।' },
      canyon: { native: 'तंग घाटी (गॉर्ज)', fact: 'नदी द्वारा काटी गई गहरी संकरी घाटी।' },
      desert: { native: 'रेगिस्तान', fact: 'रेत के टीलों वाला सूखा इलाक़ा।' },
      oasis: { native: 'मरुद्यान (ओएसिस)', fact: 'रेगिस्तान के बीच ताज़ा पानी और खजूर के पेड़।' },
      volcano: { native: 'ज्वालामुखी', fact: 'गर्म लावा उगलने वाला पहाड़।' },
      glacier: { native: 'हिमनद (ग्लेशियर)', fact: 'प्राचीन बर्फ़ की धीरे बहने वाली विशाल नदी।' },
      iceberg: { native: 'हिमशैल (आइसबर्ग)', fact: 'ठंडे समुद्र में तैरता विशाल बर्फ़ का पहाड़।' },
      rainforest: { native: 'वर्षावन', fact: 'भारी बारिश वाला घना गर्म जंगल।' },
    },
    next: 'अगला: भूगोल मिलान क्विज़',
    roundFmt: (r, tot, score) => `चरण ${r}/${tot} · अंक ${score}`,
    tapPromptFmt: (label, nat) => (nat ? `“${label}” (${nat}) पर टैप करें` : `“${label}” पर टैप करें`),
    done: 'विश्व भूगोल की शब्दावली पक्की हुई!',
  },
  u18: {
    tabs: ['L2.18 Which / What / Or (4)', 'अनियमित तुलना रूप'],
    choiceHints: ['दो अलग शहरों में चुनने के लिए "or" लगाएँ', 'सीमित ज्ञात विकल्प (नीला या लाल) -> Which', 'अनगिनत या खुला सवाल -> What', 'एक विषय चुनने के लिए "or" बोलें'],
    next: 'अगला: अनियमित तुलना रूप',
    irregEx: [
      'John: good (अच्छा) · Jill: better (बेहतर) · Aziz: best (सर्वश्रेष्ठ)!',
      'NY: bad (ख़राब) · Paris: worse (ज़्यादा ख़राब) · London: worst (सबसे ख़राब)!',
      'पेड़: far (दूर) · घर: farther (और दूर) · पहाड़: farthest (सबसे दूर)!',
    ],
    q1: '1. जिल को जॉन से ___ ग्रेड मिला। (good)',
    q2: '2. शहर में सबसे ___ खाना "Big Cahuna" का है। (bad)',
    done: 'विकल्प व अनियमित तुलना रूप सीख लिए!',
    complete: 'L2 इकाई 18 पूर्ण करें',
  },
  u19: {
    tabs: ['L2.19 बड़ी संख्याएँ', 'L2.20-21 तिथि व Ago (4)'],
    title: 'बड़ी संख्याओं को ज़ोर से बोलना',
    hearBtn: 'संख्या सुनें',
    numGlosses: [
      'दो हज़ार आठ सौ छिहत्तर',
      'चौवन हज़ार इकतालीस',
      'दो लाख छियानबे हज़ार तीन सौ आठ (296 हज़ार)',
      'दस लाख अट्ठानबे हज़ार दो सौ तिरासी (1 मिलियन+)',
    ],
    next: 'अगला: तारीख़, महीने और "ago"',
    ukEyebrow: 'ब्रिटिश शैली (बदलने के लिए टैप करें)',
    usEyebrow: 'अमरीकी शैली (बदलने के लिए टैप करें)',
    dateSubNote: 'बोलते समय हमेशा क्रमसूचक (tenth, first) बोलें — "May ten" नहीं!',
    dateHints: ['निश्चित गिनती के बाद hundred/thousand में "-s" न लगाएँ', 'तारीख़ बोलने में हमेशा क्रमसूचक "tenth" प्रयोग करें', 'साल को दो-दो अंकों में पढ़ें: nineteen seventy-five', '"ago" (पहले) हमेशा समय अवधि के अंत में लगता है'],
    done: 'बड़ी संख्याएँ और तिथियाँ बिल्कुल स्पष्ट!',
    complete: 'L2 इकाई 19–21 पूर्ण करें',
  },
  u22: {
    tabs: ['L2.22 was / were (4)', 'LA सप्ताहांत ईमेल (3)'],
    nowPill: 'अभी: is / are',
    pastPill: 'बीता कल: was / were',
    gapHints: ['"You" के साथ हमेशा "were" लगता है', 'एकवचन (My mom) -> was', 'बहुवचन "We" के साथ नकारात्मक "weren\'t"', 'सवाल बनाते समय "Were" आगे आएगा: Were they...?'],
    next: 'अगला: सप्ताहांत ईमेल जाँच',
    emailEyebrow: 'प्रेषित: जूल्स · विषय: एल.ए. में सप्ताहांत',
    emailNative: 'मैं मैनहट्टन बीच पर थी। वहाँ बहुत गर्मी थी और कई सुंदर कैफ़े थे। मैं ओशन व्यू कैफ़े में थी और मैल्कम वहाँ स्टेसी के साथ था!',
    laQs: [
      { q: 'ऐनी मैनहट्टन बीच पर थी।', note: 'ईमेल में लिखा है: "I was at Manhattan Beach."' },
      { q: 'वहाँ बहुत ठंड थी।', note: 'ईमेल में लिखा है: "It was very hot there!" (ठंड नहीं!)' },
      { q: 'वह ओशन व्यू नामक कैफ़े में थी।', note: 'हाँ! और मैल्कम स्टेसी के साथ वहीं था।' },
    ],
    trueBtn: 'सही (True)',
    falseBtn: 'गलत (False)',
    done: 'भूतकाल की क्रिया "was / were" पक्की हुई!',
    complete: 'L2 इकाई 22 पूर्ण करें',
  },
};

export const DE_L2_W1: Level2Wave1Locale = {
  u03: {
    tabs: ['L2.3 Outfit-Studio', '-ing-Schreibung (4)', 'Alltag vs. Jetzt (4)'],
    title: 'Gewöhnlich (Simple) vs. Heute (Continuous)',
    eyebrow: 'GERADE JETZT IM MOMENT',
    contrast: 'Kontrast: „She usually wears jeans.“ (Im Deutschen beides Präsens, im Englischen getrennt!)',
    colors: { red: 'rot', blue: 'blau', green: 'grün', purple: 'lila' },
    garments: { dress: 'Kleid', coat: 'Mantel', jacket: 'Jacke', shirt: 'Hemd' },
    next1: 'Weiter: Schreibung mit -ing',
    spellHints: ['use -> stummes -e fällt weg', 'cut -> t wird verdoppelt', 'win -> n wird verdoppelt', 'come -> stummes -e fällt weg'],
    next2: 'Weiter: Bild-Kleidungsquiz',
    mixHints: ['Heute / gerade -> is/are + -ing', "Nach doesn't immer Grundform (wear)", 'Sam (Singular) -> is', 'They (Plural) -> are'],
    done: 'Present Continuous gemeistert!',
    complete: 'L2 Einheit 03 abschließen',
  },
  u04: {
    tabs: ['L2.4 Geräte & Tun (6)', 'Frage-Dreher (4)'],
    eyebrow: 'WAS PASSIERT GERADE?',
    gadgets: [
      { native: 'das Tablet', actionNative: 'Jack hält gerade sein Tablet.' },
      { native: 'der Laptop', actionNative: 'Rochelle trägt ihren Laptop.' },
      { native: 'das Smartphone', actionNative: 'Ich benutze gerade mein Smartphone.' },
      { native: 'die Kopfhörer', actionNative: 'Du hörst Musik mit Kopfhörern.' },
      { native: 'die Spielkonsole', actionNative: 'Orla spielt an einer Spielkonsole.' },
      { native: 'der E-Reader', actionNative: 'Jack liest auf einem E-Reader.' },
    ],
    next: 'Weiter: Verlaufsfragen korrigieren',
    ruleSub: 'Nach dem W-Wort steht zuerst am/is/are, dann das Subjekt — nie „does ... wearing“!',
    fixPrefix: 'KORRIGIERE:',
    done: 'Fragen im Present Continuous sitzen!',
    complete: 'L2 Einheit 04 abschließen',
  },
  u05: {
    tabs: ['L2.5 Handlung vs. Zustand (6)', 'Zustandsfehler (4)'],
    eyebrow: 'TÄTIGKEIT (-ing OK) · ZUSTAND (KEIN -ing)',
    ruleText: 'Want, love, hate, know, remember stehen immer in der einfachen Form (kein „I am having a house“!).',
    typeLabels: { Action: 'Handlung', State: 'Zustand' },
    next: 'Weiter: Zustandsfehler beheben',
    fixHints: ['like beschreibt einen Zustand -> likes', 'Besitz („ich habe“) nie mit -ing', 'want ist ein innerer Zustand -> wants', 'Handlung genau in diesem Moment -> is playing'],
    done: 'Action- vs. State-Verben glasklar!',
    complete: 'L2 Einheit 05 abschließen',
  },
  u06: {
    tabs: ['L2.6 Gefühls-Porträts (12)', 'Gegenteile (4)'],
    eyebrow: 'WIE FÜHLST DU DICH?',
    moods: {
      happy: 'Glücklich', excited: 'Aufgeregt', calm: 'Ruhig', angry: 'Wütend',
      sad: 'Traurig', scared: 'Ängstlich', bored: 'Gelangweilt', tired: 'Müde',
      hungry: 'Hungrig', thirsty: 'Durstig', cold: 'Kalt (mir ist kalt)', hot: 'Heiß (mir ist heiß)',
    },
    next: 'Weiter: Gegenteil-Quiz',
    roundFmt: (r, tot, score) => `RUNDE ${r}/${tot} · PUNKTE ${score}`,
    oppositePromptFmt: (adj) => `Gegenteil von ${adj}`,
    done: 'Gefühlswortschatz freigeschaltet!',
  },
  u08: {
    tabs: ['L2.8 Fahrzeuge (12)', 'Such-Quiz (4)'],
    eyebrow: 'MIT DEM VERKEHRSMITTEL (BY + ...)',
    ukPrefix: 'Britisch (UK):',
    byNoteFmt: (v) => `Mit ${v} fahren („by“ ohne Artikel, zu Fuß = „on foot“!)`,
    vehicles: {
      car: 'Auto', taxi: 'Taxi', bus: 'Bus', train: 'Zug',
      subway: 'U-Bahn', bicycle: 'Fahrrad', motorbike: 'Motorrad', airplane: 'Flugzeug',
      helicopter: 'Hubschrauber', ferry: 'Fähre / Boot', truck: 'Lkw', ambulance: 'Krankenwagen',
    },
    next: 'Weiter: Fahrzeug-Match',
    roundFmt: (r, tot, score) => `RUNDE ${r}/${tot} · PUNKTE ${score}`,
    tapPromptFmt: (label, nat) => (nat ? `Tippe auf „${label}“ (${nat})` : `Tippe auf „${label}“`),
    done: 'Alle 12 Verkehrsmittel gelernt!',
  },
  u09: {
    tabs: ['L2.9 Alltag vs. Heute (4)', 'Gruppenchat-Check (3)'],
    eyebrow: 'ROUTINE (SIMPLE) + ABER + AUSNAHME HEUTE (-ing)',
    ruleLine: 'Normalerweise fahre ich mit dem Auto, aber heute gehe ich zu Fuß.',
    exHints: ['usually Simple Present, today Verlaufsform', 'right now -> Verlaufsform (-ing)', 'tonight Ausnahme -> Verlaufsform', 'often Routine -> Simple Present'],
    next: 'Weiter: Chat-Nachrichten lesen',
    chatLines: [
      'Chrissy: Ich lerne heute Abend nicht — ich schaue einen Film!',
      'Marlow: Ich spiele gerade Hockey im Park.',
      'Roxy: Sorry, ich koche gerade Abendessen für meine Eltern.',
    ],
    done: 'Alltag vs. heutige Ausnahme gemeistert!',
    complete: 'L2 Einheit 09 abschließen',
  },
  u10: {
    tabs: ['L2.10 Körper-Atlas (6 Zonen)', 'L2.11 Beschwerden (4)'],
    title: 'Tippe auf eine Körperzone für die englischen Begriffe',
    zones: {
      head: { title: 'Kopf & Gesicht', partsNative: 'Auge, Ohr, Nase, Mund, Zähne, Hals/Nacken', note: 'Unregelmäßiger Plural: tooth -> teeth (Zähne)!' },
      chest: { title: 'Brust & Rumpf', partsNative: 'Schulter, Brust, Bauch, Rücken, Taille', note: 'Englisch: „stomach ache“ oder „my back hurts“.' },
      arm: { title: 'Arme & Ellbogen', partsNative: 'Oberarm, Ellbogen, Handgelenk', note: 'Gebrochener Arm: „a broken arm“.' },
      hand: { title: 'Hand & Finger', partsNative: 'Handfläche, Daumen, Finger, Fingernägel', note: '4 „fingers“ + 1 „thumb“ (Daumen) pro Hand.' },
      leg: { title: 'Beine & Knie', partsNative: 'Hüfte, Bein, Knie, Knöchel', note: 'Schmerz im Knie: „a pain in my knee“.' },
      foot: { title: 'Füße & Zehen', partsNative: 'Ferse, Fuß, Zehen', note: 'Unregelmäßig: one foot -> two feet (Zeh = toe, Finger = finger!).' },
    },
    next: 'Weiter: Arztpraxis-Check',
    symHints: ['Englisch immer mit „have a“: I have a headache', 'Subjekt „back“ Singular -> hurts', 'Plural von tooth ist „teeth“', 'Arztfrage: What\'s the matter?'],
    done: 'Körperteile & Beschwerden gemeistert!',
    complete: 'L2 Einheiten 10–11 abschließen',
  },
  u12: {
    tabs: ['L2.12 Wetter (16)', 'Thermometer', 'Wetterregeln (4)'],
    eyebrow: 'NOMEN -> ADJEKTIV',
    nouns: {
      sun: { native: 'Sonne', adjNative: 'sonnig' }, cloud: { native: 'Wolke', adjNative: 'bewölkt' },
      fog: { native: 'Nebel', adjNative: 'neblig' }, ice: { native: 'Eis', adjNative: 'eisig / glatt' },
      snow: { native: 'Schnee', adjNative: 'verschneit' }, frost: { native: 'Frost', adjNative: 'frostig' },
      drizzle: { native: 'Nieselregen' }, rain: { native: 'Regen', adjNative: 'regnerisch' },
      hail: { native: 'Hagel' }, wind: { native: 'Wind', adjNative: 'windig' },
      storm: { native: 'Sturm / Gewitter', adjNative: 'stürmisch' }, lightning: { native: 'Blitz' },
      hurricane: { native: 'Hurrikan / Orkan' }, tornado: { native: 'Tornado' },
      flood: { native: 'Überschwemmung / Flut' }, rainbow: { native: 'Regenbogen' },
    },
    next1: 'Weiter: Thermometer',
    tempTitle: 'Temperatur-Skala',
    temps: ['Eiskalt', 'Kalt', 'Warm', 'Heiß', 'Brütend heiß'],
    next2: 'Weiter: Wetter-Adjektivquiz',
    forecastHints: ['kurzer Vokal -> n verdoppelt: sunny', 'fog -> g verdoppelt: foggy', 'stummes -e fällt vor -y weg -> icy', 'jetzt gerade regnend -> It\'s raining'],
    done: 'Stufe 2 Wetter & Temperaturen geschafft!',
    complete: 'L2 Einheiten 12–13 abschließen',
  },
  u15: {
    tabs: ['L2.14 Reisewortschatz (6)', 'L2.15 Vergleiche (4)'],
    eyebrow: 'REISEWORTSCHATZ',
    travel: [
      { native: 'das Terminal', lineNative: 'Pünktlich am Flughafenterminal ankommen.' },
      { native: 'die Passkontrolle', lineNative: 'Bordkarte an der Passkontrolle vorzeigen.' },
      { native: 'das Gepäck', lineNative: 'Vor dem Check-in den Koffer packen (Singular: luggage!).' },
      { native: 'das Kreuzfahrtschiff', lineNative: 'Sehenswürdigkeiten ansehen oder eine Kreuzfahrt machen.' },
      { native: 'in den Bus steigen', lineNative: 'Mit dem Ticket in den Bus einsteigen.' },
      { native: 'pünktlich fliegen', lineNative: 'Ohne Verspätung ins Flugzeug einsteigen.' },
    ],
    next: 'Weiter: Steigerung (-er / more)',
    ruleText: 'Kurz: adj + -er + than · Lang (2-3+ Silben): more + adj + than (Vergleichswort: „than“, nicht „then/als“!)',
    compareHints: ['1 Silbe -> warmer', 'kurzer Vokal -> g verdoppeln: bigger', 'mehrsilbig -> more beautiful (nie -er!)', 'langes Adjektiv -> more expensive'],
    done: 'Reise & Steigerung komplett!',
    complete: 'L2 Einheiten 14–15 abschließen',
  },
  u16: {
    tabs: ['L2.16 Superlative (-est / most)', 'Hotel-Blog (3)'],
    compare2: '2 vergleichen (-er)',
    topExtreme: 'Höchststufe (the -est)',
    supHints: ['-y wird zu -iest -> the heaviest', 'Superlativ immer mit Artikel „the“', 'lang -> the most interesting', 'lang -> the most comfortable'],
    next: 'Weiter: Hotel-Blog lesen',
    blogEyebrow: 'HOTEL-BLOG IM VERGLEICH',
    blogHint: 'Vergleiche Höhe (ft), Strandnähe (mi), Preis ($) und Zimmer.',
    hotelQs: [
      'Welches Hotel liegt am nächsten zum Strand? (Grand <1 mi, Plaza 1 mi, Rialto 2 mi)',
      'Welches Hotel ist das höchste? (Plaza 600 ft, Rialto 500 ft, Grand 300 ft)',
      'Welches Hotel hat die meisten Zimmer? (Plaza 500, Rialto 300, Grand 200)',
    ],
    done: 'Superlative sicher beherrscht!',
    complete: 'L2 Einheit 16 abschließen',
  },
  u17: {
    tabs: ['L2.17 Geografie (12)', 'Natur-Quiz (4)'],
    eyebrow: 'NATURLANDSCHAFTEN',
    features: {
      island: { native: 'die Insel', fact: 'Land, das rundherum von Wasser umgeben ist.' },
      cliff: { native: 'die Klippe / Steilküste', fact: 'Hoher, steiler Felsen direkt am Meer.' },
      cave: { native: 'die Höhle', fact: 'Großer Hohlraum im Felsgestein.' },
      waterfall: { native: 'der Wasserfall', fact: 'Fluss, der über eine steile Klippe stürzt.' },
      valley: { native: 'das Tal', fact: 'Grüne Senke zwischen Bergen oder Hügeln.' },
      canyon: { native: 'die Schlucht (Canyon)', fact: 'Tiefe, enge Schlucht, geformt von einem Fluss.' },
      desert: { native: 'die Wüste', fact: 'Trockene Landschaft mit Sanddünen.' },
      oasis: { native: 'die Oase', fact: 'Frisches Wasser und Palmen mitten in der Wüste.' },
      volcano: { native: 'der Vulkan', fact: 'Berg, aus dem heiße Lava austritt.' },
      glacier: { native: 'der Gletscher', fact: 'Langsam fließender Eisstrom im Hochgebirge.' },
      iceberg: { native: 'der Eisberg', fact: 'Schwimmender Eisberg im Polarmeer.' },
      rainforest: { native: 'der Regenwald', fact: 'Dichter, feuchtwarmer Wald mit viel Regen.' },
    },
    next: 'Weiter: Geografie-Quiz',
    roundFmt: (r, tot, score) => `RUNDE ${r}/${tot} · PUNKTE ${score}`,
    tapPromptFmt: (label, nat) => (nat ? `Tippe auf „${label}“ (${nat})` : `Tippe auf „${label}“`),
    done: 'Landschaftswörter sicher gelernt!',
  },
  u18: {
    tabs: ['L2.18 Which / What / Or (4)', 'Unregelmäßig'],
    choiceHints: ['Auswahl zwischen zwei Zielen -> „or“', '„Which“ bei begrenzter, genannter Auswahl', '„What“ bei allgemeiner, offener Frage', '„or“ zur Entscheidung zwischen zwei Fächern'],
    next: 'Weiter: Unregelmäßige Steigerung',
    irregEx: [
      'John: good (gut) · Jill: better (besser) · Aziz: best (am besten)!',
      'NY: bad (schlecht) · Paris: worse (schlechter) · London: worst (am schlechtesten)!',
      'Baum: far (weit) · Haus: farther (weiter) · Berg: farthest (am weitesten)!',
    ],
    q1: '1. Jill bekam eine ___ Note als John. (good)',
    q2: '2. The Big Cahuna hat das ___ Essen der Stadt. (bad)',
    done: 'Auswahlfragen & Sonderformen gemeistert!',
    complete: 'L2 Einheit 18 abschließen',
  },
  u19: {
    tabs: ['L2.19 Große Zahlen', 'L2.20-21 Datum & Ago (4)'],
    title: 'Große englische Zahlen laut sprechen',
    hearBtn: 'Zahl anhören',
    numGlosses: [
      'Zweitausendachthundertsechsundsiebzig',
      'Vierundfünfzigtausend­einundvierzig',
      'Zweihundertsechsundneunzigtausend­dreihundertacht',
      'Eine Million achtundneunzigtausendzweihundertdreiundachtzig',
    ],
    next: 'Weiter: Datum, Monate & „ago“',
    ukEyebrow: 'BRITISCHER STIL (TIPPEN ZUM WECHSELN)',
    usEyebrow: 'US-STIL (TIPPEN ZUM WECHSELN)',
    dateSubNote: 'Beim Sprechen immer Ordnungszahlen („the tenth“ / „May tenth“) verwenden!',
    dateHints: ['nie Plural-s bei genauen Zahlen („two hundred“)', 'im Datum gesprochen immer Ordnungszahl („tenth“)', 'Jahre bis 1999 paarweise lesen: nineteen seventy-five', '„ago“ steht anders als deutsches „vor“ immer AM ENDE'],
    done: 'Große Zahlen & Daten sicher gelernt!',
    complete: 'L2 Einheiten 19–21 abschließen',
  },
  u22: {
    tabs: ['L2.22 was / were (4)', 'Wochenend-E-Mail (3)'],
    nowPill: 'Jetzt: is / are',
    pastPill: 'Damals: was / were',
    gapHints: ['„You“ nimmt immer „were“', 'Singular „My mom“ -> was', 'Plural „We“ verneint -> weren\'t', 'Frage-Inversion: Were + they'],
    next: 'Weiter: E-Mail aus L.A.',
    emailEyebrow: 'AN: JULES · BETREFF: WOCHENENDE IN L.A.',
    emailNative: 'Ich war am Manhattan Beach. Es war sehr heiß und es gab viele Cafés. Ich war im Ocean View Café, und Malcolm war mit Stacey dort!',
    laQs: [
      { q: 'Annie war am Manhattan Beach.', note: 'In der Mail steht: „I was at Manhattan Beach.“' },
      { q: 'Dort war es kalt.', note: 'In der Mail steht: „It was very hot there!“' },
      { q: 'Sie war im Café Ocean View.', note: 'Stimmt! Malcolm war mit Stacey auch dort.' },
    ],
    trueBtn: 'Wahr (True)',
    falseBtn: 'Falsch (False)',
    done: 'Vergangenheitsform „was / were“ gemeistert!',
    complete: 'L2 Einheit 22 abschließen',
  },
};

export const LEVEL2_WAVE1_BUNDLES: Partial<Record<SourceLanguage, Level2Wave1Locale>> = {
  en: EN_L2_W1,
  hi: HI_L2_W1,
  de: DE_L2_W1,
  zh: ZH_L2_W1,
  es: ES_L2_W1,
  ar: AR_L2_W1,
  fr: FR_L2_W1,
};

export function useLevel2Wave1Locale(): Level2Wave1Locale {
  const { sourceLang } = useI18n();
  return LEVEL2_WAVE1_BUNDLES[sourceLang] ?? EN_L2_W1;
}
