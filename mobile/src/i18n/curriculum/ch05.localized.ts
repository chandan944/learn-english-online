import type { ClothingId, MaterialId } from '../../components/ClothesShopVisuals';
import type { ContainerId, FoodId, HomeItemId, RoomKey } from '../../components/HomeFoodVisuals';
import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_CH05 } from './chapters57.zh';
import { ES_CH05 } from './chapters57.es';
import { AR_CH05 } from './chapters57.ar';
import { FR_CH05 } from './chapters57.fr';

export interface Ch05Locale {
  u27: {
    tabs: [string, string];
    s0Title: string;
    activeRoomWord: string;
    itemsPrefix: string;
    ukPrefix: string;
    rooms: Record<RoomKey, { native?: string; itemsNote?: string }>;
    nextFurniture: string;
    s1Title: string;
    furnitureNative?: Record<'house' | 'apartment' | 'garage' | 'yard' | 'couch' | 'armchair' | 'bed' | 'closet' | 'fridge' | 'stove' | 'tv' | 'bathtub', string>;
    roundWord: string;
    scoreWord: string;
    tapPromptPrefix: string;
    okWord: string;
    tryNextWord: string;
    progressOk: string;
  };
  u28: {
    tabs: [string, string, string];
    s0Title: string;
    nextNeg: string;
    s1Title: string;
    ukTag: string;
    expandBtn: string;
    foldBtn: string;
    hearBtn: string;
    nextRentals: string;
    s2Title: string;
    rentalsNative?: [string, string, string];
    adQsNotes: [string, string, string, string];
    adQsNative?: [string, string, string, string];
    trueOpt: string;
    falseOpt: string;
    tfOk: string;
    completeBtn: string;
  };
  u29: {
    tabs: [string, string, string];
    heroTag: string;
    ukPrefix: string;
    kitchenNative?: Record<'toaster' | 'microwave' | 'washing_machine' | 'dishwasher' | 'kettle' | 'plate' | 'bowl' | 'cup' | 'cutlery' | 'knife' | 'fork' | 'spoon', string>;
    nextDo: string;
    s1Title: string;
    ruleBanner: string;
    nextGot: string;
    s2Title: string;
    s2Sub: string;
    ukOk: string;
    completeBtn: string;
  };
  u30: {
    tabs: [string, string, string];
    cats: Record<'All' | 'Meals & Drinks' | 'Savory' | 'Fruit & Sweet', string>;
    ukPrefix: string;
    foodsNative?: Partial<Record<FoodId, string>>;
    nextTray: string;
    s1Title: string;
    orderAloud: string;
    mealTimeTag: string;
    itemsTag: string;
    nextQuiz: string;
    roundWord: string;
    scoreWord: string;
    tapPromptPrefix: string;
    okWord: string;
    keepGoingWord: string;
    streakOk: string;
  };
  u31: {
    tabs: [string, string, string];
    s0Title: string;
    modeNotes: Record<'egg' | 'eggs' | 'rice', string>;
    nextContainers: string;
    s1Title: string;
    containerSub: string;
    containersNative?: Record<ContainerId, string>;
    nextHow: string;
    s2Title: string;
    howRule: string;
    qtyOk: string;
    completeBtn: string;
  };
  u32: {
    tabs: [string, string, string];
    s0Title: string;
    eggStateNotes?: { low: string; ok: string; high: string };
    hearBtn: string;
    eggBtnWord: string;
    nextScale: string;
    s1Title: string;
    ozStateNotes?: { low: string; ok: string; high: string };
    nextRecipe: string;
    s2Title: string;
    recipeNative?: [string, string, string, string, string];
    allOk: string;
    completeBtn: string;
  };
  u33: {
    tabs: [string, string, string];
    studioTag: string;
    ukPrefix: string;
    colorPrefix: string;
    colorsNative?: Record<string, string>;
    clothesNative?: Record<ClothingId, string>;
    nextSizes: string;
    s1Title: string;
    sizesNative?: Record<'XS' | 'S' | 'M' | 'L' | 'XL', string>;
    stylesTag: string;
    styleNative?: Record<string, string>;
    nextQuiz: string;
    roundWord: string;
    scoreWord: string;
    tapPromptPrefix: string;
    quizOk: string;
  };
  u34: {
    tabs: [string, string, string];
    s0Title: string;
    verbLineNative?: Record<string, string>;
    nextFit: string;
    s1Title: string;
    fitNotes?: Record<'small' | 'good' | 'big', string>;
    matchTag: string;
    oppNative?: Record<string, string>;
    nextChat: string;
    s2Title: string;
    chatNative?: string;
    chatQNative?: [string, string];
    chatOk: string;
    completeBtn: string;
  };
  u35: {
    tabs: [string, string, string];
    s0Title: string;
    opTag: string;
    factTag: string;
    opNative?: Record<string, string>;
    factNative?: Record<string, string>;
    nextMaterials: string;
    s1Title: string;
    materialsNative?: Record<MaterialId, string>;
    nextOrder: string;
    s2Title: string;
    allOk: string;
    completeBtn: string;
  };
}

const EN_CH05: Ch05Locale = {
  u27: {
    tabs: ['27.1 Cutaway House (8)', '27.2 Furniture & Match (4)'],
    s0Title: 'Tap any room inside the house',
    activeRoomWord: 'ACTIVE ROOM',
    itemsPrefix: 'Items:',
    ukPrefix: 'UK:',
    rooms: {
      study: {},
      bedroom: {},
      bathroom: {},
      living: {},
      kitchen: {},
      dining: {},
      garage: {},
      yard: {},
    },
    nextFurniture: 'Next: Furniture & Match Quiz',
    s1Title: 'Home Vocabulary (tap to hear)',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapPromptPrefix: 'Tap the',
    okWord: 'Correct!',
    tryNextWord: 'Try next',
    progressOk: 'Great house vocabulary progress!',
  },
  u28: {
    tabs: ['28.1 have / has (5)', '28.2 Negatives & got', '28.3 Rentals (4)'],
    s0Title: 'Subject + have / has',
    nextNeg: 'Next: Negatives & "have got"',
    s1Title: 'Always use “have” in negatives',
    ukTag: 'UK ALTERNATIVE · HAVE GOT',
    expandBtn: 'Expand Full Form',
    foldBtn: 'Fold Contraction',
    hearBtn: 'Hear',
    nextRentals: 'Next: Properties to Rent',
    s2Title: 'Read rental ads: True or False?',
    adQsNotes: [
      'It has two bathrooms.',
      'Yes, it has a beautiful yard.',
      'No garage at Lake View.',
      'It has a bathtub and a shower.',
    ],
    trueOpt: 'True',
    falseOpt: 'False',
    tfOk: 'All 4 property facts checked!',
    completeBtn: 'Complete Unit 28',
  },
  u29: {
    tabs: ['29.1 Kitchen (12)', '29.2 Do / Does (4)', '29.3 Have got? (4)'],
    heroTag: 'DO YOU HAVE A ...?',
    ukPrefix: 'UK:',
    nextDo: 'Next: Ask "Do / Does" Questions',
    s1Title: 'Turn into questions & short answers',
    ruleBanner: 'She has a TV -> Does she have a TV? (“has” becomes “have”)',
    nextGot: 'Next: UK "Have you got?"',
    s2Title: 'Short replies with “have got”',
    s2Sub: 'Move Have/Has to the start. Do not move “got”.',
    ukOk: 'Mastered Do/Does and Have got questions!',
    completeBtn: 'Complete Unit 29',
  },
  u30: {
    tabs: ['30.1 Food Deck (25)', '30.2 Meal Tray', '30.3 Match Quiz (5)'],
    cats: {
      All: 'All',
      'Meals & Drinks': 'Meals & Drinks',
      Savory: 'Savory',
      'Fruit & Sweet': 'Fruit & Sweet',
    },
    ukPrefix: 'UK:',
    nextTray: 'Next: Build a Meal Tray',
    s1Title: 'Assemble & Order Your Meal',
    orderAloud: 'Order Meal Aloud',
    mealTimeTag: 'MEAL TIME',
    itemsTag: 'MAIN · FRUIT · DRINK',
    nextQuiz: 'Next: 5-Round Match Quiz',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapPromptPrefix: 'Tap the',
    okWord: 'Correct!',
    keepGoingWord: 'Keep going',
    streakOk: 'Tasty vocabulary streak!',
  },
  u31: {
    tabs: ['31.1 Count / Uncount (4)', '31.2 Containers (8)', '31.3 How much/many (5)'],
    s0Title: 'Countable vs Uncountable Nouns',
    modeNotes: {
      egg: 'There is an egg. (countable singular)',
      eggs: 'There are four eggs. (countable plural)',
      rice: 'There is some rice. (always singular!)',
    },
    nextContainers: 'Next: 8 Food Containers',
    s1Title: 'Make uncountable things countable',
    containerSub: 'Uncountable + container = countable!',
    nextHow: 'Next: How much / How many?',
    s2Title: 'Questions about quantities',
    howRule: 'How MANY eggs? (countable)  ·  How MUCH rice? (uncountable)',
    qtyOk: 'Perfect countable & container mastery!',
    completeBtn: 'Complete Unit 31',
  },
  u32: {
    tabs: ['32.1 Eggs (many)', '32.2 Flour Scale (much)', '32.3 Recipe Fix (5)'],
    s0Title: 'Countable: Recipe needs 4 eggs',
    hearBtn: 'Hear',
    eggBtnWord: 'eggs',
    nextScale: 'Next: Uncountable Kitchen Scale',
    s1Title: 'Uncountable: Recipe needs 8oz flour',
    nextRecipe: 'Next: Fruit Salad & Amounts',
    s2Title: 'Fruit Salad Recipe: 2 apples, 4 oranges, 1 mango',
    allOk: 'All 5 measurement checks accurate!',
    completeBtn: 'Complete Unit 32',
  },
  u33: {
    tabs: ['33.1 Wardrobe & Colors (20)', '33.2 Sizes & Styles', '33.3 Quiz (4)'],
    studioTag: 'LIVE TINT STUDIO',
    ukPrefix: 'UK:',
    colorPrefix: 'Color:',
    nextSizes: 'Next: Clothing Sizes & Styles',
    s1Title: 'Clothing Sizes (XS -> XL)',
    stylesTag: 'DESCRIBING CLOTHES (TAP TO HEAR)',
    nextQuiz: 'Next: 4-Round Outfit Quiz',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapPromptPrefix: 'Tap the',
    quizOk: 'Sharp wardrobe & color recall!',
  },
  u34: {
    tabs: ['34.1 Shopping Verbs (5)', '34.2 Fit Lab (4)', '34.3 Chat & Order'],
    s0Title: '6 Key Shopping Verbs',
    nextFit: 'Next: Live Fit Lab ("too" & "enough")',
    s1Title: 'Does the sweater fit?',
    matchTag: 'MATCH EQUIVALENT MEANINGS',
    nextChat: 'Next: Group Chat Reading',
    s2Title: 'Wood Sibling Group Chat',
    chatOk: 'Shopping dialogue & fit rules complete!',
    completeBtn: 'Complete Unit 34',
  },
  u35: {
    tabs: ['35.1 Opinion + Fact', '35.2 Materials (8)', '35.3 Word Order (4)'],
    s0Title: 'Opinion comes BEFORE fact adjectives',
    opTag: '1. OPINION (POSITIVE / NEGATIVE)',
    factTag: '2. FACT (COLOR)',
    nextMaterials: 'Next: 8 Materials Deck',
    s1Title: 'Materials (wood -> wooden, wool -> woolen)',
    nextOrder: 'Next: Fix Adjective Order',
    s2Title: 'Pick the natural English word order',
    allOk: 'Chapter 5 (Units 27–35) mastered!',
    completeBtn: 'Complete Unit 35',
  },
};

const HI_CH05: Ch05Locale = {
  u27: {
    tabs: ['27.1 घर के कमरे (8)', '27.2 फर्नीचर मिलान (4)'],
    s0Title: 'घर के किसी भी कमरे पर टैप करें',
    activeRoomWord: 'चयनित कमरा',
    itemsPrefix: 'मुख्य चीज़ें:',
    ukPrefix: 'ब्रिटिश रूप:',
    rooms: {
      study: { native: 'अध्ययन कक्ष व अटारी', itemsNote: 'दरवाज़ा, किताबों की अलमारी, डेस्क' },
      bedroom: { native: 'शयनकक्ष (बेडरूम)', itemsNote: 'बिस्तर, लैंप, अलमारी' },
      bathroom: { native: 'स्नानघर (बाथरूम)', itemsNote: 'शॉवर, शौचालय, बाथटब' },
      living: { native: 'बैठक (लिविंग रूम)', itemsNote: 'आरामकुर्सी, सोफ़ा, टीवी' },
      kitchen: { native: 'रसोईघर (किचन)', itemsNote: 'फ़्रिज, चूल्हा, सिंक' },
      dining: { native: 'भोजन कक्ष (डाइनिंग रूम)', itemsNote: 'मेज़, कुर्सियाँ, खिड़की' },
      garage: { native: 'गैराज', itemsNote: 'कार व सामान रखने की जगह' },
      yard: { native: 'आँगन / बग़ीचा', itemsNote: 'पेड़ व बाहर की घास' },
    },
    nextFurniture: 'आगे: फर्नीचर व मिलान क्विज़',
    s1Title: 'घर की शब्दावली (सुनने के लिए टैप करें)',
    furnitureNative: {
      house: 'मकान / घर',
      apartment: 'अपार्टमेंट भवन',
      garage: 'गैराज',
      yard: 'आँगन / उद्यान',
      couch: 'सोफ़ा',
      armchair: 'आरामकुर्सी',
      bed: 'बिस्तर',
      closet: 'अलमारी',
      fridge: 'फ़्रिज',
      stove: 'चूल्हा / गैस',
      tv: 'टेलीविज़न',
      bathtub: 'बाथटब',
    },
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapPromptPrefix: 'सही चित्र चुनें:',
    okWord: 'बिल्कुल सही!',
    tryNextWord: 'अगला देखें',
    progressOk: 'घर की शब्दावली में बढ़िया प्रगति!',
  },
  u28: {
    tabs: ['28.1 have / has (5)', '28.2 नकारात्मक व got', '28.3 किराये के घर (4)'],
    s0Title: 'कर्ता (Subject) + have / has',
    nextNeg: 'आगे: नकारात्मक व "have got"',
    s1Title: 'नकारात्मक वाक्यों में हमेशा “have” लगाएँ',
    ukTag: 'ब्रिटिश विकल्प · HAVE GOT',
    expandBtn: 'पूरा रूप दिखाएँ',
    foldBtn: 'संक्षिप्त रूप दिखाएँ',
    hearBtn: 'सुनें',
    nextRentals: 'आगे: किराये के मकान',
    s2Title: 'किराये के विज्ञापन पढ़ें: सही या ग़लत?',
    rentalsNative: [
      'तीन बेडरूम और दो बाथरूम। बगल में सुंदर पार्क।',
      'बेसमेंट में दो बेडरूम व रसोई। आँगन है, पर गैराज नहीं।',
      'चार बेडरूम और बाथटब व शॉवर वाला एक बाथरूम।',
    ],
    adQsNotes: [
      'विज्ञापन के अनुसार दो बाथरूम हैं।',
      'हाँ, लेक व्यू में एक आँगन है।',
      'लेक व्यू में गैराज नहीं है।',
      'स्टोन हिल में बाथटब और शॉवर दोनों हैं।',
    ],
    adQsNative: [
      'रिवरसाइड अपार्टमेंट में एक बाथरूम है।',
      'लेक व्यू में एक आँगन (yard) है।',
      'लेक व्यू में एक गैराज है।',
      'स्टोन हिल में शॉवर है।',
    ],
    trueOpt: 'सही (True)',
    falseOpt: 'ग़लत (False)',
    tfOk: 'सभी 4 मकान विवरण सही जाँचे गए!',
    completeBtn: 'पाठ 28 पूरा करें',
  },
  u29: {
    tabs: ['29.1 रसोई सामान (12)', '29.2 Do / Does (4)', '29.3 Have got? (4)'],
    heroTag: 'DO YOU HAVE A ...? (क्या आपके पास ... है?)',
    ukPrefix: 'ब्रिटिश रूप:',
    kitchenNative: {
      toaster: 'टोस्टर',
      microwave: 'माइक्रोवेव',
      washing_machine: 'वॉशिंग मशीन',
      dishwasher: 'डिशवॉशर',
      kettle: 'केतली',
      plate: 'थाली / प्लेट',
      bowl: 'कटोरा',
      cup: 'कप',
      cutlery: 'काँटे-चम्मच',
      knife: 'चाकू',
      fork: 'काँटा (फ़ॉर्क)',
      spoon: 'चम्मच',
    },
    nextDo: 'आगे: "Do / Does" प्रश्न पूछें',
    s1Title: 'सवाल और संक्षिप्त उत्तर बनाएँ',
    ruleBanner: 'She has a TV -> Does she have a TV? (सवाल में “has” बदलकर “have” होता है)',
    nextGot: 'आगे: ब्रिटिश "Have you got?"',
    s2Title: '“have got” वाले संक्षिप्त उत्तर',
    s2Sub: 'Have/Has को वाक्य के शुरू में लाएँ। “got” को अपनी जगह पर ही छोड़ें।',
    ukOk: 'Do/Does और Have got प्रश्न पूरे हो गए!',
    completeBtn: 'पाठ 29 पूरा करें',
  },
  u30: {
    tabs: ['30.1 भोजन कार्ड (25)', '30.2 थाली सजाएँ', '30.3 मिलान क्विज़ (5)'],
    cats: {
      All: 'सभी',
      'Meals & Drinks': 'भोजन व पेय',
      Savory: 'नमकीन व मुख्य',
      'Fruit & Sweet': 'फल व मिठाई',
    },
    ukPrefix: 'ब्रिटिश रूप:',
    foodsNative: {
      breakfast: 'नाश्ता',
      lunch: 'दोपहर का भोजन',
      dinner: 'रात का खाना',
      coffee: 'कॉफ़ी',
      tea: 'चाय',
      juice: 'जूस / रस',
      water: 'पानी',
      lemonade: 'नींबू पानी',
      bread: 'ब्रेड / रोटी',
      pasta: 'पास्ता',
      rice: 'चावल',
      potatoes: 'आलू',
      meat: 'माँस',
      fish: 'मछली',
      eggs: 'अंडे',
      cheese: 'पनीर / चीज़',
      sandwich: 'सैंडविच',
      burger: 'बर्गर',
      fries: 'फ़्रेंच फ़्राइज़',
      salad: 'सलाद',
      apple: 'सेब',
      banana: 'केला',
      strawberry: 'स्ट्रॉबेरी',
      cookie: 'कुकी / बिस्कुट',
      cake: 'केक',
      orange: 'संतरा',
      mango: 'आम',
      butter: 'मक्खन',
      milk: 'दूध',
      chocolate: 'चॉकलेट',
    },
    nextTray: 'आगे: अपनी भोजन थाली सजाएँ',
    s1Title: 'अपना भोजन चुनें और ऑर्डर बोलें',
    orderAloud: 'ऑर्डर बोलकर सुनें',
    mealTimeTag: 'भोजन का समय',
    itemsTag: 'मुख्य व्यंजन · फल · पेय',
    nextQuiz: 'आगे: 5-दौर मिलान क्विज़',
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapPromptPrefix: 'सही चुनें:',
    okWord: 'बिल्कुल सही!',
    keepGoingWord: 'जारी रखें',
    streakOk: 'ख़ान-पान की शब्दावली बहुत बढ़िया!',
  },
  u31: {
    tabs: ['31.1 गणनीय / अगणनीय (4)', '31.2 पात्र व पैकेट (8)', '31.3 How much/many (5)'],
    s0Title: 'गणनीय (Countable) बनाम अगणनीय (Uncountable) संज्ञाएँ',
    modeNotes: {
      egg: 'There is an egg. (एकवचन गणनीय)',
      eggs: 'There are four eggs. (बहुवचन गणनीय)',
      rice: 'There is some rice. (अगणनीय — हमेशा एकवचन!)',
    },
    nextContainers: 'आगे: भोजन के 8 पात्र (Containers)',
    s1Title: 'अगणनीय वस्तुओं को पात्र से गिनना सीखें',
    containerSub: 'अगणनीय वस्तु + पात्र (box/bottle) = गिनती योग्य!',
    containersNative: {
      box: 'डिब्बा',
      bottle: 'बोतल',
      bag: 'थैली / बैग',
      bar: 'टुकड़ा / बार',
      tube: 'ट्यूब',
      glass: 'गिलास',
      carton: 'कार्टन / पैकेट',
      jar: 'मर्तबान / जार',
    },
    nextHow: 'आगे: How much / How many?',
    s2Title: 'मात्रा और गिनती के प्रश्न',
    howRule: 'गिनती: How MANY eggs?  ·  मात्रा: How MUCH rice?',
    qtyOk: 'गणनीय संज्ञा और पात्र नियम पक्के हो गए!',
    completeBtn: 'पाठ 31 पूरा करें',
  },
  u32: {
    tabs: ['32.1 अंडे (many)', '32.2 आटा तराजू (much)', '32.3 रेसिपी जाँच (5)'],
    s0Title: 'गणनीय: रेसिपी में 4 अंडे चाहिए',
    eggStateNotes: {
      low: '2 अंडे पर्याप्त नहीं हैं (not enough)।',
      ok: '4 अंडे बिल्कुल सही / पर्याप्त हैं (enough)।',
      high: '6 अंडे आवश्यकता से अधिक हैं (too many)।',
    },
    hearBtn: 'सुनें',
    eggBtnWord: 'अंडे',
    nextScale: 'आगे: अगणनीय रसोई तराजू',
    s1Title: 'अगणनीय: रेसिपी में 8 oz आटा चाहिए',
    ozStateNotes: {
      low: '4 oz आटा काफ़ी नहीं है (not enough)।',
      ok: '8 oz आटा बिल्कुल पर्याप्त है (enough)।',
      high: '12 oz आटा ज़रूरत से ज़्यादा है (too much)।',
    },
    nextRecipe: 'आगे: फ्रूट सलाद व मात्रा अभ्यास',
    s2Title: 'फ्रूट सलाद सामग्री: 2 सेब, 4 संतरे, 1 आम',
    recipeNative: [
      'रेसिपी को 4 संतरे चाहिए। आपके पास 4 हैं:',
      'रेसिपी को 1 आम चाहिए। आपके पास 3 आम हैं:',
      'चीनी (अगणनीय) आवश्यकता से अधिक:',
      'जॉन के पास बहुत सारे ___ हैं:',
      'मक्खन (अगणनीय) कम पड़ रहा है:',
    ],
    allOk: 'सभी 5 माप जाँच बिल्कुल सटीक हैं!',
    completeBtn: 'पाठ 32 पूरा करें',
  },
  u33: {
    tabs: ['33.1 कपड़े व रंग (20)', '33.2 साइज़ व स्टाइल', '33.3 क्विज़ (4)'],
    studioTag: 'लाइव रंग स्टूडियो',
    ukPrefix: 'ब्रिटिश रूप:',
    colorPrefix: 'रंग:',
    colorsNative: {
      red: 'लाल',
      orange: 'नारंगी',
      yellow: 'पीला',
      green: 'हरा',
      blue: 'नीला',
      purple: 'बैंगनी',
      pink: 'गुलाबी',
      white: 'सफ़ेद',
      gray: 'धूसर / स्लेटी',
      black: 'काला',
    },
    clothesNative: {
      tshirt: 'टी-शर्ट',
      blouse: 'ब्लाउज़',
      shirt: 'कमीज़',
      dress: 'पोशाक / ड्रेस',
      skirt: 'स्कर्ट',
      pants: 'पैंट / पतलून',
      jeans: 'जींस',
      jacket: 'जैकेट',
      coat: 'कोट',
      raincoat: 'बरसाती कोट',
      socks: 'मोज़े',
      boots: 'बूट',
      shoes: 'जूते',
      sandals: 'सैंडल / चप्पल',
      sneakers: 'स्नीकर्स / खेल जूते',
      scarf: 'मफ़लर / स्कार्फ़',
      hat: 'टोपी',
      gloves: 'दस्ताने',
      belt: 'बेल्ट / पेटी',
      purse: 'पर्स / हैंडबैग',
    },
    nextSizes: 'आगे: कपड़ों के साइज़ व स्टाइल',
    s1Title: 'कपड़ों के साइज़ (XS -> XL)',
    sizesNative: {
      XS: 'बहुत छोटा (Extra Small)',
      S: 'छोटा (Small)',
      M: 'मध्यम (Medium)',
      L: 'बड़ा (Large)',
      XL: 'बहुत बड़ा (Extra Large)',
    },
    stylesTag: 'कपड़ों का वर्णन (सुनने के लिए टैप करें)',
    styleNative: {
      smart: 'औपचारिक / सलीक़ेदार',
      casual: 'आरामदायक / अनौपचारिक',
      suit: 'सूट',
      uniform: 'वर्दी',
      'short sleeves': 'छोटी बाँहें',
      'long sleeves': 'लंबी बाँहें',
      cheap: 'सस्ता',
      expensive: 'महँगा',
    },
    nextQuiz: 'आगे: 4-दौर पहनावा क्विज़',
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapPromptPrefix: 'सही चुनें:',
    quizOk: 'कपड़ों और रंगों की शानदार पहचान!',
  },
  u34: {
    tabs: ['34.1 ख़रीदारी क्रियाएँ (5)', '34.2 फ़िट लैब (4)', '34.3 चैट व क्रम'],
    s0Title: 'ख़रीदारी की 6 मुख्य क्रियाएँ',
    verbLineNative: {
      'Ana owns a red hat.': 'अपना होना: एना के पास लाल टोपी है।',
      'Choose a new shirt!': 'चुनना: नई कमीज़ चुनें!',
      'Luc sells old clothes.': 'बेचना: ल्यूक पुराने कपड़े बेचता है।',
      'They want new shoes.': 'चाहना: उन्हें नए जूते चाहिए।',
      'The hat fits Jane.': 'फ़िट आना: टोपी जेन को ठीक आती है।',
      "Let's buy some hats!": 'ख़रीदना: चलो कुछ टोपियाँ ख़रीदें!',
    },
    nextFit: 'आगे: लाइव फ़िट लैब ("too" व "enough")',
    s1Title: 'क्या स्वेटर फ़िट आता है?',
    fitNotes: {
      small: 'काफ़ी बड़ा नहीं (बहुत तंग)',
      good: 'पर्याप्त बड़ा (बिल्कुल सही)',
      big: ' ज़रूरत से ज़्यादा बड़ा',
    },
    matchTag: 'समान अर्थ वाले जोड़े मिलाएँ',
    oppNative: {
      'not expensive enough': 'काफ़ी महँगा नहीं = ?',
      'not short enough': 'काफ़ी छोटा नहीं = ?',
      'not new enough': 'काफ़ी नया नहीं = ?',
      'not big enough': 'काफ़ी बड़ा नहीं = ?',
    },
    nextChat: 'आगे: ग्रुप चैट पठन',
    s2Title: 'वुड भाई-बहनों की ग्रुप चैट',
    chatNative: 'हिंदी सार: सेल्मा सस्ते सफ़ेद स्नीकर्स के बारे में बताती है, जैक बेनेडिक्ट्स में एक लंबी काली स्कर्ट देखता है, और हेलेना पार्क स्ट्रीट पर सस्ते लाल स्वेटर की ख़बर देती है।',
    chatQNative: [
      'जैक ने किस तरह की स्कर्ट देखी?',
      'सही क्रम चुनें: [She] [buys] [green / long] [dress]',
    ],
    chatOk: 'ख़रीदारी संवाद और फ़िट नियम पूरे हुए!',
    completeBtn: 'पाठ 34 पूरा करें',
  },
  u35: {
    tabs: ['35.1 राय + तथ्य क्रम', '35.2 सामग्री (8)', '35.3 शब्द-क्रम (4)'],
    s0Title: 'राय (Opinion) हमेशा तथ्य (Fact) विशेषण से पहले आती है',
    opTag: '1. राय (अच्छा / बुरा अनुभव)',
    factTag: '2. तथ्य (रंग / सामग्री)',
    opNative: {
      lovely: 'प्यारा (lovely)',
      beautiful: 'सुंदर (beautiful)',
      horrible: 'भयानक (horrible)',
      ugly: 'भद्दा (ugly)',
    },
    factNative: {
      green: 'हरा (green)',
      blue: 'नीला (blue)',
      red: 'लाल (red)',
    },
    nextMaterials: 'आगे: 8 सामग्री कार्ड (Materials)',
    s1Title: 'सामग्री (wood -> wooden, wool -> woolen)',
    materialsNative: {
      plastic: 'प्लास्टिक (plastic)',
      wood: 'लकड़ी (wooden)',
      glass: 'काँच (glass)',
      paper: 'काग़ज़ (paper)',
      wool: 'ऊन (woolen)',
      leather: 'चमड़ा (leather)',
      metal: 'धातु (metal)',
      fabric: 'कपड़ा (fabric)',
    },
    nextOrder: 'आगे: विशेषण क्रम सुधारें',
    s2Title: 'स्वाभाविक अंग्रेज़ी विशेषण क्रम चुनें',
    allOk: 'अध्याय 5 (पाठ 27–35) पूरी तरह सम्पन्न!',
    completeBtn: 'पाठ 35 पूरा करें',
  },
};

const DE_CH05: Ch05Locale = {
  u27: {
    tabs: ['27.1 Haus-Querschnitt (8)', '27.2 Möbel-Quiz (4)'],
    s0Title: 'Tippe auf einen beliebigen Raum im Haus',
    activeRoomWord: 'AKTUELLER RAUM',
    itemsPrefix: 'Dinge:',
    ukPrefix: 'Britisches Englisch:',
    rooms: {
      study: { native: 'Arbeitszimmer & Dachboden', itemsNote: 'Tür, Bücherregal, Schreibtisch' },
      bedroom: { native: 'Schlafzimmer', itemsNote: 'Bett, Lampe, Kleiderschrank' },
      bathroom: { native: 'Badezimmer', itemsNote: 'Dusche, Toilette, Badewanne' },
      living: { native: 'Wohnzimmer', itemsNote: 'Sessel, Sofa/Couch, Fernseher' },
      kitchen: { native: 'Küche', itemsNote: 'Kühlschrank, Herd, Spüle' },
      dining: { native: 'Esszimmer', itemsNote: 'Tisch, Stühle, Fenster' },
      garage: { native: 'Garage', itemsNote: 'Auto & Stauraum' },
      yard: { native: 'Garten / Hof', itemsNote: 'Bäume & Rasenfläche draußen' },
    },
    nextFurniture: 'Weiter: Möbel & Zuordnung',
    s1Title: 'Haus-Wortschatz (tippen zum Anhören)',
    furnitureNative: {
      house: 'Haus',
      apartment: 'Wohnhaus',
      garage: 'Garage',
      yard: 'Garten / Hof',
      couch: 'Sofa / Couch',
      armchair: 'Sessel',
      bed: 'Bett',
      closet: 'Kleiderschrank',
      fridge: 'Kühlschrank',
      stove: 'Herd',
      tv: 'Fernseher',
      bathtub: 'Badewanne',
    },
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapPromptPrefix: 'Tippe auf:',
    okWord: 'Richtig!',
    tryNextWord: 'Weiter',
    progressOk: 'Toller Fortschritt beim Haus-Wortschatz!',
  },
  u28: {
    tabs: ['28.1 have / has (5)', '28.2 Verneinung & got', '28.3 Mietangebote (4)'],
    s0Title: 'Subjekt + have / has',
    nextNeg: 'Weiter: Verneinung & „have got“',
    s1Title: 'Nutze in Verneinungen immer „have“',
    ukTag: 'BRITISCHE VARIANTE · HAVE GOT',
    expandBtn: 'Langform zeigen',
    foldBtn: 'Kurzform zeigen',
    hearBtn: 'Anhören',
    nextRentals: 'Weiter: Wohnungsanzeigen',
    s2Title: 'Mietanzeigen lesen: Richtig oder Falsch?',
    rentalsNative: [
      'Drei Schlafzimmer und zwei Bäder. Schöner Park direkt nebenan.',
      'Zwei Schlafzimmer und Küche im Untergeschoss. Garten, aber keine Garage.',
      'Vier Schlafzimmer sowie ein Bad mit Badewanne und Dusche.',
    ],
    adQsNotes: [
      'Die Wohnung hat zwei Badezimmer.',
      'Ja, sie hat einen schönen Garten.',
      'Bei Lake View gibt es keine Garage.',
      'Stone Hill hat eine Badewanne und eine Dusche.',
    ],
    adQsNative: [
      'Riverside Apartment hat ein Badezimmer.',
      'Lake View hat einen Garten (yard).',
      'Lake View hat eine Garage.',
      'Stone Hill hat eine Dusche.',
    ],
    trueOpt: 'Richtig',
    falseOpt: 'Falsch',
    tfOk: 'Alle 4 Angaben korrekt geprüft!',
    completeBtn: 'Lektion 28 abschließen',
  },
  u29: {
    tabs: ['29.1 Küche (12)', '29.2 Do / Does (4)', '29.3 Have got? (4)'],
    heroTag: 'DO YOU HAVE A ...? (Hast du ...?)',
    ukPrefix: 'Britisches Englisch:',
    kitchenNative: {
      toaster: 'Toaster',
      microwave: 'Mikrowelle',
      washing_machine: 'Waschmaschine',
      dishwasher: 'Geschirrspüler',
      kettle: 'Wasserkocher',
      plate: 'Teller',
      bowl: 'Schüssel',
      cup: 'Tasse',
      cutlery: 'Besteck',
      knife: 'Messer',
      fork: 'Gabel',
      spoon: 'Löffel',
    },
    nextDo: 'Weiter: Fragen mit „Do / Does“',
    s1Title: 'Fragen und Kurzantworten bilden',
    ruleBanner: 'She has a TV -> Does she have a TV? („has“ wird zu „have“)',
    nextGot: 'Weiter: Britisches „Have you got?“',
    s2Title: 'Kurzantworten mit „have got“',
    s2Sub: 'Stelle Have/Has nach vorn. „got“ bleibt unverändert stehen.',
    ukOk: 'Fragen mit Do/Does und Have got gemeistert!',
    completeBtn: 'Lektion 29 abschließen',
  },
  u30: {
    tabs: ['30.1 Essen & Trinken (25)', '30.2 Menü-Tablett', '30.3 Quiz (5)'],
    cats: {
      All: 'Alle',
      'Meals & Drinks': 'Mahlzeiten & Getränke',
      Savory: 'Herzhaftes',
      'Fruit & Sweet': 'Obst & Süßes',
    },
    ukPrefix: 'Britisches Englisch:',
    foodsNative: {
      breakfast: 'Frühstück',
      lunch: 'Mittagessen',
      dinner: 'Abendessen',
      coffee: 'Kaffee',
      tea: 'Tee',
      juice: 'Saft',
      water: 'Wasser',
      lemonade: 'Limonade',
      bread: 'Brot',
      pasta: 'Pasta / Nudeln',
      rice: 'Reis',
      potatoes: 'Kartoffeln',
      meat: 'Fleisch',
      fish: 'Fisch',
      eggs: 'Eier',
      cheese: 'Käse',
      sandwich: 'Sandwich',
      burger: 'Burger',
      fries: 'Pommes frites',
      salad: 'Salat',
      apple: 'Apfel',
      banana: 'Banane',
      strawberry: 'Erdbeere',
      cookie: 'Keks',
      cake: 'Kuchen',
      orange: 'Orange',
      mango: 'Mango',
      butter: 'Butter',
      milk: 'Milch',
      chocolate: 'Schokolade',
    },
    nextTray: 'Weiter: Menü zusammenstellen',
    s1Title: 'Mahlzeit zusammenstellen & bestellen',
    orderAloud: 'Bestellung anhören',
    mealTimeTag: 'MAHLZEIT',
    itemsTag: 'HAUPTGERICHT · OBST · GETRÄNK',
    nextQuiz: 'Weiter: 5-Runden-Quiz',
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapPromptPrefix: 'Tippe auf:',
    okWord: 'Richtig!',
    keepGoingWord: 'Weiter so',
    streakOk: 'Starke Lebensmittel-Serie!',
  },
  u31: {
    tabs: ['31.1 Zählbar / Unzählbar (4)', '31.2 Behälter (8)', '31.3 How much/many (5)'],
    s0Title: 'Zählbare vs. unzählbare Nomen',
    modeNotes: {
      egg: 'There is an egg. (zählbar Singular)',
      eggs: 'There are four eggs. (zählbar Plural)',
      rice: 'There is some rice. (unzählbar – immer Singular!)',
    },
    nextContainers: 'Weiter: 8 Behälter & Verpackungen',
    s1Title: 'Unzählbares mit Behältern zählbar machen',
    containerSub: 'Unzählbares + Behälter = zählbar!',
    containersNative: {
      box: 'Schachtel / Packung',
      bottle: 'Flasche',
      bag: 'Tüte / Beutel',
      bar: 'Tafel / Riegel',
      tube: 'Tube',
      glass: 'Glas',
      carton: 'Karton / Tetrapak',
      jar: 'Schraubglas',
    },
    nextHow: 'Weiter: How much / How many?',
    s2Title: 'Fragen nach Mengen',
    howRule: 'Zählbar: How MANY eggs?  ·  Unzählbar: How MUCH rice?',
    qtyOk: 'Zählbarkeit & Behälter perfekt beherrscht!',
    completeBtn: 'Lektion 31 abschließen',
  },
  u32: {
    tabs: ['32.1 Eier (many)', '32.2 Mehlwaage (much)', '32.3 Rezept-Check (5)'],
    s0Title: 'Zählbar: Rezept braucht 4 Eier',
    eggStateNotes: {
      low: '2 Eier sind nicht genug (not enough).',
      ok: '4 Eier sind genau richtig (enough).',
      high: '6 Eier sind zu viele (too many).',
    },
    hearBtn: 'Anhören',
    eggBtnWord: 'Eier',
    nextScale: 'Weiter: Küchenwaage (unzählbar)',
    s1Title: 'Unzählbar: Rezept braucht 8 oz Mehl',
    ozStateNotes: {
      low: '4 oz Mehl sind nicht genug (not enough).',
      ok: '8 oz Mehl sind genug (enough).',
      high: '12 oz Mehl sind zu viel (too much).',
    },
    nextRecipe: 'Weiter: Obstsalat & Mengen',
    s2Title: 'Obstsalat-Rezept: 2 Äpfel, 4 Orangen, 1 Mango',
    recipeNative: [
      'Rezept braucht 4 Orangen. Du hast 4:',
      'Rezept braucht 1 Mango. Du hast 3 Mangos:',
      'Zucker (unzählbar) im Überschuss:',
      'John hat zu viele ___:',
      'Butter (unzählbar) fehlt:',
    ],
    allOk: 'Alle 5 Mengenangaben genau geprüft!',
    completeBtn: 'Lektion 32 abschließen',
  },
  u33: {
    tabs: ['33.1 Kleidung & Farben (20)', '33.2 Größen & Stile', '33.3 Quiz (4)'],
    studioTag: 'LIVE-FARBENSTUDIO',
    ukPrefix: 'Britisches Englisch:',
    colorPrefix: 'Farbe:',
    colorsNative: {
      red: 'rot',
      orange: 'orange',
      yellow: 'gelb',
      green: 'grün',
      blue: 'blau',
      purple: 'lila / violett',
      pink: 'rosa / pink',
      white: 'weiß',
      gray: 'grau',
      black: 'schwarz',
    },
    clothesNative: {
      tshirt: 'T-Shirt',
      blouse: 'Bluse',
      shirt: 'Hemd',
      dress: 'Kleid',
      skirt: 'Rock',
      pants: 'Hose',
      jeans: 'Jeans',
      jacket: 'Jacke',
      coat: 'Mantel',
      raincoat: 'Regenmantel',
      socks: 'Socken',
      boots: 'Stiefel',
      shoes: 'Schuhe',
      sandals: 'Sandalen',
      sneakers: 'Turnschuhe / Sneaker',
      scarf: 'Schal',
      hat: 'Hut / Mütze',
      gloves: 'Handschuhe',
      belt: 'Gürtel',
      purse: 'Handtasche',
    },
    nextSizes: 'Weiter: Kleidergrößen & Stile',
    s1Title: 'Kleidergrößen (XS -> XL)',
    sizesNative: {
      XS: 'sehr klein (Extra Small)',
      S: 'klein (Small)',
      M: 'mittel (Medium)',
      L: 'groß (Large)',
      XL: 'sehr groß (Extra Large)',
    },
    stylesTag: 'KLEIDUNG BESCHREIBEN (TIPPEN ZUM ANHÖREN)',
    styleNative: {
      smart: 'schick / elegant',
      casual: 'lässig / leger',
      suit: 'Anzug',
      uniform: 'Uniform',
      'short sleeves': 'kurze Ärmel',
      'long sleeves': 'lange Ärmel',
      cheap: 'günstig / billig',
      expensive: 'teuer',
    },
    nextQuiz: 'Weiter: 4-Runden-Outfit-Quiz',
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapPromptPrefix: 'Tippe auf:',
    quizOk: 'Treffsicher bei Kleidung & Farben!',
  },
  u34: {
    tabs: ['34.1 Einkaufsverben (5)', '34.2 Passform-Labor (4)', '34.3 Chat & Ordnung'],
    s0Title: '6 wichtige Einkaufsverben',
    verbLineNative: {
      'Ana owns a red hat.': 'besitzen: Ana besitzt einen roten Hut.',
      'Choose a new shirt!': 'auswählen: Wähle ein neues Hemd!',
      'Luc sells old clothes.': 'verkaufen: Luc verkauft alte Kleidung.',
      'They want new shoes.': 'wollen: Sie wollen neue Schuhe.',
      'The hat fits Jane.': 'passen: Der Hut passt Jane.',
      "Let's buy some hats!": 'kaufen: Lass uns Hüte kaufen!',
    },
    nextFit: 'Weiter: Passform-Labor („too“ & „enough“)',
    s1Title: 'Passt der Pullover?',
    fitNotes: {
      small: 'nicht groß genug (zu eng)',
      good: 'groß genug (genau richtig)',
      big: 'zu groß',
    },
    matchTag: 'GLEICHBEDEUTENDE PAARE ZUORDNEN',
    oppNative: {
      'not expensive enough': 'nicht teuer genug = ?',
      'not short enough': 'nicht kurz genug = ?',
      'not new enough': 'nicht neu genug = ?',
      'not big enough': 'nicht groß genug = ?',
    },
    nextChat: 'Weiter: Gruppenchat lesen',
    s2Title: 'Gruppenchat der Geschwister Wood',
    chatNative: 'Zusammenfassung: Selma entdeckt günstige weiße Sneaker, Jack sieht bei Benedict\'s einen langen schwarzen Rock, und Helena meldet günstige rote Pullover in der Park Street.',
    chatQNative: [
      'Was für einen Rock hat Jack gesehen?',
      'Richtige Wortstellung: [She] [buys] [green / long] [dress]',
    ],
    chatOk: 'Einkaufsdialog & Passformregeln abgeschlossen!',
    completeBtn: 'Lektion 34 abschließen',
  },
  u35: {
    tabs: ['35.1 Meinung + Fakt', '35.2 Materialien (8)', '35.3 Wortstellung (4)'],
    s0Title: 'Meinungsadjektive stehen VOR Faktenadjektiven',
    opTag: '1. MEINUNG (POSITIV / NEGATIV)',
    factTag: '2. FAKT (FARBE)',
    opNative: {
      lovely: 'hübsch / reizend',
      beautiful: 'wunderschön',
      horrible: 'schrecklich',
      ugly: 'hässlich',
    },
    factNative: {
      green: 'grün',
      blue: 'blau',
      red: 'rot',
    },
    nextMaterials: 'Weiter: 8 Materialien',
    s1Title: 'Materialien (wood -> wooden, wool -> woolen)',
    materialsNative: {
      plastic: 'Plastik / Kunststoff',
      wood: 'Holz (wooden)',
      glass: 'Glas',
      paper: 'Papier',
      wool: 'Wolle (woolen)',
      leather: 'Leder',
      metal: 'Metall',
      fabric: 'Stoff / Textil',
    },
    nextOrder: 'Weiter: Wortstellung korrigieren',
    s2Title: 'Wähle die natürliche englische Wortstellung',
    allOk: 'Kapitel 5 (Lektionen 27–35) gemeistert!',
    completeBtn: 'Lektion 35 abschließen',
  },
};

export const CH05_BUNDLES: Partial<Record<SourceLanguage, Ch05Locale>> = {
  en: EN_CH05,
  hi: HI_CH05,
  de: DE_CH05,
  zh: ZH_CH05,
  es: ES_CH05,
  ar: AR_CH05,
  fr: FR_CH05,
};

export function useCh05Locale(): Ch05Locale {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return EN_CH05;
  return CH05_BUNDLES[sourceLang] ?? EN_CH05;
}
