import { useI18n } from './I18nContext';
import type { SourceLanguage } from './types';

export interface ChatQuickStarter {
  id: 'hi' | 'well' | 'cafe' | 'hobby' | 'practice';
  label: string;
  text: string;
}

export interface SocialChatLocale {
  demoPeerName: string;
  demoPeerFocus: string;
  practiceTag: string;
  typingStatus: string;
  onlineStatus: string;
  chatFallbackTitle: string;
  listenBtn: string;
  hearTipBtn: string;
  coachTipPrefix: string;
  todayLabel: string;
  yesterdayLabel: string;
  monthsShort: [string, string, string, string, string, string, string, string, string, string, string, string];
  practicePhraseReady: string;
  sendBtn: string;
  editBtn: string;
  pickFriendToSend: string;
  emptyThreadTitleFmt: (name: string) => string;
  emptyThreadSub: string;
  searchPlaceholder: string;
  onlineReadyHeader: string;
  messagesHeaderFmt: (count: number) => string;
  noMatchingChats: string;
  noFriendChatsYet: string;
  tryAnotherFriend: string;
  browseFriendsHint: string;
  findFriendsBtn: string;
  addMoreFriendsText: string;
  youPrefix: string;
  tapSayHelloFmt: (handle: string) => string;
  composerPlaceholderFmt: (firstName: string) => string;
  quickStarters: ChatQuickStarter[];
}

export const EN_SOCIAL_CHAT: SocialChatLocale = {
  demoPeerName: 'Alex Morgan (Demo)',
  demoPeerFocus: 'Practice buddy · Replies right away',
  practiceTag: 'Practice',
  typingStatus: 'Typing...',
  onlineStatus: 'Online',
  chatFallbackTitle: 'Chat',
  listenBtn: 'Listen',
  hearTipBtn: 'Tip',
  coachTipPrefix: 'Coach tip:',
  todayLabel: 'Today',
  yesterdayLabel: 'Yesterday',
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  practicePhraseReady: 'PRACTICE PHRASE READY',
  sendBtn: 'Send',
  editBtn: 'Edit',
  pickFriendToSend: 'PICK A FRIEND TO SEND',
  emptyThreadTitleFmt: (name) => `Start chatting with ${name}`,
  emptyThreadSub: 'Say hello in English or tap a starter phrase below. Press Listen on any reply to hear it spoken clearly.',
  searchPlaceholder: 'Search chats...',
  onlineReadyHeader: 'ONLINE & READY',
  messagesHeaderFmt: (count) => `MESSAGES (${count})`,
  noMatchingChats: 'No matching chats',
  noFriendChatsYet: 'No friend chats yet',
  tryAnotherFriend: 'Try another friend name or handle.',
  browseFriendsHint: 'Browse learners in the Friends tab to start a 1-on-1 chat.',
  findFriendsBtn: 'Find Friends',
  addMoreFriendsText: 'Add more friends to practice English',
  youPrefix: 'You: ',
  tapSayHelloFmt: (handle) => `${handle} · Tap to say hello`,
  composerPlaceholderFmt: (firstName) => `Message ${firstName}...`,
  quickStarters: [
    { id: 'hi', label: 'Say Hi', text: 'Hi! How is your day going?' },
    { id: 'well', label: 'Doing well', text: 'I am doing great, thank you!' },
    { id: 'cafe', label: 'Cafe talk', text: 'I would like to practice ordering coffee.' },
    { id: 'hobby', label: 'Ask hobby', text: 'What hobbies do you enjoy on weekends?' },
    { id: 'practice', label: 'Practice?', text: 'Want to practice English together?' },
  ],
};

export const HI_SOCIAL_CHAT: SocialChatLocale = {
  demoPeerName: 'Alex Morgan (डेमो साथी)',
  demoPeerFocus: 'अभ्यास साथी · तुरंत जवाब देते हैं',
  practiceTag: 'अभ्यास',
  typingStatus: 'लिख रहे हैं...',
  onlineStatus: 'ऑनलाइन',
  chatFallbackTitle: 'चैट',
  listenBtn: 'सुनें',
  hearTipBtn: 'टिप सुनें',
  coachTipPrefix: 'अभ्यास टिप:',
  todayLabel: 'आज',
  yesterdayLabel: 'कल',
  monthsShort: ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
  practicePhraseReady: 'अभ्यास वाक्य तैयार है',
  sendBtn: 'भेजें',
  editBtn: 'संपादित करें',
  pickFriendToSend: 'भेजने के लिए मित्र चुनें',
  emptyThreadTitleFmt: (name) => `${name} के साथ बातचीत शुरू करें`,
  emptyThreadSub: 'अंग्रेज़ी में Hi लिखें या नीचे दिए तैयार वाक्यों को टैप करें। स्पष्ट उच्चारण सुनने के लिए "सुनें" दबाएँ।',
  searchPlaceholder: 'चैट खोजें...',
  onlineReadyHeader: 'ऑनलाइन और तैयार',
  messagesHeaderFmt: (count) => `संदेश (${count})`,
  noMatchingChats: 'कोई मेल खाती चैट नहीं मिली',
  noFriendChatsYet: 'अभी कोई मित्र चैट नहीं है',
  tryAnotherFriend: 'कोई दूसरा नाम या @हैंडल खोजें।',
  browseFriendsHint: '1-ऑन-1 चैट शुरू करने के लिए मित्र टैब में साथी जोड़ें।',
  findFriendsBtn: 'मित्र खोजें',
  addMoreFriendsText: 'अंग्रेज़ी अभ्यास के लिए और मित्र जोड़ें',
  youPrefix: 'आप: ',
  tapSayHelloFmt: (handle) => `${handle} · नमस्ते कहने के लिए टैप करें`,
  composerPlaceholderFmt: (firstName) => `${firstName} को संदेश लिखें...`,
  quickStarters: [
    { id: 'hi', label: 'Hi कहें', text: 'Hi! How is your day going?' },
    { id: 'well', label: 'मैं ठीक हूँ', text: 'I am doing great, thank you!' },
    { id: 'cafe', label: 'कैफ़े ऑर्डर', text: 'I would like to practice ordering coffee.' },
    { id: 'hobby', label: 'शौक़ पूछें', text: 'What hobbies do you enjoy on weekends?' },
    { id: 'practice', label: 'अभ्यास करें?', text: 'Want to practice English together?' },
  ],
};

export const DE_SOCIAL_CHAT: SocialChatLocale = {
  demoPeerName: 'Alex Morgan (Demo)',
  demoPeerFocus: 'Übungspartner · Antwortet sofort',
  practiceTag: 'Übung',
  typingStatus: 'Schreibt...',
  onlineStatus: 'Online',
  chatFallbackTitle: 'Chat',
  listenBtn: 'Anhören',
  hearTipBtn: 'Tipp',
  coachTipPrefix: 'Lerntipp:',
  todayLabel: 'Heute',
  yesterdayLabel: 'Gestern',
  monthsShort: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  practicePhraseReady: 'ÜBUNGSSATZ BEREIT',
  sendBtn: 'Senden',
  editBtn: 'Ändern',
  pickFriendToSend: 'FREUND ZUM SENDEN WÄHLEN',
  emptyThreadTitleFmt: (name) => `Chat mit ${name} starten`,
  emptyThreadSub: 'Sag auf Englisch Hallo oder tippe unten auf eine Vorlage. Mit „Anhören“ hörst du die Aussprache klar.',
  searchPlaceholder: 'Chats suchen...',
  onlineReadyHeader: 'ONLINE & BEREIT',
  messagesHeaderFmt: (count) => `NACHRICHTEN (${count})`,
  noMatchingChats: 'Keine passenden Chats',
  noFriendChatsYet: 'Noch keine Freundes-Chats',
  tryAnotherFriend: 'Versuche einen anderen Namen oder @Handle.',
  browseFriendsHint: 'Finde Lernpartner im Freunde-Tab für 1-zu-1-Chats.',
  findFriendsBtn: 'Freunde finden',
  addMoreFriendsText: 'Mehr Freunde zum Englischüben hinzufügen',
  youPrefix: 'Du: ',
  tapSayHelloFmt: (handle) => `${handle} · Tippen für Hallo`,
  composerPlaceholderFmt: (firstName) => `Nachricht an ${firstName}...`,
  quickStarters: [
    { id: 'hi', label: 'Hallo sagen', text: 'Hi! How is your day going?' },
    { id: 'well', label: 'Mir geht’s gut', text: 'I am doing great, thank you!' },
    { id: 'cafe', label: 'Café-Smalltalk', text: 'I would like to practice ordering coffee.' },
    { id: 'hobby', label: 'Hobby fragen', text: 'What hobbies do you enjoy on weekends?' },
    { id: 'practice', label: 'Zusammen üben?', text: 'Want to practice English together?' },
  ],
};

const SOCIAL_CHAT_BUNDLES: Record<SourceLanguage, SocialChatLocale> = {
  en: EN_SOCIAL_CHAT,
  hi: HI_SOCIAL_CHAT,
  de: DE_SOCIAL_CHAT,
};

export function resolveSocialChatLocale(lang: SourceLanguage): SocialChatLocale {
  return SOCIAL_CHAT_BUNDLES[lang] ?? EN_SOCIAL_CHAT;
}

export function useSocialChatLocale(): SocialChatLocale {
  const { sourceLang } = useI18n();
  return resolveSocialChatLocale(sourceLang);
}

const DEMO_COACHING_RULES: Array<{
  match: RegExp;
  hi: string;
  de: string;
}> = [
  {
    match: /demo chat friend/i,
    hi: 'जवाब देने के लिए नीचे "Hi कहें" टैप करें या अपना छोटा अंग्रेज़ी वाक्य लिखें!',
    de: 'Tippe unten auf „Hallo sagen“ oder schreibe selbst einen kurzen Satz auf Englisch!',
  },
  {
    match: /Nice to meet you/i,
    hi: '"Nice to meet you" (आपसे मिलकर खुशी हुई) और "How is your day going?" रोज़मर्रा की बातचीत के आसान अभिवादन हैं।',
    de: '„Nice to meet you“ und „How is your day going?“ sind freundliche englische Alltagsgrüße.',
  },
  {
    match: /glad to hear that/i,
    hi: 'उत्तर टिप: अंग्रेज़ी में "I am doing great" या "I am fine, thank you" दोनों विनम्र उत्तर हैं।',
    de: 'Antwort-Tipp: Mit „I am doing great, thanks“ oder „I am good“ antwortest du ganz natürlich.',
  },
  {
    match: /Sunny Cafe/i,
    hi: 'कैफ़े अंग्रेज़ी: कुछ माँगते समय "I want..." की जगह विनम्र "I would like..." ("मुझे चाहिए...") बोलें।',
    de: 'Café-Englisch: „I would like...“ (Ich hätte gern...) klingt deutlich höflicher als „I want...“.',
  },
  {
    match: /one thing you did this morning/i,
    hi: 'काल टिप: सुबह की बात भूतकाल (Past Simple) में बताएँ — जैसे "I drank tea" या "I walked outside".',
    de: 'Zeitform-Tipp: Erzähle vom Morgen im Simple Past — z. B. „I drank coffee“ oder „I woke up early“.',
  },
  {
    match: /family|pet/i,
    hi: 'परिवार टिप: रिश्तों या पालतू पशुओं के लिए "I have a dog / two sisters" बोलें (न कि "I am having")।',
    de: 'Familie-Tipp: Für Besitz oder Familie immer „I have...“ verwenden — nie die Verlaufsform „I am having“!',
  },
  {
    match: /sunny|weather|trip|travel/i,
    hi: 'मौसम टिप: मौसम हमेशा "It is..." से शुरू करें — जैसे "It is sunny" या "It is raining today".',
    de: 'Wetter-Tipp: Auf Englisch sagt man „It is sunny / cold“, wörtlich „Es ist sonnig“.',
  },
  {
    match: /reading|music|hobbies|weekends/i,
    hi: 'शौक़ टिप: "enjoy" के बाद क्रिया में हमेशा -ing जोड़ें — जैसे "I enjoy reading" या "I enjoy cooking".',
    de: 'Hobby-Tipp: Nach „enjoy“ steht im Englischen immer die -ing-Form („I enjoy reading“), kein „to“!',
  },
  {
    match: /You are welcome/i,
    hi: 'शिष्टता टिप: धन्यवाद के जवाब में "You are welcome" ("आपका स्वागत है") बोलना सबसे स्वाभाविक है।',
    de: 'Höflichkeits-Tipp: Auf „Thank you“ antwortet man klassisch mit „You are welcome!“ (Gern geschehen!).',
  },
  {
    match: /Great question!/i,
    hi: 'प्रश्न क्रम: सवाल पूछते समय सहायक क्रिया ("Do / Are / What") हमेशा कर्ता से पहले रखें।',
    de: 'Fragebau: Bei Fragen steht „do / does / is“ oder das Fragewort direkt vor dem Subjekt.',
  },
  {
    match: /favorite food or drink/i,
    hi: 'बातचीत आगे बढ़ाएँ: कहें "My favorite food is..." ("मेरा पसंदीदा खाना ... है")।',
    de: 'Satzstarter für dich: Antworte einfach mit „My favorite food/drink is...“.',
  },
  {
    match: /practicing English from today/i,
    hi: 'स्थान टिप: अपने देश या शहर का नाम बताने के लिए `from` लगाएँ — जैसे "I am writing from India".',
    de: 'Ortsangabe: Nutze „from“ für deine Herkunft oder deinen Ort — z. B. „I am in Germany“ / „from Berlin“.',
  },
  {
    match: /Try using "because"/i,
    hi: 'कारण जोड़ना: कारण बताने के लिए "because" ("क्योंकि") लगाकर दो छोटे वाक्य जोड़ें।',
    de: 'Satzbau-Tipp: Verbinde zwei Ideen mit „because“ — im Englischen bleibt die Wortstellung dabei SVO.',
  },
];

export function getDemoCoachingTip(
  messageBody: string,
  lang: SourceLanguage,
  showNativeHints: boolean
): string | null {
  if (lang === 'en' || !showNativeHints) return null;
  for (const rule of DEMO_COACHING_RULES) {
    if (rule.match.test(messageBody)) {
      return lang === 'hi' ? rule.hi : rule.de;
    }
  }
  return null;
}

export interface FriendsLocale {
  editBtn: string;
  updatingStatus: string;
  signedInStatus: string;
  guestStatus: string;
  signOutBtn: string;
  signInBtn: string;
  voiceSampleLine: string;
  statDays: string;
  statPoints: string;
  statLessons: string;
  statFriends: string;
  toggleOn: string;
  toggleOff: string;
  badgesHeading: string;
  badgeLabels: {
    first_step: string;
    chapter_ace: string;
    social_circle: string;
    chat_spark: string;
    vocab_collector: string;
    daily_habit: string;
  };
  topLearnersHeading: string;
  youTagFmt: (name: string) => string;
  requestsHeadingFmt: (count: number) => string;
  friendsHeadingFmt: (count: number) => string;
  noFriendsTitle: string;
  noFriendsSub: string;
  addFriendsHeadingFmt: (count: number) => string;
  searchPlaceholder: string;
  refreshBtn: string;
  noCloudLearners: string;
  signInToDiscover: string;
  requestedBadge: string;
  addBtn: string;
  viewWelcomeGuideBtn: string;
  editProfileTitle: string;
  displayNamePlaceholder: string;
  handlePlaceholder: string;
  shortBioPlaceholder: string;
  perDayFmt: (n: number) => string;
  saveProfileBtn: string;
  defaultLearnerFallback: string;
  cloudSyncFailed: string;
  unableSignIn: string;
  msgSavedOffline: string;
  topicFallback: string;
  bookFallback: string;
  appTitleFallback: string;
}

export const EN_FRIENDS: FriendsLocale = {
  editBtn: 'Edit',
  updatingStatus: 'Updating...',
  signedInStatus: 'Signed In',
  guestStatus: 'Guest',
  signOutBtn: 'Sign Out',
  signInBtn: 'Sign In',
  voiceSampleLine: 'Hi! Let us learn English together!',
  statDays: 'Days',
  statPoints: 'Points',
  statLessons: 'Lessons',
  statFriends: 'Friends',
  toggleOn: 'ON',
  toggleOff: 'OFF',
  badgesHeading: 'BADGES',
  badgeLabels: {
    first_step: 'First Unit',
    chapter_ace: '8+ Units',
    social_circle: 'Friends',
    chat_spark: '150+ XP',
    vocab_collector: '500+ XP',
    daily_habit: '3d Streak',
  },
  topLearnersHeading: 'TOP LEARNERS',
  youTagFmt: (name) => `${name} (You)`,
  requestsHeadingFmt: (count) => `REQUESTS (${count})`,
  friendsHeadingFmt: (count) => `FRIENDS (${count})`,
  noFriendsTitle: 'No friends connected yet',
  noFriendsSub: 'Add registered learners below or accept incoming requests to chat one-on-one.',
  addFriendsHeadingFmt: (count) => `ADD FRIENDS (${count})`,
  searchPlaceholder: 'Search learner name or @handle...',
  refreshBtn: 'Refresh',
  noCloudLearners: 'No other registered learners found yet. Share the app with a friend to connect!',
  signInToDiscover: 'Tap Sign In above to discover learners and send friend requests.',
  requestedBadge: 'Requested',
  addBtn: 'Add',
  viewWelcomeGuideBtn: 'View Welcome Guide',
  editProfileTitle: 'Edit Profile',
  displayNamePlaceholder: 'Display name',
  handlePlaceholder: '@handle',
  shortBioPlaceholder: 'Short bio',
  perDayFmt: (n) => `${n}/day`,
  saveProfileBtn: 'Save Profile',
  defaultLearnerFallback: 'Learner',
  cloudSyncFailed: 'Cloud sync failed.',
  unableSignIn: 'Unable to sign in.',
  msgSavedOffline: 'Message saved offline; tap refresh once connected.',
  topicFallback: 'Topic',
  bookFallback: 'Book',
  appTitleFallback: 'Learn English online',
};

export const HI_FRIENDS: FriendsLocale = {
  editBtn: 'संपादित करें',
  updatingStatus: 'अपडेट हो रहा है...',
  signedInStatus: 'साइन इन',
  guestStatus: 'गेस्ट',
  signOutBtn: 'साइन आउट',
  signInBtn: 'साइन इन',
  voiceSampleLine: 'Hi! Let us learn English together!',
  statDays: 'दिन',
  statPoints: 'अंक',
  statLessons: 'पाठ',
  statFriends: 'मित्र',
  toggleOn: 'चालू',
  toggleOff: 'बंद',
  badgesHeading: 'बैज और उपलब्धियाँ',
  badgeLabels: {
    first_step: 'पहला पाठ',
    chapter_ace: '8+ पाठ',
    social_circle: 'मित्र मंडली',
    chat_spark: '150+ XP',
    vocab_collector: '500+ XP',
    daily_habit: '3 दिन स्ट्रीक',
  },
  topLearnersHeading: 'शीर्ष शिक्षार्थी',
  youTagFmt: (name) => `${name} (आप)`,
  requestsHeadingFmt: (count) => `मित्र अनुरोध (${count})`,
  friendsHeadingFmt: (count) => `मित्र (${count})`,
  noFriendsTitle: 'अभी कोई मित्र नहीं जुड़ा है',
  noFriendsSub: '1-ऑन-1 बातचीत के लिए नीचे पंजीकृत साथी जोड़ें या आए हुए अनुरोध स्वीकार करें।',
  addFriendsHeadingFmt: (count) => `मित्र जोड़ें (${count})`,
  searchPlaceholder: 'नाम या @हैंडल से खोजें...',
  refreshBtn: 'रीफ़्रेश',
  noCloudLearners: 'अभी कोई अन्य शिक्षार्थी नहीं मिला। किसी मित्र के साथ ऐप साझा करें!',
  signInToDiscover: 'अन्य शिक्षार्थियों को खोजने और अनुरोध भेजने के लिए ऊपर साइन इन दबाएँ।',
  requestedBadge: 'अनुरोध भेजा गया',
  addBtn: 'जोड़ें',
  viewWelcomeGuideBtn: 'स्वागत मार्गदर्शिका देखें',
  editProfileTitle: 'प्रोफ़ाइल संपादित करें',
  displayNamePlaceholder: 'दिखने वाला नाम',
  handlePlaceholder: '@हैंडल',
  shortBioPlaceholder: 'छोटा परिचय',
  perDayFmt: (n) => `${n}/दिन`,
  saveProfileBtn: 'प्रोफ़ाइल सहेजें',
  defaultLearnerFallback: 'शिक्षार्थी',
  cloudSyncFailed: 'क्लाउड सिंक विफल रहा।',
  unableSignIn: 'साइन इन नहीं हो सका।',
  msgSavedOffline: 'संदेश ऑफ़लाइन सहेजा गया; जुड़ने पर रीफ़्रेश दबाएँ।',
  topicFallback: 'विषय',
  bookFallback: 'किताब',
  appTitleFallback: 'अंग्रेज़ी सीखें',
};

export const DE_FRIENDS: FriendsLocale = {
  editBtn: 'Ändern',
  updatingStatus: 'Aktualisiere...',
  signedInStatus: 'Angemeldet',
  guestStatus: 'Gast',
  signOutBtn: 'Abmelden',
  signInBtn: 'Anmelden',
  voiceSampleLine: 'Hi! Let us learn English together!',
  statDays: 'Tage',
  statPoints: 'Punkte',
  statLessons: 'Lektionen',
  statFriends: 'Freunde',
  toggleOn: 'AN',
  toggleOff: 'AUS',
  badgesHeading: 'ABZEICHEN',
  badgeLabels: {
    first_step: 'Erste Lektion',
    chapter_ace: '8+ Lektionen',
    social_circle: 'Freundeskreis',
    chat_spark: '150+ XP',
    vocab_collector: '500+ XP',
    daily_habit: '3-Tage-Serie',
  },
  topLearnersHeading: 'BESTENLISTE',
  youTagFmt: (name) => `${name} (Du)`,
  requestsHeadingFmt: (count) => `ANFRAGEN (${count})`,
  friendsHeadingFmt: (count) => `FREUNDE (${count})`,
  noFriendsTitle: 'Noch keine Freunde verbunden',
  noFriendsSub: 'Füge unten Lernende hinzu oder nimm Anfragen an, um im 1-zu-1-Chat zu üben.',
  addFriendsHeadingFmt: (count) => `FREUNDE FINDEN (${count})`,
  searchPlaceholder: 'Name oder @Handle suchen...',
  refreshBtn: 'Aktualisieren',
  noCloudLearners: 'Noch keine weiteren Lernenden gefunden. Teile die App gern mit Freunden!',
  signInToDiscover: 'Tippe oben auf Anmelden, um andere Lernende zu finden.',
  requestedBadge: 'Angefragt',
  addBtn: 'Hinzufügen',
  viewWelcomeGuideBtn: 'Einführung ansehen',
  editProfileTitle: 'Profil bearbeiten',
  displayNamePlaceholder: 'Anzeigename',
  handlePlaceholder: '@handle',
  shortBioPlaceholder: 'Kurze Beschreibung',
  perDayFmt: (n) => `${n}/Tag`,
  saveProfileBtn: 'Profil speichern',
  defaultLearnerFallback: 'Lernender',
  cloudSyncFailed: 'Cloud-Synchronisierung fehlgeschlagen.',
  unableSignIn: 'Anmeldung nicht möglich.',
  msgSavedOffline: 'Nachricht offline gespeichert; bei Verbindung aktualisieren.',
  topicFallback: 'Thema',
  bookFallback: 'Buch',
  appTitleFallback: 'Englisch lernen',
};

const FRIENDS_BUNDLES: Record<SourceLanguage, FriendsLocale> = {
  en: EN_FRIENDS,
  hi: HI_FRIENDS,
  de: DE_FRIENDS,
};

export function resolveFriendsLocale(lang: SourceLanguage): FriendsLocale {
  return FRIENDS_BUNDLES[lang] ?? EN_FRIENDS;
}

export function useFriendsLocale(): FriendsLocale {
  const { sourceLang } = useI18n();
  return resolveFriendsLocale(sourceLang);
}
