import { useI18n } from '../I18nContext';
import type { LocalizedUnitText, SourceLanguage } from '../types';
import { ZH_LEVEL34_BASE } from './level34.zh';
import { ES_LEVEL34_BASE } from './level34.es';
import { AR_LEVEL34_BASE } from './level34.ar';
import { FR_LEVEL34_BASE } from './level34.fr';

export type L34GameCode =
  | 'L3-01'
  | 'L3-02'
  | 'L3-03'
  | 'L3-04'
  | 'L3-05'
  | 'L4-01'
  | 'L4-02'
  | 'L4-03'
  | 'L4-04'
  | 'L4-05';

export interface AdvancedSyllabusText {
  title: string;
  focus: string;
}

export interface AdvancedLabText {
  title: string;
  focus: string;
  clue: string;
}

export interface Level34StudioLocale {
  tabs: {
    gamesFmt: (done: number, total: number) => string;
    diagramsFmt: (solved: number, total: number) => string;
    unitsFmt: (count: number) => string;
  };
  doneEyebrow: string;
  gameEyebrow: string;
  playBtn: string;
  replayBtn: string;
  interactiveDiagramsKicker: string;
  pastTimelineTitle: string;
  timelinePills: {
    perfect: string;
    continuous: string;
    simple: string;
  };
  passiveTitle: string;
  activeFocusPill: string;
  passiveFocusPill: string;
  inversionTitle: string;
  standardOrderPill: string;
  c1InversionPill: string;
  condMeterTitle: string;
  condPills: [string, string, string, string];
  labEyebrowFmt: (level: '3' | '4') => string;
  solvedBanner: string;
  syllabusHeadingL3: string;
  syllabusHeadingL4: string;
  gameCards: Record<L34GameCode, { title: string; focus: string }>;
  l3Labs: [
    AdvancedLabText,
    AdvancedLabText,
    AdvancedLabText,
    AdvancedLabText,
    AdvancedLabText,
    AdvancedLabText,
  ];
  l4Labs: [
    AdvancedLabText,
    AdvancedLabText,
    AdvancedLabText,
    AdvancedLabText,
    AdvancedLabText,
    AdvancedLabText,
  ];
  l3Units: Record<string, AdvancedSyllabusText>;
  l4Units: Record<string, AdvancedSyllabusText>;
  shell: {
    step1Header: string;
    resetBtn: string;
    slotHint: string;
    orderCorrect: string;
    step2Header: string;
    solvedCountFmt: (done: number, total: number) => string;
    allFinishedMsg: string;
  };
}

export const EN_LEVEL34_BASE: Level34StudioLocale = {
  tabs: {
    gamesFmt: (done, total) => `Games (${done}/${total})`,
    diagramsFmt: (solved, total) => `Diagrams (${solved}/${total})`,
    unitsFmt: (count) => `Units (${count})`,
  },
  doneEyebrow: 'DONE',
  gameEyebrow: 'GAME',
  playBtn: 'Play',
  replayBtn: 'Replay',
  interactiveDiagramsKicker: 'INTERACTIVE DIAGRAMS',
  pastTimelineTitle: 'Past Tenses Timeline',
  timelinePills: {
    perfect: 'Earlier: had + V3',
    continuous: 'Ongoing: was + -ing',
    simple: 'Event: V2',
  },
  passiveTitle: 'Active vs Passive Object Fronting',
  activeFocusPill: 'Active Focus',
  passiveFocusPill: 'Passive Focus',
  inversionTitle: 'C1 Negative Adverb Inversion',
  standardOrderPill: 'Standard Order',
  c1InversionPill: 'C1 Inversion',
  condMeterTitle: 'Conditional Probability Meter',
  condPills: ['0 Fact', '1 Likely', '2 Imagine', '3 Regret'],
  labEyebrowFmt: (level) => `LEVEL ${level} VISUAL LAB`,
  solvedBanner: 'Solved! Tap any unit in Syllabus to hear structures.',
  syllabusHeadingL3: 'Level 3 Intermediate (B1) Modules',
  syllabusHeadingL4: 'Level 4 Advanced (C1) Modules',
  gameCards: {
    'L3-01': { title: 'Question Tags & Requests', focus: 'Tag polarity, polite -ing requests & 1st conditional' },
    'L3-02': { title: 'Interrupted Tenses & Past Perfect', focus: 'Clash timeline, was + -ing vs had + V3' },
    'L3-03': { title: 'Separable Phrasals & Passive', focus: 'Pronoun-split slot + passive object fronting' },
    'L3-04': { title: 'Detective Modal Deductions', focus: "Must / might / can't clue spotlight & rules" },
    'L3-05': { title: 'Reported Speech & Wishes', focus: 'Backshift mirror, reported questions & wish' },
    'L4-01': { title: 'Negative Inversion & Clefts', focus: 'Seldom have I, Not only did & What-cleft focus' },
    'L4-02': { title: 'Mixed Time Bridges & Causatives', focus: 'Past cause + present result & Future Perfect' },
    'L4-03': { title: 'Diplomatic Stance & Hedging', focus: 'Executive softening slider & distancing language' },
    'L4-04': { title: 'Participles & Formal Subjunctive', focus: 'Having + V3 fronting & bare mandative verbs' },
    'L4-05': { title: 'Press Reporting & Mastery Finale', focus: 'Impersonal passives & workplace idioms boss round' },
  },
  l3Labs: [
    { title: 'Narrative Tenses', focus: 'Past simple vs continuous', clue: 'Ongoing background action interrupted by a short event.' },
    { title: 'For vs Since', focus: 'Duration vs starting point', clue: '2019 is a starting point in time, not a length.' },
    { title: 'Modal Deduction', focus: 'Logical certainty', clue: 'Dark windows give 99% certainty.' },
    { title: 'Phrasal Verbs', focus: 'Natural idioms', clue: 'Postpone or delay a task until later.' },
    { title: 'Passive Focus', focus: 'be + past participle', clue: 'Plural subject (violins) takes plural past "to be".' },
    { title: 'Reported Speech', focus: 'tell + listener + backshift', clue: 'Step the tense one stage back in reported speech.' },
  ],
  l4Labs: [
    { title: 'Inversion for Emphasis', focus: 'Not only / Rarely + aux + subj', clue: 'Add "did/does" before the subject when fronting negative adverbs.' },
    { title: 'Mixed Conditionals', focus: 'Past condition + present result', clue: 'Notice the present time marker "now".' },
    { title: 'Cleft Sentences', focus: 'Spotlight main reason', clue: 'Singular focus clause takes singular verb.' },
    { title: 'Participle Clauses', focus: 'Compact narrative transitions', clue: 'Shows one action finished completely before the next.' },
    { title: 'Formal Subjunctive', focus: 'recommend that + bare infinitive', clue: 'Keep bare base verb ("be") regardless of subject.' },
    { title: 'Diplomatic Nuance', focus: 'Professional softening', clue: 'Polite set phrase before gentle disagreement.' },
  ],
  l3Units: {
    'B1.1': { title: 'Making conversation', focus: 'Question tags & small talk openers' },
    'B1.2': { title: 'Past continuous vs simple', focus: 'Interrupted stories & backgrounds' },
    'B1.3': { title: 'Present perfect duration', focus: 'for (period) vs since (start point)' },
    'B1.4': { title: 'Active vs passive voice', focus: 'Focusing on the action & result' },
    'B1.5': { title: 'Modal deduction', focus: "must / might / can't be" },
    'B1.6': { title: 'First & second conditionals', focus: 'Real future vs hypothetical situations' },
    'B1.7': { title: 'Phrasal verbs in daily life', focus: 'give up, look after, turn down, figure out' },
    'B1.8': { title: 'Reported speech', focus: 'Reporting statements & questions accurately' },
    'B1.9': { title: 'Plans, promises & will', focus: 'Instant decisions vs scheduled arrangements' },
    'B1.10': { title: 'Polite requests & offers', focus: 'Would you mind + -ing / Could I...' },
    'B1.11': { title: 'Past habits (used to)', focus: 'Finished past routines vs states now' },
    'B1.12': { title: 'Wishes & regrets', focus: 'wish + Past Simple / Past Perfect' },
  },
  l4Units: {
    'C1.1': { title: 'Cleft sentences & focus', focus: 'It was... who / What mattered was...' },
    'C1.2': { title: 'Negative inversion', focus: 'Never have I..., Not only did..., Seldom...' },
    'C1.3': { title: 'Mixed conditionals', focus: 'Past unreal cause with present impact' },
    'C1.4': { title: 'Participle clauses', focus: 'Having finished the draft, she sent it.' },
    'C1.5': { title: 'Academic hedging & stance', focus: 'Arguably, tends to, ostensibly' },
    'C1.6': { title: 'Subjunctive & formal proposals', focus: 'We recommend that he attend immediately.' },
    'C1.7': { title: 'Diplomatic disagreement', focus: 'Softening critiques in meetings' },
    'C1.8': { title: 'Business & native idioms', focus: 'Ballpark figure, move the goalposts, red tape' },
    'C1.9': { title: 'Causatives (have / get done)', focus: 'Arranging expert services professionally' },
    'C1.10': { title: 'Impersonal press reporting', focus: 'It is understood that / is said to have...' },
    'C1.11': { title: 'Future Perfect milestones', focus: 'will have completed before deadline' },
    'C1.12': { title: 'Ellipsis & substitution', focus: 'Compact fluent style using so / neither / one' },
  },
  shell: {
    step1Header: 'STEP 1 · BUILD SENTENCE',
    resetBtn: 'Reset',
    slotHint: 'Tap blocks below in order...',
    orderCorrect: 'Nice job! Correct order.',
    step2Header: 'STEP 2 · QUICK QUIZ',
    solvedCountFmt: (done, total) => `${done}/${total} solved`,
    allFinishedMsg: 'All finished! Tap below to claim +50 points.',
  },
};

export const HI_LEVEL34_BASE: Level34StudioLocale = {
  tabs: {
    gamesFmt: (done, total) => `खेल (${done}/${total})`,
    diagramsFmt: (solved, total) => `आरेख व अभ्यास (${solved}/${total})`,
    unitsFmt: (count) => `इकाइयाँ (${count})`,
  },
  doneEyebrow: 'पूर्ण',
  gameEyebrow: 'खेल',
  playBtn: 'खेलें',
  replayBtn: 'दोबारा खेलें',
  interactiveDiagramsKicker: 'इंटरैक्टिव व्याकरण आरेख',
  pastTimelineTitle: 'भूतकाल की समय-रेखा (Past Tenses)',
  timelinePills: {
    perfect: 'पहले हुआ: had + V3',
    continuous: 'चल रहा था: was + -ing',
    simple: 'घटना: V2',
  },
  passiveTitle: 'Active बनाम Passive (कर्म आगे)',
  activeFocusPill: 'Active (कर्ता मुख्य)',
  passiveFocusPill: 'Passive (कर्म मुख्य)',
  inversionTitle: 'C1 नकारात्मक व्युत्क्रम (Inversion)',
  standardOrderPill: 'सामान्य क्रम',
  c1InversionPill: 'C1 व्युत्क्रम (Emphasis)',
  condMeterTitle: 'संभावना और शर्त मीटर (Conditionals)',
  condPills: ['0 तथ्य', '1 संभावित', '2 कल्पना', '3 पछतावा'],
  labEyebrowFmt: (level) => `लेवल ${level} दृश्य प्रयोगशाला`,
  solvedBanner: 'सही हल! उच्चारण सुनने के लिए इकाइयाँ टैप करें।',
  syllabusHeadingL3: 'लेवल 3 मध्यम (B1) पाठ्यक्रम',
  syllabusHeadingL4: 'लेवल 4 उन्नत (C1) पाठ्यक्रम',
  gameCards: {
    'L3-01': { title: 'पुष्टि प्रश्न (Tags) व विनम्र निवेदन', focus: 'सही Question Tag, -ing निवेदन और पहली शर्त' },
    'L3-02': { title: 'अपूर्ण भूत व Past Perfect', focus: 'समय टकराव आरेख, was + -ing बनाम had + V3' },
    'L3-03': { title: 'विभाज्य Phrasals व कर्मवाच्य', focus: 'सर्वनाम बीच में रखने का नियम व Passive वाक्य' },
    'L3-04': { title: 'तार्किक निष्कर्ष (Must / Might / Can\'t)', focus: 'सबूतों से 99%, 50% या 0% अनुमान लगाना' },
    'L3-05': { title: 'परोक्ष कथन व इच्छाएँ (Reported & Wish)', focus: 'काल पीछे ले जाना (Backshift) और wish के नियम' },
    'L4-01': { title: 'नकारात्मक व्युत्क्रम व Cleft वाक्य', focus: 'Seldom have I, Not only did व ख़ास ज़ोर (What-cleft)' },
    'L4-02': { title: 'मिश्रित शर्तें व Causatives', focus: 'बीते कारण का वर्तमान असर और Future Perfect' },
    'L4-03': { title: 'कूटनीतिक भाषा व नरमी (Hedging)', focus: 'मीटिंग में असहमति को विनम्र व सधा हुआ बनाना' },
    'L4-04': { title: 'Participle उपवाक्य व Subjunctive', focus: 'Having + V3 शुरुआत व औपचारिक मूल क्रिया' },
    'L4-05': { title: 'मीडिया रिपोर्टिंग व मुहावरा शिखर', focus: 'औपचारिक समाचार Passive और कार्यस्थल मुहावरे' },
  },
  l3Labs: [
    { title: 'कथा काल (Narrative Tenses)', focus: 'साधारण बनाम अपूर्ण भूतकाल', clue: 'चल रहे बैकग्राउंड कार्य को किसी अचानक घटना ने बीच में काटा।' },
    { title: 'For बनाम Since', focus: 'अवधि बनाम शुरुआती बिंदु', clue: '2019 एक निश्चित शुरुआती साल है, कुल अवधि नहीं!' },
    { title: 'तार्किक निष्कर्ष (Modal Deduction)', focus: 'अनुमान की निश्चितता', clue: 'बंद और अंधेरी बत्तियाँ लगभग पक्का संकेत दे रही हैं।' },
    { title: 'वाक्यांश क्रियाएँ (Phrasal Verbs)', focus: 'स्वाभाविक मुहावरेदार क्रियाएँ', clue: 'किसी काम को बाद के लिए टाल देना (postpone)।' },
    { title: 'कर्मवाच्य (Passive Focus)', focus: 'be + क्रिया का तीसरा रूप (V3)', clue: 'बहुवचन "violins" के साथ भूतकाल का बहुवचन "were" आएगा।' },
    { title: 'परोक्ष कथन (Reported Speech)', focus: 'tell + श्रोता + काल बदलाव', clue: 'परोक्ष कथन में क्रिया एक कदम पीछे (भूतकाल) चली जाती है।' },
  ],
  l4Labs: [
    { title: 'ज़ोर के लिए व्युत्क्रम (Inversion)', focus: 'Not only / Rarely + सहायक क्रिया + कर्ता', clue: '"Not only" से शुरू करने पर सवाल की तरह "did/does" कर्ता से पहले लाएँ!' },
    { title: 'मिश्रित शर्त (Mixed Conditionals)', focus: 'अतीत की शर्त + वर्तमान परिणाम', clue: 'अंत में "now" (अभी) देखकर वर्तमान परिणाम वाली संरचना चुनें।' },
    { title: 'Cleft वाक्य रचना', focus: 'मुख्य कारण पर रोशनी डालना', clue: '"What..." वाला पूरा उपवाक्य एकवचन माना जाता है ("was")।' },
    { title: 'Participle उपवाक्य', focus: 'संक्षिप्त कथा जोड़ना', clue: 'दिखाता है कि पहला काम पूरा होने के तुरंत बाद दूसरा शुरू हुआ।' },
    { title: 'औपचारिक Subjunctive', focus: 'recommend / insist that + मूल क्रिया', clue: 'औपचारिक प्रस्ताव में "that he/Sam..." के साथ भी मूल रूप "be" रखें (न कि "is")!' },
    { title: 'कूटनीतिक विनम्रता (Diplomacy)', focus: 'पेशेवर असहमति व्यक्त करना', clue: 'सभ्य असहमति से पहले आने वाला प्रसिद्ध अंग्रेज़ी वाक्यांश चुनें।' },
  ],
  l3Units: {
    'B1.1': { title: 'सहज बातचीत करना', focus: 'पुष्टि प्रश्न (Question Tags) व संवाद शुरुआत' },
    'B1.2': { title: 'अपूर्ण बनाम साधारण भूत', focus: 'बीच में रुकी कहानियाँ और पृष्ठभूमि' },
    'B1.3': { title: 'पूर्ण वर्तमान की अवधि', focus: 'for (कुल समय) बनाम since (शुरुआती समय)' },
    'B1.4': { title: 'कर्तृ बनाम कर्मवाच्य', focus: 'कार्य और उसके परिणाम को प्रमुख बनाना' },
    'B1.5': { title: 'तार्किक निष्कर्ष (Deduction)', focus: "must / might / can't be का अंतर" },
    'B1.6': { title: 'प्रथम व द्वितीय शर्त वाक्य', focus: 'संभावित भविष्य बनाम काल्पनिक स्थिति' },
    'B1.7': { title: 'रोज़मर्रा के Phrasal Verbs', focus: 'give up, look after, turn down, figure out' },
    'B1.8': { title: 'परोक्ष कथन (Reported Speech)', focus: 'कही गई बातों और सवालों को आगे बताना' },
    'B1.9': { title: 'योजनाएँ, वादे और Will', focus: 'तुरंत फ़ैसले बनाम तय कार्यक्रम' },
    'B1.10': { title: 'विनम्र निवेदन व प्रस्ताव', focus: 'Would you mind + -ing / Could I...' },
    'B1.11': { title: 'बीते समय की आदतें (used to)', focus: 'पुरानी आदतें जो अब नहीं हैं' },
    'B1.12': { title: 'इच्छाएँ और पछतावा', focus: 'wish + Past Simple / Past Perfect' },
  },
  l4Units: {
    'C1.1': { title: 'Cleft वाक्य और मुख्य ज़ोर', focus: 'It was... who / What mattered was...' },
    'C1.2': { title: 'नकारात्मक व्युत्क्रम (Inversion)', focus: 'Never have I..., Not only did..., Seldom...' },
    'C1.3': { title: 'मिश्रित शर्त वाक्य', focus: 'अतीत का काल्पनिक कारण और आज का असर' },
    'C1.4': { title: 'Participle उपवाक्य', focus: 'Having finished the draft, she sent it.' },
    'C1.5': { title: 'अकादमिक संतुलन (Hedging)', focus: 'Arguably, tends to, ostensibly' },
    'C1.6': { title: 'Subjunctive व औपचारिक प्रस्ताव', focus: 'We recommend that he attend immediately.' },
    'C1.7': { title: 'विनम्र और सधी असहमति', focus: 'मीटिंग में आलोचना को कोमल बनाना' },
    'C1.8': { title: 'बिज़नेस और मूल मुहावरे', focus: 'Ballpark figure, move the goalposts, red tape' },
    'C1.9': { title: 'प्रेरणार्थक (Causatives: have/get done)', focus: 'दूसरों से पेशेवर काम करवाना बताना' },
    'C1.10': { title: 'पत्रकारिता के कर्मवाच्य (Reporting)', focus: 'It is understood that / is said to have...' },
    'C1.11': { title: 'भविष्य पूर्ण मील के पत्थर', focus: 'तय समय से पहले काम पूरा होना (will have + V3)' },
    'C1.12': { title: 'संक्षिप्त शैली (Ellipsis & Substitution)', focus: 'so / neither / one द्वारा दोहराव बचाना' },
  },
  shell: {
    step1Header: 'चरण 1 · वाक्य बनाएँ',
    resetBtn: 'रीसेट',
    slotHint: 'नीचे दिए शब्द खंडों को सही क्रम में टैप करें...',
    orderCorrect: 'बहुत बढ़िया! बिल्कुल सही क्रम।',
    step2Header: 'चरण 2 · त्वरित प्रश्नोत्तरी',
    solvedCountFmt: (done, total) => `${done}/${total} हल हुए`,
    allFinishedMsg: 'सब पूरा हुआ! +50 अंक पाने के लिए नीचे टैप करें।',
  },
};

export const DE_LEVEL34_BASE: Level34StudioLocale = {
  tabs: {
    gamesFmt: (done, total) => `Spiele (${done}/${total})`,
    diagramsFmt: (solved, total) => `Diagramme (${solved}/${total})`,
    unitsFmt: (count) => `Einheiten (${count})`,
  },
  doneEyebrow: 'ERLEDIGT',
  gameEyebrow: 'SPIEL',
  playBtn: 'Spielen',
  replayBtn: 'Nochmal',
  interactiveDiagramsKicker: 'INTERAKTIVE DIAGRAMME',
  pastTimelineTitle: 'Zeitstrahl der Vergangenheit',
  timelinePills: {
    perfect: 'Vorher: had + V3',
    continuous: 'Laufend: was + -ing',
    simple: 'Ereignis: V2',
  },
  passiveTitle: 'Aktiv vs. Passiv (Objekt nach vorn)',
  activeFocusPill: 'Aktiv-Fokus',
  passiveFocusPill: 'Passiv-Fokus',
  inversionTitle: 'C1 Inversion nach Verneinung',
  standardOrderPill: 'Normale Reihenfolge',
  c1InversionPill: 'C1-Inversion',
  condMeterTitle: 'Wahrscheinlichkeits-Skala (If-Sätze)',
  condPills: ['0 Fakt', '1 Wahrscheinlich', '2 Vorstellung', '3 Bedauern'],
  labEyebrowFmt: (level) => `STUFE ${level} VISUELLES LABOR`,
  solvedBanner: 'Gelöst! Tippe in den Einheiten auf Sätze zum Hören.',
  syllabusHeadingL3: 'Stufe 3 Mittelstufe (B1) Module',
  syllabusHeadingL4: 'Stufe 4 Oberstufe (C1) Module',
  gameCards: {
    'L3-01': { title: 'Bestätigungsfragen & Bitten', focus: 'Question Tags, höfliche -ing-Bitten & Typ 1' },
    'L3-02': { title: 'Unterbrochene Zeiten & Vorvergangenheit', focus: 'Zeitkonflikt, was + -ing vs. had + V3' },
    'L3-03': { title: 'Trennbare Phrasal Verbs & Passiv', focus: 'Pronomenstellung & Passiv-Fokus' },
    'L3-04': { title: 'Detektiv-Schlussfolgerungen (Modale)', focus: "Beweise mit must / might / can't deuten" },
    'L3-05': { title: 'Indirekte Rede & Wünsche', focus: 'Zeitverschiebung (Backshift) & wish-Regeln' },
    'L4-01': { title: 'Inversion & Spaltsätze (Clefts)', focus: 'Seldom have I, Not only did & What-Fokus' },
    'L4-02': { title: 'Gemischte Konditionale & Kausative', focus: 'Vergangene Ursache heute & Future Perfect' },
    'L4-03': { title: 'Diplomatische Zurückhaltung (Hedging)', focus: 'Höfliche Abschwächung im Meeting & Beruf' },
    'L4-04': { title: 'Partizipialkonstruktionen & Subjunctive', focus: 'Having + V3 am Anfang & formeller Konjunktiv' },
    'L4-05': { title: 'Pressesprache & Idiom-Finale', focus: 'Unpersönliches Passiv & Business-Redewendungen' },
  },
  l3Labs: [
    { title: 'Erzählzeiten (Narrative Tenses)', focus: 'Simple Past vs. Past Continuous', clue: 'Eine laufende Hintergrundhandlung wird plötzlich unterbrochen.' },
    { title: 'For vs. Since', focus: 'Zeitdauer vs. Anfangspunkt', clue: '2019 ist ein fester Startpunkt (nicht „seit“ als Dauer).' },
    { title: 'Logische Vermutungen', focus: 'Grad der Sicherheit', clue: 'Dunkle Fenster sprechen mit 99 % Sicherheit für einen Schluss.' },
    { title: 'Phrasal Verbs', focus: 'Natürliche Verbverbindungen', clue: 'Etwas auf später verschieben (postpone).' },
    { title: 'Passiv-Fokus', focus: 'be + 3. Verbform', clue: 'Plural „violins“ verlangt auch das Plural-Hilfsverb.' },
    { title: 'Indirekte Rede', focus: 'tell + Zuhörer + Zeitverschiebung', clue: 'In der indirekten Rede rückt die Zeitform eine Stufe zurück.' },
  ],
  l4Labs: [
    { title: 'Inversion zur Betonung', focus: 'Not only / Rarely + Hilfsverb + Subjekt', clue: 'Nach „Not only“ steht wie bei einer Frage das Hilfsverb („did/does“) vor „he“!' },
    { title: 'Gemischte Konditionalsätze', focus: 'Vergangene Bedingung + heutige Folge', clue: 'Achte auf das Gegenwartssignal „now“ (jetzt) am Satzende.' },
    { title: 'Spaltsätze (What-Clefts)', focus: 'Hauptpunkt betonen', clue: 'Der gesamte „What“-Nebensatz zählt grammatisch als Singular.' },
    { title: 'Partizipialsätze', focus: 'Kompakte Übergänge', clue: 'Zeigt an, dass Handlung 1 vollständig abgeschlossen war.' },
    { title: 'Formeller Subjunctive', focus: 'insist / recommend that + Grundform', clue: 'Im Englischen steht hier die reine Grundform („be“ statt „is“), ohne Endung!' },
    { title: 'Diplomatische Nuance', focus: 'Professionelle Abschwächung', clue: 'Feste höfliche Einleitungsformel vor Widerspruch.' },
  ],
  l3Units: {
    'B1.1': { title: 'Gespräche führen', focus: 'Bestätigungsfragen & Gesprächsstarter' },
    'B1.2': { title: 'Past Continuous vs. Simple', focus: 'Unterbrochene Handlungen & Hintergrund' },
    'B1.3': { title: 'Dauer im Present Perfect', focus: 'for (Zeitspanne) vs. since (Startpunkt)' },
    'B1.4': { title: 'Aktiv vs. Passiv', focus: 'Handlung und Ergebnis in den Vordergrund rücken' },
    'B1.5': { title: 'Modale Schlussfolgerung', focus: "must / might / can't be sicher unterscheiden" },
    'B1.6': { title: 'Konditionalsätze Typ 1 & 2', focus: 'Reale Zukunft vs. gedankliche Annahme' },
    'B1.7': { title: 'Phrasal Verbs im Alltag', focus: 'give up, look after, turn down, figure out' },
    'B1.8': { title: 'Indirekte Rede', focus: 'Aussagen und Fragen korrekt wiedergeben' },
    'B1.9': { title: 'Pläne, Versprechen & Will', focus: 'Spontane Entschlüsse vs. feste Termine' },
    'B1.10': { title: 'Höfliche Bitten & Angebote', focus: 'Would you mind + -ing / Could I...' },
    'B1.11': { title: 'Frühere Gewohnheiten (used to)', focus: 'Abgeschlossene Routinen vs. heute' },
    'B1.12': { title: 'Wünsche & Bedauern', focus: 'wish + Past Simple / Past Perfect' },
  },
  l4Units: {
    'C1.1': { title: 'Spaltsätze & Fokussteuerung', focus: 'It was... who / What mattered was...' },
    'C1.2': { title: 'Negative Inversion', focus: 'Never have I..., Not only did..., Seldom...' },
    'C1.3': { title: 'Gemischte Konditionalsätze', focus: 'Vergangene Ursache mit heutiger Auswirkung' },
    'C1.4': { title: 'Partizipialkonstruktionen', focus: 'Having finished the draft, she sent it.' },
    'C1.5': { title: 'Akademisches Hedging', focus: 'Arguably, tends to, ostensibly' },
    'C1.6': { title: 'Subjunctive & formelle Anträge', focus: 'We recommend that he attend immediately.' },
    'C1.7': { title: 'Diplomatischer Widerspruch', focus: 'Kritik in Meetings elegant abmildern' },
    'C1.8': { title: 'Business- & Alltags-Idiome', focus: 'Ballpark figure, move the goalposts, red tape' },
    'C1.9': { title: 'Kausativformen (have / get done)', focus: 'Professionelle Dienstleistungen veranlassen' },
    'C1.10': { title: 'Unpersönliche Berichterstattung', focus: 'It is understood that / is said to have...' },
    'C1.11': { title: 'Future Perfect Meilensteine', focus: 'will have completed vor der Frist' },
    'C1.12': { title: 'Ellipse & Ersetzung', focus: 'Flüssige Kürze mit so / neither / one' },
  },
  shell: {
    step1Header: 'SCHRITT 1 · SATZ BAUEN',
    resetBtn: 'Leeren',
    slotHint: 'Tippe die Wortbausteine in der richtigen Reihenfolge an...',
    orderCorrect: 'Sehr gut! Richtige Reihenfolge.',
    step2Header: 'SCHRITT 2 · KURZ-QUIZ',
    solvedCountFmt: (done, total) => `${done}/${total} gelöst`,
    allFinishedMsg: 'Alles geschafft! Tippe unten für +50 Punkte.',
  },
};

export const LEVEL34_BASE_BUNDLES: Partial<Record<SourceLanguage, Level34StudioLocale>> = {
  en: EN_LEVEL34_BASE,
  hi: HI_LEVEL34_BASE,
  de: DE_LEVEL34_BASE,
  zh: ZH_LEVEL34_BASE,
  es: ES_LEVEL34_BASE,
  ar: AR_LEVEL34_BASE,
  fr: FR_LEVEL34_BASE,
};

export function resolveLevel34BaseLocale(lang: SourceLanguage): Level34StudioLocale {
  return LEVEL34_BASE_BUNDLES[lang] ?? EN_LEVEL34_BASE;
}

export function useLevel34BaseLocale(): Level34StudioLocale {
  const { sourceLang } = useI18n();
  return resolveLevel34BaseLocale(sourceLang);
}

/** Provides Unit Overlay shape so GameHubScreen & single headers resolve L3-01..L4-05 uniformly. */
export function getL34HubOverlay(code: string, lang: SourceLanguage): LocalizedUnitText | null {
  if (lang === 'en') return null;
  const bundle = resolveLevel34BaseLocale(lang);
  const entry = bundle.gameCards[code as L34GameCode];
  if (!entry) return null;
  return {
    title: entry.title,
    subtitle: entry.focus,
    chatPrompt: entry.title,
    bridge: {
      title: entry.title,
      rule: entry.focus,
      exampleEn: '',
      exampleNative: '',
    },
  };
}
