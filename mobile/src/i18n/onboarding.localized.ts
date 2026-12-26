import { useI18n } from './I18nContext';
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
  booksTitle: string;
  bookPreviews: OnboardingBookPreview[];
  goals: OnboardingGoalOption[];
  levelTitle: string;
  levelOptions: OnboardingLevelOption[];
  picTitle: string;
  gramTitle: string;
  chatTitle: string;
  chatSub: string;
  chatTopics: Array<{ key: 'Cafe' | 'Travel' | 'Work' | 'Daily'; label: string }>;
  identityTitle: string;
  namePlaceholder: string;
  privacyTitle: string;
  privacyPoints: Array<[string, string]>;
  startNowTitle: string;
  continueGoogle: string;
  orEmail: string;
  authTabSignup: string;
  authTabSignin: string;
  emailPlaceholder: string;
  passwordPlaceholder: string;
  googleNotReadyErr: string;
  googleOpeningStatus: string;
  emailPassValidationErr: string;
  defaultBio: string;
  defaultLearnerName: string;
}

export const EN_ONBOARDING: OnboardingLocale = {
  splashHeadline: 'Learn English.\nLevel Up Your World.',
  splashSub: 'Master real English with visual lessons, clear speech, and friendly daily practice.',
  startLearningBtn: 'Start Learning',
  alreadyAccountPrefix: 'Already have an account?',
  loginLinkText: 'Log in',
  booksTitle: '8 simple books inside.',
  bookPreviews: [
    { code: 'Book 1', desc: 'First words, hello & family.' },
    { code: 'Book 2', desc: 'Shopping, travel & daily life.' },
    { code: 'Book 3', desc: 'Stories, work & longer talks.' },
    { code: 'Book 4', desc: 'Fluent speaking & writing.' },
    { code: 'Words', desc: 'Topics with clear pictures.' },
    { code: 'Pictures', desc: 'Tap any picture to hear.' },
    { code: 'Phrases', desc: 'Real lines for cafes & trips.' },
    { code: 'Grammar', desc: 'Easy color word blocks.' },
  ],
  goals: [
    { goal: 1, title: '5 minutes a day', sub: '1 short lesson' },
    { goal: 3, title: '15 minutes a day', sub: '3 short lessons' },
    { goal: 5, title: '25 minutes a day', sub: '5 lessons' },
  ],
  levelTitle: 'How much English do you know?',
  levelOptions: [
    { lvl: 'A1', label: 'Brand New', desc: 'Hello, numbers & basics' },
    { lvl: 'A2', label: 'A Little', desc: 'Travel, food & past' },
    { lvl: 'B1', label: 'Can Talk', desc: 'Stories & everyday chat' },
    { lvl: 'C1', label: 'Fluent', desc: 'Work & deep topics' },
  ],
  picTitle: 'Tap the matching word.',
  gramTitle: 'Tap the missing word.',
  chatTitle: 'Chat with friends.',
  chatSub: 'Add real learners and practice simple messages together.',
  chatTopics: [
    { key: 'Cafe', label: 'Cafe' },
    { key: 'Travel', label: 'Travel' },
    { key: 'Work', label: 'Work' },
    { key: 'Daily', label: 'Daily' },
  ],
  identityTitle: 'Pick a photo and name.',
  namePlaceholder: 'Your name',
  privacyTitle: 'Free & private.',
  privacyPoints: [
    ['No ads', 'Clean screens without distractions.'],
    ['Hear every word', 'Tap speaker icons to listen anytime.'],
    ['Works everywhere', 'Fast even on slow internet.'],
  ],
  startNowTitle: 'Start now.',
  continueGoogle: 'Continue with Google',
  orEmail: 'OR EMAIL',
  authTabSignup: 'New Account',
  authTabSignin: 'Sign In',
  emailPlaceholder: 'Email',
  passwordPlaceholder: 'Password (6+ characters)',
  googleNotReadyErr: 'Google Sign-In is not set up yet. Use Email or Guest below.',
  googleOpeningStatus: 'Opening Google Sign-In...',
  emailPassValidationErr: 'Enter an email and password (6+ characters).',
  defaultBio: 'Learning English step by step.',
  defaultLearnerName: 'Learner',
};

export const HI_ONBOARDING: OnboardingLocale = {
  splashHeadline: 'अंग्रेज़ी सीखें।\nअपनी दुनिया आगे बढ़ाएँ।',
  splashSub: 'मज़ेदार चित्रों, साफ़ आवाज़ और रोज़ाना अभ्यास से सहज अंग्रेज़ी बोलना सीखें।',
  startLearningBtn: 'सीखना शुरू करें',
  alreadyAccountPrefix: 'पहले से अकाउंट है?',
  loginLinkText: 'लॉग इन करें',
  booksTitle: 'अंदर 8 आसान किताबें हैं।',
  bookPreviews: [
    { code: 'किताब 1', desc: 'शुरुआती शब्द, नमस्ते और परिवार।' },
    { code: 'किताब 2', desc: 'खरीदारी, यात्रा और रोज़मर्रा का जीवन।' },
    { code: 'किताब 3', desc: 'कहानियाँ, काम और लंबी बातचीत।' },
    { code: 'किताब 4', desc: 'सहज बोलचाल और लेखन।' },
    { code: 'शब्दकोश', desc: 'साफ़ तस्वीरों के साथ विषय।' },
    { code: 'चित्र', desc: 'सुनने के लिए किसी भी चित्र पर टैप करें।' },
    { code: 'वाक्यांश', desc: 'कैफ़े और सफ़र के असली वाक्य।' },
    { code: 'व्याकरण', desc: 'आसान रंगीन शब्द ब्लॉक।' },
  ],
  goals: [
    { goal: 1, title: 'रोज़ 5 मिनट', sub: '1 छोटा पाठ' },
    { goal: 3, title: 'रोज़ 15 मिनट', sub: '3 छोटे पाठ' },
    { goal: 5, title: 'रोज़ 25 मिनट', sub: '5 पाठ' },
  ],
  levelTitle: 'आप कितनी अंग्रेज़ी जानते हैं?',
  levelOptions: [
    { lvl: 'A1', label: 'बिल्कुल नया', desc: 'नमस्ते, संख्याएँ और मूल बातें' },
    { lvl: 'A2', label: 'थोड़ा-बहुत', desc: 'यात्रा, खाना और भूतकाल' },
    { lvl: 'B1', label: 'बोल सकते हैं', desc: 'कहानियाँ और रोज़ की बातचीत' },
    { lvl: 'C1', label: 'धाराप्रवाह', desc: 'कामकाज और गहरे विषय' },
  ],
  picTitle: 'सही अंग्रेज़ी शब्द चुनें।',
  gramTitle: 'खाली जगह का सही शब्द चुनें।',
  chatTitle: 'दोस्तों से चैट करें।',
  chatSub: 'असली सीखने वालों को जोड़ें और साथ में छोटे अंग्रेज़ी संदेश बोलें।',
  chatTopics: [
    { key: 'Cafe', label: 'कैफ़े' },
    { key: 'Travel', label: 'यात्रा' },
    { key: 'Work', label: 'काम' },
    { key: 'Daily', label: 'दैनिक' },
  ],
  identityTitle: 'अपना अवतार और नाम चुनें।',
  namePlaceholder: 'आपका नाम',
  privacyTitle: 'मुफ़्त और सुरक्षित।',
  privacyPoints: [
    ['कोई विज्ञापन नहीं', 'बिना ध्यान भटकाने वाली साफ़ स्क्रीन।'],
    ['हर शब्द सुनें', 'कभी भी सुनने के लिए स्पीकर दबाएँ।'],
    ['हर जगह चलता है', 'धीमे इंटरनेट पर भी तेज़ और सहज।'],
  ],
  startNowTitle: 'अभी शुरू करें।',
  continueGoogle: 'Google से आगे बढ़ें',
  orEmail: 'या ईमेल से',
  authTabSignup: 'नया अकाउंट',
  authTabSignin: 'साइन इन',
  emailPlaceholder: 'ईमेल',
  passwordPlaceholder: 'पासवर्ड (कम से कम 6 अक्षर)',
  googleNotReadyErr: 'Google साइन-इन अभी सेट नहीं है। नीचे ईमेल या गेस्ट चुनें।',
  googleOpeningStatus: 'Google साइन-इन खुल रहा है...',
  emailPassValidationErr: 'सही ईमेल और पासवर्ड (6+ अक्षर) डालें।',
  defaultBio: 'कदम-दर-कदम अंग्रेज़ी सीख रहे हैं।',
  defaultLearnerName: 'शिक्षार्थी',
};

export const DE_ONBOARDING: OnboardingLocale = {
  splashHeadline: 'Englisch lernen.\nEntdecke neue Welten.',
  splashSub: 'Lerne echtes Englisch mit visuellen Lektionen, klarer Aussprache und täglicher Übung.',
  startLearningBtn: 'Jetzt starten',
  alreadyAccountPrefix: 'Schon ein Konto?',
  loginLinkText: 'Anmelden',
  booksTitle: '8 klare Bücher erwarten dich.',
  bookPreviews: [
    { code: 'Buch 1', desc: 'Erste Wörter, Begrüßung & Familie.' },
    { code: 'Buch 2', desc: 'Einkauf, Reisen & Alltag.' },
    { code: 'Buch 3', desc: 'Geschichten, Beruf & längere Dialoge.' },
    { code: 'Buch 4', desc: 'Flüssig sprechen und schreiben.' },
    { code: 'Wörter', desc: 'Themen mit klaren Bildern.' },
    { code: 'Bilder', desc: 'Tippe auf jedes Bild zum Hören.' },
    { code: 'Sätze', desc: 'Echte Redewendungen für Café & Reise.' },
    { code: 'Grammatik', desc: 'Einfache farbige Satzbausteine.' },
  ],
  goals: [
    { goal: 1, title: '5 Minuten pro Tag', sub: '1 kurze Lektion' },
    { goal: 3, title: '15 Minuten pro Tag', sub: '3 kurze Lektionen' },
    { goal: 5, title: '25 Minuten pro Tag', sub: '5 Lektionen' },
  ],
  levelTitle: 'Wie viel Englisch sprichst du schon?',
  levelOptions: [
    { lvl: 'A1', label: 'Ganz neu', desc: 'Hallo, Zahlen & Grundlagen' },
    { lvl: 'A2', label: 'Ein wenig', desc: 'Reisen, Essen & Vergangenheit' },
    { lvl: 'B1', label: 'Unterhalten', desc: 'Geschichten & Alltagsgespräche' },
    { lvl: 'C1', label: 'Fließend', desc: 'Beruf & anspruchsvolle Themen' },
  ],
  picTitle: 'Tippe auf das passende Wort.',
  gramTitle: 'Tippe auf das fehlende Wort.',
  chatTitle: 'Mit Freunden chatten.',
  chatSub: 'Füge andere Lernende hinzu und übt gemeinsam kurze Nachrichten.',
  chatTopics: [
    { key: 'Cafe', label: 'Café' },
    { key: 'Travel', label: 'Reise' },
    { key: 'Work', label: 'Beruf' },
    { key: 'Daily', label: 'Alltag' },
  ],
  identityTitle: 'Wähle ein Bild und einen Namen.',
  namePlaceholder: 'Dein Name',
  privacyTitle: 'Kostenlos & privat.',
  privacyPoints: [
    ['Keine Werbung', 'Aufgeräumte Bildschirme ohne Ablenkung.'],
    ['Jedes Wort hören', 'Tippe jederzeit auf das Lautsprecher-Symbol.'],
    ['Läuft überall', 'Schnell auch bei schwachem Internet.'],
  ],
  startNowTitle: 'Jetzt starten.',
  continueGoogle: 'Mit Google fortfahren',
  orEmail: 'ODER PER E-MAIL',
  authTabSignup: 'Neues Konto',
  authTabSignin: 'Anmelden',
  emailPlaceholder: 'E-Mail-Adresse',
  passwordPlaceholder: 'Passwort (mind. 6 Zeichen)',
  googleNotReadyErr: 'Google-Anmeldung ist noch nicht eingerichtet. Nutze unten E-Mail oder Gast.',
  googleOpeningStatus: 'Google-Anmeldung wird geöffnet...',
  emailPassValidationErr: 'Gib eine E-Mail-Adresse und ein Passwort (mind. 6 Zeichen) ein.',
  defaultBio: 'Lernt Schritt für Schritt Englisch.',
  defaultLearnerName: 'Lernender',
};

const ONBOARDING_BUNDLES: Record<SourceLanguage, OnboardingLocale> = {
  en: EN_ONBOARDING,
  hi: HI_ONBOARDING,
  de: DE_ONBOARDING,
};

export function useOnboardingLocale(): OnboardingLocale {
  const { sourceLang } = useI18n();
  return ONBOARDING_BUNDLES[sourceLang] ?? EN_ONBOARDING;
}
