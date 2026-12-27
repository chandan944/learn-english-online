import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_CH01 } from './chapters14.zh';
import { ES_CH01 } from './chapters14.es';
import { AR_CH01 } from './chapters14.ar';
import { FR_CH01 } from './chapters14.fr';

export interface Ch01Locale {
  u01: {
    bannerKicker: string;
    bannerTitle: string;
    tabs: [string, string, string, string, string, string];
    s0Title: string;
    formalTag: string;
    formalTip: string;
    casualTag: string;
    casualTip: string;
    spellSub: string;
    tapLetters: string;
    quickCheck: string;
    nextMorph: string;
    s1Title: string;
    s1Sub: string;
    morphRules: Record<'iam' | 'mni' | 'she' | 'he', string>;
    fold: string;
    expand: string;
    rewriteTitle: string;
    nextJigsaw: string;
    s2Title: string;
    snapGoals: [string, string, string];
    roleSubject: string;
    roleVerb: string;
    roleName: string;
    perfectSnap: string;
    checkGoalPrefix: string;
    nextListen: string;
    nextPuzzle: string;
    s3Title: string;
    s3Sub: string;
    playAll4: string;
    portraitRoles: [string, string, string, string];
    exactOrder: string;
    nextFlow: string;
    s4Title: string;
    discoveredPrefix: string;
    discoveredSuffix: string;
    nextDialogue: string;
    s5Title: string;
    mayaReply: string;
  };
  u02: {
    bannerKicker: string;
    bannerTitle: string;
    tabs: [string, string, string, string];
    regions: Record<'All' | 'Asia' | 'Europe' | 'Americas', string>;
    countries: Record<
      'in' | 'jp' | 'kr' | 'gb' | 'fr' | 'de' | 'it' | 'es' | 'ch' | 'us' | 'ca' | 'br',
      { countryNative?: string; natNative?: string; landmark: string }
    >;
    irregularPattern: string;
    nextPatterns: string;
    s1Title: string;
    nextFlip: string;
    s2Title: string;
    nationalityTag: string;
    countryTag: string;
    nextQuiz: string;
    whichCountry: string;
    whichNationality: string;
    scoreWord: string;
    cluePrefix: string;
    nextFlag: string;
    completePrefix: string;
  };
  u03: {
    bannerKicker: string;
    bannerTitle: string;
    tabs: [string, string, string, string];
    hearSentence: string;
    yearsOldSuffix: string;
    nextNumbers: string;
    s1Sub: string;
    nextStress: string;
    s2Title: string;
    earQuizPrefix: string;
    howOldAsk: string;
    playBtn: string;
    correctWord: string;
    tapNextEar: string;
    allDone: string;
    nextOrigins: string;
    speakBtn: string;
    fromCountry: string;
    nationalityLbl: string;
    countryLabels: Record<'es' | 'it' | 'in' | 'jp' | 'fr' | 'br', string>;
  };
  u04: {
    bannerKicker: string;
    bannerTitle: string;
    tabs: [string, string, string];
    family: Record<
      'gf' | 'gm' | 'mom' | 'dad' | 'aunt' | 'uncle' | 'sis' | 'bro' | 'cousin' | 'wife' | 'dau' | 'son' | 'nephew' | 'niece',
      { native?: string; note: string }
    >;
    pets: Record<
      'cat' | 'dog' | 'rabbit' | 'fish' | 'parrot' | 'tortoise' | 'snake' | 'horse',
      { native?: string; kind: string; fact: string }
    >;
    petQuizClues: [string, string, string, string];
    nextPets: string;
    nextQuiz: string;
    clueWord: string;
    scoreWord: string;
    answerPrefix: string;
    nextClue: string;
    completePrefix: string;
  };
  u05: {
    bannerKicker: string;
    bannerTitle: string;
    tabs: [string, string, string];
    ownerRules: Record<'I' | 'you' | 'he' | 'she' | 'it' | 'we' | 'they', string>;
    nextDist: string;
    closeToYou: string;
    acrossRoom: string;
    thisNear: string;
    thatFar: string;
    nextGaps: string;
    questionWord: string;
    scoreWord: string;
    choosePoss: string;
    nextQ: string;
    completePrefix: string;
  };
  u06: {
    tabs: [string, string, string];
    s0Title: string;
    rules: Array<{ tag: string; rule: string }>;
    nextRewrite: string;
    s1Title: string;
    rewriteHints?: [string, string, string, string];
    nextOrder: string;
    s2Title: string;
    tapHint: string;
    exactSentencePrefix: string;
    completeBtn: string;
  };
  u07: {
    tabs: [string, string];
    cats: Record<'All' | 'Tech' | 'Carry' | 'Food' | 'Desk', string>;
    objects: Record<
      'wallet' | 'keys' | 'umbrella' | 'passport' | 'phone' | 'camera' | 'earphones' | 'tablet' | 'laptop' | 'watch' | 'glasses' | 'notebook' | 'book' | 'bottle' | 'apple' | 'sandwich',
      string
    >;
    usUkPrefix: string;
    nextQuiz: string;
    roundWord: string;
    scoreWord: string;
    tapThe: string;
    nextObj: string;
    completePrefix: string;
  };
  u08: {
    tabs: [string, string, string, string];
    s0Title: string;
    speakBtn: string;
    nearBtn: string;
    farBtn: string;
    oneItem: string;
    manyItems: string;
    nextPlurals: string;
    s1Title: string;
    pluralRules: Array<{ rule: string; note: string }>;
    nextDet: string;
    s2Title: string;
    nextFlow: string;
    completeBtn: string;
  };
}

const EN_CH01: Ch01Locale = {
  u01: {
    bannerKicker: 'UNIT 01 · CHAPTER 01',
    bannerTitle: 'Introducing yourself',
    tabs: ['1.1 Key & A-Z', '1.2 Morph', '1.3 Jigsaw', '1.4 Listen', '1.5 Flow', '1.6 Dialogue'],
    s0Title: 'Saying & spelling your name',
    formalTag: 'FORMAL OR INFORMAL',
    formalTip: 'Works in meetings, classrooms, and first intros.',
    casualTag: 'CASUAL CONVERSATION',
    casualTip: 'Warm, relaxed greeting with friends and peers.',
    spellSub: 'Spell your name aloud (A–Z)',
    tapLetters: 'Tap letters',
    quickCheck: 'Quick check: Which greeting feels more casual?',
    nextMorph: 'Next: Contraction Morph',
    s1Title: 'Natural spoken contractions',
    s1Sub: 'Tap each card to fold or expand it and hear the difference.',
    morphRules: {
      iam: 'Drop "a", add apostrophe',
      mni: 'Drop "i", add apostrophe',
      she: 'Drop "i", add apostrophe',
      he: 'Drop "i", add apostrophe',
    },
    fold: 'Fold',
    expand: 'Expand',
    rewriteTitle: 'Rewrite challenge (4/4)',
    nextJigsaw: 'Next: Jigsaw Block Builder',
    s2Title: 'Jigsaw Grammar Blocks',
    snapGoals: [
      'Build a formal intro for Tara using "My name".',
      'Build a direct intro for Lucas using "I".',
      'Introduce Maya using "She".',
    ],
    roleSubject: 'SUBJECT',
    roleVerb: 'TO BE',
    roleName: 'NAME',
    perfectSnap: 'Perfect snap:',
    checkGoalPrefix: 'Check the goal:',
    nextListen: 'Next: Listen & Order',
    nextPuzzle: 'Next Puzzle',
    s3Title: 'Listen & order portraits',
    s3Sub: 'Tap play to hear all four speakers, then tap each portrait in speaking order.',
    playAll4: 'Play all 4 voices',
    portraitRoles: ['Formal greeting', 'Short contraction', 'Friendly intro', 'Casual contraction'],
    exactOrder: 'Exact order! All four transcripts unlocked above.',
    nextFlow: 'Next: Flowchart',
    s4Title: 'Branching Sentence Flowchart',
    discoveredPrefix: 'DISCOVERED',
    discoveredSuffix: 'COMBINATIONS',
    nextDialogue: 'Next: Live Mini-Dialogue',
    s5Title: 'Speak your first conversation',
    mayaReply: "Maya: “Nice to meet you too! Let's try Unit 02 next.”",
  },
  u02: {
    bannerKicker: 'UNIT 02 · WORLD ATLAS',
    bannerTitle: 'Countries & Nationalities',
    tabs: ['2.1 Atlas', '2.2 Patterns', '2.3 Flip Deck', '2.4 Quiz (6)'],
    regions: { All: 'All', Asia: 'Asia', Europe: 'Europe', Americas: 'Americas' },
    countries: {
      in: { landmark: 'Taj Mahal, Agra' },
      jp: { landmark: 'Mount Fuji & Torii gates' },
      kr: { landmark: 'Gyeongbokgung Palace' },
      gb: { landmark: 'Big Ben, London' },
      fr: { landmark: 'Eiffel Tower, Paris' },
      de: { landmark: 'Brandenburg Gate' },
      it: { landmark: 'Colosseum, Rome' },
      es: { landmark: 'Sagrada Familia' },
      ch: { landmark: 'The Swiss Alps' },
      us: { landmark: 'Statue of Liberty' },
      ca: { landmark: 'CN Tower & Niagara' },
      br: { landmark: 'Rio de Janeiro' },
    },
    irregularPattern: 'Irregular',
    nextPatterns: 'Next: Ending Patterns',
    s1Title: 'How nationalities are formed',
    nextFlip: 'Next: Flip Deck',
    s2Title: 'Tap each card to flip',
    nationalityTag: 'NATIONALITY',
    countryTag: 'COUNTRY',
    nextQuiz: 'Next: 6-Round Flag Quiz',
    whichCountry: 'Which country?',
    whichNationality: 'Which nationality?',
    scoreWord: 'Score',
    cluePrefix: 'Clue:',
    nextFlag: 'Next Flag',
    completePrefix: 'Complete Unit 02',
  },
  u03: {
    bannerKicker: 'UNIT 03 · AGES & ORIGINS',
    bannerTitle: 'Talking about yourself',
    tabs: ['3.1 Age Cake', '3.2 Numbers 1-100', '3.3 Stress (7)', '3.4 Origins'],
    hearSentence: 'Hear sentence',
    yearsOldSuffix: 'years old',
    nextNumbers: 'Next: Numbers 1–100 Chart',
    s1Sub: 'Tap any number tile to hear it spoken clearly.',
    nextStress: 'Next: 13 vs 30 Stress Lab',
    s2Title: 'All 7 Teen vs Ty Stress Pairs',
    earQuizPrefix: 'Ear quiz',
    howOldAsk: 'How old is',
    playBtn: 'Play',
    correctWord: 'Correct',
    tapNextEar: 'Tap for next ear check.',
    allDone: 'All done!',
    nextOrigins: 'Next: Where Are You From?',
    speakBtn: 'Speak',
    fromCountry: 'from + Country',
    nationalityLbl: 'Nationality',
    countryLabels: { es: 'Spain', it: 'Italy', in: 'India', jp: 'Japan', fr: 'France', br: 'Brazil' },
  },
  u04: {
    bannerKicker: 'UNIT 04 · FAMILY & PETS',
    bannerTitle: 'People & Animals',
    tabs: ['4.1 Tree (14)', '4.2 Pet Deck (8)', '4.3 Clue Quiz (4)'],
    family: {
      gf: { note: "Your parent's father (grandpa)." },
      gm: { note: "Your parent's mother (grandma)." },
      mom: { note: 'Female parent (mom / mum).' },
      dad: { note: 'Male parent (dad).' },
      aunt: { note: "Your mother or father's sister." },
      uncle: { note: "Your mother or father's brother." },
      sis: { note: 'Female sibling.' },
      bro: { note: 'Male sibling.' },
      cousin: { note: 'Child of your aunt or uncle.' },
      wife: { note: 'Your married partner (spouse).' },
      dau: { note: 'Your female child.' },
      son: { note: 'Your male child.' },
      nephew: { note: "Your sibling's son." },
      niece: { note: "Your sibling's daughter." },
    },
    pets: {
      cat: { kind: 'Indoor pet', fact: 'Quiet companion that purrs when relaxed.' },
      dog: { kind: 'Home pet', fact: 'Loyal friend that loves walks outside.' },
      rabbit: { kind: 'Small pet', fact: 'Soft fur, long ears, loves greens.' },
      fish: { kind: 'Tank pet', fact: 'Swims calmly inside an aquarium.' },
      parrot: { kind: 'Bird', fact: 'Bright tropical bird that mimics words.' },
      tortoise: { kind: 'Reptile', fact: 'Moves slowly with a protective shell.' },
      snake: { kind: 'Reptile', fact: 'Long reptile with smooth scales.' },
      horse: { kind: 'Farm animal', fact: 'Strong, fast animal people ride.' },
    },
    petQuizClues: [
      'Bright colorful bird that mimics speech',
      'Slow walker carrying a hard shell',
      'Fluffy pet with two long ears',
      'Lives and swims inside water',
    ],
    nextPets: 'Next: Pet Visual Gallery',
    nextQuiz: 'Next: Clue Match Quiz',
    clueWord: 'CLUE',
    scoreWord: 'SCORE',
    answerPrefix: 'Answer:',
    nextClue: 'Next Clue',
    completePrefix: 'Complete Unit 04',
  },
  u05: {
    bannerKicker: 'UNIT 05 · THINGS YOU HAVE',
    bannerTitle: 'Possessives, This & That',
    tabs: ['5.1 All 7 Owners', '5.2 Near vs Far', '5.3 Gap-Fill (5)'],
    ownerRules: {
      I: 'Something belonging to me',
      you: 'Belonging to the person you talk to',
      he: 'Belonging to a man or boy',
      she: 'Belonging to a woman or girl',
      it: 'Belonging to an animal or thing (no apostrophe!)',
      we: 'Belonging to us together',
      they: 'Belonging to other people',
    },
    nextDist: 'Next: This vs That',
    closeToYou: 'CLOSE TO YOU',
    acrossRoom: 'ACROSS THE ROOM',
    thisNear: 'This (near)',
    thatFar: 'That (far)',
    nextGaps: 'Next: 5-Question Gap-Fill',
    questionWord: 'QUESTION',
    scoreWord: 'SCORE',
    choosePoss: 'Choose the possessive for',
    nextQ: 'Next Question',
    completePrefix: 'Complete Unit 05',
  },
  u06: {
    tabs: ['6.1 Rules (4)', '6.2 Rewrite (4)', '6.3 Word Order'],
    s0Title: 'Showing belonging with apostrophes',
    rules: [
      { tag: "SINGULAR + 'S", rule: "Add 's to show one person owns something." },
      { tag: 'TWO OWNERS', rule: "Add 's only to the last name." },
      { tag: 'PLURAL ENDING IN S', rule: "Add just the apostrophe (') with no extra s." },
      { tag: 'IRREGULAR PLURAL', rule: "Words not ending in s still take 's." },
    ],
    nextRewrite: 'Next: Rewrite Phrases',
    s1Title: 'Rewrite with an apostrophe',
    nextOrder: 'Next: Word Order Puzzle',
    s2Title: 'Tap words in the right order',
    tapHint: 'Tap the 4 tiles below...',
    exactSentencePrefix: 'Exact sentence:',
    completeBtn: 'Complete Unit 06 (Chapter 1!)',
  },
  u07: {
    tabs: ['7.1 Visual Deck (16)', '7.2 Match Quiz (5)'],
    cats: { All: 'All', Tech: 'Tech', Carry: 'Carry', Food: 'Food', Desk: 'Desk' },
    objects: {
      wallet: 'Wallet',
      keys: 'Keys',
      umbrella: 'Umbrella',
      passport: 'Passport',
      phone: 'Cell phone',
      camera: 'Camera',
      earphones: 'Earphones',
      tablet: 'Tablet',
      laptop: 'Laptop',
      watch: 'Watch',
      glasses: 'Glasses',
      notebook: 'Notebook',
      book: 'Book',
      bottle: 'Bottle of water',
      apple: 'Apple',
      sandwich: 'Sandwich',
    },
    usUkPrefix: 'US / UK:',
    nextQuiz: 'Next: 5-Round Match Quiz',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapThe: 'Tap the',
    nextObj: 'Next Object',
    completePrefix: 'Complete Unit 07',
  },
  u08: {
    tabs: ['8.1 Matrix', '8.2 Plurals', '8.3 Mine/Yours', '8.4 Flowchart'],
    s0Title: 'This / That / These / Those',
    speakBtn: 'Speak',
    nearBtn: 'Near',
    farBtn: 'Far',
    oneItem: '1 item (is)',
    manyItems: '2+ items (are)',
    nextPlurals: 'Next: Plural Spelling Rules',
    s1Title: 'Plural Spelling Rules',
    pluralRules: [
      { rule: 'Add -s', note: 'Most nouns' },
      { rule: 'Add -es', note: 'Ends in ch, sh, x' },
      { rule: 'Drop y -> -ies', note: 'Consonant + y' },
    ],
    nextDet: 'Next: Determiners vs Pronouns',
    s2Title: '“These are my books.” = “These books are mine.”',
    nextFlow: 'Next: Sentence Flowchart',
    completeBtn: 'Complete Unit 08 (All of Ch. 1!)',
  },
};

const HI_CH01: Ch01Locale = {
  u01: {
    bannerKicker: 'पाठ 01 · अध्याय 01',
    bannerTitle: 'अपना परिचय देना',
    tabs: ['1.1 नाम व A-Z', '1.2 संक्षिप्त रूप', '1.3 पहेली ब्लॉक', '1.4 सुनें', '1.5 फ़्लोचार्ट', '1.6 संवाद'],
    s0Title: 'अपना नाम बोलना और अक्षर जोड़ना (Spelling)',
    formalTag: 'औपचारिक और अनौपचारिक दोनों',
    formalTip: 'बैठक, कक्षा और पहली मुलाकात के लिए उपयुक्त।',
    casualTag: 'दोस्ताना बातचीत',
    casualTip: 'मित्रों और सहपाठियों के साथ सहज अभिवादन।',
    spellSub: 'अपने नाम के अक्षर बोलकर अभ्यास करें (A–Z)',
    tapLetters: 'अक्षर दबाएँ',
    quickCheck: 'त्वरित जाँच: कौन-सा अभिवादन ज़्यादा अनौपचारिक (दोस्ताना) है?',
    nextMorph: 'आगे: संक्षिप्त रूप (Morph)',
    s1Title: 'बोलचाल के स्वाभाविक छोटे रूप',
    s1Sub: 'हर कार्ड दबाकर उसे मोड़ें या फैलाएँ और उच्चारण में फ़र्क़ सुनें।',
    morphRules: {
      iam: '"a" हटाएँ, अपोस्ट्रोफ़ी (\') लगाएँ',
      mni: '"i" हटाएँ, अपोस्ट्रोफ़ी (\') लगाएँ',
      she: '"i" हटाएँ, अपोस्ट्रोफ़ी (\') लगाएँ',
      he: '"i" हटाएँ, अपोस्ट्रोफ़ी (\') लगाएँ',
    },
    fold: 'मोड़ें',
    expand: 'फैलाएँ',
    rewriteTitle: 'सही संक्षिप्त रूप चुनें (4/4)',
    nextJigsaw: 'आगे: जिग्सॉ ब्लॉक बिल्डर',
    s2Title: 'जिग्सॉ ग्रामर ब्लॉक',
    snapGoals: [
      '"My name" का उपयोग कर तारा का औपचारिक परिचय बनाएँ।',
      '"I" का उपयोग कर लुकास का सीधा परिचय बनाएँ।',
      '"She" का उपयोग कर माया का परिचय कराएँ।',
    ],
    roleSubject: 'कर्ता',
    roleVerb: 'क्रिया',
    roleName: 'नाम',
    perfectSnap: 'बिल्कुल सही जुड़ा:',
    checkGoalPrefix: 'लक्ष्य जाँचें:',
    nextListen: 'आगे: सुनें और क्रम सजाएँ',
    nextPuzzle: 'अगली पहेली',
    s3Title: 'सुनें और चित्रों को क्रम में लगाएँ',
    s3Sub: 'चारों वक्ताओं को सुनने के लिए Play दबाएँ, फिर बोलने के क्रम में चित्र दबाएँ।',
    playAll4: 'सभी 4 आवाज़ें सुनें',
    portraitRoles: ['औपचारिक नमस्ते', 'छोटा संक्षिप्त रूप', 'दोस्ताना परिचय', 'सहज संक्षिप्त रूप'],
    exactOrder: 'बिल्कुल सही क्रम! चारों वाक्य ऊपर खुल गए हैं।',
    nextFlow: 'आगे: वाक्य फ़्लोचार्ट',
    s4Title: 'वाक्य बनाने का फ़्लोचार्ट',
    discoveredPrefix: 'खोजे गए',
    discoveredSuffix: 'संयोजन',
    nextDialogue: 'आगे: लाइव मिनी-संवाद',
    s5Title: 'अपनी पहली अंग्रेज़ी बातचीत बोलें',
    mayaReply: 'माया: "आपसे मिलकर भी बहुत अच्छा लगा! आइए अब पाठ 02 खेलें।"',
  },
  u02: {
    bannerKicker: 'पाठ 02 · विश्व मानचित्र',
    bannerTitle: 'देश और राष्ट्रीयता',
    tabs: ['2.1 मानचित्र', '2.2 शब्द पैटर्न', '2.3 फ़्लिप कार्ड', '2.4 क्विज़ (6)'],
    regions: { All: 'सभी', Asia: 'एशिया', Europe: 'यूरोप', Americas: 'अमेरिका' },
    countries: {
      in: { countryNative: 'भारत', natNative: 'भारतीय', landmark: 'ताजमहल, आगरा' },
      jp: { countryNative: 'जापान', natNative: 'जापानी', landmark: 'माउंट फ़ूजी और तोरी द्वार' },
      kr: { countryNative: 'दक्षिण कोरिया', natNative: 'कोरियाई', landmark: 'ग्योंगबोकगुंग महल' },
      gb: { countryNative: 'ब्रिटेन (UK)', natNative: 'ब्रिटिश', landmark: 'बिग बेन, लंदन' },
      fr: { countryNative: 'फ़्रांस', natNative: 'फ़्रांसीसी', landmark: 'एफ़िल टावर, पेरिस' },
      de: { countryNative: 'जर्मनी', natNative: 'जर्मन', landmark: 'ब्रांडेनबर्ग गेट' },
      it: { countryNative: 'इटली', natNative: 'इतालवी', landmark: 'कोलोसियम, रोम' },
      es: { countryNative: 'स्पेन', natNative: 'स्पैनिश', landmark: 'सग्रादा फ़मिलिया' },
      ch: { countryNative: 'स्विट्ज़रलैंड', natNative: 'स्विस', landmark: 'स्विस आल्प्स पर्वत' },
      us: { countryNative: 'अमेरिका (USA)', natNative: 'अमेरिकी', landmark: 'स्टैच्यू ऑफ़ लिबर्टी' },
      ca: { countryNative: 'कनाडा', natNative: 'कनाडाई', landmark: 'सीएन टावर और नियाग्रा' },
      br: { countryNative: 'ब्राज़ील', natNative: 'ब्राज़ीली', landmark: 'रियो डी जनेरियो' },
    },
    irregularPattern: 'अनियमित',
    nextPatterns: 'आगे: शब्द-अंत के नियम',
    s1Title: 'राष्ट्रीयता के शब्द कैसे बनते हैं',
    nextFlip: 'आगे: कार्ड पलटकर दोहराएँ',
    s2Title: 'पलटने और सुनने के लिए कार्ड दबाएँ',
    nationalityTag: 'राष्ट्रीयता',
    countryTag: 'देश',
    nextQuiz: 'आगे: 6-दौर झंडा क्विज़',
    whichCountry: 'यह किस देश का झंडा है?',
    whichNationality: 'इस देश की राष्ट्रीयता क्या है?',
    scoreWord: 'अंक',
    cluePrefix: 'संकेत:',
    nextFlag: 'अगला झंडा',
    completePrefix: 'पाठ 02 पूरा करें',
  },
  u03: {
    bannerKicker: 'पाठ 03 · उम्र और मूल स्थान',
    bannerTitle: 'अपने बारे में बात करना',
    tabs: ['3.1 उम्र केक', '3.2 संख्या 1-100', '3.3 उच्चारण (7)', '3.4 मूल देश'],
    hearSentence: 'वाक्य सुनें',
    yearsOldSuffix: 'साल का/की',
    nextNumbers: 'आगे: 1–100 संख्या चार्ट',
    s1Sub: 'साफ़ उच्चारण सुनने के लिए कोई भी संख्या दबाएँ।',
    nextStress: 'आगे: 13 बनाम 30 उच्चारण',
    s2Title: '-TEEN बनाम -TY ज़ोर के सभी 7 जोड़े',
    earQuizPrefix: 'सुनने की जाँच',
    howOldAsk: 'कितने साल के हैं:',
    playBtn: 'सुनें',
    correctWord: 'सही',
    tapNextEar: 'अगले प्रश्न के लिए दबाएँ।',
    allDone: 'सब पूरा!',
    nextOrigins: 'आगे: आप कहाँ से हैं?',
    speakBtn: 'बोलें',
    fromCountry: 'from + देश का नाम',
    nationalityLbl: 'राष्ट्रीयता',
    countryLabels: { es: 'स्पेन', it: 'इटली', in: 'भारत', jp: 'जापान', fr: 'फ़्रांस', br: 'ब्राज़ील' },
  },
  u04: {
    bannerKicker: 'पाठ 04 · परिवार और पालतू जीव',
    bannerTitle: 'लोग और जानवर',
    tabs: ['4.1 परिवार वृक्ष (14)', '4.2 पालतू जीव (8)', '4.3 संकेत क्विज़ (4)'],
    family: {
      gf: { native: 'दादा / नाना', note: 'आपके माता या पिता के पिता।' },
      gm: { native: 'दादी / नानी', note: 'आपकी माता या पिता की माता।' },
      mom: { native: 'माता / माँ', note: 'माँ (mom / mum)।' },
      dad: { native: 'पिता / पापा', note: 'पिता (dad)।' },
      aunt: { native: 'चाची / बुआ / मामी / मौसी', note: 'माता या पिता की बहन/भाभी।' },
      uncle: { native: 'चाचा / ताऊ / मामा / फूफा', note: 'माता या पिता के भाई/जीजा।' },
      sis: { native: 'बहन', note: 'सगी या सौतेली बहन।' },
      bro: { native: 'भाई', note: 'सगा या सौतेला भाई।' },
      cousin: { native: 'चचेरा / ममेरा भाई-बहन', note: 'चाचा, मामा, बुआ या मौसी की संतान।' },
      wife: { native: 'पत्नी / पति', note: 'आपका विवाहित जीवनसाथी (spouse)।' },
      dau: { native: 'बेटी / पुत्री', note: 'आपकी बेटी।' },
      son: { native: 'बेटा / पुत्र', note: 'आपका बेटा।' },
      nephew: { native: 'भतीजा / भांजा', note: 'आपके भाई या बहन का बेटा।' },
      niece: { native: 'भतीजी / भांजी', note: 'आपके भाई या बहन की बेटी।' },
    },
    pets: {
      cat: { native: 'बिल्ली', kind: 'घर का पालतू', fact: 'शांत साथी जो खुश होने पर घुरघुराती है।' },
      dog: { native: 'कुत्ता', kind: 'पालतू मित्र', fact: 'वफ़ादार दोस्त जिसे बाहर सैर पसंद है।' },
      rabbit: { native: 'खरगोश', kind: 'छोटा पालतू', fact: 'मुलायम फर, लंबे कान और हरी पत्तियाँ पसंद।' },
      fish: { native: 'मछली', kind: 'टैंक जीव', fact: 'एक्वेरियम के भीतर शांति से तैरती है।' },
      parrot: { native: 'तोता', kind: 'पक्षी', fact: 'रंगीन पक्षी जो शब्दों की नक़ल करता है।' },
      tortoise: { native: 'कछुआ', kind: 'सरीसृप', fact: 'मज़बूत खोल के साथ धीरे-धीरे चलता है।' },
      snake: { native: 'साँप', kind: 'सरीसृप', fact: 'बिना पैरों वाला चिकनी त्वचा का सरीसृप।' },
      horse: { native: 'घोड़ा', kind: 'फ़ार्म पशु', fact: 'तेज़ और ताक़तवर सवारी वाला जानवर।' },
    },
    petQuizClues: [
      'बोलने की नक़ल करने वाला रंग-बिरंगा पक्षी',
      'कड़े खोल के साथ धीरे चलने वाला जीव',
      'दो लंबे कानों वाला मुलायम पालतू जीव',
      'पानी के अंदर रहने और तैरने वाला जीव',
    ],
    nextPets: 'आगे: पालतू जीव गैलरी',
    nextQuiz: 'आगे: संकेत मिलान क्विज़',
    clueWord: 'संकेत',
    scoreWord: 'अंक',
    answerPrefix: 'सही उत्तर:',
    nextClue: 'अगला संकेत',
    completePrefix: 'पाठ 04 पूरा करें',
  },
  u05: {
    bannerKicker: 'पाठ 05 · आपके पास मौजूद चीज़ें',
    bannerTitle: 'अधिकार सूचक व This / That',
    tabs: ['5.1 सभी 7 मालिक', '5.2 पास बनाम दूर', '5.3 खाली स्थान (5)'],
    ownerRules: {
      I: 'मेरा / मेरी (जो मुझसे जुड़ा है)',
      you: 'आपका / तुम्हारा (जिससे आप बात कर रहे हैं)',
      he: 'उसका (किसी लड़के या पुरुष का)',
      she: 'उसकी / उसका (किसी लड़की या महिला का)',
      it: 'इसका / उसका (पशु या वस्तु का — अपोस्ट्रोफ़ी बिना!)',
      we: 'हमारा / हमारी (हम सबका मिलाकर)',
      they: 'उनका / उनकी (अन्य लोगों का)',
    },
    nextDist: 'आगे: This बनाम That',
    closeToYou: 'आपके बिल्कुल पास',
    acrossRoom: 'कमरे के दूसरी तरफ़ (दूर)',
    thisNear: 'This (पास)',
    thatFar: 'That (दूर)',
    nextGaps: 'आगे: 5-प्रश्न खाली स्थान',
    questionWord: 'प्रश्न',
    scoreWord: 'अंक',
    choosePoss: 'सही अधिकार सूचक शब्द चुनें:',
    nextQ: 'अगला प्रश्न',
    completePrefix: 'पाठ 05 पूरा करें',
  },
  u06: {
    tabs: ['6.1 नियम (4)', '6.2 बदलाव अभ्यास (4)', '6.3 शब्द क्रम'],
    s0Title: 'अपोस्ट्रोफ़ी (\'s) से मालिकाना हक़ दिखाना',
    rules: [
      { tag: 'एकवचन + \'s', rule: 'एक व्यक्ति का स्वामित्व दिखाने के लिए नाम में \'s जोड़ें।' },
      { tag: 'दो साझा मालिक', rule: 'जब दोनों की एक ही चीज़ हो, तो \'s केवल आख़िरी नाम पर लगाएँ।' },
      { tag: 'S से अंत बहुवचन', rule: 'पहले से -s होने पर अलग s न लिखें, सिर्फ़ अपोस्ट्रोफ़ी (\') लगाएँ।' },
      { tag: 'अनियमित बहुवचन', rule: 'जो बहुवचन s से खत्म न हों (children), उनमें \'s पूरा लगता है।' },
    ],
    nextRewrite: 'आगे: वाक्यांश बदलें',
    s1Title: 'अपोस्ट्रोफ़ी से छोटा व सही रूप चुनें',
    rewriteHints: [
      'बेन का बेटा',
      'डेबी का घर',
      'मार्को और केट की साझा कार',
      'मेरे कज़िन्स का खरगोश',
    ],
    nextOrder: 'आगे: शब्द क्रम पहेली',
    s2Title: 'सही क्रम में शब्दों पर टैप करें',
    tapHint: 'नीचे दिए गए 4 शब्द चुनें...',
    exactSentencePrefix: 'सही वाक्य:',
    completeBtn: 'पाठ 06 पूरा करें (अध्याय 1!)',
  },
  u07: {
    tabs: ['7.1 चित्र डेक (16)', '7.2 मिलान क्विज़ (5)'],
    cats: { All: 'सभी', Tech: 'तकनीक', Carry: 'साथ ले जाने', Food: 'खाना-पीना', Desk: 'मेज़' },
    objects: {
      wallet: 'बटुआ / पर्स',
      keys: 'चाबियाँ',
      umbrella: 'छाता',
      passport: 'पासपोर्ट',
      phone: 'मोबाइल फ़ोन',
      camera: 'कैमरा',
      earphones: 'ईयरफ़ोन',
      tablet: 'टैबलेट',
      laptop: 'लैपटॉप',
      watch: 'कलाई घड़ी',
      glasses: 'चश्मा',
      notebook: 'नोटबुक / कॉपी',
      book: 'किताब',
      bottle: 'पानी की बोतल',
      apple: 'सेब',
      sandwich: 'सैंडविच',
    },
    usUkPrefix: 'US / UK भेद:',
    nextQuiz: 'आगे: 5-दौर मिलान क्विज़',
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapThe: 'सही चित्र दबाएँ:',
    nextObj: 'अगली वस्तु',
    completePrefix: 'पाठ 07 पूरा करें',
  },
  u08: {
    tabs: ['8.1 तालिका', '8.2 बहुवचन नियम', '8.3 Mine / Yours', '8.4 फ़्लोचार्ट'],
    s0Title: 'This / That / These / Those का सही चुनाव',
    speakBtn: 'बोलकर सुनें',
    nearBtn: 'पास (Near)',
    farBtn: 'दूर (Far)',
    oneItem: '1 चीज़ (is)',
    manyItems: '2+ चीज़ें (are)',
    nextPlurals: 'आगे: बहुवचन वर्तनी नियम',
    s1Title: 'बहुवचन बनाने के 3 नियम',
    pluralRules: [
      { rule: '-s जोड़ें', note: 'ज़्यादातर सामान्य संज्ञाओं में' },
      { rule: '-es जोड़ें', note: 'ch, sh या x पर खत्म शब्दों में' },
      { rule: 'y हटाकर -ies', note: 'व्यंजन + y वाले शब्दों में' },
    ],
    nextDet: 'आगे: Determiner बनाम Pronoun',
    s2Title: '"These are my books." = "These books are mine."',
    nextFlow: 'आगे: वाक्य फ़्लोचार्ट',
    completeBtn: 'पाठ 08 पूरा करें (अध्याय 1 समाप्त!)',
  },
};

const DE_CH01: Ch01Locale = {
  u01: {
    bannerKicker: 'LEKTION 01 · KAPITEL 01',
    bannerTitle: 'Sich vorstellen',
    tabs: ['1.1 Namen & A-Z', '1.2 Kurzformen', '1.3 Satzbausteine', '1.4 Hören', '1.5 Ablauf', '1.6 Dialog'],
    s0Title: 'Namen nennen & buchstabieren',
    formalTag: 'HÖFLICH ODER ALLTÄGLICH',
    formalTip: 'Passt in Meetings, im Kurs und bei ersten Begegnungen.',
    casualTag: 'LOCKERES GESPRÄCH',
    casualTip: 'Herzlich und entspannt unter Freunden und Gleichaltrigen.',
    spellSub: 'Buchstabiere deinen Namen laut (A–Z)',
    tapLetters: 'Buchstaben antippen',
    quickCheck: 'Kurzer Check: Welche Begrüßung klingt lockerer?',
    nextMorph: 'Weiter: Kurzformen (Morph)',
    s1Title: 'Natürliche gesprochene Kurzformen',
    s1Sub: 'Tippe auf jede Karte, um sie zusammenzuziehen oder zu dehnen.',
    morphRules: {
      iam: '"a" weglassen, Apostroph (\') setzen',
      mni: '"i" weglassen, Apostroph (\') setzen',
      she: '"i" weglassen, Apostroph (\') setzen',
      he: '"i" weglassen, Apostroph (\') setzen',
    },
    fold: 'Kürzen',
    expand: 'Langform',
    rewriteTitle: 'Umschreibe-Test (4/4)',
    nextJigsaw: 'Weiter: Satzbausteine',
    s2Title: 'Puzzle-Grammatikbausteine',
    snapGoals: [
      'Bilde eine klare Vorstellung für Tara mit "My name".',
      'Bilde eine direkte Vorstellung für Lucas mit "I".',
      'Stelle Maya mit "She" vor.',
    ],
    roleSubject: 'SUBJEKT',
    roleVerb: 'TO BE',
    roleName: 'NAME',
    perfectSnap: 'Perfekt eingerastet:',
    checkGoalPrefix: 'Ziel prüfen:',
    nextListen: 'Weiter: Hören & Ordnen',
    nextPuzzle: 'Nächstes Puzzle',
    s3Title: 'Hören und Porträts ordnen',
    s3Sub: 'Tippe auf Start, um alle vier Stimmen zu hören, und wähle dann die richtige Reihenfolge.',
    playAll4: 'Alle 4 Stimmen abspielen',
    portraitRoles: ['Höfliche Begrüßung', 'Kurze Form', 'Freundliche Vorstellung', 'Lockere Kurzform'],
    exactOrder: 'Genau richtig! Alle vier Sätze sind oben freigeschaltet.',
    nextFlow: 'Weiter: Satz-Flussdiagramm',
    s4Title: 'Verzweigtes Satzdiagramm',
    discoveredPrefix: 'ENTDECKTE',
    discoveredSuffix: 'KOMBINATIONEN',
    nextDialogue: 'Weiter: Mini-Dialog',
    s5Title: 'Dein erstes kurzes Gespräch',
    mayaReply: 'Maya: "Freut mich auch! Schauen wir uns als Nächstes Lektion 02 an."',
  },
  u02: {
    bannerKicker: 'LEKTION 02 · WELTATLAS',
    bannerTitle: 'Länder & Nationalitäten',
    tabs: ['2.1 Atlas', '2.2 Muster', '2.3 Lernkarten', '2.4 Quiz (6)'],
    regions: { All: 'Alle', Asia: 'Asien', Europe: 'Europa', Americas: 'Amerika' },
    countries: {
      in: { countryNative: 'Indien', natNative: 'indisch', landmark: 'Taj Mahal, Agra' },
      jp: { countryNative: 'Japan', natNative: 'japanisch', landmark: 'Mount Fuji & Torii-Tore' },
      kr: { countryNative: 'Südkorea', natNative: 'koreanisch', landmark: 'Gyeongbokgung-Palast' },
      gb: { countryNative: 'Großbritannien', natNative: 'britisch', landmark: 'Big Ben, London' },
      fr: { countryNative: 'Frankreich', natNative: 'französisch', landmark: 'Eiffelturm, Paris' },
      de: { countryNative: 'Deutschland', natNative: 'deutsch', landmark: 'Brandenburger Tor' },
      it: { countryNative: 'Italien', natNative: 'italienisch', landmark: 'Kolosseum, Rom' },
      es: { countryNative: 'Spanien', natNative: 'spanisch', landmark: 'Sagrada Família' },
      ch: { countryNative: 'Schweiz', natNative: 'schweizerisch', landmark: 'Die Schweizer Alpen' },
      us: { countryNative: 'USA', natNative: 'amerikanisch', landmark: 'Freiheitsstatue' },
      ca: { countryNative: 'Kanada', natNative: 'kanadisch', landmark: 'CN Tower & Niagara' },
      br: { countryNative: 'Brasilien', natNative: 'brasilianisch', landmark: 'Rio de Janeiro' },
    },
    irregularPattern: 'Unregelmäßig',
    nextPatterns: 'Weiter: Endungs-Muster',
    s1Title: 'Wie Nationalitäten gebildet werden',
    nextFlip: 'Weiter: Umdreh-Karten',
    s2Title: 'Karte antippen zum Umdrehen',
    nationalityTag: 'NATIONALITÄT',
    countryTag: 'LAND',
    nextQuiz: 'Weiter: Flaggen-Quiz (6)',
    whichCountry: 'Welches Land ist das?',
    whichNationality: 'Welche Nationalität passt?',
    scoreWord: 'Punkte',
    cluePrefix: 'Hinweis:',
    nextFlag: 'Nächste Flagge',
    completePrefix: 'Lektion 02 abschließen',
  },
  u03: {
    bannerKicker: 'LEKTION 03 · ALTER & HERKUNFT',
    bannerTitle: 'Über dich sprechen',
    tabs: ['3.1 Torte', '3.2 Zahlen 1-100', '3.3 Betonung (7)', '3.4 Herkunft'],
    hearSentence: 'Satz anhören',
    yearsOldSuffix: 'Jahre alt',
    nextNumbers: 'Weiter: Zahlen 1–100',
    s1Sub: 'Tippe auf jede Zahl für die klare Aussprache.',
    nextStress: 'Weiter: 13 vs 30 Betonung',
    s2Title: 'Alle 7 "-teen" vs "-ty" Paare',
    earQuizPrefix: 'Hörtest',
    howOldAsk: 'Wie alt ist',
    playBtn: 'Abspielen',
    correctWord: 'Richtig',
    tapNextEar: 'Tippe für das nächste Paar.',
    allDone: 'Alles geschafft!',
    nextOrigins: 'Weiter: Woher kommst du?',
    speakBtn: 'Sprechen',
    fromCountry: 'from + Land',
    nationalityLbl: 'Nationalität',
    countryLabels: { es: 'Spanien', it: 'Italien', in: 'Indien', jp: 'Japan', fr: 'Frankreich', br: 'Brasilien' },
  },
  u04: {
    bannerKicker: 'LEKTION 04 · FAMILIE & TIERE',
    bannerTitle: 'Menschen & Haustiere',
    tabs: ['4.1 Baum (14)', '4.2 Tiere (8)', '4.3 Rätsel (4)'],
    family: {
      gf: { native: 'Großvater / Opa', note: 'Der Vater von Mutter oder Vater.' },
      gm: { native: 'Großmutter / Oma', note: 'Die Mutter von Mutter oder Vater.' },
      mom: { native: 'Mutter / Mama', note: 'Weiblicher Elternteil (mom / mum).' },
      dad: { native: 'Vater / Papa', note: 'Männlicher Elternteil (dad).' },
      aunt: { native: 'Tante', note: 'Die Schwester von Mutter oder Vater.' },
      uncle: { native: 'Onkel', note: 'Der Bruder von Mutter oder Vater.' },
      sis: { native: 'Schwester', note: 'Weibliches Geschwisterkind.' },
      bro: { native: 'Bruder', note: 'Männliches Geschwisterkind.' },
      cousin: { native: 'Cousin / Cousine', note: 'Kind von Tante oder Onkel (beide Geschlechter!).' },
      wife: { native: 'Ehefrau / Ehemann', note: 'Dein verheirateter Partner (spouse).' },
      dau: { native: 'Tochter', note: 'Dein weibliches Kind.' },
      son: { native: 'Sohn', note: 'Dein männliches Kind.' },
      nephew: { native: 'Neffe', note: 'Der Sohn von Bruder oder Schwester.' },
      niece: { native: 'Nichte', note: 'Die Tochter von Bruder oder Schwester.' },
    },
    pets: {
      cat: { native: 'die Katze', kind: 'Stubentiger', fact: 'Ruhiger Gefährte, der zufrieden schnurrt.' },
      dog: { native: 'der Hund', kind: 'Haustier', fact: 'Treuer Freund für gemeinsame Spaziergänge.' },
      rabbit: { native: 'das Kaninchen', kind: 'Kleintier', fact: 'Weiches Fell, lange Ohren, mag frisches Grün.' },
      fish: { native: 'der Fisch', kind: 'Aquariumtier', fact: 'Schwimmt gelassen im klaren Aquarium.' },
      parrot: { native: 'der Papagei', kind: 'Vogel', fact: 'Bunter Tropenvogel, der Wörter nachspricht.' },
      tortoise: { native: 'die Landschildkröte', kind: 'Reptil', fact: 'Läuft gemächlich unter festem Schutzpanzer.' },
      snake: { native: 'die Schlange', kind: 'Reptil', fact: 'Langes Reptil mit glatten Schuppen.' },
      horse: { native: 'das Pferd', kind: 'Hof- und Reittier', fact: 'Kräftiges schnelles Tier zum Reiten.' },
    },
    petQuizClues: [
      'Bunter Vogel, der Sprache nachahmen kann',
      'Gemächliches Tier unter hartem Panzer',
      'Flauschiges Tier mit zwei langen Ohren',
      'Lebt und schwimmt ganz im Wasser',
    ],
    nextPets: 'Weiter: Tiergalerie',
    nextQuiz: 'Weiter: Hinweise raten',
    clueWord: 'HINWEIS',
    scoreWord: 'PUNKTE',
    answerPrefix: 'Lösung:',
    nextClue: 'Nächster Hinweis',
    completePrefix: 'Lektion 04 abschließen',
  },
  u05: {
    bannerKicker: 'LEKTION 05 · WAS DIR GEHÖRT',
    bannerTitle: 'Besitz, This & That',
    tabs: ['5.1 Alle 7 Formen', '5.2 Nah vs Fern', '5.3 Lücken (5)'],
    ownerRules: {
      I: 'Mein/Meine (gehört mir)',
      you: 'Dein/Ihr (gehört der angesprochenen Person)',
      he: 'Sein/Seine (männlicher Besitzer)',
      she: 'Ihr/Ihre (weibliche Besitzerin)',
      it: 'Sein/Ihr (für Tier oder Sache – OHNE Apostroph!)',
      we: 'Unser/Unsere (gehört uns zusammen)',
      they: 'Ihr/Ihre (gehört mehreren anderen Personen)',
    },
    nextDist: 'Weiter: This vs That',
    closeToYou: 'GANZ IN DEINER NÄHE',
    acrossRoom: 'AM ANDEREN ENDE DES RAUMS',
    thisNear: 'This (nah)',
    thatFar: 'That (fern)',
    nextGaps: 'Weiter: 5 Lückensätze',
    questionWord: 'FRAGE',
    scoreWord: 'PUNKTE',
    choosePoss: 'Wähle den passenden Begleiter für',
    nextQ: 'Nächste Frage',
    completePrefix: 'Lektion 05 abschließen',
  },
  u06: {
    tabs: ['6.1 Regeln (4)', '6.2 Umformen (4)', '6.3 Satzbau'],
    s0Title: 'Besitz mit Apostroph (\'s) ausdrücken',
    rules: [
      { tag: 'SINGULAR + \'S', rule: 'Hänge \'s an, wenn eine einzelne Person etwas besitzt.' },
      { tag: 'ZWEI BESITZER', rule: 'Bei gemeinsamem Besitz steht \'s nur hinter dem letzten Namen.' },
      { tag: 'PLURAL AUF -S', rule: 'Endet das Pluralwort schon auf s, reicht ein einfacher Apostroph (\').' },
      { tag: 'UNREGELMÄSSIG', rule: 'Pluralwörter ohne s (wie children) erhalten wieder volles \'s.' },
    ],
    nextRewrite: 'Weiter: Umformen',
    s1Title: 'Mit Apostroph richtig umformulieren',
    rewriteHints: [
      'der Sohn von Ben',
      'das Haus von Debbie',
      'das gemeinsame Auto von Marco und Kate',
      'das Kaninchen meiner Cousins',
    ],
    nextOrder: 'Weiter: Wortfolge-Puzzle',
    s2Title: 'Tippe die Wörter in richtiger Reihenfolge an',
    tapHint: 'Tippe unten auf die 4 Bausteine...',
    exactSentencePrefix: 'Exakter Satz:',
    completeBtn: 'Lektion 06 abschließen (Kapitel 1!)',
  },
  u07: {
    tabs: ['7.1 Bildkarten (16)', '7.2 Quiz (5)'],
    cats: { All: 'Alle', Tech: 'Technik', Carry: 'Unterwegs', Food: 'Proviant', Desk: 'Schreibtisch' },
    objects: {
      wallet: 'der Geldbeutel',
      keys: 'die Schlüssel',
      umbrella: 'der Regenschirm',
      passport: 'der Reisepass',
      phone: 'das Handy (Smartphone)',
      camera: 'die Kamera',
      earphones: 'die Ohrhörer',
      tablet: 'das Tablet',
      laptop: 'der Laptop',
      watch: 'die Armbanduhr',
      glasses: 'die Brille',
      notebook: 'das Notizheft',
      book: 'das Buch',
      bottle: 'die Wasserflasche',
      apple: 'der Apfel',
      sandwich: 'das Sandwich',
    },
    usUkPrefix: 'US / UK:',
    nextQuiz: 'Weiter: 5-Runden-Quiz',
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapThe: 'Tippe auf:',
    nextObj: 'Nächstes Ding',
    completePrefix: 'Lektion 07 abschließen',
  },
  u08: {
    tabs: ['8.1 Matrix', '8.2 Mehrzahl', '8.3 Mine/Yours', '8.4 Flussdiagramm'],
    s0Title: 'This / That / These / Those',
    speakBtn: 'Anhören',
    nearBtn: 'Nah',
    farBtn: 'Fern',
    oneItem: '1 Stück (is)',
    manyItems: '2+ Stücke (are)',
    nextPlurals: 'Weiter: Plural-Endungen',
    s1Title: 'Schreibregeln für die Mehrzahl',
    pluralRules: [
      { rule: '-s anhängen', note: 'Bei den meisten Nomen' },
      { rule: '-es anhängen', note: 'Nach ch, sh oder x' },
      { rule: 'y -> -ies', note: 'Nach Konsonant + y' },
    ],
    nextDet: 'Weiter: Begleiter vs Pronomen',
    s2Title: '"These are my books." = "These books are mine."',
    nextFlow: 'Weiter: Satzdiagramm',
    completeBtn: 'Lektion 08 abschließen (Kapitel 1 komplett!)',
  },
};

export const CH01_BUNDLES: Partial<Record<SourceLanguage, Ch01Locale>> = {
  en: EN_CH01,
  hi: HI_CH01,
  de: DE_CH01,
  zh: ZH_CH01,
  es: ES_CH01,
  ar: AR_CH01,
  fr: FR_CH01,
};

export function useCh01Locale(): Ch01Locale {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return EN_CH01;
  return CH01_BUNDLES[sourceLang] ?? EN_CH01;
}
