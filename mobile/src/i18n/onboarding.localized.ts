import { useI18n } from './I18nContext';
import { ZH_ONBOARDING } from './onboarding.zh';
import { ES_ONBOARDING } from './onboarding.es';
import { AR_ONBOARDING } from './onboarding.ar';
import { FR_ONBOARDING } from './onboarding.fr';
import type { SourceLanguage } from './types';

export interface OnboardingBookPreview {
  code: string;
  desc: string;
}

export interface OnboardingGoalOption {
  goal: 1 | 3 | 5;
  title: string;
  sub: string;
}

export interface OnboardingLevelOption {
  lvl: 'A1' | 'A2' | 'B1' | 'C1';
  label: string;
  desc: string;
}

export interface OnboardingLocale {
  splashHeadline: string;
  splashSub: string;
  startLearningBtn: string;
  alreadyAccountPrefix: string;
  loginLinkText: string;

  methodTitle: string;
  methodSub: string;
  methodDemoBtn: string;
  methodSteps: Array<[string, string]>;

  booksTitle: string;
  booksSub: string;
  bookPreviews: OnboardingBookPreview[];

  cafeTitle: string;
  cafeSub: string;
  cafeSampleBtn: string;
  cafeHighlights: string[];

  kidsVoiceTitle: string;
  kidsVoiceSub: string;
  kidsSampleBtn: string;
  kidsHighlights: Array<[string, string]>;

  goalSub: string;
  goals: OnboardingGoalOption[];
  levelTitle: string;
  levelSub: string;
  levelOptions: OnboardingLevelOption[];
  picTitle: string;
  picSub: string;
  gramTitle: string;
  gramSub: string;
  chatTitle: string;
  chatSub: string;
  chatTopics: Array<{ key: 'Cafe' | 'Travel' | 'Work' | 'Daily'; label: string }>;
  identityTitle: string;
  identitySub: string;
  namePlaceholder: string;
  privacyTitle: string;
  privacySub: string;
  privacyPoints: Array<[string, string]>;

  startNowTitle: string;
  authHeroTitle: string;
  authHeroSubSignup: string;
  authHeroSubSignin: string;
  continueGoogle: string;
  orEmail: string;
  authTabSignup: string;
  authTabSignin: string;
  fullNamePlaceholder: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  confirmPasswordPlaceholder: string;
  showPw: string;
  hidePw: string;
  pwStrengthLabels: [string, string, string, string];
  pwRuleLen: string;
  pwRuleLetter: string;
  pwRuleNumber: string;
  pwMatchOk: string;
  pwMatchErr: string;
  forgotPasswordBtn: string;
  resetSentPrefix: string;
  nameTooShortErr: string;
  emailInvalidErr: string;
  pwWeakErr: string;
  passwordMismatchErr: string;
  defaultBio: string;
  defaultLearnerName: string;
}

export const EN_ONBOARDING: OnboardingLocale = {
  splashHeadline: 'Learn English.\nLevel Up Your World.',
  splashSub: 'Master real English with visual lessons, natural speech, interactive games, and live partner chat.',
  startLearningBtn: 'Start Learning',
  alreadyAccountPrefix: 'Already have an account?',
  loginLinkText: 'Log in',

  methodTitle: 'How every lesson sticks.',
  methodSub: 'Four quick visual steps replace boring memorization.',
  methodDemoBtn: 'Hear Sample: "Good morning!"',
  methodSteps: [
    ['1. Picture first', 'Understand new words at a glance without translation overload.'],
    ['2. Natural voice', 'Listen at clear, calm speed with one tap anytime.'],
    ['3. Interactive snap', 'Play short puzzle and story rounds to lock patterns in.'],
  ],

  booksTitle: '8 complete picture books inside.',
  booksSub: 'Tap any volume to preview what is unlocked free.',
  bookPreviews: [
    { code: 'Book 1', desc: 'First words, greetings, family & 48 starter units.' },
    { code: 'Book 2', desc: 'Shopping, past tense, travel & everyday routines.' },
    { code: 'Book 3', desc: 'Intermediate B1 stories, work talks & timelines.' },
    { code: 'Book 4', desc: 'Advanced C1 idioms, diplomacy & fluent expression.' },
    { code: 'Vocabs', desc: '1,800+ illustrated words with US & UK speech.' },
    { code: 'Dictionary', desc: 'Tap-to-hear visual atlas organized by real life.' },
    { code: '1500 Talk', desc: 'Ready-to-use lines for cafes, airports & calls.' },
    { code: 'Grammar', desc: 'Visual color-coded word blocks across 120 patterns.' },
  ],

  cafeTitle: 'Practice real life & arcade games.',
  cafeSub: 'Order coffee at Sunny Cafe or play 16+ tactile mini-games.',
  cafeSampleBtn: 'Hear Cafe Line: "One iced coffee, please!"',
  cafeHighlights: [
    'Real counter simulation with card & cash pay',
    '16+ quick arcade puzzles, hunts & clock labs',
    'Instant XP rewards and clean path milestones',
  ],

  kidsVoiceTitle: 'Kids Studio & Natural HD Voice.',
  kidsVoiceSub: 'Friendly phonics & neural speech tuned for every age.',
  kidsSampleBtn: 'Play Natural Voice Sample',
  kidsHighlights: [
    ['15 Visual Kids Lessons', 'ABCs, phonics, numbers, animals, weather & stories.'],
    ['Zero Robotic Speech', 'Offline neural English voices with zero loading lag.'],
  ],

  goalSub: 'Pick a comfortable daily rhythm you can keep.',
  goals: [
    { goal: 1, title: '5 minutes a day', sub: '1 short lesson · Steady start' },
    { goal: 3, title: '15 minutes a day', sub: '3 short lessons · Recommended pace' },
    { goal: 5, title: '25 minutes a day', sub: '5 lessons · Rapid progress' },
  ],
  levelTitle: 'Where should you begin?',
  levelSub: 'Every chapter stays open—pick what feels right today.',
  levelOptions: [
    { lvl: 'A1', label: 'Brand New', desc: 'Hello, numbers & basics' },
    { lvl: 'A2', label: 'A Little', desc: 'Travel, food & past' },
    { lvl: 'B1', label: 'Can Talk', desc: 'Stories & everyday chat' },
    { lvl: 'C1', label: 'Fluent', desc: 'Work & deep topics' },
  ],
  picTitle: 'Try a visual puzzle.',
  picSub: 'Notice how fast pictures connect straight to English.',
  gramTitle: 'Snap the missing word.',
  gramSub: 'No dense rules—just color blocks that click into place.',
  chatTitle: 'Chat 1-on-1 with learners.',
  chatSub: 'Add real learners and practice English messages together live.',
  chatTopics: [
    { key: 'Cafe', label: 'Cafe' },
    { key: 'Travel', label: 'Travel' },
    { key: 'Work', label: 'Work' },
    { key: 'Daily', label: 'Daily' },
  ],
  identityTitle: 'Make your learner card.',
  identitySub: 'Pick an avatar and display name for friends and leaderboards.',
  namePlaceholder: 'Your full name or nickname',
  privacyTitle: 'Built clean, fast & ad-free.',
  privacySub: 'Designed to load instantly and respect your focus.',
  privacyPoints: [
    ['Zero ads or popups', 'Only calm, focused learning screens from start to finish.'],
    ['Local SQLite speed', 'Your chat history and lessons load offline in milliseconds.'],
    ['Optional cloud sync', 'Back up your streak and chat with friends anytime.'],
  ],

  startNowTitle: 'Save your progress.',
  authHeroTitle: 'Create your account',
  authHeroSubSignup: 'Sync streaks, friends & real-time chat safely.',
  authHeroSubSignin: 'Sign in with Google or your email & password.',
  continueGoogle: 'Continue with Google',
  orEmail: 'OR USE EMAIL',
  authTabSignup: 'Create Account',
  authTabSignin: 'Sign In',
  fullNamePlaceholder: 'Full name',
  emailPlaceholder: 'Email address',
  passwordPlaceholder: 'Password (8+ chars, letter & number)',
  confirmPasswordPlaceholder: 'Confirm password',
  showPw: 'Show',
  hidePw: 'Hide',
  pwStrengthLabels: ['Weak', 'Fair', 'Good', 'Strong'],
  pwRuleLen: '8+ chars',
  pwRuleLetter: 'Letter',
  pwRuleNumber: 'Number',
  pwMatchOk: 'Passwords match cleanly',
  pwMatchErr: 'Passwords do not match yet',
  forgotPasswordBtn: 'Forgot password?',
  resetSentPrefix: 'Reset link sent to',
  nameTooShortErr: 'Enter your name (at least 2 characters).',
  emailInvalidErr: 'Enter a valid email address.',
  pwWeakErr: 'Password must be 8+ characters and include both a letter and a number.',
  passwordMismatchErr: 'Confirm password does not match.',
  defaultBio: 'Learning English step by step.',
  defaultLearnerName: 'Learner',
};

export const HI_ONBOARDING: OnboardingLocale = {
  splashHeadline: 'अंग्रेज़ी सीखें।\nअपनी दुनिया आगे बढ़ाएँ।',
  splashSub: 'चित्रों, साफ़ आवाज़, मज़ेदार खेलों और लाइव चैट के साथ आसानी से अंग्रेज़ी बोलना सीखें।',
  startLearningBtn: 'सीखना शुरू करें',
  alreadyAccountPrefix: 'पहले से अकाउंट है?',
  loginLinkText: 'लॉग इन करें',

  methodTitle: 'हर पाठ आसानी से कैसे याद रहता है।',
  methodSub: 'रटने के बजाय 4 आसान विज़ुअल चरणों से सीखें।',
  methodDemoBtn: 'सुनें: "Good morning!"',
  methodSteps: [
    ['1. पहले तस्वीर देखें', 'बिना उलझन के एक नज़र में शब्द का मतलब समझें।'],
    ['2. साफ़ आवाज़ सुनें', 'किसी भी शब्द को शांत और स्पष्ट उच्चारण में सुनें।'],
    ['3. खेलकर पक्का करें', 'छोटे गेम और कहानियों से वाक्य बनाना सीखें।'],
  ],

  booksTitle: 'अंदर 8 पूरी चित्र-पुस्तकें हैं।',
  booksSub: 'किस किताब में क्या है, देखने के लिए किसी पर भी टैप करें।',
  bookPreviews: [
    { code: 'किताब 1', desc: 'शुरुआती शब्द, नमस्ते, परिवार और 48 यूनिट्स।' },
    { code: 'किताब 2', desc: 'खरीदारी, भूतकाल, यात्रा और रोज़ के काम।' },
    { code: 'किताब 3', desc: 'इंटरमीडिएट B1 कहानियाँ और बातचीत।' },
    { code: 'किताब 4', desc: 'एडवांस्ड C1 मुहावरे और सहज लेखन।' },
    { code: 'शब्दकोश', desc: 'US और UK आवाज़ के साथ 1,800+ चित्र शब्द।' },
    { code: 'डिक्शनरी', desc: 'रोज़मर्रा के जीवन की सचित्र गाइड।' },
    { code: '1500 वाक्य', desc: 'कैफ़े, सफ़र और फोन के तैयार वाक्य।' },
    { code: 'व्याकरण', desc: 'रंगीन ब्लॉक से आसान वाक्य रचना।' },
  ],

  cafeTitle: 'असली सिमुलेशन और 16+ गेम खेलें।',
  cafeSub: 'सनी कैफ़े में ऑर्डर करें या मज़ेदार पहेलियाँ खेलें।',
  cafeSampleBtn: 'कैफ़े वाक्य सुनें: "One iced coffee, please!"',
  cafeHighlights: [
    'कैफ़े काउंटर पर ड्रिंक, पेस्ट्री और कार्ड भुगतान अभ्यास',
    '16+ तेज़ गेम: बैलून पॉप, वर्ड हंट और घड़ी अभ्यास',
    'हर पाठ के बाद तुरंत XP और रास्ता अनलॉक',
  ],

  kidsVoiceTitle: 'किड्स स्टूडियो और नेचुरल HD आवाज़।',
  kidsVoiceSub: 'बच्चों के लिए ABC, फ़ोनिक्स और हर उम्र के लिए साफ़ आवाज़।',
  kidsSampleBtn: 'नेचुरल आवाज़ सुनकर देखें',
  kidsHighlights: [
    ['15 किड्स विज़ुअल पाठ', 'ABC, अक्षर ध्वनि, गिनती, जानवर, मौसम और कहानियाँ।'],
    ['बिना रोबोटिक आवाज़', 'धीमे इंटरनेट पर भी तुरंत चलने वाली साफ़ आवाज़।'],
  ],

  goalSub: 'रोज़ का आसान समय चुनें जिसे आप निभा सकें।',
  goals: [
    { goal: 1, title: 'रोज़ 5 मिनट', sub: '1 छोटा पाठ · शांत शुरुआत' },
    { goal: 3, title: 'रोज़ 15 मिनट', sub: '3 छोटे पाठ · सबसे अच्छा लक्ष्य' },
    { goal: 5, title: 'रोज़ 25 मिनट', sub: '5 पाठ · तेज़ प्रगति' },
  ],
  levelTitle: 'कहाँ से शुरू करना चाहते हैं?',
  levelSub: 'हर स्तर खुला है—अपने हिसाब से चुनें।',
  levelOptions: [
    { lvl: 'A1', label: 'बिल्कुल नया', desc: 'नमस्ते, संख्याएँ और मूल बातें' },
    { lvl: 'A2', label: 'थोड़ा-बहुत', desc: 'यात्रा, खाना और भूतकाल' },
    { lvl: 'B1', label: 'बोल सकते हैं', desc: 'कहानियाँ और रोज़ की बातचीत' },
    { lvl: 'C1', label: 'धाराप्रवाह', desc: 'कामकाज और गहरे विषय' },
  ],
  picTitle: 'एक चित्र पहेली आज़माएँ।',
  picSub: 'देखें कि तस्वीर से अंग्रेज़ी शब्द कितनी जल्दी याद होता है।',
  gramTitle: 'सही शब्द चुनकर वाक्य पूरा करें।',
  gramSub: 'भारी नियम नहीं—रंगीन ब्लॉक अपने आप जुड़ते हैं।',
  chatTitle: 'दोस्तों के साथ 1-ऑन-1 चैट करें।',
  chatSub: 'असली सीखने वालों को जोड़ें और साथ में अंग्रेज़ी बातचीत का अभ्यास करें।',
  chatTopics: [
    { key: 'Cafe', label: 'कैफ़े' },
    { key: 'Travel', label: 'यात्रा' },
    { key: 'Work', label: 'काम' },
    { key: 'Daily', label: 'दैनिक' },
  ],
  identityTitle: 'अपना लर्नर कार्ड बनाएँ।',
  identitySub: 'मित्रों और लीडरबोर्ड के लिए अवतार और नाम चुनें।',
  namePlaceholder: 'आपका पूरा नाम',
  privacyTitle: 'मुफ़्त, तेज़ और सुरक्षित।',
  privacySub: 'बिना विज्ञापन के सिर्फ़ पढ़ाई पर ध्यान।',
  privacyPoints: [
    ['कोई विज्ञापन नहीं', 'शुरू से अंत तक साफ़ और शांत स्क्रीन।'],
    ['ऑफ़लाइन SQLite रफ़्तार', 'चैट इतिहास और पाठ तुरंत खुलते हैं।'],
    ['क्लाउड बैकअप विकल्प', 'चाहें तो प्रगति और चैट दोस्तों के साथ सिंक करें।'],
  ],

  startNowTitle: 'अपनी प्रगति सुरक्षित करें।',
  authHeroTitle: 'नया अकाउंट बनाएँ',
  authHeroSubSignup: 'स्ट्रीक, मित्र और लाइव चैट सुरक्षित रखें।',
  authHeroSubSignin: 'Google या अपने ईमेल और पासवर्ड से साइन इन करें।',
  continueGoogle: 'Google से जारी रखें',
  orEmail: 'या ईमेल से करें',
  authTabSignup: 'नया अकाउंट',
  authTabSignin: 'साइन इन',
  fullNamePlaceholder: 'पूरा नाम',
  emailPlaceholder: 'ईमेल पता',
  passwordPlaceholder: 'पासवर्ड (8+ अक्षर, अक्षर और अंक)',
  confirmPasswordPlaceholder: 'पासवर्ड दोबारा लिखें',
  showPw: 'देखें',
  hidePw: 'छिपाएँ',
  pwStrengthLabels: ['कमज़ोर', 'सामान्य', 'अच्छा', 'मज़बूत'],
  pwRuleLen: '8+ अक्षर',
  pwRuleLetter: 'अक्षर (A-Z)',
  pwRuleNumber: 'अंक (0-9)',
  pwMatchOk: 'दोनों पासवर्ड मेल खाते हैं',
  pwMatchErr: 'दोनों पासवर्ड एक जैसे होने चाहिए',
  forgotPasswordBtn: 'पासवर्ड भूल गए?',
  resetSentPrefix: 'रीसेट लिंक भेजा गया:',
  nameTooShortErr: 'अपना नाम दर्ज करें (कम से कम 2 अक्षर)।',
  emailInvalidErr: 'कृपया सही ईमेल पता लिखें।',
  pwWeakErr: 'पासवर्ड कम से कम 8 अक्षर का हो और उसमें अक्षर व अंक दोनों शामिल हों।',
  passwordMismatchErr: 'कन्फ़र्म पासवर्ड मेल नहीं खाता।',
  defaultBio: 'कदम-दर-कदम अंग्रेज़ी सीख रहे हैं।',
  defaultLearnerName: 'शिक्षार्थी',
};

export const DE_ONBOARDING: OnboardingLocale = {
  splashHeadline: 'Englisch lernen.\nEntdecke neue Welten.',
  splashSub: 'Lerne echtes Englisch mit visuellen Lektionen, klarer Aussprache, Spielen und Live-Chat.',
  startLearningBtn: 'Jetzt starten',
  alreadyAccountPrefix: 'Schon ein Konto?',
  loginLinkText: 'Anmelden',

  methodTitle: 'So prägt sich jede Lektion ein.',
  methodSub: 'Vier klare visuelle Schritte statt trockener Vokabellisten.',
  methodDemoBtn: 'Beispiel anhören: „Good morning!“',
  methodSteps: [
    ['1. Bild zuerst', 'Neue Wörter sofort auf einen Blick erfassen.'],
    ['2. Natürliche Stimme', 'Jeden Ausdruck jederzeit in ruhigem Tempo anhören.'],
    ['3. Spielerisch festigen', 'Kurze Puzzle- und Story-Runden bauen Sicherheit auf.'],
  ],

  booksTitle: '8 komplette Bild-Bücher inklusive.',
  booksSub: 'Tippe auf einen Band für eine kurze Vorschau.',
  bookPreviews: [
    { code: 'Buch 1', desc: 'Erste Wörter, Grüße, Familie & 48 Start-Einheiten.' },
    { code: 'Buch 2', desc: 'Einkauf, Vergangenheit, Reisen & Alltag.' },
    { code: 'Buch 3', desc: 'B1-Geschichten, Beruf & längere Dialoge.' },
    { code: 'Buch 4', desc: 'C1-Redewendungen, Stil & sichere Diskussion.' },
    { code: 'Vokabeln', desc: '1.800+ illustrierte Wörter mit US- & UK-Audio.' },
    { code: 'Wörterbuch', desc: 'Alltagsnahes Bild-Lexikon nach Themen geordnet.' },
    { code: '1500 Sätze', desc: 'Direkt nutzbare Dialoge für Café, Reise & Job.' },
    { code: 'Grammatik', desc: 'Farbige Satzbausteine für 120 Kernmuster.' },
  ],

  cafeTitle: 'Alltagssimulation & 16+ Spiele.',
  cafeSub: 'Bestelle Kaffee im Sunny Café oder trainiere mit Mini-Games.',
  cafeSampleBtn: 'Café-Satz hören: „One iced coffee, please!“',
  cafeHighlights: [
    'Echte Theken-Simulation inklusive Karte & Bargeld',
    '16+ flotte Wortspiele, Bilder-Suche & Uhrzeit-Lab',
    'Direkte XP-Belohnungen auf deinem Lernpfad',
  ],

  kidsVoiceTitle: 'Kinderbereich & klare HD-Stimme.',
  kidsVoiceSub: 'Spielerisches Phonics für Kinder und natürliche Sprachausgabe.',
  kidsSampleBtn: 'Stimmprobe anhören',
  kidsHighlights: [
    ['15 visuelle Kinderlektionen', 'ABC, Laute, Zahlen, Tiere, Wetter & kurze Geschichten.'],
    ['Keine Roboterstimme', 'Schnelle, natürliche Offline-Aussprache ohne Wartezeit.'],
  ],

  goalSub: 'Wähle ein Tempo, das zu deinem Alltag passt.',
  goals: [
    { goal: 1, title: '5 Minuten pro Tag', sub: '1 kurze Lektion · Locker starten' },
    { goal: 3, title: '15 Minuten pro Tag', sub: '3 kurze Lektionen · Empfohlen' },
    { goal: 5, title: '25 Minuten pro Tag', sub: '5 Lektionen · Schneller Fortschritt' },
  ],
  levelTitle: 'Wo möchtest du einsteigen?',
  levelSub: 'Alle Stufen bleiben offen—wähle deinen heutigen Startpunkt.',
  levelOptions: [
    { lvl: 'A1', label: 'Ganz neu', desc: 'Hallo, Zahlen & Grundlagen' },
    { lvl: 'A2', label: 'Ein wenig', desc: 'Reisen, Essen & Vergangenheit' },
    { lvl: 'B1', label: 'Unterhalten', desc: 'Geschichten & Alltagsgespräche' },
    { lvl: 'C1', label: 'Fließend', desc: 'Beruf & anspruchsvolle Themen' },
  ],
  picTitle: 'Probiere ein Bilder-Rätsel.',
  picSub: 'Sieh, wie direkt sich Bilder mit englischen Begriffen verknüpfen.',
  gramTitle: 'Ergänze das fehlende Wort.',
  gramSub: 'Keine trockene Theorie—farbige Blöcke rasten intuitiv ein.',
  chatTitle: '1-zu-1-Chat mit Lernpartnern.',
  chatSub: 'Verbinde dich mit anderen Lernenden und übt direkt auf Englisch.',
  chatTopics: [
    { key: 'Cafe', label: 'Café' },
    { key: 'Travel', label: 'Reise' },
    { key: 'Work', label: 'Beruf' },
    { key: 'Daily', label: 'Alltag' },
  ],
  identityTitle: 'Gestalte deine Lernkarte.',
  identitySub: 'Wähle Avatar und Namen für Freunde und Bestenliste.',
  namePlaceholder: 'Dein Name',
  privacyTitle: 'Klar, schnell & werbefrei.',
  privacySub: 'Voller Fokus aufs Lernen statt auf Ablenkungen.',
  privacyPoints: [
    ['Keine Werbung', 'Aufgeräumte Oberfläche vom ersten Schritt an.'],
    ['Schnelles lokales SQLite', 'Lektionen und Chatverlauf laden sofort offline.'],
    ['Optionales Cloud-Backup', 'Sichere Streak und Chats jederzeit zwischen Geräten.'],
  ],

  startNowTitle: 'Fortschritt sichern.',
  authHeroTitle: 'Konto erstellen',
  authHeroSubSignup: 'Streak, Freunde & Live-Chat dauerhaft speichern.',
  authHeroSubSignin: 'Melde dich mit Google oder E-Mail & Passwort an.',
  continueGoogle: 'Mit Google fortfahren',
  orEmail: 'ODER PER E-MAIL',
  authTabSignup: 'Neues Konto',
  authTabSignin: 'Anmelden',
  fullNamePlaceholder: 'Vollständiger Name',
  emailPlaceholder: 'E-Mail-Adresse',
  passwordPlaceholder: 'Passwort (8+ Zeichen, Buchstabe & Zahl)',
  confirmPasswordPlaceholder: 'Passwort bestätigen',
  showPw: 'Anzeigen',
  hidePw: 'Verbergen',
  pwStrengthLabels: ['Schwach', 'Mittel', 'Gut', 'Stark'],
  pwRuleLen: '8+ Zeichen',
  pwRuleLetter: 'Buchstabe',
  pwRuleNumber: 'Zahl',
  pwMatchOk: 'Passwörter stimmen überein',
  pwMatchErr: 'Passwörter stimmen noch nicht überein',
  forgotPasswordBtn: 'Passwort vergessen?',
  resetSentPrefix: 'Link gesendet an',
  nameTooShortErr: 'Bitte gib deinen Namen ein (mind. 2 Zeichen).',
  emailInvalidErr: 'Bitte gib eine gültige E-Mail-Adresse ein.',
  pwWeakErr: 'Das Passwort braucht mind. 8 Zeichen sowie Buchstabe und Zahl.',
  passwordMismatchErr: 'Die Passwörter stimmen nicht überein.',
  defaultBio: 'Lernt Schritt für Schritt Englisch.',
  defaultLearnerName: 'Lernender',
};

export const ONBOARDING_BUNDLES: Partial<Record<SourceLanguage, OnboardingLocale>> = {
  en: EN_ONBOARDING,
  hi: HI_ONBOARDING,
  de: DE_ONBOARDING,
  zh: ZH_ONBOARDING,
  es: ES_ONBOARDING,
  ar: AR_ONBOARDING,
  fr: FR_ONBOARDING,
};

export function useOnboardingLocale(): OnboardingLocale {
  const { sourceLang } = useI18n();
  return ONBOARDING_BUNDLES[sourceLang] ?? EN_ONBOARDING;
}
