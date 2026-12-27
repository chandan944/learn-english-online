import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { ZH_CH02 } from './chapters14.zh';
import { ES_CH02 } from './chapters14.es';
import { AR_CH02 } from './chapters14.ar';
import { FR_CH02 } from './chapters14.fr';

export interface Ch02Locale {
  u09: {
    tabs: [string, string, string];
    jobs: Record<
      'Doctor' | 'Nurse' | 'Chef' | 'Pilot' | 'Teacher' | 'Engineer' | 'Scientist' | 'Vet' | 'Farmer' | 'Artist' | 'Mechanic' | 'Police officer',
      { native?: string; place: string; clue: string }
    >;
    nextPlurals: string;
    s1Title: string;
    pluralNotes: [string, string, string, string, string];
    nextQuiz: string;
    clueWord: string;
    scoreWord: string;
    quizClues: [string, string, string, string];
    answerPrefix: string;
    nextClue: string;
    completePrefix: string;
  };
  u10: {
    tabs: [string, string, string];
    s0Title: string;
    artNotes: [string, string, string];
    quickCheck: string;
    noArticleOpt: string;
    actorCorrect: string;
    nextInside: string;
    s1Title: string;
    worksWord: string;
    insideBtn: string;
    outsideBtn: string;
    nextWorkWith: string;
    workWithNative?: Record<string, string>;
    completeBtn: string;
  };
  u11: {
    tabs: [string, string, string];
    speakTime: string;
    hrBtn: string;
    nextDayNight: string;
    s1Title: string;
    todLabels: Record<'Midnight' | '3 am' | 'Noon' | '3 pm', { native?: string; sub: string }>;
    nextQuiz: string;
    clockWord: string;
    scoreWord: string;
    nextClock: string;
    completePrefix: string;
  };
  u12: {
    tabs: [string, string, string];
    s0Title: string;
    skyLabels: Record<'dawn' | 'morning' | 'noon' | 'afternoon' | 'dusk' | 'evening' | 'night', { native?: string; note: string }>;
    nextRoutines: string;
    parts: Record<'All' | 'Morning' | 'Work' | 'Evening', string>;
    routineNative?: Record<string, string>;
    ukPrefix: string;
    nextSeq: string;
    s2Title: string;
    choose4Hint: string;
    timelineOk: string;
    completeBtn: string;
  };
  u13: {
    tabs: [string, string, string];
    s0Title: string;
    soundNotes: [string, string, string, string];
    nextFix: string;
    s1Title: string;
    all4Ok: string;
    nextFlow: string;
    completeBtn: string;
  };
  u14: {
    tabs: [string, string, string];
    s0Title: string;
    daysNative?: Record<string, string>;
    wkndShort: string;
    workShort: string;
    weekendTag: string;
    weekdayTag: string;
    nextFreq: string;
    s1Title: string;
    freqNative?: Record<string, string>;
    nextCheck: string;
    allDoneOk: string;
    completeBtn: string;
  };
}

const EN_CH02: Ch02Locale = {
  u09: {
    tabs: ['9.1 Jobs (12)', '9.2 Plurals', '9.3 Clue Quiz (4)'],
    jobs: {
      Doctor: { place: 'Hospital', clue: 'Treats sick patients' },
      Nurse: { place: 'Hospital', clue: 'Cares for patients daily' },
      Chef: { place: 'Restaurant', clue: 'Cooks meals professionally' },
      Pilot: { place: 'Airport', clue: 'Flies airplanes safely' },
      Teacher: { place: 'School', clue: 'Helps students learn' },
      Engineer: { place: 'Office / Site', clue: 'Designs systems & bridges' },
      Scientist: { place: 'Laboratory', clue: 'Runs experiments' },
      Vet: { place: 'Clinic', clue: 'Treats sick animals' },
      Farmer: { place: 'Farm', clue: 'Grows crops & raises animals' },
      Artist: { place: 'Studio', clue: 'Paints, draws, creates' },
      Mechanic: { place: 'Garage', clue: 'Repairs cars & engines' },
      'Police officer': { place: 'City', clue: 'Keeps neighborhoods safe' },
    },
    nextPlurals: 'Next: Job Plurals',
    s1Title: 'Irregular & two-word plurals',
    pluralNotes: [
      'Add -s for most jobs',
      'Add -es after -s / -ss',
      '"-man" becomes "-men"',
      '"-woman" becomes "-women"',
      'Pluralize the second word',
    ],
    nextQuiz: 'Next: Who Does This?',
    clueWord: 'CLUE',
    scoreWord: 'SCORE',
    quizClues: [
      'Who treats sick animals?',
      'Who cooks food in a restaurant?',
      'Who runs experiments in a lab?',
      'Who designs bridges and systems?',
    ],
    answerPrefix: 'Answer:',
    nextClue: 'Next Clue',
    completePrefix: 'Complete Unit 09',
  },
  u10: {
    tabs: ['10.1 a / an', '10.2 Inside/Out', '10.3 work with'],
    s0Title: 'Using “a”, “an”, or no article',
    artNotes: [
      'Use "a" before a consonant sound.',
      'Use "an" before a vowel sound (a, e, i, o, u).',
      'Drop "a / an" for plurals.',
    ],
    quickCheck: 'Quick check: I am ___ actor.',
    noArticleOpt: 'no article',
    actorCorrect: 'Correct — "actor" starts with a vowel sound.',
    nextInside: 'Next: Inside vs Outside',
    s1Title: 'Inside (“in”) or Outside (“on”)?',
    worksWord: 'Works',
    insideBtn: 'Inside',
    outsideBtn: 'Outside',
    nextWorkWith: 'Next: “work with...”',
    completeBtn: 'Complete Unit 10',
  },
  u11: {
    tabs: ['11.1 Live Clock', '11.2 Day & Night', '11.3 Clock Quiz (4)'],
    speakTime: 'Speak time',
    hrBtn: '+1 hr',
    nextDayNight: 'Next: Times of Day',
    s1Title: 'Times of day',
    todLabels: {
      Midnight: { sub: '12:00 am' },
      '3 am': { sub: 'Early night' },
      Noon: { sub: '12:00 pm' },
      '3 pm': { sub: 'Afternoon' },
    },
    nextQuiz: 'Next: Clock Match Quiz',
    clockWord: 'CLOCK',
    scoreWord: 'SCORE',
    nextClock: 'Next Clock',
    completePrefix: 'Complete Unit 11',
  },
  u12: {
    tabs: ['12.1 Sky Phases (7)', '12.2 Routines (16)', '12.3 Sequence'],
    s0Title: 'Times of the day (Sky gradients)',
    skyLabels: {
      dawn: { note: 'First light' },
      morning: { note: '6 am – 12 pm' },
      noon: { note: '12 pm sun high' },
      afternoon: { note: '12 pm – 5 pm' },
      dusk: { note: 'Sunset glow' },
      evening: { note: '6 pm – 9 pm' },
      night: { note: 'Stars & sleep' },
    },
    nextRoutines: 'Next: 16 Daily Routines',
    parts: { All: 'All', Morning: 'Morning', Work: 'Work', Evening: 'Evening' },
    ukPrefix: 'UK:',
    nextSeq: 'Next: Order a Day',
    s2Title: 'Tap in order from morning to night',
    choose4Hint: 'Choose 4 steps below...',
    timelineOk: 'Clean daily timeline!',
    completeBtn: 'Complete Unit 12',
  },
  u13: {
    tabs: ['13.1 -s / -es Sound', '13.2 Fix Drill (4)', '13.3 Flowchart'],
    s0Title: 'Present simple: add -s / -es for he, she, it',
    soundNotes: [
      'Most verbs: add -s',
      'Voiced endings: -s sounds like z',
      'Ends in sh, ch, o, ss, x, z: add -es',
      'Extra syllable "-iz"',
    ],
    nextFix: 'Next: Fix 4 Sentences',
    s1Title: 'Choose the matching verb form',
    all4Ok: 'All 4 verb endings match!',
    nextFlow: 'Next: Routine Flowchart',
    completeBtn: 'Complete Unit 13',
  },
  u14: {
    tabs: ['14.1 Days & on/from', '14.2 Frequency Cards', '14.3 Check'],
    s0Title: 'Days of the week',
    wkndShort: 'Wknd',
    workShort: 'Work',
    weekendTag: 'WEEKEND (US: ON / UK: AT)',
    weekdayTag: 'WEEKDAY',
    nextFreq: 'Next: Frequency Cards',
    s1Title: 'How often does it happen?',
    nextCheck: 'Next: Preposition Check',
    allDoneOk: 'I work from Monday to Friday. (Chapter 2 complete!)',
    completeBtn: 'Complete Unit 14 (All of Ch. 2!)',
  },
};

const HI_CH02: Ch02Locale = {
  u09: {
    tabs: ['9.1 पेशे (12)', '9.2 बहुवचन नियम', '9.3 संकेत क्विज़ (4)'],
    jobs: {
      Doctor: { native: 'डॉक्टर / चिकित्सक', place: 'अस्पताल (Hospital)', clue: 'बीमार मरीज़ों का इलाज करता है' },
      Nurse: { native: 'नर्स / परिचारिका', place: 'अस्पताल (Hospital)', clue: 'मरीज़ों की रोज़ाना देखभाल करती है' },
      Chef: { native: 'मुख्य रसोइया (शेफ़)', place: 'रेस्तराँ (Restaurant)', clue: 'पेशेवर तरीक़े से भोजन पकाता है' },
      Pilot: { native: 'पायलट / विमान चालक', place: 'हवाई अड्डा (Airport)', clue: 'सुरक्षित हवाई जहाज़ उड़ाता है' },
      Teacher: { native: 'अध्यापक / शिक्षक', place: 'स्कूल (School)', clue: 'विद्यार्थियों को सीखने में मदद करता है' },
      Engineer: { native: 'इंजीनियर / अभियंता', place: 'दफ़्तर / साइट', clue: 'मशीनें, तंत्र और पुल डिज़ाइन करता है' },
      Scientist: { native: 'वैज्ञानिक', place: 'प्रयोगशाला (Lab)', clue: 'प्रयोगशाला में परीक्षण करता है' },
      Vet: { native: 'पशु चिकित्सक (वेट)', place: 'क्लिनिक (Clinic)', clue: 'बीमार जानवरों का इलाज करता है' },
      Farmer: { native: 'किसान / कृषक', place: 'खेत (Farm)', clue: 'फ़सल उगाता और पशु पालता है' },
      Artist: { native: 'कलाकार / चित्रकार', place: 'स्टूडियो (Studio)', clue: 'रंग भरता, चित्र बनाता और रचता है' },
      Mechanic: { native: 'मैकेनिक / मिस्त्री', place: 'गैराज (Garage)', clue: 'कारों और इंजनों की मरम्मत करता है' },
      'Police officer': { native: 'पुलिस अधिकारी', place: 'शहर (City)', clue: 'मोहल्लों की सुरक्षा करता है' },
    },
    nextPlurals: 'आगे: पेशों के बहुवचन',
    s1Title: 'अनियमित और दो-शब्द वाले बहुवचन',
    pluralNotes: [
      'ज़्यादातर पेशों में अंत में -s जोड़ें',
      '-s या -ss के बाद -es लगाएँ',
      '"-man" बदलकर "-men" हो जाता है',
      '"-woman" बदलकर "-women" बनता है',
      'दूसरे मुख्य शब्द को बहुवचन बनाएँ',
    ],
    nextQuiz: 'आगे: यह काम कौन करता है?',
    clueWord: 'संकेत',
    scoreWord: 'अंक',
    quizClues: [
      'बीमार जानवरों का इलाज कौन करता है?',
      'रेस्तराँ में खाना कौन पकाता है?',
      'प्रयोगशाला में परीक्षण कौन करता है?',
      'पुल और तंत्र कौन डिज़ाइन करता है?',
    ],
    answerPrefix: 'सही उत्तर:',
    nextClue: 'अगला संकेत',
    completePrefix: 'पाठ 09 पूरा करें',
  },
  u10: {
    tabs: ['10.1 a / an नियम', '10.2 अंदर / बाहर', '10.3 work with'],
    s0Title: '"a", "an", या बिना आर्टिकल का सही उपयोग',
    artNotes: [
      'व्यंजन आवाज़ से पहले "a" लगाएँ।',
      'स्वर आवाज़ (अ, आ, इ, ए, ओ) से पहले "an" लगाएँ।',
      'बहुवचन में "a / an" बिल्कुल हटा दें।',
    ],
    quickCheck: 'त्वरित जाँच: I am ___ actor.',
    noArticleOpt: 'कोई आर्टिकल नहीं',
    actorCorrect: 'बिल्कुल सही — "actor" स्वर ध्वनि से शुरू होता है।',
    nextInside: 'आगे: अंदर बनाम बाहर',
    s1Title: 'अंदर ("in") या बाहर ("on / in")?',
    worksWord: 'काम:',
    insideBtn: 'अंदर (In)',
    outsideBtn: 'बाहर (Out)',
    nextWorkWith: 'आगे: "work with..." वाक्य',
    workWithNative: {
      animals: 'जानवरों के साथ',
      children: 'बच्चों के साथ',
      patients: 'मरीज़ों के साथ',
      plants: 'पौधों के साथ',
      food: 'खाने के साथ',
      people: 'लोगों के साथ',
    },
    completeBtn: 'पाठ 10 पूरा करें',
  },
  u11: {
    tabs: ['11.1 लाइव घड़ी', '11.2 दिन व रात', '11.3 घड़ी क्विज़ (4)'],
    speakTime: 'समय सुनें',
    hrBtn: '+1 घंटा',
    nextDayNight: 'आगे: दिन के हिस्से',
    s1Title: 'दिन और रात के समय',
    todLabels: {
      Midnight: { native: 'आधी रात', sub: '12:00 am' },
      '3 am': { native: 'तड़के सुबह / रात 3', sub: 'भोर से पहले' },
      Noon: { native: 'दोपहर ठीक 12', sub: '12:00 pm' },
      '3 pm': { native: 'दोपहर 3 बजे', sub: 'दोपहर बाद' },
    },
    nextQuiz: 'आगे: घड़ी मिलान क्विज़',
    clockWord: 'घड़ी',
    scoreWord: 'अंक',
    nextClock: 'अगली घड़ी',
    completePrefix: 'पाठ 11 पूरा करें',
  },
  u12: {
    tabs: ['12.1 आकाश रंग (7)', '12.2 दिनचर्या (16)', '12.3 क्रम सजाएँ'],
    s0Title: 'दिन के पहर (आकाश के रंगों से)',
    skyLabels: {
      dawn: { native: 'भोर (पौ फटना)', note: 'पहली किरण' },
      morning: { native: 'सुबह', note: '6 am – 12 pm' },
      noon: { native: 'दोपहर (मध्याह्न)', note: '12 pm तेज़ धूप' },
      afternoon: { native: 'तीसरा पहर', note: '12 pm – 5 pm' },
      dusk: { native: 'गोधूलि / शाम', note: 'सूर्यास्त की लालिमा' },
      evening: { native: 'संध्या / शाम', note: '6 pm – 9 pm' },
      night: { native: 'रात', note: 'तारे और विश्राम' },
    },
    nextRoutines: 'आगे: 16 दैनिक कार्य',
    parts: { All: 'सभी', Morning: 'सुबह', Work: 'कामकाज', Evening: 'शाम' },
    routineNative: {
      'Wake up': 'नींद खुलना / जागना',
      'Get up': 'बिस्तर से उठना',
      'Take a shower': 'नहाना / शॉवर लेना',
      'Brush your teeth': 'दाँत ब्रश करना',
      'Get dressed': 'कपड़े पहनना',
      'Have breakfast': 'नाश्ता करना',
      'Go to work': 'काम पर जाना',
      'Start work': 'काम शुरू करना',
      'Have lunch': 'दोपहर का भोजन करना',
      'Finish work': 'काम ख़त्म करना',
      'Go home': 'घर जाना (बिना to)',
      'Cook dinner': 'रात का खाना पकाना',
      'Have dinner': 'रात का खाना खाना',
      'Do the dishes': 'बर्तन धोना',
      'Walk the dog': 'कुत्ते को टहलाना',
      'Go to bed': 'सोने जाना',
    },
    ukPrefix: 'ब्रिटिश रूप:',
    nextSeq: 'आगे: दिन का क्रम सजाएँ',
    s2Title: 'सुबह से रात के सही क्रम में दबाएँ',
    choose4Hint: 'नीचे दिए 4 कदम क्रम से चुनें...',
    timelineOk: 'बिल्कुल सही दैनिक समय क्रम!',
    completeBtn: 'पाठ 12 पूरा करें',
  },
  u13: {
    tabs: ['13.1 -s / -es ध्वनि', '13.2 सुधार अभ्यास (4)', '13.3 फ़्लोचार्ट'],
    s0Title: 'Present Simple: he, she, it के साथ -s / -es',
    soundNotes: [
      'ज़्यादातर क्रियाओं में -s ("स" ध्वनि)',
      'स्वर/नाद अंत के बाद -s की ध्वनि "ज़" (/z/)',
      'sh, ch, o, ss, x, z पर अंत -> -es',
      'अतिरिक्त शब्दांश "-इज़" (/iz/)',
    ],
    nextFix: 'आगे: 4 वाक्य सुधारें',
    s1Title: 'कर्ता के अनुसार सही क्रिया रूप चुनें',
    all4Ok: 'सभी चारों क्रिया अंत बिल्कुल सही हैं!',
    nextFlow: 'आगे: दिनचर्या फ़्लोचार्ट',
    completeBtn: 'पाठ 13 पूरा करें',
  },
  u14: {
    tabs: ['14.1 दिन व on/from', '14.2 आवृत्ति कार्ड', '14.3 जाँच'],
    s0Title: 'सप्ताह के सात दिन',
    daysNative: {
      Monday: 'सोमवार',
      Tuesday: 'मंगलवार',
      Wednesday: 'बुधवार',
      Thursday: 'गुरुवार',
      Friday: 'शुक्रवार',
      Saturday: 'शनिवार',
      Sunday: 'रविवार',
    },
    wkndShort: 'सप्ताहांत',
    workShort: 'कार्यदिन',
    weekendTag: 'सप्ताहांत (US: ON / UK: AT)',
    weekdayTag: 'सप्ताह का कार्यदिन',
    nextFreq: 'आगे: आवृत्ति कार्ड',
    s1Title: 'कोई काम कितनी बार होता है?',
    freqNative: {
      'once a week': 'सप्ताह में एक बार',
      'twice a week': 'सप्ताह में दो बार',
      'three times a week': 'सप्ताह में तीन बार',
      'every day': 'हर रोज़ (प्रतिदिन)',
    },
    nextCheck: 'आगे: प्रीपोज़िशन जाँच',
    allDoneOk: 'I work from Monday to Friday. (अध्याय 2 पूरा!)',
    completeBtn: 'पाठ 14 पूरा करें (अध्याय 2 समाप्त!)',
  },
};

const DE_CH02: Ch02Locale = {
  u09: {
    tabs: ['9.1 Berufe (12)', '9.2 Pluralformen', '9.3 Rätsel-Quiz (4)'],
    jobs: {
      Doctor: { native: 'Arzt / Ärztin', place: 'Krankenhaus', clue: 'Behandelt kranke Patienten' },
      Nurse: { native: 'Krankenpfleger/-in', place: 'Krankenhaus', clue: 'Pflegt Patienten täglich' },
      Chef: { native: 'Profikoch / Köchin', place: 'Restaurant', clue: 'Kocht Mahlzeiten professionell' },
      Pilot: { native: 'Pilot / Pilotin', place: 'Flughafen', clue: 'Fliegt Flugzeuge sicher' },
      Teacher: { native: 'Lehrer / Lehrerin', place: 'Schule', clue: 'Hilft Lernenden beim Verstehen' },
      Engineer: { native: 'Ingenieur / -in', place: 'Büro / Baustelle', clue: 'Entwirft Brücken & Systeme' },
      Scientist: { native: 'Wissenschaftler/-in', place: 'Labor', clue: 'Führt Experimente durch' },
      Vet: { native: 'Tierarzt / Tierärztin', place: 'Tierklinik', clue: 'Behandelt kranke Tiere' },
      Farmer: { native: 'Bauer / Landwirt', place: 'Bauernhof', clue: 'Baut Pflanzen an & hält Tiere' },
      Artist: { native: 'Künstler / Künstlerin', place: 'Atelier / Studio', clue: 'Malt, zeichnet und gestaltet' },
      Mechanic: { native: 'Mechaniker / -in', place: 'Werkstatt', clue: 'Repariert Autos & Motoren' },
      'Police officer': { native: 'Polizist / Polizistin', place: 'Stadt', clue: 'Schützt Wohnviertel' },
    },
    nextPlurals: 'Weiter: Berufsplurale',
    s1Title: 'Unregelmäßige & zusammengesetzte Plurale',
    pluralNotes: [
      'Bei den meisten Berufen -s anhängen',
      '-es nach -s / -ss anhängen',
      '"-man" wird zu "-men"',
      '"-woman" wird zu "-women"',
      'Das zweite Wort in den Plural setzen',
    ],
    nextQuiz: 'Weiter: Wer macht was?',
    clueWord: 'HINWEIS',
    scoreWord: 'PUNKTE',
    quizClues: [
      'Wer behandelt kranke Tiere?',
      'Wer kocht Speisen im Restaurant?',
      'Wer führt Versuche im Labor durch?',
      'Wer konstruiert Brücken und Systeme?',
    ],
    answerPrefix: 'Lösung:',
    nextClue: 'Nächster Hinweis',
    completePrefix: 'Lektion 09 abschließen',
  },
  u10: {
    tabs: ['10.1 a / an', '10.2 Drinnen/Draußen', '10.3 work with'],
    s0Title: '“a”, “an” oder keinen Artikel wählen',
    artNotes: [
      '"a" vor einem Konsonantenlaut verwenden.',
      '"an" vor einem Vokallaut (a, e, i, o, u) nutzen.',
      'Im Plural fällt "a / an" komplett weg.',
    ],
    quickCheck: 'Kurzer Check: I am ___ actor.',
    noArticleOpt: 'kein Artikel',
    actorCorrect: 'Richtig — "actor" beginnt mit einem Vokallaut.',
    nextInside: 'Weiter: Drinnen vs Draußen',
    s1Title: 'Drinnen (“in”) oder Draußen (“on”)?',
    worksWord: 'Arbeitet:',
    insideBtn: 'Drinnen',
    outsideBtn: 'Draußen',
    nextWorkWith: 'Weiter: “work with...”',
    workWithNative: {
      animals: 'mit Tieren',
      children: 'mit Kindern',
      patients: 'mit Patienten',
      plants: 'mit Pflanzen',
      food: 'mit Lebensmitteln',
      people: 'mit Menschen',
    },
    completeBtn: 'Lektion 10 abschließen',
  },
  u11: {
    tabs: ['11.1 Live-Uhr', '11.2 Tag & Nacht', '11.3 Uhrzeit-Quiz (4)'],
    speakTime: 'Uhrzeit anhören',
    hrBtn: '+1 Std',
    nextDayNight: 'Weiter: Tageszeiten',
    s1Title: 'Tageszeiten im Überblick',
    todLabels: {
      Midnight: { native: 'Mitternacht', sub: '00:00 Uhr' },
      '3 am': { native: '3 Uhr morgens', sub: 'Tiefe Nacht' },
      Noon: { native: 'Mittag', sub: '12:00 Uhr' },
      '3 pm': { native: '3 Uhr nachmittags', sub: 'Nachmittag' },
    },
    nextQuiz: 'Weiter: Uhrzeit-Quiz',
    clockWord: 'UHR',
    scoreWord: 'PUNKTE',
    nextClock: 'Nächste Uhr',
    completePrefix: 'Lektion 11 abschließen',
  },
  u12: {
    tabs: ['12.1 Himmel (7)', '12.2 Abläufe (16)', '12.3 Reihenfolge'],
    s0Title: 'Tageszeiten an Himmelsfarben erkennen',
    skyLabels: {
      dawn: { native: 'Morgendämmerung', note: 'Erstes Licht' },
      morning: { native: 'Morgen / Vormittag', note: '6:00 – 12:00 Uhr' },
      noon: { native: 'Mittag', note: '12:00 Sonnenhöhe' },
      afternoon: { native: 'Nachmittag', note: '12:00 – 17:00 Uhr' },
      dusk: { native: 'Abenddämmerung', note: 'Abendrot' },
      evening: { native: 'Abend', note: '18:00 – 21:00 Uhr' },
      night: { native: 'Nacht', note: 'Sterne & Schlaf' },
    },
    nextRoutines: 'Weiter: 16 Tagesabläufe',
    parts: { All: 'Alle', Morning: 'Morgens', Work: 'Arbeit', Evening: 'Abends' },
    routineNative: {
      'Wake up': 'aufwachen',
      'Get up': 'aufstehen',
      'Take a shower': 'duschen',
      'Brush your teeth': 'Zähne putzen',
      'Get dressed': 'sich anziehen',
      'Have breakfast': 'frühstücken',
      'Go to work': 'zur Arbeit gehen',
      'Start work': 'mit der Arbeit beginnen',
      'Have lunch': 'zu Mittag essen',
      'Finish work': 'Feierabend machen',
      'Go home': 'nach Hause gehen (ohne to)',
      'Cook dinner': 'Abendessen kochen',
      'Have dinner': 'zu Abend essen',
      'Do the dishes': 'Geschirr spülen',
      'Walk the dog': 'mit dem Hund Gassi gehen',
      'Go to bed': 'schlafen gehen',
    },
    ukPrefix: 'UK:',
    nextSeq: 'Weiter: Tag ordnen',
    s2Title: 'In der richtigen Reihenfolge antippen',
    choose4Hint: 'Wähle unten die 4 Schritte der Reihe nach...',
    timelineOk: 'Perfekter Tagesablauf!',
    completeBtn: 'Lektion 12 abschließen',
  },
  u13: {
    tabs: ['13.1 -s / -es Laut', '13.2 Übung (4)', '13.3 Flussdiagramm'],
    s0Title: 'Present Simple: -s / -es bei he, she, it',
    soundNotes: [
      'Meiste Verben: -s anhängen',
      'Stimmhafte Endungen: -s klingt wie weiches s (/z/)',
      'Nach sh, ch, o, ss, x, z: -es anhängen',
      'Zusätzliche Silbe "-is" (/iz/)',
    ],
    nextFix: 'Weiter: 4 Sätze korrigieren',
    s1Title: 'Wähle die passende Verbform',
    all4Ok: 'Alle 4 Verbendungen stimmen!',
    nextFlow: 'Weiter: Alltags-Flussdiagramm',
    completeBtn: 'Lektion 13 abschließen',
  },
  u14: {
    tabs: ['14.1 Tage & on/from', '14.2 Häufigkeit', '14.3 Check'],
    s0Title: 'Wochentage',
    daysNative: {
      Monday: 'Montag',
      Tuesday: 'Dienstag',
      Wednesday: 'Mittwoch',
      Thursday: 'Donnerstag',
      Friday: 'Freitag',
      Saturday: 'Samstag',
      Sunday: 'Sonntag',
    },
    wkndShort: 'WE',
    workShort: 'Arbeit',
    weekendTag: 'WOCHENENDE (US: ON / UK: AT)',
    weekdayTag: 'WOCHENTAG',
    nextFreq: 'Weiter: Häufigkeiten',
    s1Title: 'Wie oft passiert etwas?',
    freqNative: {
      'once a week': 'einmal pro Woche',
      'twice a week': 'zweimal pro Woche',
      'three times a week': 'dreimal pro Woche',
      'every day': 'jeden Tag',
    },
    nextCheck: 'Weiter: Präpositionen-Test',
    allDoneOk: 'I work from Monday to Friday. (Kapitel 2 geschafft!)',
    completeBtn: 'Lektion 14 abschließen (Kapitel 2 komplett!)',
  },
};

export const CH02_BUNDLES: Partial<Record<SourceLanguage, Ch02Locale>> = {
  en: EN_CH02,
  hi: HI_CH02,
  de: DE_CH02,
  zh: ZH_CH02,
  es: ES_CH02,
  ar: AR_CH02,
  fr: FR_CH02,
};

export function useCh02Locale(): Ch02Locale {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return EN_CH02;
  return CH02_BUNDLES[sourceLang] ?? EN_CH02;
}
