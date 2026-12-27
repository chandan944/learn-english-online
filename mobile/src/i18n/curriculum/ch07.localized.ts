import type { AbilityId, SubjectId } from '../../components/Chapter7Visuals';
import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_CH07 } from './chapters57.zh';
import { ES_CH07 } from './chapters57.es';
import { AR_CH07 } from './chapters57.ar';
import { FR_CH07 } from './chapters57.fr';

export interface Ch07Locale {
  u43: {
    tabs: [string, string];
    heroTag: string;
    abilitiesNative?: Record<AbilityId, string>;
    nextMatch: string;
    roundWord: string;
    scoreWord: string;
    tapPromptPrefix: string;
    quizOk: string;
  };
  u44: {
    tabs: [string, string];
    s0Title: string;
    skillsNative?: Partial<Record<AbilityId, string>>;
    nextFix: string;
    ruleNative?: [string, string, string, string];
    allOk: string;
    completeBtn: string;
  };
  u45: {
    tabs: [string, string];
    s0Title: string;
    pairsNative?: [string, string, string, string];
    nextQuiz: string;
    quizNative?: [string, string, string, string];
    allOk: string;
    completeBtn: string;
  };
  u46: {
    tabs: [string, string];
    s0Title: string;
    modNative?: Record<string, string>;
    nextRules: string;
    checksPrompts: [string, string, string];
    allOk: string;
    completeBtn: string;
  };
  u47: {
    tabs: [string, string];
    s0Title: string;
    showFullBtn: string;
    foldShortBtn: string;
    hearBtn: string;
    dreamsNative?: Record<'travel' | 'camping' | 'cook', { pill: string; line: string }>;
    nextCheck: string;
    wishQPrompts: [string, string, string, string];
    allOk: string;
    completeBtn: string;
  };
  u48: {
    tabs: [string, string];
    heroTag: string;
    ukPrefix: string;
    subjectsNative?: Record<SubjectId, string>;
    nextFinal: string;
    s1Title: string;
    studyQPrompts: [string, string, string, string];
    allOk: string;
    completeBtn: string;
  };
}

const EN_CH07: Ch07Locale = {
  u43: {
    tabs: ['43.1 Action Verbs (16)', '43.2 Match Quiz (4)'],
    heroTag: 'ABILITY ACTION',
    nextMatch: 'Next: 4-Round Action Match',
    roundWord: 'ROUND',
    scoreWord: 'SCORE',
    tapPromptPrefix: 'Tap',
    quizOk: 'All 16 ability verbs unlocked!',
  },
  u44: {
    tabs: ['44.1 Can / Cannot Lab', '44.2 Question & Fix (4)'],
    s0Title: '“Can” never changes (I/he/they can)',
    nextFix: 'Next: Can Questions & Replies',
    allOk: 'Can & cannot mastered!',
    completeBtn: 'Complete Unit 44',
  },
  u45: {
    tabs: ['45.1 Adjective -> Adverb', '45.2 Good at + -ing (4)'],
    s0Title: 'Adverbs describe HOW you do an action',
    nextQuiz: 'Next: Regular & Irregular Quiz',
    allOk: 'Adverbs of manner nailed!',
    completeBtn: 'Complete Unit 45',
  },
  u46: {
    tabs: ['46.1 Equalizer Skill Bar', '46.2 Modifier Rules (3)'],
    s0Title: 'Saying HOW well you do something',
    nextRules: 'Next: Modifier Placement',
    checksPrompts: [
      'Modifier placement: "She can swim ___"',
      'With negative "cannot / can\'t": "I can\'t dance ___."',
      'Middle skill level:',
    ],
    allOk: 'Skill modifiers mastered!',
    completeBtn: 'Complete Unit 46',
  },
  u47: {
    tabs: ['47.1 Wishes Builder', '47.2 Would / Want (4)'],
    s0Title: "Talk about future wishes: “I'd like to...”",
    showFullBtn: 'Show "would like"',
    foldShortBtn: "Fold to I'd like",
    hearBtn: 'Hear',
    nextCheck: 'Next: Would & Want Check',
    wishQPrompts: [
      '“Would you like to go to India?”',
      'Short form of “I would like to climb a mountain”:',
      'Present desire / want:',
      'Negative with "would not":',
    ],
    allOk: 'Future ambitions & wishes complete!',
    completeBtn: 'Complete Unit 47',
  },
  u48: {
    tabs: ['48.1 Academic Subjects (12)', '48.2 Study Rules (4)'],
    heroTag: 'ACADEMIC SUBJECT',
    ukPrefix: 'UK:',
    nextFinal: 'Next: Final Level 1 Study Check',
    s1Title: 'Adverbs & Articles in Studying',
    studyQPrompts: [
      'No article before subjects:',
      'You want good grades, so you work ___:',
      'She wants to ___ her English exam.',
      'He takes notes ___ in science class.',
    ],
    allOk: 'Level 1 (All 48 Units) finished! Unlock Level 2 & Vocabulary Atlas.',
    completeBtn: 'Finish Unit 48 & Graduate Level 1',
  },
};

const HI_CH07: Ch07Locale = {
  u43: {
    tabs: ['43.1 क्षमता क्रियाएँ (16)', '43.2 मिलान क्विज़ (4)'],
    heroTag: 'क्षमता व कार्य',
    abilitiesNative: {
      jump: 'कूदना',
      climb: 'चढ़ना',
      fly: 'उड़ना / उड़ाना',
      ride: 'सवारी करना (बाइक/घोड़ा)',
      drive: 'गाड़ी चलाना',
      kick: 'लात मारना (किक)',
      throw: 'फेंकना',
      catch: 'पकड़ना (कैच)',
      cook: 'खाना पकाना',
      paint: 'चित्र रंगना',
      sing: 'गाना गाना',
      swim: 'तैरना',
      ski: 'स्कीइंग करना',
      dance: 'नाचना',
      draw: 'चित्र बनाना',
      carry: 'उठाकर ले जाना',
    },
    nextMatch: 'आगे: 4-दौर क्रिया मिलान',
    roundWord: 'दौर',
    scoreWord: 'अंक',
    tapPromptPrefix: 'सही चुनें:',
    quizOk: 'सभी 16 क्षमता क्रियाएँ खुल गईं!',
  },
  u44: {
    tabs: ['44.1 Can / Cannot लैब', '44.2 प्रश्न व सुधार (4)'],
    s0Title: '“Can” कभी नहीं बदलता (I / he / they सभी के साथ can)',
    skillsNative: {
      drive: 'गाड़ी चलाना (drive)',
      ride: 'बाइक चलाना (ride)',
      paint: 'चित्रकारी करना (paint)',
      sing: 'गाना गाना (sing)',
      dance: 'नाचना (dance)',
    },
    nextFix: 'आगे: Can प्रश्न व उत्तर',
    ruleNative: [
      'वह पहाड़ पर स्की कर सकती है।',
      'वे हवाई जहाज़ नहीं उड़ा सकते।',
      'क्या आप पानी के अंदर तैर सकते हैं?',
      'क्या मार्क खाना बना सकता है? (नहीं)',
    ],
    allOk: 'Can व cannot का प्रयोग बिल्कुल पक्का!',
    completeBtn: 'पाठ 44 पूरा करें',
  },
  u45: {
    tabs: ['45.1 विशेषण -> क्रिया-विशेषण', '45.2 Good at + -ing (4)'],
    s0Title: 'क्रिया-विशेषण (Adverbs) बताते हैं कि काम “कैसे” होता है',
    pairsNative: [
      'तेज़ / ऊँची आवाज़ -> ज़ोर से (बैंड ज़ोर से बजाता है)',
      'तेज़ -> तेज़ी से (वह तेज़ी से तैरती है)',
      'आसान -> आसानी से (-y से -ily बनता है)',
      'अच्छा (अपवाद!) -> अच्छी तरह (एना अच्छा पकाती है)',
    ],
    nextQuiz: 'आगे: नियमित व अनियमित क्विज़',
    quizNative: [
      'कछुआ धीरे-धीरे चलता है:',
      'वह अंग्रेज़ी अच्छी तरह बोलता है (good -> ?):',
      'वह पियानो बजाने में निपुण है:',
      'वह खाना पकाने में कमज़ोर है (preposition के बाद -ing):',
    ],
    allOk: 'रीतिवाचक क्रिया-विशेषण बिल्कुल सटीक!',
    completeBtn: 'पाठ 45 पूरा करें',
  },
  u46: {
    tabs: ['46.1 कौशल स्तर मापक', '46.2 तीव्रता नियम (3)'],
    s0Title: 'कोई काम कितनी अच्छी तरह आता है — यह बताना सीखें',
    modNative: {
      'very well': 'बहुत अच्छी तरह',
      well: 'अच्छी तरह',
      'quite well': 'काफ़ी ठीक / संतोषजनक',
      'not very well': 'ज़्यादा अच्छा नहीं',
      'not at all': 'बिल्कुल भी नहीं',
    },
    nextRules: 'आगे: शब्द-स्थान नियम',
    checksPrompts: [
      'शब्द-स्थान: "She can swim ___"',
      'नकारात्मक "cannot / can\'t" के साथ: "I can\'t dance ___."',
      'मध्यम स्तर का कौशल:',
    ],
    allOk: 'कौशल सूचक शब्दों पर पूरी पकड़!',
    completeBtn: 'पाठ 46 पूरा करें',
  },
  u47: {
    tabs: ['47.1 इच्छा निर्माता', '47.2 Would / Want (4)'],
    s0Title: 'भविष्य की इच्छाएँ बताएँ: “I\'d like to...”',
    showFullBtn: 'पूरा "would like" दिखाएँ',
    foldShortBtn: "संक्षिप्त I'd like बनाएँ",
    hearBtn: 'सुनें',
    dreamsNative: {
      travel: { pill: 'यात्रा (travel)', line: 'मैं जापान की यात्रा करना चाहूँगा।' },
      camping: { pill: 'कैंपिंग', line: 'मैं कैंपिंग पर जाना चाहूँगा।' },
      cook: { pill: 'पाक कला (cook)', line: 'मैं इतालवी पास्ता पकाना चाहूँगा।' },
    },
    nextCheck: 'आगे: Would व Want जाँच',
    wishQPrompts: [
      '“Would you like to go to India?” (क्या आप भारत जाना चाहेंगे?)',
      '“I would like to climb a mountain” का संक्षिप्त रूप:',
      'वर्तमान इच्छा / चाह (want):',
      '"would not" वाला नकारात्मक वाक्य:',
    ],
    allOk: 'भविष्य की आकांक्षाएँ व इच्छा वाक्य पूरे हुए!',
    completeBtn: 'पाठ 47 पूरा करें',
  },
  u48: {
    tabs: ['48.1 स्कूली विषय (12)', '48.2 अध्ययन नियम (4)'],
    heroTag: 'अध्ययन विषय',
    ukPrefix: 'ब्रिटिश रूप:',
    subjectsNative: {
      art: 'कला (चित्रकला)',
      drama: 'नाट्य कला',
      pe: 'शारीरिक शिक्षा (PE)',
      english: 'अंग्रेज़ी',
      music: 'संगीत',
      math: 'गणित',
      science: 'विज्ञान',
      chemistry: 'रसायन विज्ञान',
      biology: 'जीव विज्ञान',
      physics: 'भौतिक विज्ञान',
      geography: 'भूगोल',
      history: 'इतिहास',
    },
    nextFinal: 'आगे: लेवल 1 अंतिम अध्ययन जाँच',
    s1Title: 'पढ़ाई में क्रिया-विशेषण व आर्टिकल नियम',
    studyQPrompts: [
      'विषयों के नाम से पहले कोई आर्टिकल नहीं आता:',
      'आप अच्छे अंक चाहते हैं, इसलिए मेहनत करते हैं (work ___):',
      'वह अपनी अंग्रेज़ी परीक्षा ___ करना चाहती है।',
      'वह विज्ञान की कक्षा में ___ नोट्स बनाता है।',
    ],
    allOk: 'लेवल 1 (सभी 48 पाठ) पूरे हुए! अब लेवल 2 और शब्दकोश एटलस खोलें।',
    completeBtn: 'पाठ 48 पूरा करें और लेवल 1 स्नातक बनें',
  },
};

const DE_CH07: Ch07Locale = {
  u43: {
    tabs: ['43.1 Aktionsverben (16)', '43.2 Bild-Quiz (4)'],
    heroTag: 'FÄHIGKEIT / AKTION',
    abilitiesNative: {
      jump: 'springen',
      climb: 'klettern',
      fly: 'fliegen',
      ride: 'fahren (Rad) / reiten',
      drive: 'Auto fahren',
      kick: 'treten / kicken',
      throw: 'werfen',
      catch: 'fangen',
      cook: 'kochen',
      paint: 'malen (Farbe)',
      sing: 'singen',
      swim: 'schwimmen',
      ski: 'Ski fahren',
      dance: 'tanzen',
      draw: 'zeichnen',
      carry: 'tragen',
    },
    nextMatch: 'Weiter: 4-Runden-Aktionsquiz',
    roundWord: 'RUNDE',
    scoreWord: 'PUNKTE',
    tapPromptPrefix: 'Tippe auf:',
    quizOk: 'Alle 16 Fähigkeitsverben freigeschaltet!',
  },
  u44: {
    tabs: ['44.1 Can / Cannot Labor', '44.2 Fragen & Übung (4)'],
    s0Title: '„Can“ verändert sich nie (I / he / they can)',
    skillsNative: {
      drive: 'Auto fahren (drive)',
      ride: 'Rad fahren (ride)',
      paint: 'malen (paint)',
      sing: 'singen (sing)',
      dance: 'tanzen (dance)',
    },
    nextFix: 'Weiter: Fragen & Antworten mit Can',
    ruleNative: [
      'Sie kann den Berg hinunter Ski fahren.',
      'Sie können kein Flugzeug fliegen.',
      'Kannst du unter Wasser schwimmen?',
      'Kann Mark kochen? (nein)',
    ],
    allOk: 'Can & cannot sicher beherrscht!',
    completeBtn: 'Lektion 44 abschließen',
  },
  u45: {
    tabs: ['45.1 Adjektiv -> Adverb', '45.2 Good at + -ing (4)'],
    s0Title: 'Adverbien beschreiben, WIE man etwas tut',
    pairsNative: [
      'laut -> lautstark (Die Band spielt laut.)',
      'schnell -> flink / schnell (Sie schwimmt schnell.)',
      'leicht -> mühelos (-y wird zu -ily)',
      'gut (unregelmäßig!) -> well (Ana kocht gut.)',
    ],
    nextQuiz: 'Weiter: Quiz zu Adverbien',
    quizNative: [
      'Die Schildkröte geht langsam (___):',
      'Er spricht Englisch gut (good -> ?):',
      'Sie ist gut im Klavierspielen:',
      'Er ist schlecht im Kochen (Präposition + -ing):',
    ],
    allOk: 'Adverbien der Art und Weise gemeistert!',
    completeBtn: 'Lektion 45 abschließen',
  },
  u46: {
    tabs: ['46.1 Könnens-Regler', '46.2 Modifikator-Regeln (3)'],
    s0Title: 'Ausdrücken, WIE gut man etwas kann',
    modNative: {
      'very well': 'sehr gut',
      well: 'gut',
      'quite well': 'ziemlich gut',
      'not very well': 'nicht besonders gut',
      'not at all': 'überhaupt nicht',
    },
    nextRules: 'Weiter: Stellung der Verstärker',
    checksPrompts: [
      'Wortstellung: „She can swim ___“',
      'Mit Verneinung „cannot / can\'t“: „I can\'t dance ___.“',
      'Mittleres Können:',
    ],
    allOk: 'Abstufungen beim Können gemeistert!',
    completeBtn: 'Lektion 46 abschließen',
  },
  u47: {
    tabs: ['47.1 Wunsch-Baukasten', '47.2 Would / Want (4)'],
    s0Title: 'Zukunftswünsche äußern: „I\'d like to...“',
    showFullBtn: '„would like“ zeigen',
    foldShortBtn: "Zu „I'd like“ kürzen",
    hearBtn: 'Anhören',
    dreamsNative: {
      travel: { pill: 'Reisen', line: 'Ich würde gern nach Japan reisen.' },
      camping: { pill: 'Campen', line: 'Ich würde gern campen gehen.' },
      cook: { pill: 'Kochen', line: 'Ich würde gern italienische Pasta kochen.' },
    },
    nextCheck: 'Weiter: Would & Want Check',
    wishQPrompts: [
      '„Would you like to go to India?“ (Möchtest du nach Indien fahren?)',
      'Kurzform von „I would like to climb a mountain“:',
      'Gegenwärtiger Wunsch (want):',
      'Verneinung mit „would not“:',
    ],
    allOk: 'Zukunftspläne & Wünsche abgeschlossen!',
    completeBtn: 'Lektion 47 abschließen',
  },
  u48: {
    tabs: ['48.1 Schulfächer (12)', '48.2 Lernregeln (4)'],
    heroTag: 'UNTERRICHTSFACH',
    ukPrefix: 'Britisches Englisch:',
    subjectsNative: {
      art: 'Kunst',
      drama: 'Theater / Darstellendes Spiel',
      pe: 'Sport (PE)',
      english: 'Englisch',
      music: 'Musik',
      math: 'Mathematik',
      science: 'Naturwissenschaften',
      chemistry: 'Chemie',
      biology: 'Biologie',
      physics: 'Physik',
      geography: 'Geografie / Erdkunde',
      history: 'Geschichte',
    },
    nextFinal: 'Weiter: Level-1-Abschlussprüfung',
    s1Title: 'Adverbien & Artikel beim Lernen',
    studyQPrompts: [
      'Kein Artikel vor Schulfächern:',
      'Für gute Noten lernt man fleißig (work ___):',
      'Sie möchte ihre Englischprüfung ___ (bestehen).',
      'Im Naturwissenschaftsunterricht macht er sorgfältig Notizen:',
    ],
    allOk: 'Level 1 (alle 48 Lektionen) abgeschlossen! Schalte Level 2 & den Wortschatz-Atlas frei.',
    completeBtn: 'Lektion 48 beenden & Level 1 abschließen',
  },
};

export const CH07_BUNDLES: Partial<Record<SourceLanguage, Ch07Locale>> = {
  en: EN_CH07,
  hi: HI_CH07,
  de: DE_CH07,
  zh: ZH_CH07,
  es: ES_CH07,
  ar: AR_CH07,
  fr: FR_CH07,
};

export function useCh07Locale(): Ch07Locale {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return EN_CH07;
  return CH07_BUNDLES[sourceLang] ?? EN_CH07;
}
