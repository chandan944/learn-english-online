import type { SourceLanguage } from '../types';
import { ZH_CAFE_LOCALE } from './cafe.zh';
import { ES_CAFE_LOCALE } from './cafe.es';
import { AR_CAFE_LOCALE } from './cafe.ar';
import { FR_CAFE_LOCALE } from './cafe.fr';

export interface CafeLocalePack {
  stepLabels: [string, string, string, string, string, string];
  roleTitle: string;
  youSpeakLabel: string;
  initialPromptNative: string;
  actionPrompts: {
    step0: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
  };
  greetCards: [
    { title: string; english: string },
    { title: string; english: string },
  ];
  drinks: Record<'coffee' | 'tea' | 'juice', { label: string; native: string }>;
  sizes: Record<'small' | 'medium' | 'large', { label: string; confirm: string }>;
  snacks: Record<'croissant' | 'muffin' | 'donut' | 'none', { label: string; native: string }>;
  dine: { here: string; togo: string };
  pay: {
    tapCard: string;
    payCash: string;
    totalLabel: string;
    handedLabel: string;
    changeLabel: string;
    needMoreLabel: string;
    clear: string;
    handCashBtn: string;
    addMoreBtn: string;
  };
  baristaGuides: {
    afterGreet: string;
    afterDrink: string;
    afterSize: string;
    afterSnack: string;
    done: string;
  };
  completeBanner: string;
  replayHeading: string;
  newSimBtn: string;
  shareChatBtn: string;
}

export const CAFE_LOCALES: Partial<Record<Exclude<SourceLanguage, 'en'>, CafeLocalePack>> = {
  hi: {
    stepLabels: ['नमस्ते', 'पेय', 'आकार', 'नाश्ता', 'भुगतान', 'पूरा'],
    roleTitle: 'माया · बरिस्ता',
    youSpeakLabel: 'आप बोलें (अंग्रेज़ी में)',
    initialPromptNative: 'शुरू करने के लिए काउंटर की घंटी दबाएँ या अभिवादन चुनें।',
    actionPrompts: {
      step0: 'कदम 1: काउंटर बेल दबाएँ या नमस्ते बोलें',
      step1: 'कदम 2: ऊपर मशीन या नीचे कार्ड से ड्रिंक डालें',
      step2: 'कदम 3: कप का आकार चुनें, फिर कन्फ़र्म करें',
      step3: 'कदम 4: बेकरी केस से पेस्ट्री चुनें (+$2)',
      step4: 'कदम 5: बैठकर या पैक चुनें, फिर कार्ड/नकद से भुगतान करें',
    },
    greetCards: [
      { title: 'घंटी बजाकर नमस्ते कहें', english: 'Hi Maya! Good morning!' },
      { title: 'ऑर्डर करने के लिए तैयार', english: 'Hello! I am ready to order, please.' },
    ],
    drinks: {
      coffee: { label: 'Hot Coffee', native: 'गरम कॉफ़ी' },
      tea: { label: 'Iced Tea', native: 'ठंडी आइस्ड टी' },
      juice: { label: 'Orange Juice', native: 'संतरे का जूस' },
    },
    sizes: {
      small: { label: 'Small · $3', confirm: 'कप छोटा रखें (Small)' },
      medium: { label: 'Medium · $4', confirm: 'मध्यम कप चुनें (Medium)' },
      large: { label: 'Large · $5', confirm: 'बड़ा कप चुनें (Large)' },
    },
    snacks: {
      croissant: { label: 'Croissant', native: 'बटर क्रॉसाँ' },
      muffin: { label: 'Muffin', native: 'ब्लूबेरी मफ़िन' },
      donut: { label: 'Donut', native: 'ग्लेज़्ड डोनट' },
      none: { label: 'No Snack', native: 'केवल ड्रिंक' },
    },
    dine: {
      here: 'यहीं बैठकर (For Here)',
      togo: 'पैक करवाएँ (To Go)',
    },
    pay: {
      tapCard: 'कार्ड टैप करें',
      payCash: 'नकद भुगतान (Cash)',
      totalLabel: 'कुल बिल',
      handedLabel: 'दिया गया नकद',
      changeLabel: 'वापसी छुट्टे',
      needMoreLabel: 'और चाहिए',
      clear: 'साफ़ करें',
      handCashBtn: 'नकद दें',
      addMoreBtn: 'कम से कम बिल जोड़ें',
    },
    baristaGuides: {
      afterGreet: 'बढ़िया! अब कॉफ़ी, चाय या जूस की मशीन दबाकर अपना पेय चुनें।',
      afterDrink: 'ताज़ा तैयार हो रहा है! अब छोटा (Small), मध्यम (Medium) या बड़ा (Large) कप चुनें।',
      afterSize: 'बढ़िया! अब बेकरी केस से कोई पेस्ट्री चुनें या "No Snack" दबाएँ।',
      afterSnack: 'अब चुनें कि यहीं खाना है या पैक कराना है, फिर कार्ड या नकद से भुगतान करें!',
      done: 'बहुत बढ़िया! आपने अंग्रेज़ी में पूरा कैफ़े ऑर्डर और भुगतान सफलतापूर्वक किया।',
    },
    completeBanner: 'सिमुलेशन पूरा! आपने सही अंग्रेज़ी में ऑर्डर और भुगतान किया (+50 XP)।',
    replayHeading: 'पूरी बातचीत सुनें (किसी भी लाइन पर टैप करें)',
    newSimBtn: 'नया सिमुलेशन',
    shareChatBtn: 'चैट में साझा करें',
  },
  de: {
    stepLabels: ['Gruß', 'Getränk', 'Größe', 'Gebäck', 'Zahlen', 'Fertig'],
    roleTitle: 'MAYA · BARISTA',
    youSpeakLabel: 'DU SPRICHST (ENGLISCH)',
    initialPromptNative: 'Klingel an der Theke antippen oder Begrüßung wählen.',
    actionPrompts: {
      step0: 'SCHRITT 1: THEKENKLINGEL TIPPEN ODER GRÜSSEN',
      step1: 'SCHRITT 2: GETRÄNK AN DER BAR EINSCHENKEN',
      step2: 'SCHRITT 3: BECHERGRÖSSE TESTEN & BESTÄTIGEN',
      step3: 'SCHRITT 4: GEBÄCK AUS DER VITRINE WÄHLEN (+$2)',
      step4: 'SCHRITT 5: HIER ODER ZUM MITNEHMEN · KARTE ODER BAR',
    },
    greetCards: [
      { title: 'Klingeln & freundlich grüßen', english: 'Hi Maya! Good morning!' },
      { title: 'Bereit zum Bestellen', english: 'Hello! I am ready to order, please.' },
    ],
    drinks: {
      coffee: { label: 'Hot Coffee', native: 'Heißer Kaffee' },
      tea: { label: 'Iced Tea', native: 'Eistee' },
      juice: { label: 'Orange Juice', native: 'Orangensaft' },
    },
    sizes: {
      small: { label: 'Small · $3', confirm: 'Klein bestätigen (Small)' },
      medium: { label: 'Medium · $4', confirm: 'Mittel bestätigen (Medium)' },
      large: { label: 'Large · $5', confirm: 'Groß bestätigen (Large)' },
    },
    snacks: {
      croissant: { label: 'Croissant', native: 'das Croissant' },
      muffin: { label: 'Muffin', native: 'der Blaubeermuffin' },
      donut: { label: 'Donut', native: 'der Donut' },
      none: { label: 'No Snack', native: 'Ohne Gebäck' },
    },
    dine: {
      here: 'Hier trinken (For Here)',
      togo: 'Zum Mitnehmen (To Go)',
    },
    pay: {
      tapCard: 'Karte auflegen',
      payCash: 'Bar bezahlen (Cash)',
      totalLabel: 'Gesamt',
      handedLabel: 'Gegeben',
      changeLabel: 'Rückgeld',
      needMoreLabel: 'Fehlt noch',
      clear: 'Zurücksetzen',
      handCashBtn: 'Bargeld geben',
      addMoreBtn: 'Mindestbetrag wählen',
    },
    baristaGuides: {
      afterGreet: 'Klasse! Tippe oben oder unten auf Kaffee, Eistee oder Orangensaft.',
      afterDrink: 'Wird frisch eingeschenkt! Wähle jetzt Small, Medium oder Large.',
      afterSize: 'Perfekt! Möchtest du noch ein Gebäck aus der Vitrine?',
      afterSnack: 'Wähle "For Here" oder "To Go" und bezahle mit Karte oder Bargeld.',
      done: 'Stark gemacht! Du hast erfolgreich auf Englisch im Café bestellt und bezahlt.',
    },
    completeBanner: 'Simulation abgeschlossen! Bestellung & Zahlung gemeistert (+50 XP).',
    replayHeading: 'DIALOG ANHÖREN (ZEILE ANTIPPEN)',
    newSimBtn: 'Neue Simulation',
    shareChatBtn: 'Im Chat teilen',
  },
  zh: ZH_CAFE_LOCALE,
  es: ES_CAFE_LOCALE,
  ar: AR_CAFE_LOCALE,
  fr: FR_CAFE_LOCALE,
};
