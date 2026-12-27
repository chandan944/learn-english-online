import type { HobbyId, InstrumentId, SportId, VenueId } from '../../components/Chapter6Visuals';
import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_CH06 } from './chapters57.zh';
import { ES_CH06 } from './chapters57.es';
import { AR_CH06 } from './chapters57.ar';
import { FR_CH06 } from './chapters57.fr';

export interface Ch06Locale {
  u36: {
    tabs: [string, string];
    cats: Record<'All' | 'Water & Board' | 'Ball' | 'Track & Outdoor', string>;
    ukPrefix: string;
    sportsNative?: Record<SportId, string>;
    venuesTag: string;
    venuesNative?: Record<VenueId, string>;
    nextMatch: string;
    roundWord: string;
    scoreWord: string;
    tapPromptPrefix: string;
    quizOk: string;
  };
  u37: {
    tabs: [string, string, string];
    ruleBanner: string;
    sortNative?: Partial<Record<SportId, string>>;
    nextSpell: string;
    s1Title: string;
    spellBases: [string, string, string];
    nextNews: string;
    newsTag: string;
    newsSummary: string;
    newsQNative?: [string, string, string, string];
    newsNotes: [string, string, string, string];
    trueOpt: string;
    falseOpt: string;
    newsOk: string;
    completeBtn: string;
  };
  u38: {
    tabs: [string, string];
    heroTag: string;
    hobbiesNative?: Record<HobbyId, string>;
    nextMatch: string;
    roundWord: string;
    scoreWord: string;
    tapPromptPrefix: string;
    quizOk: string;
  };
  u39: {
    tabs: [string, string, string];
    s0Title: string;
    freqNative?: Record<string, string>;
    nextOrder: string;
    s1Title: string;
    orderHints: [string, string, string, string];
    nextPeople: string;
    s2Title: string;
    peopleQNative?: [string, string, string];
    peopleOk: string;
    completeBtn: string;
  };
  u40: {
    tabs: [string, string];
    s0Title: string;
    verbsNative?: Record<string, string>;
    nextRules: string;
    s1Title: string;
    agreePrompts: [string, string, string, string];
    allOk: string;
    completeBtn: string;
  };
  u41: {
    tabs: [string, string];
    playTagPrefix: string;
    genrePrefix: string;
    instrumentsNative?: Record<InstrumentId, string>;
    nextQuiz: string;
    roundWord: string;
    scoreWord: string;
    tapPromptPrefix: string;
    quizOk: string;
  };
  u42: {
    tabs: [string, string];
    s0Title: string;
    speakTop3: string;
    picksNative?: Record<string, string>;
    nextRules: string;
    s1Title: string;
    fixLabels: [string, string, string, string];
    allOk: string;
    completeBtn: string;
  };
}

const EN_CH06: Ch06Locale = {
  u36: {
    tabs: ['36.1 Sports & Venues (28)', '36.2 Visual Match (5)'],
    cats: {
      All: 'All',
      'Water & Board': 'Water & Board',
      Ball: 'Ball',
      'Track & Outdoor': 'Track & Outdoor',
    },
    ukPrefix: 'UK:',
    venuesTag: 'VENUES & EQUIPMENT',
    nextMatch: 'Next: 5-Round Sport Match',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapPromptPrefix: 'Tap the',
    quizOk: 'Sports & venues mastered!',
  },
  u37: {
    tabs: ['37.1 go vs play (6)', '37.2 -ing Spelling', '37.3 Sports News (4)'],
    ruleBanner: 'GO + activity ending in -ing  ·  PLAY + ball / team game',
    nextSpell: 'Next: Gerund Spelling',
    s1Title: 'Forming “go + -ing”',
    spellBases: ['run (double n)', 'skate (drop silent -e)', 'swim (double m)'],
    nextNews: 'Next: Littleton Sports News',
    newsTag: 'LITTLETON SPORTS SCENE',
    newsSummary: 'Sat: Running · Tue: Kids soccer · Wed night: Swimming · Sun: Golf',
    newsNotes: [
      'Saturday mornings are for running!',
      'Kids join soccer in the park every Tuesday.',
      'Littleton pool is open Wednesday evenings.',
      'Sundays are for golf at Littleton Club.',
    ],
    trueOpt: 'True',
    falseOpt: 'False',
    newsOk: 'Sports verbs & reading complete!',
    completeBtn: 'Complete Unit 37',
  },
  u38: {
    tabs: ['38.1 Pastimes (16)', '38.2 Hobby Match (4)'],
    heroTag: 'FREE-TIME PASTIME',
    nextMatch: 'Next: 4-Round Hobby Match',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapPromptPrefix: 'Tap',
    quizOk: 'Pastimes unlocked!',
  },
  u39: {
    tabs: ['39.1 Frequency Gauge', '39.2 Word Order (4)', '39.3 People Charts (3)'],
    s0Title: 'Adverbs of Frequency (100% -> 0%)',
    nextOrder: 'Next: Adverb Word Order',
    s1Title: 'Where does the frequency adverb go?',
    orderHints: [
      'Rule: BEFORE main verb, AFTER "to be"',
      'With verb "to be" (is / are)',
      'Question form with "How often"',
      'Negative with "never" (no double negative)',
    ],
    nextPeople: 'Next: Habit Profiles',
    s2Title: "Match each person's routine",
    peopleOk: 'Frequency master!',
    completeBtn: 'Complete Unit 39',
  },
  u40: {
    tabs: ['40.1 Love -> Hate Scale', '40.2 Agree & Rules (4)'],
    s0Title: 'Expressing Likes & Dislikes',
    nextRules: 'Next: Agreement & Verb-ing',
    s1Title: 'Choose the natural response',
    agreePrompts: [
      '“I love pasta.” -> Disagree naturally:',
      '“Do you like tea or coffee?”',
      '“He ___ horror movies.” (singular)',
      'After love / like / hate + action:',
    ],
    allOk: 'All 4 preference rules solved!',
    completeBtn: 'Complete Unit 40',
  },
  u41: {
    tabs: ['41.1 Band Stage (10)', '41.2 Sound & Visual Quiz (4)'],
    playTagPrefix: 'PLAY THE',
    genrePrefix: 'Popular genre:',
    nextQuiz: 'Next: Instrument Quiz',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapPromptPrefix: 'Tap the',
    quizOk: 'Great ear & music sight!',
  },
  u42: {
    tabs: ['42.1 Favorite Podium', '42.2 Stanton & Rules (4)'],
    s0Title: 'Build Your #1 Favorites Podium',
    speakTop3: 'Speak My Top 3',
    nextRules: 'Next: Cafe Review & Rules',
    s1Title: 'Check natural “favorite” & “best” forms',
    fixLabels: ['US/UK spelling:', 'Question form:', 'With "like best":', 'Cafe Stanton review:'],
    allOk: 'Chapter 6 (Units 36–42) complete!',
    completeBtn: 'Complete Unit 42',
  },
};

const HI_CH06: Ch06Locale = {
  u36: {
    tabs: ['36.1 खेल व मैदान (28)', '36.2 दृश्य मिलान (5)'],
    cats: {
      All: 'सभी',
      'Water & Board': 'पानी व बोर्ड',
      Ball: 'गेंद के खेल',
      'Track & Outdoor': 'दौड़ व बाहरी खेल',
    },
    ukPrefix: 'ब्रिटिश रूप:',
    sportsNative: {
      swimming: 'तैराकी',
      sailing: 'नौकायन',
      surfing: 'सर्फ़िंग',
      skateboarding: 'स्केटबोर्डिंग',
      skiing: 'स्कीइंग',
      snowboarding: 'स्नोबोर्डिंग',
      tennis: 'टेनिस',
      badminton: 'बैडमिंटन',
      golf: 'गोल्फ़',
      baseball: 'बेसबॉल',
      basketball: 'बास्केटबॉल',
      soccer: 'फ़ुटबॉल (सॉकर)',
      football: 'अमेरिकी फ़ुटबॉल',
      rugby: 'रग्बी',
      volleyball: 'वॉलीबॉल',
      hockey: 'आइस हॉकी',
      running: 'दौड़ना',
      cycling: 'साइकिल चलाना',
      riding: 'घुड़सवारी',
      roller_skating: 'रोलर स्केटिंग',
    },
    venuesTag: 'खेल स्थल व उपकरण',
    venuesNative: {
      stadium: 'स्टेडियम',
      field: 'खेल का मैदान',
      court: 'टेनिस कोर्ट',
      golf_course: 'गोल्फ़ कोर्स',
      track: 'रनिंग ट्रैक',
      pool: 'स्विमिंग पूल',
      racket: 'रैकेट',
      surfboard: 'सर्फ़बोर्ड',
    },
    nextMatch: 'आगे: 5-दौर खेल मिलान',
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapPromptPrefix: 'सही चित्र चुनें:',
    quizOk: 'खेल व मैदान की शब्दावली पक्की!',
  },
  u37: {
    tabs: ['37.1 go बनाम play (6)', '37.2 -ing वर्तनी', '37.3 खेल समाचार (4)'],
    ruleBanner: 'GO + "-ing" वाली गतिविधि  ·  PLAY + गेंद या टीम के खेल',
    sortNative: {
      swimming: 'तैराकी (swimming)',
      tennis: 'टेनिस (गेंद खेल)',
      surfing: 'सर्फ़िंग (surfing)',
      soccer: 'फ़ुटबॉल (टीम खेल)',
      cycling: 'साइकिलिंग (cycling)',
      basketball: 'बास्केटबॉल (टीम खेल)',
    },
    nextSpell: 'आगे: -ing वर्तनी नियम',
    s1Title: '“go + -ing” रूप बनाना सीखें',
    spellBases: ['run (अंतिम n दोहराएँ)', 'skate (अंतिम -e हटाएँ)', 'swim (अंतिम m दोहराएँ)'],
    nextNews: 'आगे: लिटलटन खेल समाचार',
    newsTag: 'लिटलटन खेल समाचार',
    newsSummary: 'शनिवार: दौड़ · मंगलवार: बच्चों की फ़ुटबॉल · बुधवार रात: तैराकी · रविवार: गोल्फ़',
    newsQNative: [
      'लोग शनिवार सुबह बेसबॉल खेलते हैं।',
      'बच्चे मंगलवार को पार्क में फ़ुटबॉल खेलते हैं।',
      'वयस्क बुधवार रात तैराकी करने जाते हैं।',
      'रविवार को साइकिल रेस होती है।',
    ],
    newsNotes: [
      'शनिवार सुबह दौड़ने (running) के लिए है!',
      'हर मंगलवार बच्चे पार्क में फ़ुटबॉल खेलते हैं।',
      'लिटलटन पूल बुधवार शाम खुला रहता है।',
      'रविवार को लिटलटन क्लब में गोल्फ़ होता है।',
    ],
    trueOpt: 'सही (True)',
    falseOpt: 'ग़लत (False)',
    newsOk: 'खेल क्रियाएँ और पठन अभ्यास पूरा!',
    completeBtn: 'पाठ 37 पूरा करें',
  },
  u38: {
    tabs: ['38.1 शौक़ व फुर्सत (16)', '38.2 शौक़ मिलान (4)'],
    heroTag: 'फुर्सत के शौक़',
    hobbiesNative: {
      puzzles: 'पहेलियाँ हल करना',
      chess: 'शतरंज खेलना',
      gaming: 'वीडियो गेम खेलना',
      read: 'किताब पढ़ना',
      paint: 'चित्रकारी करना',
      photo: 'फ़ोटोग्राफ़ी करना',
      piano: 'पियानो बजाना',
      hike: 'पहाड़ों पर पैदल घूमना',
      cook: 'खाना पकाना',
      bake: 'केक बेक करना',
      sew: 'सिलाई करना',
      knit: 'बुनाई करना',
      yoga: 'योगाभ्यास करना',
      music: 'संगीत सुनना',
      camping: 'कैंपिंग करना',
      travel: 'विदेश यात्रा करना',
    },
    nextMatch: 'आगे: 4-दौर शौक़ मिलान',
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapPromptPrefix: 'सही चुनें:',
    quizOk: 'सभी शौक़ व क्रियाएँ खुल गईं!',
  },
  u39: {
    tabs: ['39.1 आवृत्ति मापक', '39.2 शब्द-क्रम (4)', '39.3 लोगों की आदतें (3)'],
    s0Title: 'आवृत्ति क्रिया-विशेषण (100% -> 0%)',
    freqNative: {
      Always: 'हमेशा (100%)',
      Usually: 'आमतौर पर (80%)',
      Often: 'अक्सर (65%)',
      Sometimes: 'कभी-कभी (40%)',
      Never: 'कभी नहीं (0%)',
    },
    nextOrder: 'आगे: शब्द-क्रम अभ्यास',
    s1Title: 'आवृत्ति शब्द वाक्य में कहाँ आता है?',
    orderHints: [
      'नियम: मुख्य क्रिया से पहले, पर "to be" के बाद',
      'क्रिया "to be" (is / are) के साथ स्थिति',
      '"How often" के साथ प्रश्न रूप',
      '"never" वाला वाक्य (दोहरा नकारात्मक नहीं लगाएँ)',
    ],
    nextPeople: 'आगे: आदत विवरण (3)',
    s2Title: 'हर व्यक्ति की दिनचर्या से मिलाएँ',
    peopleQNative: [
      'निको अक्सर खाना पकाता है।',
      'मेग सोने से पहले हमेशा पढ़ती है।',
      'कैरी सप्ताह में दो बार योगा करती है।',
    ],
    peopleOk: 'आवृत्ति शब्दों में महारत!',
    completeBtn: 'पाठ 39 पूरा करें',
  },
  u40: {
    tabs: ['40.1 पसंद-नापसंद पैमाना', '40.2 सहमति व नियम (4)'],
    s0Title: 'अपनी पसंद व नापसंद व्यक्त करें',
    verbsNative: {
      love: 'बहुत पसंद होना',
      like: 'पसंद होना',
      'quite like': 'काफ़ी पसंद होना',
      "don't like": 'पसंद न होना',
      hate: 'बिल्कुल नापसंद / नफ़रत होना',
    },
    nextRules: 'आगे: सहमति व Verb-ing नियम',
    s1Title: 'स्वाभाविक अंग्रेज़ी उत्तर चुनें',
    agreePrompts: [
      '“I love pasta.” -> स्वाभाविक असहमति जताएँ:',
      '“Do you like tea or coffee?” (दोनों पसंद होने पर)',
      '“He ___ horror movies.” (एकवचन कर्ता He)',
      'love / like / hate के बाद क्रिया (-ing):',
    ],
    allOk: 'सभी 4 पसंद-नापसंद नियम सही!',
    completeBtn: 'पाठ 40 पूरा करें',
  },
  u41: {
    tabs: ['41.1 वाद्य यंत्र मंच (10)', '41.2 चित्र व ध्वनि क्विज़ (4)'],
    playTagPrefix: 'वाद्य यंत्र:',
    genrePrefix: 'लोकप्रिय शैली:',
    instrumentsNative: {
      guitar: 'अकॉस्टिक गिटार',
      electric_guitar: 'इलेक्ट्रिक गिटार',
      piano: 'पियानो',
      violin: 'वायलिन',
      saxophone: 'सैक्सोफ़ोन',
      harmonica: 'माउथ ऑर्गन (हार्मोनिका)',
      trumpet: 'तुरही (ट्रम्पेट)',
      drum: 'ड्रम / ढोल',
      flute: 'बाँसुरी (फ़्लूट)',
      microphone: 'गायन / वोकल्स',
    },
    nextQuiz: 'आगे: वाद्य यंत्र क्विज़',
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapPromptPrefix: 'सही यंत्र चुनें:',
    quizOk: 'बढ़िया संगीत ज्ञान व पहचान!',
  },
  u42: {
    tabs: ['42.1 पसंदीदा मंच', '42.2 स्टैंटन कैफ़े व नियम (4)'],
    s0Title: 'अपना #1 पसंदीदा मंच तैयार करें',
    speakTop3: 'मेरी पसंद के 3 बोलें',
    picksNative: {
      burger: 'बर्गर',
      pasta: 'पास्ता',
      salad: 'सलाद',
      tennis: 'टेनिस',
      soccer: 'फ़ुटबॉल',
      swimming: 'तैराकी',
      jazz: 'जैज़',
      rock: 'रॉक',
      classical: 'शास्त्रीय',
    },
    nextRules: 'आगे: कैफ़े समीक्षा व नियम',
    s1Title: '“favorite” और “best” के सही रूप चुनें',
    fixLabels: ['US/UK वर्तनी:', 'सवाल का रूप:', '“like best” प्रयोग:', 'कैफ़े स्टैंटन समीक्षा:'],
    allOk: 'अध्याय 6 (पाठ 36–42) पूरी तरह सम्पन्न!',
    completeBtn: 'पाठ 42 पूरा करें',
  },
};

const DE_CH06: Ch06Locale = {
  u36: {
    tabs: ['36.1 Sport & Orte (28)', '36.2 Bild-Zuordnung (5)'],
    cats: {
      All: 'Alle',
      'Water & Board': 'Wasser & Brett',
      Ball: 'Ballsport',
      'Track & Outdoor': 'Lauf & Outdoor',
    },
    ukPrefix: 'Britisches Englisch:',
    sportsNative: {
      swimming: 'Schwimmen',
      sailing: 'Segeln',
      surfing: 'Surfen',
      skateboarding: 'Skateboarden',
      skiing: 'Skifahren',
      snowboarding: 'Snowboarden',
      tennis: 'Tennis',
      badminton: 'Badminton',
      golf: 'Golf',
      baseball: 'Baseball',
      basketball: 'Basketball',
      soccer: 'Fußball',
      football: 'American Football',
      rugby: 'Rugby',
      volleyball: 'Volleyball',
      hockey: 'Eishockey',
      running: 'Laufen / Joggen',
      cycling: 'Radfahren',
      riding: 'Reiten',
      roller_skating: 'Rollschuhlaufen',
    },
    venuesTag: 'SPORTSTÄTTEN & AUSRÜSTUNG',
    venuesNative: {
      stadium: 'Stadion',
      field: 'Spielfeld / Platz',
      court: 'Tennisplatz',
      golf_course: 'Golfplatz',
      track: 'Laufbahn',
      pool: 'Schwimmbecken',
      racket: 'Schläger',
      surfboard: 'Surfbrett',
    },
    nextMatch: 'Weiter: 5-Runden-Sportquiz',
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapPromptPrefix: 'Tippe auf:',
    quizOk: 'Sportarten & Orte gemeistert!',
  },
  u37: {
    tabs: ['37.1 go vs. play (6)', '37.2 -ing-Schreibung', '37.3 Sportnachrichten (4)'],
    ruleBanner: 'GO + Aktivität auf -ing  ·  PLAY + Ball- oder Teamspiel',
    sortNative: {
      swimming: 'Schwimmen (-ing)',
      tennis: 'Tennis (Ballspiel)',
      surfing: 'Surfen (-ing)',
      soccer: 'Fußball (Teamspiel)',
      cycling: 'Radfahren (-ing)',
      basketball: 'Basketball (Teamspiel)',
    },
    nextSpell: 'Weiter: -ing-Schreibregeln',
    s1Title: 'Bildung von „go + -ing“',
    spellBases: ['run (n verdoppeln)', 'skate (stummes -e streichen)', 'swim (m verdoppeln)'],
    nextNews: 'Weiter: Littleton-Sportnachrichten',
    newsTag: 'LITTLETON SPORTBERICHT',
    newsSummary: 'Sa: Laufen · Di: Kinderfußball · Mi abends: Schwimmen · So: Golf',
    newsQNative: [
      'Samstagmorgens spielen die Leute Baseball.',
      'Dienstags spielen Kinder im Park Fußball.',
      'Mittwochabends gehen Erwachsene schwimmen.',
      'Sonntags finden Radrennen statt.',
    ],
    newsNotes: [
      'Samstagmorgens wird gelaufen!',
      'Kinder spielen jeden Dienstag im Park Fußball.',
      'Das Bad in Littleton ist mittwochabends geöffnet.',
      'Sonntags steht Golf im Littleton Club auf dem Plan.',
    ],
    trueOpt: 'Richtig',
    falseOpt: 'Falsch',
    newsOk: 'Sportverben & Lesetext abgeschlossen!',
    completeBtn: 'Lektion 37 abschließen',
  },
  u38: {
    tabs: ['38.1 Freizeit & Hobbys (16)', '38.2 Hobby-Quiz (4)'],
    heroTag: 'FREIZEITBESCHÄFTIGUNG',
    hobbiesNative: {
      puzzles: 'Puzzeln / Rätseln',
      chess: 'Schach spielen',
      gaming: 'Videospiele spielen',
      read: 'Lesen',
      paint: 'Malen',
      photo: 'Fotografieren',
      piano: 'Klavier spielen',
      hike: 'Wandern',
      cook: 'Kochen',
      bake: 'Backen',
      sew: 'Nähen',
      knit: 'Stricken',
      yoga: 'Yoga machen',
      music: 'Musik hören',
      camping: 'Campen',
      travel: 'Reisen',
    },
    nextMatch: 'Weiter: 4-Runden-Hobbyquiz',
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapPromptPrefix: 'Tippe auf:',
    quizOk: 'Freizeit-Wortschatz freigeschaltet!',
  },
  u39: {
    tabs: ['39.1 Häufigkeits-Skala', '39.2 Wortstellung (4)', '39.3 Gewohnheiten (3)'],
    s0Title: 'Häufigkeitsadverbien (100% -> 0%)',
    freqNative: {
      Always: 'immer (100%)',
      Usually: 'meistens (80%)',
      Often: 'oft (65%)',
      Sometimes: 'manchmal (40%)',
      Never: 'nie / niemals (0%)',
    },
    nextOrder: 'Weiter: Wortstellung',
    s1Title: 'Wo steht das Häufigkeitsadverb?',
    orderHints: [
      'Regel: VOR dem Vollverb, NACH „to be“',
      'Beim Verb „to be“ (is / are)',
      'Frageform mit „How often“',
      'Mit „never“ (keine doppelte Verneinung)',
    ],
    nextPeople: 'Weiter: Alltagsprofile',
    s2Title: 'Ordne die passenden Gewohnheiten zu',
    peopleQNative: [
      'Nico kocht oft.',
      'Meg liest vor dem Schlafen immer.',
      'Carrie macht zweimal pro Woche Yoga.',
    ],
    peopleOk: 'Häufigkeitsadverbien perfekt gelöst!',
    completeBtn: 'Lektion 39 abschließen',
  },
  u40: {
    tabs: ['40.1 Vorlieben-Skala', '40.2 Zustimmung & Regeln (4)'],
    s0Title: 'Vorlieben und Abneigungen ausdrücken',
    verbsNative: {
      love: 'lieben / sehr mögen',
      like: 'mögen',
      'quite like': 'ganz gern mögen',
      "don't like": 'nicht mögen',
      hate: 'hassen / gar nicht mögen',
    },
    nextRules: 'Weiter: Zustimmung & Verb-ing',
    s1Title: 'Wähle die natürliche Antwort',
    agreePrompts: [
      '„I love pasta.“ -> Natürlich widersprechen:',
      '„Do you like tea or coffee?“ (beides mögen)',
      '„He ___ horror movies.“ (Singular he)',
      'Nach love / like / hate + Tätigkeit (-ing):',
    ],
    allOk: 'Alle 4 Vorlieben-Regeln gelöst!',
    completeBtn: 'Lektion 40 abschließen',
  },
  u41: {
    tabs: ['41.1 Musik-Bühne (10)', '41.2 Bild- & Klang-Quiz (4)'],
    playTagPrefix: 'SPIELEN:',
    genrePrefix: 'Beliebte Richtung:',
    instrumentsNative: {
      guitar: 'Akustikgitarre',
      electric_guitar: 'E-Gitarre',
      piano: 'Klavier',
      violin: 'Geige / Violine',
      saxophone: 'Saxofon',
      harmonica: 'Mundharmonika',
      trumpet: 'Trompete',
      drum: 'Schlagzeug',
      flute: 'Flöte',
      microphone: 'Gesang / Singen',
    },
    nextQuiz: 'Weiter: Instrumente-Quiz',
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapPromptPrefix: 'Tippe auf:',
    quizOk: 'Starkes Musik-Gehör & Wissen!',
  },
  u42: {
    tabs: ['42.1 Favoriten-Podest', '42.2 Stanton & Regeln (4)'],
    s0Title: 'Stelle dein #1-Favoriten-Podest zusammen',
    speakTop3: 'Meine Top 3 anhören',
    picksNative: {
      burger: 'Burger',
      pasta: 'Pasta',
      salad: 'Salat',
      tennis: 'Tennis',
      soccer: 'Fußball',
      swimming: 'Schwimmen',
      jazz: 'Jazz',
      rock: 'Rock',
      classical: 'Klassik',
    },
    nextRules: 'Weiter: Café-Kritik & Regeln',
    s1Title: 'Natürliche „favorite“- & „best“-Formen prüfen',
    fixLabels: ['US/UK-Schreibung:', 'Frageform:', 'Mit „like best“:', 'Café-Stanton-Kritik:'],
    allOk: 'Kapitel 6 (Lektionen 36–42) komplett!',
    completeBtn: 'Lektion 42 abschließen',
  },
};

export const CH06_BUNDLES: Partial<Record<SourceLanguage, Ch06Locale>> = {
  en: EN_CH06,
  hi: HI_CH06,
  de: DE_CH06,
  zh: ZH_CH06,
  es: ES_CH06,
  ar: AR_CH06,
  fr: FR_CH06,
};

export function useCh06Locale(): Ch06Locale {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return EN_CH06;
  return CH06_BUNDLES[sourceLang] ?? EN_CH06;
}
