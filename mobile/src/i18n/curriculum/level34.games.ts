import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import type { L34GameCode } from './level34.base';
import { ZH_LEVEL34_GAMES } from './level34.zh';
import { ES_LEVEL34_GAMES } from './level34.es';
import { AR_LEVEL34_GAMES } from './level34.ar';
import { FR_LEVEL34_GAMES } from './level34.fr';

export interface Level34MissionLocale {
  badge: string;
  title: string;
  snapLabel: string;
  finishLabel: string;
  pills: string[];
  qClues: [string, string, string, string];
  extra?: {
    participleEye?: string;
    participleSub?: string;
    subjunctiveEye?: string;
    subjunctiveSub?: string;
  };
}

export type Level34GamesPack = Record<L34GameCode, Level34MissionLocale>;

export const EN_LEVEL34_GAMES: Level34GamesPack = {
  'L3-01': {
    badge: 'LEVEL 3 B1 · UNITS 01 & 46',
    title: 'Question Tags & Polite Requests',
    snapLabel: 'Snap a natural question tag onto a compliment:',
    finishLabel: 'Complete B1 Game 1 (+50 XP)',
    pills: ['Zero Fact', 'First Future', 'Second Imagine', 'Third Regret'],
    qClues: [
      'Positive verb -> negative tag using the auxiliary.',
      'Negative verb -> positive tag matching "be".',
      'Polite request: "Would you mind" takes -ing.',
      'Real future condition: use "will" in main clause.',
    ],
  },
  'L3-02': {
    badge: 'LEVEL 3 B1 · UNITS 62 & 64',
    title: 'Interrupted Stories & Past Perfect',
    snapLabel: 'Order the two past events chronologically:',
    finishLabel: 'Complete B1 Game 2 (+50 XP)',
    pills: ['Interrupted Story', 'Earlier Event (had + V3)', 'had + V3', 'was + -ing', 'Main V2'],
    qClues: [
      'Long background action in progress when interrupted.',
      'Event already completed BEFORE reaching the station.',
      'Use "for" with a length of time (five years).',
      'Repeated past habit that no longer happens.',
    ],
  },
  'L3-03': {
    badge: 'LEVEL 3 B1 · UNITS 16 & 49',
    title: 'Separable Phrasals & Passive Focus',
    snapLabel: 'Place pronoun "them" cleanly inside the separable phrasal verb:',
    finishLabel: 'Complete B1 Game 3 (+50 XP)',
    pills: ['Split: Turn it off', 'Noun: Turn off the lamp', 'Active Clause', 'Passive Clause'],
    qClues: [
      'Pronouns ("it") always sit BETWEEN verb and particle.',
      'Singular subject ("this desk") takes singular past "be".',
      'Which phrasal verb means "delay / postpone"?',
      'Uncountable singular subject ("fruit") takes singular verb.',
    ],
  },
  'L3-04': {
    badge: 'LEVEL 3 B1 · UNITS 40 & 43',
    title: 'Detective Modal Deductions',
    snapLabel: 'Deduce with 0% possibility using the visual clue:',
    finishLabel: 'Complete B1 Game 4 (+50 XP)',
    pills: ['99% Must Be', '50% Might Be', "0% Can't Be"],
    qClues: [
      'Logical 99% conclusion based on evidence.',
      'Uncertain possibility about weather.',
      '0% logical impossibility is "can\'t be", not "mustn\'t be".',
      'Mandatory external airport rule.',
    ],
  },
  'L3-05': {
    badge: 'LEVEL 3 B1 · UNITS 69 & 76',
    title: 'Reported Speech & Past Wishes',
    snapLabel: 'Transform "will join" into reported speech:',
    finishLabel: 'Graduate Level 3 Game Lab (+50 XP)',
    pills: ['Direct Quote', 'Reported Backshift'],
    qClues: [
      '"Tell" requires the listener ("told me"); "say" does not.',
      'Reported yes/no questions use "if / whether" without "did".',
      'Unreal wish about present takes Past Simple.',
      'Modal "can" shifts back one step to "could".',
    ],
  },
  'L4-01': {
    badge: 'LEVEL 4 C1 · INVERSION & CLEFTS',
    title: 'Negative Adverb Inversion & Focus',
    snapLabel: 'Build a C1 negative inversion starting with "Seldom":',
    finishLabel: 'Complete C1 Game 1 (+50 XP)',
    pills: ['Standard Order', 'C1 Inverted Order'],
    qClues: [
      '"Not only" + Past Simple requires "did" before the subject.',
      'Front the key subject with a "What..." cleft clause.',
      '"No sooner" always pairs with "than" (not "when").',
      'Refer to a person with "who" inside an It-cleft.',
    ],
  },
  'L4-02': {
    badge: 'LEVEL 4 C1 · MIXED CONDITIONALS',
    title: 'Mixed Time Bridges & Causatives',
    snapLabel: 'Connect a past regret to a present state ("now"):',
    finishLabel: 'Complete C1 Game 2 (+50 XP)',
    pills: ['Mixed (Now Result)', 'Pure 3rd (Past)'],
    qClues: [
      '"Today" signals a present result from a past condition.',
      'Causative structure: have + object + past participle (V3).',
      'Action completed before a future milestone uses "will have".',
      'Formal 3rd conditional inversion omits "if" and leads with "Had".',
    ],
  },
  'L4-03': {
    badge: 'LEVEL 4 C1 · EXECUTIVE HEDGING',
    title: 'Diplomatic Stance & Softening',
    snapLabel: 'Construct a polished C1 boardroom softening opener:',
    finishLabel: 'Complete C1 Game 3 (+50 XP)',
    pills: ['Blunt Critique', 'Diplomatic Hedged'],
    qClues: [
      'Standard polite formula before gentle disagreement.',
      'Measured academic hedge meaning "usually".',
      'Adverb showing wide consensus.',
      'Gentle softening modal/adverb for suggestions.',
    ],
  },
  'L4-04': {
    badge: 'LEVEL 4 C1 · COMPACT SYNTAX',
    title: 'Participle Clauses & Subjunctive',
    snapLabel: 'Lead with a C1 Having-participle clause:',
    finishLabel: 'Complete C1 Game 4 (+50 XP)',
    pills: ['Having + V3', 'Subjunctive (Bare Base)'],
    qClues: [
      'Active perfect participle shows prior completion.',
      'Subjunctive keeps bare infinitive after "urge that".',
      'Passive past participle describes how it was written.',
      'Subjunctive uses bare "be" after "It is vital that".',
    ],
    extra: {
      participleEye: 'PERFECT PARTICIPLE CLAUSE',
      participleSub: 'Replaces "After she had checked..." cleanly in essays.',
      subjunctiveEye: 'FORMAL MANDATIVE SUBJUNCTIVE',
      subjunctiveSub: 'Always keeps bare infinitive ("remain", NOT "remains").',
    },
  },
  'L4-05': {
    badge: 'LEVEL 4 C1 · FINALE CHALLENGE',
    title: 'Impersonal Reporting & Executive Idioms',
    snapLabel: 'Construct an impersonal press reporting frame:',
    finishLabel: 'Graduate Level 4 C1 Mastery (+50 XP)',
    pills: ['Show Reported Shift', 'Direct Quote'],
    qClues: [
      'Press passive pattern: "is understood / thought + to have V3".',
      'Idiom for excessive bureaucracy / paperwork.',
      'Idiom for unfairly changing targets mid-project.',
      'Idiom for an approximate / rough number.',
    ],
  },
};

export const HI_LEVEL34_GAMES: Level34GamesPack = {
  'L3-01': {
    badge: 'लेवल 3 B1 · इकाई 01 व 46',
    title: 'पुष्टि प्रश्न (Tags) व विनम्र निवेदन',
    snapLabel: 'तारीफ़ वाले वाक्य के अंत में सही Question Tag जोड़ें:',
    finishLabel: 'B1 खेल 1 पूरा करें (+50 XP)',
    pills: ['0 तथ्य', '1 संभावित भविष्य', '2 काल्पनिक', '3 पछतावा'],
    qClues: [
      'सकारात्मक वाक्य -> नकारात्मक टैग (सहायक क्रिया "does" के साथ)।',
      'नकारात्मक वाक्य ("aren\'t") -> सकारात्मक टैग ("are we?")।',
      '"Would you mind" के बाद हमेशा क्रिया में -ing (opening) लगता है।',
      'प्रथम शर्त (Real future): "If + Present" के बाद मुख्य भाग में "will"।',
    ],
  },
  'L3-02': {
    badge: 'लेवल 3 B1 · इकाई 62 व 64',
    title: 'अपूर्ण कथा व Past Perfect क्रम',
    snapLabel: 'भूतकाल की दोनों घटनाओं को सही समय-क्रम में सजाएँ:',
    finishLabel: 'B1 खेल 2 पूरा करें (+50 XP)',
    pills: ['बीच में रुकी कथा', 'पहले हुई घटना (had + V3)', 'had + V3', 'was + -ing', 'मुख्य क्रिया V2'],
    qClues: [
      'जब घंटी बजी तब भोजन बनाने का काम लगातार चल रहा था (was cooking)।',
      'स्टेशन पहुँचने से भी पहले ट्रेन छूट चुकी थी (Past Perfect: had)।',
      'पाँच साल की कुल अवधि बताने के लिए "for" चुनें ("since" शुरुआती बिंदु के लिए)।',
      'बीते समय की पुरानी आदत बताने के लिए "used to" (न कि "use to")।',
    ],
  },
  'L3-03': {
    badge: 'लेवल 3 B1 · इकाई 16 व 49',
    title: 'विभाज्य Phrasals व कर्मवाच्य (Passive)',
    snapLabel: 'सर्वनाम "them" को विभाज्य क्रिया (put ... away) के बीच रखें:',
    finishLabel: 'B1 खेल 3 पूरा करें (+50 XP)',
    pills: ['अलग करें: Turn it off', 'संज्ञा: Turn off the lamp', 'Active वाक्य', 'Passive वाक्य'],
    qClues: [
      'निश्चित नियम: सर्वनाम (it/them) हमेशा क्रिया और उपसर्ग के बीच आता है!',
      'एकवचन कर्म ("This wooden desk") के साथ एकवचन भूतकाल "was"।',
      '"Put off" का अर्थ है किसी मीटिंग या काम को आगे के लिए टाल देना।',
      '"Fruit" अगणनीय एकवचन संज्ञा है, इसलिए "is" लगेगा।',
    ],
  },
  'L3-04': {
    badge: 'लेवल 3 B1 · इकाई 40 व 43',
    title: 'जासूसी तर्क व निश्चितता मॉडल',
    snapLabel: 'सबूत देखकर 0% असंभावना (can\'t be) वाला वाक्य बनाएँ:',
    finishLabel: 'B1 खेल 4 पूरा करें (+50 XP)',
    pills: ['99% पक्का (Must Be)', '50% शायद (Might Be)', "0% असंभव (Can't Be)"],
    qClues: [
      'सिर्फ़ 2 घंटे सोया है -> पक्का थका होगा ("must")।',
      'मौसम की अनिश्चित संभावना के लिए "might"।',
      'असंभव निष्कर्ष के लिए हमेशा "can\'t" लगाएँ, "mustn\'t" नियम मनाही के लिए होता है!',
      'यात्रा के अनिवार्य नियम बताने के लिए "have to"।',
    ],
  },
  'L3-05': {
    badge: 'लेवल 3 B1 · इकाई 69 व 76',
    title: 'परोक्ष कथन व वर्तमान इच्छाएँ',
    snapLabel: '"will call" को परोक्ष कथन (Backshift) में बदलें:',
    finishLabel: 'लेवल 3 B1 लैब स्नातक (+50 XP)',
    pills: ['सीधा कथन (Direct)', 'परोक्ष बदलाव (Backshift)'],
    qClues: [
      '"me" मौजूद होने पर हमेशा "told me" आएगा, "said me" गलत है!',
      'परोक्ष हाँ/न सवाल जोड़ने के लिए "if" या "whether" लगाएँ, "did" नहीं।',
      'वर्तमान की अनहोनी इच्छा: "I wish I..." के बाद Past Simple ("lived")।',
      'परोक्ष कथन में "can" एक कदम पीछे हटकर "could" बन जाता है।',
    ],
  },
  'L4-01': {
    badge: 'लेवल 4 C1 · व्युत्क्रम व Cleft वाक्य',
    title: 'नकारात्मक व्युत्क्रम व ख़ास ज़ोर',
    snapLabel: '"Seldom" से शुरू होने वाला C1 व्युत्क्रम वाक्य जोड़ें:',
    finishLabel: 'C1 खेल 1 पूरा करें (+50 XP)',
    pills: ['सामान्य क्रम', 'C1 व्युत्क्रम क्रम'],
    qClues: [
      '"Not only" + Past Simple होने पर कर्ता से पहले सहायक क्रिया "did" लाएँ।',
      'मुख्य बात को उभारने के लिए "What" से Cleft वाक्य शुरू करें।',
      '"No sooner" की पक्की जोड़ी हमेशा "than" से बनती है (न कि "when")!',
      'व्यक्ति (Maya) पर ज़ोर देने के लिए "who" प्रयोग करें।',
    ],
  },
  'L4-02': {
    badge: 'लेवल 4 C1 · मिश्रित शर्तें व Causatives',
    title: 'अतीत-से-वर्तमान सेतु व Causatives',
    snapLabel: 'बीते पछतावे को आज के हाल ("now") से जोड़ें:',
    finishLabel: 'C1 खेल 2 पूरा करें (+50 XP)',
    pills: ['मिश्रित (आज का असर)', 'शुद्ध तीसरी शर्त (अतीत)'],
    qClues: [
      'अंत में "today" है -> अतीत की शर्त, पर आज का परिणाम ("would be")!',
      'किसी और से काम करवाना (Causative): had + वस्तु + क्रिया का तीसरा रूप (V3: painted)।',
      'भविष्य के निश्चित समय ("By December") से पहले पूरा काम -> "will have"।',
      'औपचारिक शर्त में "If" हटाकर वाक्य "Had I known..." से शुरू करते हैं।',
    ],
  },
  'L4-03': {
    badge: 'लेवल 4 C1 · कूटनीतिक भाषा',
    title: 'मीटिंग में सधी व विनम्र असहमति',
    snapLabel: 'बोर्डरूम में विनम्रता से बात घुमाने वाला वाक्य जोड़ें:',
    finishLabel: 'C1 खेल 3 पूरा करें (+50 XP)',
    pills: ['कठोर आलोचना', 'कूटनीतिक नरमी (Hedged)'],
    qClues: [
      'विनम्र असहमति जताने का मानक वाक्यांश: "With all due respect..."।',
      'संतुलित शैक्षणिक संकेत: "tend to" (प्रवृत्ति होना)।',
      'व्यापक सहमति दिखाने वाला क्रिया-विशेषण ("broadly expected")।',
      'नरम सुझाव देने के लिए "perhaps" (शायद/संभवतः) जोड़ें।',
    ],
  },
  'L4-04': {
    badge: 'लेवल 4 C1 · संक्षिप्त उपवाक्य व Subjunctive',
    title: 'Participle उपवाक्य व Subjunctive नियम',
    snapLabel: '"Having" वाले Participle उपवाक्य से वाक्य शुरू करें:',
    finishLabel: 'C1 खेल 4 पूरा करें (+50 XP)',
    pills: ['Having + V3', 'Subjunctive (मूल क्रिया)'],
    qClues: [
      'पहला कार्य पूरा हो जाने पर वाक्य की शुरुआत "Having + V3" से करें।',
      'औपचारिक आग्रह ("urge that she...") में हमेशा मूल रूप "attend" (बिना -s) आता है!',
      '"लिखी हुई पुस्तिका" बताने के लिए कर्मवाच्य Participle ("Written")।',
      '"It is vital that everyone..." के बाद मूल क्रिया "be" रहती है ("is" नहीं)!',
    ],
    extra: {
      participleEye: 'पूर्ण Participle उपवाक्य',
      participleSub: 'निबंधों में "After she had checked..." का सुंदर संक्षिप्त विकल्प।',
      subjunctiveEye: 'औपचारिक आज्ञासूचक Subjunctive',
      subjunctiveSub: 'तीसरे व्यक्ति एकवचन के साथ भी मूल क्रिया ("remain", न कि "remains") रहती है।',
    },
  },
  'L4-05': {
    badge: 'लेवल 4 C1 · अंतिम शिखर चुनौती',
    title: 'प्रेस रिपोर्टिंग व कार्यस्थल मुहावरे',
    snapLabel: 'अख़बारों वाली औपचारिक Passive वाक्य संरचना बनाएँ:',
    finishLabel: 'लेवल 4 C1 दक्षता पूर्ण करें (+50 XP)',
    pills: ['परोक्ष बदलाव दिखाएँ', 'सीधा उद्धरण (Direct)'],
    qClues: [
      'पत्रकारिता शैली: "The CEO is understood to have..." (समझा जाता है कि...)।',
      'अतिरिक्त कागज़ी बाधा के लिए प्रसिद्ध मुहावरा: "red tape"।',
      'चलते प्रोजेक्ट के बीच नियम या लक्ष्य बदलना: "moving the goalposts"।',
      'लगभग या मोटा अनुमान बताने का मुहावरा: "ballpark figure"।',
    ],
  },
};

export const DE_LEVEL34_GAMES: Level34GamesPack = {
  'L3-01': {
    badge: 'STUFE 3 B1 · EINHEITEN 01 & 46',
    title: 'Bestätigungsfragen & Höfliche Bitten',
    snapLabel: 'Setze eine passende englische Vergewisserungsfrage ans Ende:',
    finishLabel: 'B1-Spiel 1 abschließen (+50 XP)',
    pills: ['0 Fakt', '1 Wahrscheinlich', '2 Vorstellung', '3 Bedauern'],
    qClues: [
      'Positives Verb -> verneintes Tag mit dem Hilfsverb („doesn\'t“), nicht pauschal „oder?“!',
      'Verneintes Verb („aren\'t“) -> positives Tag mit „are“.',
      'Nach „Would you mind“ folgt immer das Gerundium (-ing: opening).',
      'Reale Zukunft im 1. Konditional: im Hauptsatz „will“, im if-Satz Präsens.',
    ],
  },
  'L3-02': {
    badge: 'STUFE 3 B1 · EINHEITEN 62 & 64',
    title: 'Unterbrochene Geschichten & Vorvergangenheit',
    snapLabel: 'Ordne beide Vergangenheitsereignisse zeitlich korrekt:',
    finishLabel: 'B1-Spiel 2 abschließen (+50 XP)',
    pills: ['Unterbrochene Szene', 'Vorher passiert (had + V3)', 'had + V3', 'was + -ing', 'Hauptereignis V2'],
    qClues: [
      'Längere Hintergrundhandlung, die durch das Klingeln unterbrochen wurde.',
      'Ereignis war schon abgeschlossen, BEVOR wir ankamen -> Past Perfect („had“).',
      'Zeitdauer („five years“) -> „for“ (nicht „since“, anders als deutsches „seit“!).',
      'Frühere Gewohnheit, die heute vorbei ist: „used to“.',
    ],
  },
  'L3-03': {
    badge: 'STUFE 3 B1 · EINHEITEN 16 & 49',
    title: 'Trennbare Phrasal Verbs & Passiv',
    snapLabel: 'Setze das Pronomen „them“ richtig in das trennbare Verb ein:',
    finishLabel: 'B1-Spiel 3 abschließen (+50 XP)',
    pills: ['Getrennt: Turn it off', 'Nomen: Turn off the lamp', 'Aktivsatz', 'Passivsatz'],
    qClues: [
      'Feste Regel: Pronomen („it“, „them“) stehen IMMER zwischen Verb und Partikel!',
      'Singular-Subjekt („This wooden desk“) braucht Singular „was“.',
      'Welches Phrasal Verb bedeutet „verschieben“ (postpone)?',
      'Im Englischen ist „fruit“ unzählbar Singular -> „is“.',
    ],
  },
  'L3-04': {
    badge: 'STUFE 3 B1 · EINHEITEN 40 & 43',
    title: 'Detektiv-Schlussfolgerungen (Modale)',
    snapLabel: 'Formuliere eine logische 0-%-Ausschließung anhand des Hinweises:',
    finishLabel: 'B1-Spiel 4 abschließen (+50 XP)',
    pills: ['99 % Must Be', '50 % Might Be', "0 % Can't Be"],
    qClues: [
      'Starke logische Gewissheit aufgrund von Beweisen -> „must“.',
      'Offene Möglichkeit beim Wetter -> „might“.',
      'Logisch unmöglich heißt im Englischen immer „can\'t“ — NIE „mustn\'t“!',
      'Verbindliche Vorschrift am Flughafen -> „have to“.',
    ],
  },
  'L3-05': {
    badge: 'STUFE 3 B1 · EINHEITEN 69 & 76',
    title: 'Indirekte Rede & Wünsche',
    snapLabel: 'Setze „will call“ in die indirekte Rede (Zeitverschiebung):',
    finishLabel: 'Stufe 3 B1 abschließen (+50 XP)',
    pills: ['Direktes Zitat', 'Indirekte Verschiebung'],
    qClues: [
      'Bei genanntem Zuhörer („me“) immer „told me“ verwenden, niemals „said me“.',
      'Indirekte Ja/Nein-Fragen stehen mit „if / whether“ und ohne „did“.',
      'Unerfüllbarer Gegenwartswunsch: nach „I wish“ steht das Simple Past („lived“).',
      'Das Modalverb „can“ verschiebt sich zurück zu „could“.',
    ],
  },
  'L4-01': {
    badge: 'STUFE 4 C1 · INVERSION & SPALTSÄTZE',
    title: 'Negative Inversion & Fokussteuerung',
    snapLabel: 'Bilde eine C1-Inversion beginnend mit „Seldom“:',
    finishLabel: 'C1-Spiel 1 abschließen (+50 XP)',
    pills: ['Normale Wortstellung', 'C1-Inversion'],
    qClues: [
      'Nach „Not only“ am Satzanfang im Simple Past folgt das Hilfsverb „did“ vor dem Subjekt.',
      'Spaltsatz zur Betonung startet mit „What surprised everyone...“.',
      'Feste Paarung: nach „No sooner“ folgt immer „than“ (nicht „when“!).',
      'Für Personen im It-Spaltsatz immer „who“ wählen.',
    ],
  },
  'L4-02': {
    badge: 'STUFE 4 C1 · GEMISCHTE KONDITIONALE',
    title: 'Gemischte Zeitbrücken & Kausative',
    snapLabel: 'Verbinde ein vergangenes Versäumnis mit der Gegenwart („now“):',
    finishLabel: 'C1-Spiel 2 abschließen (+50 XP)',
    pills: ['Gemischt (Folge heute)', 'Reiner Typ 3 (Vergangen)'],
    qClues: [
      'Das Signalwort „today“ zeigt ein Ergebnis in der Gegenwart („would be“).',
      'Kausativ-Passiv („etwas machen lassen“): have + Objekt + 3. Verbform (painted).',
      'Vor einem künftigen Zeitpunkt abgeschlossen -> Future Perfect („will have“).',
      'Formelle Inversion lässt „if“ weg und beginnt direkt mit „Had“.',
    ],
  },
  'L4-03': {
    badge: 'STUFE 4 C1 · DIPLOMATISCHE RETORIK',
    title: 'Diplomatische Haltung & Abschwächung',
    snapLabel: 'Baue eine geschliffene C1-Einleitung für höflichen Widerspruch:',
    finishLabel: 'C1-Spiel 3 abschließen (+50 XP)',
    pills: ['Direkte Kritik', 'Diplomatisch abgeschwächt'],
    qClues: [
      'Feste höfliche Einleitungsformel: „With all due respect...“.',
      'Akademisches Hedging für eine Tendenz: „tend to“.',
      'Adverb für breite Markterwartung („broadly expected“).',
      'Höfliche Abschwächung bei Vorschlägen: „perhaps“.',
    ],
  },
  'L4-04': {
    badge: 'STUFE 4 C1 · KOMPAKTE SYNTAX',
    title: 'Partizipialkonstruktionen & Subjunctive',
    snapLabel: 'Starte den Satz elegant mit einer „Having + V3“-Konstruktion:',
    finishLabel: 'C1-Spiel 4 abschließen (+50 XP)',
    pills: ['Having + V3', 'Subjunctive (Grundform)'],
    qClues: [
      'Aktives Partizip Perfekt zeigt Vorzeitigkeit („Having completed...“).',
      'Formeller Subjunctive nach „urge that“ verwendet immer die Grundform („attend“, kein -s!).',
      'Passives Partizip am Satzanfang („Written in clear English...“).',
      'Nach „It is vital that“ steht die unveränderte Grundform „be“ statt „is“.',
    ],
    extra: {
      participleEye: 'PERFEKT-PARTIZIP-SATZ',
      participleSub: 'Ersetzt umständliches „After she had checked...“ elegant in Texten.',
      subjunctiveEye: 'FORMELLER SUBJUNCTIVE',
      subjunctiveSub: 'Verwendet stets den reinen Infinitiv („remain“, NIEMALS „remains“).',
    },
  },
  'L4-05': {
    badge: 'STUFE 4 C1 · ABSCHLUSS-CHALLENGE',
    title: 'Unpersönliches Passiv & Executive-Idiome',
    snapLabel: 'Bilde eine typische distanzierte Presse-Formulierung:',
    finishLabel: 'Stufe 4 C1 erfolgreich meistern (+50 XP)',
    pills: ['Indirekte Verschiebung', 'Direktes Zitat'],
    qClues: [
      'Typischer Nachrichtenstil: „The CEO is understood to have...“.',
      'Redewendung für übertriebene Bürokratie: „red tape“.',
      'Redewendung für nachträglich geänderte Ziele: „moving the goalposts“.',
      'Idiom für eine grobe Schätzung: „ballpark figure“.',
    ],
  },
};

export const L34_GAMES_BUNDLES: Partial<Record<SourceLanguage, Level34GamesPack>> = {
  en: EN_LEVEL34_GAMES,
  hi: HI_LEVEL34_GAMES,
  de: DE_LEVEL34_GAMES,
  zh: ZH_LEVEL34_GAMES,
  es: ES_LEVEL34_GAMES,
  ar: AR_LEVEL34_GAMES,
  fr: FR_LEVEL34_GAMES,
};

export function useLevel34GameLocale(code: L34GameCode): Level34MissionLocale {
  const { sourceLang } = useI18n();
  const pack = L34_GAMES_BUNDLES[sourceLang] ?? EN_LEVEL34_GAMES;
  return pack[code];
}
