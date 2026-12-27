import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_CH03 } from './chapters14.zh';
import { ES_CH03 } from './chapters14.es';
import { AR_CH03 } from './chapters14.ar';
import { FR_CH03 } from './chapters14.fr';

export interface Ch03Locale {
  u15: {
    tabs: [string, string];
    s0Title: string;
    shortFormNote: string;
    shortFormsNative?: Record<string, string>;
    nextFix: string;
    s1Title: string;
    allOk: string;
    completeBtn: string;
  };
  u16: {
    tabs: [string, string, string];
    s0Title: string;
    ruleNotes: [string, string];
    ruleNative?: [string, string];
    nextGaps: string;
    s1Title: string;
    all6Ok: string;
    nextRead: string;
    s2Title: string;
    workers: Record<'Maria' | 'Kim' | 'Selma', { role: string; clueNote?: string }>;
    readQ: string;
    completeBtn: string;
  };
  u17: {
    tabs: [string, string];
    s0Title: string;
    stmtNative?: string;
    quesNative?: string;
    hearTone: string;
    toQuestionBtn: string;
    toStatementBtn: string;
    nextDoDoes: string;
    s1Title: string;
    doRule: string;
    all4Ok: string;
    completeBtn: string;
  };
  u18: {
    kickerPrefix: string;
    scoreWord: string;
    title: string;
    rule: string;
    qNative?: Record<string, string>;
    correctEchoPrefix: string;
    nextBtn: string;
    completePrefix: string;
  };
  u19: {
    tabs: [string, string];
    whWords: Record<'What' | 'Where' | 'Who' | 'When' | 'Which' | 'Why' | 'How', { native?: string; use: string }>;
    nextMatch: string;
    matchWord: string;
    matchesNative?: Record<string, string>;
    exactMatch: string;
    nextMatchItem: string;
    completeBtn: string;
  };
}

const EN_CH03: Ch03Locale = {
  u15: {
    tabs: ['15.1 Two Short Forms', '15.2 Fix Errors (4)'],
    s0Title: 'Add “not” after “to be”',
    shortFormNote: "You cannot say \"I amn't\".",
    nextFix: 'Next: Fix 4 Errors',
    s1Title: 'Pick the correct negative form',
    allOk: 'Every negative agrees with its subject!',
    completeBtn: 'Complete Unit 15',
  },
  u16: {
    tabs: ["16.1 don't / doesn't", '16.2 Gap-Fill (6)', '16.3 Reading Check'],
    s0Title: 'Present simple negatives',
    ruleNotes: [
      'Use do not / don\'t + base verb for I, you, we, they.',
      'Use does not / doesn\'t — main verb drops -s!',
    ],
    nextGaps: 'Next: 6-Item Gap-Fill',
    s1Title: 'Pick “don\'t” or “doesn\'t”',
    all6Ok: 'All 6 negatives correct!',
    nextRead: 'Next: Workers Reading Check',
    s2Title: 'Workers Around the World',
    workers: {
      Maria: { role: 'City office worker' },
      Kim: { role: 'Countryside gardener' },
      Selma: { role: 'Chef in New York' },
    },
    readQ: "Who doesn't eat lunch?",
    completeBtn: 'Complete Unit 16',
  },
  u17: {
    tabs: ['17.1 Swap & Tone', '17.2 Do / Does (4)'],
    s0Title: 'Swap subject & verb to ask a question',
    hearTone: 'Hear tone',
    toQuestionBtn: 'Swap into Question',
    toStatementBtn: 'Swap back to Statement',
    nextDoDoes: 'Next: Do / Does Questions',
    s1Title: 'Start with “Do” or “Does”',
    doRule: 'Use Do (I/you/we/they) or Does (he/she/it) + base verb.',
    all4Ok: 'All 4 questions formed perfectly!',
    completeBtn: 'Complete Unit 17',
  },
  u18: {
    kickerPrefix: 'Echo Match',
    scoreWord: 'Score',
    title: 'Pick the matching short reply',
    rule: 'Rule: If the question uses “to be”, answer with “to be”. If it uses “do / does”, echo “do / does”.',
    correctEchoPrefix: 'Correct echo:',
    nextBtn: 'Next Question',
    completePrefix: 'Complete Unit 18',
  },
  u19: {
    tabs: ['19.1 Question Words (7)', '19.2 Match Replies (6)'],
    whWords: {
      What: { use: 'Things & names' },
      Where: { use: 'Places' },
      Who: { use: 'People' },
      When: { use: 'Times & dates' },
      Which: { use: 'Choices' },
      Why: { use: 'Reasons' },
      How: { use: 'Manner & age' },
    },
    nextMatch: 'Next: Match Replies',
    matchWord: 'MATCH',
    exactMatch: 'Exact match!',
    nextMatchItem: 'Next Match',
    completeBtn: 'Complete Unit 19 (All of Ch. 3!)',
  },
};

const HI_CH03: Ch03Locale = {
  u15: {
    tabs: ['15.1 दो संक्षिप्त रूप', '15.2 त्रुटि सुधार (4)'],
    s0Title: '“to be” (am / is / are) के बाद “not” जोड़ें',
    shortFormNote: 'आप "I amn\'t" नहीं कह सकते — केवल I\'m not सही है।',
    shortFormsNative: {
      'I am not a teacher.': 'मैं शिक्षक नहीं हूँ।',
      'You are not a doctor.': 'आप डॉक्टर नहीं हैं।',
      'He is not a farmer.': 'वह किसान नहीं है।',
      'We are not waiters.': 'हम वेटर नहीं हैं।',
      'They are not British.': 'वे ब्रिटिश नहीं हैं।',
    },
    nextFix: 'आगे: 4 त्रुटियाँ सुधारें',
    s1Title: 'सही नकारात्मक रूप चुनें',
    allOk: 'हर नकारात्मक रूप अपने कर्ता से बिल्कुल मेल खाता है!',
    completeBtn: 'पाठ 15 पूरा करें',
  },
  u16: {
    tabs: ["16.1 don't / doesn't", '16.2 रिक्त स्थान (6)', '16.3 पठन जाँच'],
    s0Title: 'Present Simple में नकारात्मक वाक्य',
    ruleNotes: [
      'I, you, we, they के साथ do not / don\'t + मूल क्रिया लगाएँ।',
      'He, she, it के साथ doesn\'t लगाएँ — मुख्य क्रिया से -s हट जाता है!',
    ],
    ruleNative: [
      'मैं बाहर काम नहीं करता / करती।',
      'वह बाहर काम नहीं करता।',
    ],
    nextGaps: 'आगे: 6 रिक्त स्थान भरें',
    s1Title: 'सही विकल्प “don\'t” या “doesn\'t” चुनें',
    all6Ok: 'सभी 6 नकारात्मक वाक्य बिल्कुल सही हैं!',
    nextRead: 'आगे: कामगार पठन जाँच',
    s2Title: 'दुनिया भर के कामगार',
    workers: {
      Maria: {
        role: 'शहर की दफ़्तर कर्मचारी',
        clueNote: 'सोम से शुक्र साइकिल से काम पर जाती है। जिम जाती है।',
      },
      Kim: {
        role: 'ग्रामीण माली',
        clueNote: 'बाहर काम करती है। कार चलाकर काम पर जाती है। झीलों में तैरती है।',
      },
      Selma: {
        role: 'न्यूयॉर्क में शेफ़',
        clueNote: 'दोपहर 2 बजे शुरू करती है, लंच छोड़ती है, शाम 6 बजे डिनर करती है।',
      },
    },
    readQ: 'दोपहर का भोजन (लंच) कौन नहीं खाती?',
    completeBtn: 'पाठ 16 पूरा करें',
  },
  u17: {
    tabs: ['17.1 क्रम बदलाव व सुर', '17.2 Do / Does (4)'],
    s0Title: 'सवाल पूछने के लिए कर्ता और क्रिया का स्थान बदलें',
    stmtNative: 'कथन: आप कनाडाई हैं। (अंत में सुर नीचे)',
    quesNative: 'प्रश्न: क्या आप कनाडाई हैं? (अंत में सुर ऊपर)',
    hearTone: 'स्वर सुनें',
    toQuestionBtn: 'प्रश्न में बदलें',
    toStatementBtn: 'वापस कथन में बदलें',
    nextDoDoes: 'आगे: Do / Does प्रश्न',
    s1Title: '“Do” या “Does” से सवाल शुरू करें',
    doRule: 'I / you / we / they के लिए Do और he / she / it के लिए Does + मूल क्रिया का उपयोग करें।',
    all4Ok: 'सभी चारों सवाल बिल्कुल सही बने!',
    completeBtn: 'पाठ 17 पूरा करें',
  },
  u18: {
    kickerPrefix: 'सही प्रतिध्वनि',
    scoreWord: 'अंक',
    title: 'सवाल से मेल खाता संक्षिप्त उत्तर चुनें',
    rule: 'नियम: यदि सवाल में “to be” (am/is/are) हो, तो जवाब भी “to be” में दें। यदि “do / does” हो, तो “do / does” दोहराएँ।',
    qNative: {
      'Are you American?': 'क्या आप अमेरिकी हैं?',
      'Is your name Maisy?': 'क्या आपका नाम मेसी है?',
      'Is this your laptop?': 'क्या यह आपका लैपटॉप है?',
      'Does she work in your office?': 'क्या वह आपके दफ़्तर में काम करती है?',
      'Do you eat a big breakfast?': 'क्या आप भारी नाश्ता करते हैं?',
    },
    correctEchoPrefix: 'सही उत्तर:',
    nextBtn: 'अगला प्रश्न',
    completePrefix: 'पाठ 18 पूरा करें',
  },
  u19: {
    tabs: ['19.1 प्रश्न शब्द (7)', '19.2 उत्तर मिलान (6)'],
    whWords: {
      What: { native: 'क्या', use: 'वस्तुएँ व नाम' },
      Where: { native: 'कहाँ', use: 'स्थान / जगह' },
      Who: { native: 'कौन', use: 'लोग / व्यक्ति' },
      When: { native: 'कब', use: 'समय व तारीख़' },
      Which: { native: 'कौन-सा / कौन-सी', use: 'चुनाव / विकल्प' },
      Why: { native: 'क्यों', use: 'कारण / वजह' },
      How: { native: 'कैसे / कितना', use: 'तरीक़ा व उम्र' },
    },
    nextMatch: 'आगे: उत्तर मिलाएँ',
    matchWord: 'मिलान',
    matchesNative: {
      'What is the time?': 'अभी कितने बजे हैं?',
      'When is your birthday?': 'आपका जन्मदिन कब है?',
      'Which is your car?': 'आपकी कार कौन-सी है?',
      'Why are you here?': 'आप यहाँ क्यों हैं?',
      'How old are you?': 'आपकी उम्र कितनी है?',
      'Who is there?': 'वहाँ कौन है?',
    },
    exactMatch: 'बिल्कुल सटीक मिलान!',
    nextMatchItem: 'अगला मिलान',
    completeBtn: 'पाठ 19 पूरा करें (अध्याय 3 समाप्त!)',
  },
};

const DE_CH03: Ch03Locale = {
  u15: {
    tabs: ['15.1 Zwei Kurzformen', '15.2 Fehler korrigieren (4)'],
    s0Title: '„not“ hinter „to be“ (am / is / are) setzen',
    shortFormNote: '„I amn\'t“ gibt es nicht – nur „I\'m not“ ist richtig.',
    shortFormsNative: {
      'I am not a teacher.': 'Ich bin kein Lehrer / keine Lehrerin.',
      'You are not a doctor.': 'Du bist kein Arzt / keine Ärztin.',
      'He is not a farmer.': 'Er ist kein Landwirt.',
      'We are not waiters.': 'Wir sind keine Kellner.',
      'They are not British.': 'Sie sind nicht britisch.',
    },
    nextFix: 'Weiter: 4 Fehler korrigieren',
    s1Title: 'Wähle die richtige Verneinungsform',
    allOk: 'Jede Verneinung passt zum Subjekt!',
    completeBtn: 'Lektion 15 abschließen',
  },
  u16: {
    tabs: ["16.1 don't / doesn't", '16.2 Lückentext (6)', '16.3 Lesetest'],
    s0Title: 'Verneinung im Present Simple',
    ruleNotes: [
      'Für I, you, we, they: do not / don\'t + Grundform.',
      'Für he, she, it: does not / doesn\'t – das -s am Vollverb entfällt!',
    ],
    ruleNative: [
      'Ich arbeite nicht draußen.',
      'Er arbeitet nicht draußen.',
    ],
    nextGaps: 'Weiter: 6 Lücken füllen',
    s1Title: 'Wähle „don\'t“ oder „doesn\'t“',
    all6Ok: 'Alle 6 Verneinungen richtig!',
    nextRead: 'Weiter: Berufe-Lesetest',
    s2Title: 'Berufstätige weltweit',
    workers: {
      Maria: {
        role: 'Büroangestellte in der Stadt',
        clueNote: 'Fährt Mo–Fr mit dem Rad zur Arbeit. Geht ins Fitnessstudio.',
      },
      Kim: {
        role: 'Gärtnerin auf dem Land',
        clueNote: 'Arbeitet draußen. Fährt mit dem Auto zur Arbeit. Schwimmt in Seen.',
      },
      Selma: {
        role: 'Köchin in New York',
        clueNote: 'Beginnt um 14 Uhr, lässt das Mittagessen aus, isst um 18 Uhr zu Abend.',
      },
    },
    readQ: 'Wer isst kein Mittagessen?',
    completeBtn: 'Lektion 16 abschließen',
  },
  u17: {
    tabs: ['17.1 Tausch & Tonfall', '17.2 Do / Does (4)'],
    s0Title: 'Subjekt und Verb für eine Frage tauschen',
    stmtNative: 'Aussage: Du bist kanadisch. (fallender Tonfall)',
    quesNative: 'Frage: Bist du kanadisch? (steigender Tonfall)',
    hearTone: 'Tonfall hören',
    toQuestionBtn: 'Zur Frage umstellen',
    toStatementBtn: 'Zurück zur Aussage',
    nextDoDoes: 'Weiter: Fragen mit Do / Does',
    s1Title: 'Mit „Do“ oder „Does“ beginnen',
    doRule: 'Nutze Do (I/you/we/they) oder Does (he/she/it) + Grundform des Verbs.',
    all4Ok: 'Alle 4 Fragen perfekt gebildet!',
    completeBtn: 'Lektion 17 abschließen',
  },
  u18: {
    kickerPrefix: 'Echo-Treffer',
    scoreWord: 'Punkte',
    title: 'Wähle die passende Kurzantwort',
    rule: 'Regel: Steht in der Frage „to be“, antworte mit „to be“. Steht dort „do / does“, wiederhole „do / does“.',
    qNative: {
      'Are you American?': 'Sind Sie Amerikaner / Amerikanerin?',
      'Is your name Maisy?': 'Heißt du Maisy?',
      'Is this your laptop?': 'Ist das dein Laptop?',
      'Does she work in your office?': 'Arbeitet sie in deinem Büro?',
      'Do you eat a big breakfast?': 'Isst du ein großes Frühstück?',
    },
    correctEchoPrefix: 'Richtiges Echo:',
    nextBtn: 'Nächste Frage',
    completePrefix: 'Lektion 18 abschließen',
  },
  u19: {
    tabs: ['19.1 Fragewörter (7)', '19.2 Antworten zuordnen (6)'],
    whWords: {
      What: { native: 'Was', use: 'Dinge & Namen' },
      Where: { native: 'Wo / Wohin', use: 'Orte' },
      Who: { native: 'Wer', use: 'Personen' },
      When: { native: 'Wann', use: 'Zeiten & Daten' },
      Which: { native: 'Welche/-r/-s', use: 'Auswahl' },
      Why: { native: 'Warum', use: 'Gründe' },
      How: { native: 'Wie', use: 'Art & Alter' },
    },
    nextMatch: 'Weiter: Antworten zuordnen',
    matchWord: 'ZUORDNUNG',
    matchesNative: {
      'What is the time?': 'Wie spät ist es?',
      'When is your birthday?': 'Wann hast du Geburtstag?',
      'Which is your car?': 'Welches ist dein Auto?',
      'Why are you here?': 'Warum bist du hier?',
      'How old are you?': 'Wie alt bist du?',
      'Who is there?': 'Wer ist da?',
    },
    exactMatch: 'Volltreffer!',
    nextMatchItem: 'Nächstes Paar',
    completeBtn: 'Lektion 19 abschließen (Kapitel 3 komplett!)',
  },
};

export const CH03_BUNDLES: Partial<Record<SourceLanguage, Ch03Locale>> = {
  en: EN_CH03,
  hi: HI_CH03,
  de: DE_CH03,
  zh: ZH_CH03,
  es: ES_CH03,
  ar: AR_CH03,
  fr: FR_CH03,
};

export function useCh03Locale(): Ch03Locale {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return EN_CH03;
  return CH03_BUNDLES[sourceLang] ?? EN_CH03;
}
