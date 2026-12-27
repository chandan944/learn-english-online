import type { ToolId } from '../../components/Level2Wave3Svg';
import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_L2_W2 } from './level2.zh';
import { ES_L2_W2 } from './level2.es';
import { AR_L2_W2 } from './level2.ar';
import { FR_L2_W2 } from './level2.fr';

export interface Level2Wave2Locale {
  u23: {
    tabs: [string, string];
    eyebrow: string;
    spellHints: [string, string, string, string];
    next: string;
    diaryHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u24: {
    title: string;
    lineYoungerNative: string;
    lineNowNative: string;
    youngerPill: string;
    nowPill: string;
    couldHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u26: {
    tabs: [string, string];
    eyebrow: string;
    negNoteFmt: (base: string, past: string) => string;
    verbs: [string, string, string, string, string, string, string, string];
    next: string;
    storyEyebrow: string;
    storyNative: string;
    bearHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u27: {
    tabs: [string, string];
    cats: { Workshop: string; Kitchen: string };
    ukPrefix: string;
    tools: Record<ToolId, string>;
    next: string;
    roundFmt: (r: number, total: number, score: number) => string;
    tapPromptFmt: (label: string, nativeLabel?: string) => string;
    done: string;
  };
  u28: {
    tabs: [string, string];
    revEyebrow: string;
    revSummary: string;
    storyHints: [string, string, string, string];
    next: string;
    didHints: [string, string, string];
    done: string;
    complete: string;
  };
  u36: {
    title: string;
    planPill: string;
    instantPill: string;
    reportEyebrow: string;
    reportSubNative: string;
    planHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u38: {
    tabs: [string, string];
    animals: [
      { native: string; group: string },
      { native: string; group: string },
      { native: string; group: string },
      { native: string; group: string },
      { native: string; group: string },
      { native: string; group: string },
      { native: string; group: string },
      { native: string; group: string },
    ];
    subLineFmt: (animal: string) => string;
    next: string;
    willHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u40: {
    title: string;
    modalNotes: { must: string; should: string; might: string };
    modalHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u46: {
    tabs: [string, string];
    eyebrow: string;
    ruleLine: string;
    ppHints: [string, string, string, string];
    next: string;
    todoEyebrow: string;
    todoLines: [string, string];
    santiagoHints: [string, string, string];
    done: string;
    complete: string;
  };
  u48: {
    title: string;
    ukChip: string;
    usChip: string;
    speakOrderBtn: string;
    courseSummaryFmt: (starter: string, main: string, dessert: string) => string;
    diningHints: [string, string, string, string];
    done: string;
    complete: string;
  };
  u49: {
    title: string;
    eyebrow: string;
    lineDesireNative: string;
    linePlanNative: string;
    wishPill: string;
    planPill: string;
    achieveHints: [string, string, string, string];
    done: string;
    complete: string;
  };
}

export const EN_L2_W2: Level2Wave2Locale = {
  u23: {
    tabs: ['L2.23 -ed Spelling (4)', 'Diary & "didn\'t" (4)'],
    eyebrow: "SAME FOR ALL SUBJECTS · DIDN'T + BASE VERB",
    spellHints: ['stop (double p)', 'dance (ends in -e -> +d)', 'try (consonant + y -> -ied)', 'carry (y -> -ied)'],
    next: "Next: Joyce's Diary & Negatives",
    diaryHints: ['last Friday -> past -ed', 'didn\'t always takes base verb', 'Did you + base verb', 'time connector ("at that time")'],
    done: 'Regular past events mastered!',
    complete: 'Complete L2 Unit 23',
  },
  u24: {
    title: 'Past Abilities with “could / couldn\'t”',
    lineYoungerNative: 'Past ability ("could") describes what was possible years ago.',
    lineNowNative: 'Contrast now ("can / can\'t") vs earlier life.',
    youngerPill: 'When I was younger (could)',
    nowPill: "Now (can't)",
    couldHints: ['when I was young -> past "could"', 'negative of could is "couldn\'t" (never didn\'t could)', 'no -ed ever added to modal "could"', 'could + base verb ("ride")'],
    done: 'Past "could / couldn\'t" mastered!',
    complete: 'Complete L2 Unit 24',
  },
  u26: {
    tabs: ['L2.26 Irregular Verbs (8)', 'Bear Story & Sequence (4)'],
    eyebrow: 'IRREGULAR PAST · NEGATIVE USES BASE FORM',
    negNoteFmt: (base, past) => `Negative: didn't ${base} (never "didn't ${past}")`,
    verbs: ['to go', 'to begin', 'to break', 'to take', 'to buy', 'to write', 'to make', 'to eat'],
    next: 'Next: Redwood Park Bear Adventure',
    storyEyebrow: 'A LUCKY ESCAPE! · SEQUENCE WORDS',
    storyNative: 'First we bought food... Then we saw a bear in our tent! Finally we reached camp safely.',
    bearHints: ["didn't always restores base verb", 'past of make is irregular "made"', 'past of see is "saw"', 'natural narrative order'],
    done: 'Irregular past verbs & story sequencing complete!',
    complete: 'Complete L2 Unit 26',
  },
  u27: {
    tabs: ['L2.27 Tools & Kitchen (12)', 'Match Quiz (4)'],
    cats: { Workshop: 'WORKSHOP TOOL', Kitchen: 'KITCHEN TOOL' },
    ukPrefix: 'UK:',
    tools: {
      hammer: 'Hammer', screwdriver: 'Screwdriver', wrench: 'Wrench', drill: 'Drill',
      saw: 'Saw', pliers: 'Pliers', tape_measure: 'Tape measure', spade: 'Spade',
      whisk: 'Whisk', peeler: 'Peeler', grater: 'Grater', ladle: 'Ladle',
    },
    next: 'Next: Tool Match Quiz',
    roundFmt: (r, tot, score) => `ROUND ${r}/${tot} · SCORE ${score}`,
    tapPromptFmt: (label) => `Tap the “${label}”`,
    done: 'All 12 tools & kitchen implements mastered!',
  },
  u28: {
    tabs: ["L2.28 Millie's Magic! (4)", 'L2.29 Did Questions (3)'],
    revEyebrow: "STAGE REVIEW · MILLIE'S MAGIC!",
    revSummary: 'A new musical about Millie learning to sing with Miss Graham, while strict Miss Cafferty tries to stop her.',
    storyHints: ['preposition for movie/book topic is "about"', "didn't enjoy -> negative adjective", 'song-and-dance stage show', 'villain trying to stop Millie'],
    next: 'Next: Asking About the Past',
    didHints: ['Did + subject + base verb', 'match plural subject "they"', 'Did + subject + base verb "give"'],
    done: 'Culture opinions & "Did...?" mastered!',
    complete: 'Complete L2 Units 28–29',
  },
  u36: {
    title: 'Plans & Evidence with “going to”',
    planPill: 'Going to (Plan / Clouds)',
    instantPill: 'Will (On the spot)',
    reportEyebrow: 'MARCO DI STEFANO SCHOOL REPORT',
    reportSubNative: 'Notice strong subjects (Art 92%) vs low scores (Music 25%).',
    planHints: ['deadline preposition before June', 'dark clouds show immediate evidence -> going to', 'high 92% Art score -> positive plan', 'low 25% & dislikes singing -> not going to'],
    done: 'Plans & "going to" predictions mastered!',
    complete: 'Complete L2 Units 36–37',
  },
  u38: {
    tabs: ['L2.38 Wildlife Deck (8)', 'L2.39 Future "will" (4)'],
    animals: [
      { native: 'Lion', group: 'Wild animals' },
      { native: 'Elephant', group: 'Savanna' },
      { native: 'Whale', group: 'Ocean mammals' },
      { native: 'Octopus', group: 'Sea creatures' },
      { native: 'Owl', group: 'Birds' },
      { native: 'Penguin', group: 'Antarctic birds' },
      { native: 'Turtle', group: 'Reptiles' },
      { native: 'Butterfly', group: 'Insects' },
    ],
    subLineFmt: (a) => `You will see ${a.toLowerCase()}s on your trip!`,
    next: 'Next: Predictions with "will"',
    willHints: ['standard contraction for "will not"', '"will" never takes an -s', 'negative prediction from story', 'positive future helper verb'],
    done: 'Animals & "will / won\'t" mastered!',
    complete: 'Complete L2 Units 38–39',
  },
  u40: {
    title: 'Advice, Rules & Possibility (should / must / might)',
    modalNotes: {
      must: '100% strict rule / law',
      should: '75% helpful advice',
      might: '40% uncertain possibility',
    },
    modalHints: ['helpful advice uses "should"', 'traffic law / strict rule uses "must"', 'uncertain evening possibility -> might', 'no obligation (not needed) -> don\'t have to'],
    done: 'Advice, rules & possibility mastered!',
    complete: 'Complete L2 Units 40–44',
  },
  u46: {
    tabs: ['L2.46 been vs gone (4)', 'L2.47 already & yet (3)'],
    eyebrow: 'PRESENT PERFECT: HAVE / HAS + PAST PARTICIPLE',
    ruleLine: 'Gone = still away · Been = went and returned home',
    ppHints: ['still away in Florida -> gone', 'went earlier and returned -> been', 'unfinished "today" takes Present Perfect', '"already" sits between have and V3 in positives'],
    next: "Next: Santiago's To-Do List",
    todoEyebrow: "SANTIAGO'S TO-DO LIST",
    todoLines: [
      'Done (crossed out): Feed the cat · Clean kitchen · Buy milk & bread',
      'Remaining: Mail letter · Make birthday cake · Call Grandma',
    ],
    santiagoHints: ['crossed out = finished ("already")', 'still waiting = negative + "yet"', 'crossed out = completed ("already")'],
    done: 'Present perfect, already & yet mastered!',
    complete: 'Complete L2 Units 45–47',
  },
  u48: {
    title: 'Ordering a 3-Course Restaurant Meal',
    ukChip: 'UK: Starter / Bill',
    usChip: 'US: Appetizer / Check',
    speakOrderBtn: 'Speak Order',
    courseSummaryFmt: (s, m, d) => `Menu: ${s} -> ${m} -> ${d}`,
    diningHints: ['US appetizer = UK starter; US entree = UK main course', 'ask for the bill/check after eating', 'remember Bill & Janet chose garlic bread', 'direct heat under/over a rack'],
    done: 'Restaurant etiquette & cooking verbs complete!',
    complete: 'Complete L2 Unit 48',
  },
  u49: {
    title: 'Achievements & Ambitions (Level 2 Finale)',
    eyebrow: 'HAVE YOU EVER...?',
    lineDesireNative: 'Wish / Desire ("I\'d like to") — not decided yet.',
    linePlanNative: 'Definite Plan ("going to") — already arranged.',
    wishPill: 'Wish ("I\'d like to")',
    planPill: 'Plan ("I\'m going to")',
    achieveHints: ['desire / hope for one day -> I\'d like to', 'decided plan for this summer -> going to', 'negative experience so far -> yet at end', 'wildlife reserve trip to see lions -> safari'],
    done: 'Level 2 (All 49 Units) complete! Ready for Level 3.',
    complete: 'Graduate Level 2 (Unit 49)',
  },
};

export const HI_L2_W2: Level2Wave2Locale = {
  u23: {
    tabs: ['L2.23 -ed वर्तनी (4)', 'डायरी व "didn\'t" (4)'],
    eyebrow: 'सभी कर्ताओं के लिए समान · DIDN\'T + मूल क्रिया',
    spellHints: [
      'stop -> अंतिम p दोगुना करें (stopped)',
      'dance -> अंत में -e हो तो सिर्फ़ +d जोड़ें',
      'try -> व्यंजन + y हो तो y -> -ied',
      'carry -> अंतिम y हटाकर -ied जोड़ें',
    ],
    next: 'अगला: जॉयस की डायरी और नकारात्मक',
    diaryHints: [
      'बीते शुक्रवार की घटना -> -ed (cooked)',
      "didn't हमेशा मूल क्रिया लेता है (didn't listen)",
      'सवाल "Did you..." के बाद हमेशा मूल रूप (watch)',
      'समय जोड़ने के लिए "when" (जब वह 19 साल की थी)',
    ],
    done: 'नियमित भूतकाल (-ed) बिल्कुल पक्का हुआ!',
    complete: 'L2 इकाई 23 पूर्ण करें',
  },
  u24: {
    title: '“could / couldn\'t” से बीते समय की क्षमताएँ',
    lineYoungerNative: 'जब मैं छोटा था, तब ऊँचे पेड़ों पर चढ़ सकता था! (बीती क्षमता -> could)',
    lineNowNative: 'अब मैं पेड़ पर नहीं चढ़ सकता, पर कार चला सकता हूँ! (अभी -> can / can\'t)',
    youngerPill: 'बचपन में (could)',
    nowPill: 'अभी (can\'t)',
    couldHints: [
      'बचपन ("when I was young") की क्षमता -> could',
      'नकारात्मक रूप हमेशा "couldn\'t" होता है ("didn\'t could" नहीं!)',
      'could अपने आप में भूतकाल है — कभी "coulded" न बनाएँ',
      'could के बाद हमेशा मूल क्रिया ("ride", न कि "rode")',
    ],
    done: 'भूतकाल "could / couldn\'t" पक्का हो गया!',
    complete: 'L2 इकाई 24 पूर्ण करें',
  },
  u26: {
    tabs: ['L2.26 अनियमित क्रियाएँ (8)', 'भालू की कहानी व क्रम (4)'],
    eyebrow: 'अनियमित भूतकाल · नकारात्मक में मूल रूप',
    negNoteFmt: (base, past) => `नकारात्मक में हमेशा: didn't ${base} (कभी "didn't ${past}" न कहें!)`,
    verbs: ['जाना (go -> went)', 'शुरू करना (begin -> began)', 'तोड़ना (break -> broke)', 'लेना (take -> took)', 'खरीदना (buy -> bought)', 'लिखना (write -> wrote)', 'बनाना (make -> made)', 'खाना (eat -> ate)'],
    next: 'अगला: रेडवुड पार्क भालू कहानी',
    storyEyebrow: 'बाल-बाल बचे! · क्रमसूचक शब्द (Sequence)',
    storyNative: 'सबसे पहले (First) हमने खाना खरीदा... फिर (Then) तंबू में एक भालू देखा! अंत में (Finally) हम सुरक्षित कैंप पहुँचे।',
    bearHints: [
      "नकारात्मक में didn't के बाद हमेशा मूल रूप (didn't go)",
      'make का अनियमित भूतकाल रूप "made" ("maked" गलत)',
      'see (देखना) का अनियमित भूतकाल "saw" ("seed" नहीं!)',
      'सही कहानी क्रम: First (पहले) ... Then (फिर) ... Finally (अंत में)',
    ],
    done: 'अनियमित भूतकाल क्रियाएँ व कहानी क्रम पूर्ण!',
    complete: 'L2 इकाई 26 पूर्ण करें',
  },
  u27: {
    tabs: ['L2.27 औज़ार व रसोई (12)', 'मिलान क्विज़ (4)'],
    cats: { Workshop: 'कार्यशाला (WORKSHOP)', Kitchen: 'रसोई उपकरण (KITCHEN)' },
    ukPrefix: 'ब्रिटिश (UK):',
    tools: {
      hammer: 'हथौड़ा', screwdriver: 'पेचकस', wrench: 'पाना / रिंच', drill: 'ड्रिल मशीन',
      saw: 'आरी', pliers: 'प्लास', tape_measure: 'नापने का फ़ीता', spade: 'फावड़ा',
      whisk: 'फ़ेंटनी (व्हिस्क)', peeler: 'छीलने वाला (पीलर)', grater: 'कद्दूकस', ladle: 'करछुल / कड़छी',
    },
    next: 'अगला: औज़ार मिलान क्विज़',
    roundFmt: (r, tot, score) => `चरण ${r}/${tot} · अंक ${score}`,
    tapPromptFmt: (label, nat) => (nat ? `“${label}” (${nat}) पर टैप करें` : `“${label}” पर टैप करें`),
    done: 'सभी 12 कार्यशाला और रसोई उपकरण सीख लिए!',
  },
  u28: {
    tabs: ['L2.28 Millie\'s Magic! (4)', 'L2.29 Did सवाल (3)'],
    revEyebrow: 'मंच समीक्षा · MILLIE\'S MAGIC!',
    revSummary: 'यह संगीतमय नाटक (musical) मिली और उसकी शिक्षिका मिस ग्राहम के बारे में है, जिसे सख़्त मिस कैफ़र्टी रोकना चाहती हैं।',
    storyHints: [
      'फ़िल्म या किताब के विषय के लिए "about" ("के बारे में")',
      'उसे शो पसंद नहीं आया क्योंकि वह उबाऊ (boring) था',
      'गीत-संगीत वाला नाटक -> A musical',
      'कहानी की खलनायिका -> Miss Cafferty',
    ],
    next: 'अगला: भूतकाल के सवाल (Did)',
    didHints: [
      'Did + कर्ता + हमेशा मूल क्रिया ("visit", न कि "visited")',
      'बहुवचन कर्ता "they" से मेल खाता छोटा उत्तर -> Yes, they did.',
      'सवाल में "Did" आने पर gave मूल रूप "give" में बदलेगा!',
    ],
    done: 'समीक्षा और "Did...?" सवाल सीख लिए!',
    complete: 'L2 इकाई 28–29 पूर्ण करें',
  },
  u36: {
    title: 'योजना व सबूत के लिए “going to”',
    planPill: 'Going to (योजना / बादल)',
    instantPill: 'Will (तुरंत फ़ैसला)',
    reportEyebrow: 'मार्को डि स्टेफ़ानो का स्कूल रिपोर्ट कार्ड',
    reportSubNative: 'देखें: इतिहास 95% व कला 92% मजबूत हैं, संगीत (Music 25%) कमजोर।',
    planHints: [
      'किसी तय समय तक ("जून तक") के लिए "by June" बोलें',
      'काले बादल ताज़ा सबूत हैं -> It (एकवचन) is going to rain!',
      'कला में 92% अंक -> पक्की योजना: is going to',
      'संगीत में कम अंक (25%) -> योजना नहीं: is not going to',
    ],
    done: 'भविष्य की योजना और "going to" अनुमान पूरे हुए!',
    complete: 'L2 इकाई 36–37 पूर्ण करें',
  },
  u38: {
    tabs: ['L2.38 वन्यजीव (8)', 'L2.39 भविष्य "will" (4)'],
    animals: [
      { native: 'शेर', group: 'जंगली जानवर' },
      { native: 'हाथी', group: 'सवाना मैदान' },
      { native: 'व्हेल', group: 'महासागरीय स्तनधारी' },
      { native: 'ऑक्टोपस', group: 'समुद्री जीव' },
      { native: 'उल्लू', group: 'पक्षी' },
      { native: 'पेंगुइन', group: 'अंटार्कटिक पक्षी' },
      { native: 'कछुआ', group: 'सरीसृप (Reptiles)' },
      { native: 'तितली', group: 'कीट-पतंगे' },
    ],
    subLineFmt: (a) => `यात्रा पर आपको ${a} देखने को मिलेंगे!`,
    next: 'अगला: "will" से भविष्यवाणी',
    willHints: [
      '"will not" का मानक संक्षिप्त रूप हमेशा "won\'t" होता है',
      '"Will" कभी -s नहीं लेता ("will", कभी "wills" नहीं)',
      'नकारात्मक भविष्यवाणी (कुछ नहीं लाएगा) -> won\'t',
      'सकारात्मक भविष्य कार्य -> will',
    ],
    done: 'वन्यजीव व "will / won\'t" पूरे हुए!',
    complete: 'L2 इकाई 38–39 पूर्ण करें',
  },
  u40: {
    title: 'सलाह, नियम और संभावना (should / must / might)',
    modalNotes: {
      must: '100% सख़्त नियम या क़ानून (जैसे सीटबेल्ट)',
      should: '75% अच्छी सलाह या सुझाव (जैसे अधिक पानी पीना)',
      might: '40% अनिश्चित संभावना (शायद आज शाम बारिश हो)',
    },
    modalHints: [
      'सलाह ("छाता ले जाना चाहिए") -> should',
      'यातायात नियम ("लाल बत्ती पर रुकना अनिवार्य") -> must',
      'अनिश्चित संभावना ("शायद पार्टी में आए") -> might',
      'ज़रूरत न होना (छुट्टी का दिन) -> don\'t have to (न कि mustn\'t!)',
    ],
    done: 'सलाह, नियम और संभावना मॉडल पक्के हुए!',
    complete: 'L2 इकाई 40–44 पूर्ण करें',
  },
  u46: {
    tabs: ['L2.46 been बनाम gone (4)', 'L2.47 already व yet (3)'],
    eyebrow: 'पूर्ण वर्तमान: HAVE / HAS + क्रिया का तीसरा रूप (V3)',
    ruleLine: 'Gone = गया है (अभी वहीं है) · Been = होकर वापस आ गया है',
    ppHints: [
      'जोआन अभी भी फ्लोरिडा में है -> gone',
      'सैम घूम कर वापस घर आ गया है -> been',
      'जो समय अभी चल रहा है ("today") उसके लिए Present Perfect (haven\'t had)',
      'सकारात्मक वाक्य में "already" बीच में आता है ("yet" सिर्फ़ सवाल/नकारात्मक के अंत में!)',
    ],
    next: 'अगला: सैंटियागो की कार्य सूची',
    todoEyebrow: 'सैंटियागो की टू-डू सूची',
    todoLines: [
      'पूर्ण (कटे हुए): बिल्ली को खिलाना · रसोई साफ़ करना · दूध-ब्रेड लाना',
      'बाक़ी: चिट्ठी भेजना · जन्मदिन केक बनाना · दादी को फ़ोन करना',
    ],
    santiagoHints: [
      'कटा हुआ काम = पूरा हो चुका ("already")',
      'अभी बाक़ी है = नकारात्मक वाक्य के अंत में "yet"',
      'दूध-ब्रेड खरीद लिया = पहले ही हो चुका ("already")',
    ],
    done: 'Present Perfect, already व yet बिल्कुल स्पष्ट!',
    complete: 'L2 इकाई 45–47 पूर्ण करें',
  },
  u48: {
    title: 'रेस्तराँ में 3-कोर्स भोजन ऑर्डर करना',
    ukChip: 'ब्रिटिश: Starter / Bill',
    usChip: 'अमरीकी: Appetizer / Check',
    speakOrderBtn: 'ऑर्डर सुनें',
    courseSummaryFmt: (s, m, d) => `आपका ऑर्डर: स्टार्टर (${s}) -> मुख्य भोजन (${m}) -> मिठाई (${d})`,
    diningHints: [
      'शुरुआत के व्यंजन को अमरीकी में "appetizer" और ब्रिटिश में "starter" कहते हैं',
      'खाना ख़त्म होने पर बिल ("check" / "bill") मँगवाते हैं',
      'कहानी में बिल व जैनेट ने शुरुआत में Garlic bread मँगवाया था',
      'धातु की जाली पर सीधे आँच में पकाना -> broil (US) / grill (UK)',
    ],
    done: 'रेस्तराँ संवाद और पकाने की क्रियाएँ पूर्ण!',
    complete: 'L2 इकाई 48 पूर्ण करें',
  },
  u49: {
    title: 'उपलब्धियाँ और महत्वाकांक्षा (लेवल 2 समापन)',
    eyebrow: 'HAVE YOU EVER...? (क्या आपने कभी...)',
    lineDesireNative: 'इच्छा / सपना: मैं एक दिन एशिया में काम करना चाहूँगा ("I\'d like to")।',
    linePlanNative: 'पक्की योजना: मैं अगले साल एशिया में काम करने जा रहा हूँ ("I\'m going to")।',
    wishPill: 'इच्छा ("I\'d like to")',
    planPill: 'पक्की योजना ("I\'m going to")',
    achieveHints: [
      'केवल एक इच्छा ("एक दिन करना चाहूँगा") -> I\'d like to',
      'गर्मियों की तय योजना -> I\'m going to',
      'अभी तक कोई अनुभव नहीं हुआ -> वाक्य के अंत में "yet"',
      'शेर व वन्यजीव देखने की सफ़ारी -> safari',
    ],
    done: 'लेवल 2 (सभी 49 इकाइयाँ) पूर्ण! अब लेवल 3 के लिए तैयार।',
    complete: 'लेवल 2 स्नातक हों (इकाई 49)',
  },
};

export const DE_L2_W2: Level2Wave2Locale = {
  u23: {
    tabs: ['L2.23 -ed-Schreibung (4)', 'Tagebuch & „didn\'t“ (4)'],
    eyebrow: 'GLEICH FÜR ALLE PERSONEN · DIDN\'T + GRUNDFORM',
    spellHints: [
      'stop -> kurzer Vokal: p verdoppeln (stopped)',
      'dance -> endet schon auf -e: nur +d anhängen',
      'try -> Konsonant + y wird zu -ied',
      'carry -> -y fällt vor -ied weg',
    ],
    next: 'Weiter: Joyces Tagebuch & Verneinung',
    diaryHints: [
      'am letzten Freitag -> Simple Past (-ed: cooked)',
      "nach didn't folgt immer der Infinitiv (didn't listen)",
      'Frage mit Did + Grundform („watch“)',
      'zeitlicher Nebensatz („als sie 19 war“ -> when)',
    ],
    done: 'Regelmäßige Vergangenheit gemeistert!',
    complete: 'L2 Einheit 23 abschließen',
  },
  u24: {
    title: 'Fähigkeiten früher mit „could / couldn\'t“',
    lineYoungerNative: 'Früher („could“): Als ich jünger war, konnte ich auf hohe Bäume klettern!',
    lineNowNative: 'Heute („can\'t / can“): Jetzt kann ich es nicht mehr, aber Auto fahren.',
    youngerPill: 'Früher (could)',
    nowPill: "Heute (can't)",
    couldHints: [
      'Fähigkeit in der Kindheit -> „could“',
      'Verneinung ist „couldn\'t“ (nie „didn\'t could“)',
      'Modalverb „could“ bekommt niemals ein -ed',
      'nach „could“ folgt immer die Grundform („ride“, nicht „rode“)',
    ],
    done: 'Vergangenheitsform „could / couldn\'t“ gemeistert!',
    complete: 'L2 Einheit 24 abschließen',
  },
  u26: {
    tabs: ['L2.26 Unregelmäßige Verben (8)', 'Bärenstory & Ablauf (4)'],
    eyebrow: 'UNREGELMÄSSIG · VERNEINUNG MIT GRUNDFORM',
    negNoteFmt: (base, past) => `Verneinung: didn't ${base} (niemals „didn't ${past}“!)`,
    verbs: ['gehen (go -> went)', 'beginnen (begin -> began)', 'zerbrechen (break -> broke)', 'nehmen (take -> took)', 'kaufen (buy -> bought)', 'schreiben (write -> wrote)', 'machen (make -> made)', 'essen (eat -> ate)'],
    next: 'Weiter: Abenteuer im Redwood-Park',
    storyEyebrow: 'KNAPP ENTKOMMEN! · ERZÄHLFOLGE',
    storyNative: 'Zuerst (First) kauften wir Essen... Dann (Then) sahen wir einen Bären! Schließlich (Finally) kamen wir sicher zurück.',
    bearHints: [
      "nach didn't folgt wieder die Grundform (go)",
      'unregelmäßiges Past von make ist „made“',
      'unregelmäßiges Past von see ist „saw“',
      'logischer Erzählaufbau: First ... Then ... Finally',
    ],
    done: 'Unregelmäßige Verben & Erzählstruktur komplett!',
    complete: 'L2 Einheit 26 abschließen',
  },
  u27: {
    tabs: ['L2.27 Werkzeug & Küche (12)', 'Such-Quiz (4)'],
    cats: { Workshop: 'WERKSTATT', Kitchen: 'KÜCHENHELFER' },
    ukPrefix: 'Britisch (UK):',
    tools: {
      hammer: 'Hammer', screwdriver: 'Schraubendreher', wrench: 'Schraubenschlüssel', drill: 'Bohrmaschine',
      saw: 'Säge', pliers: 'Zange', tape_measure: 'Maßband', spade: 'Spaten',
      whisk: 'Schneebesen', peeler: 'Sparschäler', grater: 'Küchenreibe', ladle: 'Schöpfkelle',
    },
    next: 'Weiter: Werkzeug-Match',
    roundFmt: (r, tot, score) => `RUNDE ${r}/${tot} · PUNKTE ${score}`,
    tapPromptFmt: (label, nat) => (nat ? `Tippe auf „${label}“ (${nat})` : `Tippe auf „${label}“`),
    done: 'Alle 12 Werkzeuge & Küchengeräte gelernt!',
  },
  u28: {
    tabs: ["L2.28 Millie's Magic! (4)", 'L2.29 Did-Fragen (3)'],
    revEyebrow: 'BÜHNENKRITIK · MILLIE\'S MAGIC!',
    revSummary: 'Ein neues Musical über Millie, die bei Miss Graham singen lernt, während Miss Cafferty es verhindern will.',
    storyHints: [
      '„über“ bei Buch-/Filmthemen heißt immer „about“ (nie „of“)',
      'ihm gefiel es nicht -> negatives Adjektiv („boring“)',
      'Bühnenshow mit Gesang -> A musical',
      'die Gegenspielerin -> Miss Cafferty',
    ],
    next: 'Weiter: Fragen in der Vergangenheit',
    didHints: [
      'Did + Subjekt + Grundform („visit“, nie „visited“)',
      'Kurzantwort auf Plural „they“ -> Yes, they did.',
      'mit „Did“ wird „gave“ wieder zur Grundform „give“',
    ],
    done: 'Filmkritik & „Did...?“-Fragen sitzen!',
    complete: 'L2 Einheiten 28–29 abschließen',
  },
  u36: {
    title: 'Pläne & Anzeichen mit „going to“',
    planPill: 'Going to (Plan / Wolken)',
    instantPill: 'Will (Spontan)',
    reportEyebrow: 'ZEUGNIS VON MARCO DI STEFANO',
    reportSubNative: 'Achte auf Stärken (Kunst 92 %) vs. Schwächen (Musik 25 %).',
    planHints: [
      'Frist „bis Juni“ -> „by June“',
      'dunkle Wolken als klares Indiz -> is going to (Singular)',
      '92 % in Kunst sprechen für festen Plan -> is going to',
      '25 % in Musik -> sicher kein Plan -> is not going to',
    ],
    done: 'Zukunftspläne & „going to“ gemeistert!',
    complete: 'L2 Einheiten 36–37 abschließen',
  },
  u38: {
    tabs: ['L2.38 Wildtiere (8)', 'L2.39 Zukunft „will“ (4)'],
    animals: [
      { native: 'der Löwe', group: 'Wildtiere' },
      { native: 'der Elefant', group: 'Savanne' },
      { native: 'der Wal', group: 'Meeressäuger' },
      { native: 'der Oktopus', group: 'Meeresbewohner' },
      { native: 'die Eule', group: 'Vögel' },
      { native: 'der Pinguin', group: 'Antarktis-Vögel' },
      { native: 'die Schildkröte', group: 'Reptilien' },
      { native: 'der Schmetterling', group: 'Insekten' },
    ],
    subLineFmt: (a) => `Auf deiner Reise wirst du ${a} sehen!`,
    next: 'Weiter: Vorhersagen mit „will“',
    willHints: [
      'Kurzform von „will not“ lautet „won\'t“',
      'Modalverb „will“ erhält nie ein -s',
      'Verneinung („wird nichts mitbringen“) -> won\'t',
      'positive Zukunftshandlung -> will',
    ],
    done: 'Wildtiere & „will / won\'t“ gemeistert!',
    complete: 'L2 Einheiten 38–39 abschließen',
  },
  u40: {
    title: 'Rat, Regeln & Möglichkeit (should / must / might)',
    modalNotes: {
      must: '100 % strenge Pflicht / Gesetz (Gurt anlegen)',
      should: '75 % guter Ratschlag (mehr Wasser trinken)',
      might: '40 % unsichere Möglichkeit (vielleicht regnet es)',
    },
    modalHints: [
      'Ratschlag („du solltest“) -> should',
      'Verkehrsgesetz -> must',
      'unsichere Möglichkeit („kommt vielleicht“) -> might',
      'ACHTUNG FALSCHER FREUND: „du musst nicht arbeiten“ = don\'t have to (NICHT „mustn\'t“ = darfst nicht!)',
    ],
    done: 'Ratschläge, Pflichten & „don\'t have to“ sitzen!',
    complete: 'L2 Einheiten 40–44 abschließen',
  },
  u46: {
    tabs: ['L2.46 been vs. gone (4)', 'L2.47 already & yet (3)'],
    eyebrow: 'PRESENT PERFECT: HAVE / HAS + 3. VERBFORM',
    ruleLine: 'Gone = hingefahren (noch dort) · Been = dort gewesen und zurück',
    ppHints: [
      'noch in Florida vor Ort -> gone',
      'war in Paris und ist wieder zurück -> been',
      'unabgeschlossener Zeitraum „today“ -> Present Perfect',
      '„already“ steht in bejahten Sätzen vor dem Partizip',
    ],
    next: 'Weiter: Santiagos To-do-Liste',
    todoEyebrow: 'SANTIAGOS TO-DO-LISTE',
    todoLines: [
      'Erledigt (durchgestrichen): Katze füttern · Küche putzen · Milch & Brot kaufen',
      'Offen: Brief einwerfen · Kuchen backen · Oma anrufen',
    ],
    santiagoHints: [
      'durchgestrichen = bereits erledigt („already“)',
      'noch offen = verneint mit „yet“ am Satzende',
      'durchgestrichen = schon gekauft („already“)',
    ],
    done: 'Present Perfect, already & yet gemeistert!',
    complete: 'L2 Einheiten 45–47 abschließen',
  },
  u48: {
    title: 'Ein 3-Gänge-Menü im Restaurant bestellen',
    ukChip: 'UK: Starter / Bill',
    usChip: 'US: Appetizer / Check',
    speakOrderBtn: 'Bestellung anhören',
    courseSummaryFmt: (s, m, d) => `Menü: Vorspeise (${s}) -> Hauptgang (${m}) -> Dessert (${d})`,
    diningHints: [
      'Vorspeise: appetizer (US) / starter (UK)',
      'Rechnung am Ende: check (US) / bill (UK)',
      'Vorspeise von Bill & Janet: Knoblauchbrot (Garlic bread)',
      'auf heißem Rost garen: broil (US) / grill (UK)',
    ],
    done: 'Restaurant-Englisch & Kochverben komplett!',
    complete: 'L2 Einheit 48 abschließen',
  },
  u49: {
    title: 'Erfolge & Ziele (Stufe 2 Finale)',
    eyebrow: 'HAVE YOU EVER...? (HAST DU JEMALS...)',
    lineDesireNative: 'Wunsch („I\'d like to“): Ich würde gern eines Tages in Asien arbeiten.',
    linePlanNative: 'Fester Plan („I\'m going to“): Ich werde nächstes Jahr in Asien arbeiten.',
    wishPill: 'Wunsch („I\'d like to“)',
    planPill: 'Plan („I\'m going to“)',
    achieveHints: [
      'nur ein Wunsch / Traum -> I\'d like to',
      'konkreter Sommerplan -> I\'m going to',
      'bisher noch nicht erlebt -> „yet“ am Satzende',
      'Wildtiere in freier Natur sehen -> Safari',
    ],
    done: 'Stufe 2 (Alle 49 Einheiten) geschafft! Bereit für Stufe 3.',
    complete: 'Stufe 2 abschließen (Einheit 49)',
  },
};

export const LEVEL2_WAVE2_BUNDLES: Partial<Record<SourceLanguage, Level2Wave2Locale>> = {
  en: EN_L2_W2,
  hi: HI_L2_W2,
  de: DE_L2_W2,
  zh: ZH_L2_W2,
  es: ES_L2_W2,
  ar: AR_L2_W2,
  fr: FR_L2_W2,
};

export function useLevel2Wave2Locale(): Level2Wave2Locale {
  const { sourceLang } = useI18n();
  return LEVEL2_WAVE2_BUNDLES[sourceLang] ?? EN_L2_W2;
}
