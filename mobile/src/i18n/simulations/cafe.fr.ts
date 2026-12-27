import type { CafeLocalePack } from './cafe.localized';

export const FR_CAFE_LOCALE: CafeLocalePack = {
  stepLabels: ['Accueil', 'Boisson', 'Taille', 'Dessert', 'Paiement', 'Terminé'],
  roleTitle: 'Maya · Barista',
  youSpeakLabel: 'Vous dites (en anglais)',
  initialPromptNative: 'Touchez la sonnette du comptoir ou choisissez une salutation pour commander.',
  actionPrompts: {
    step0: 'Étape 1 : Touchez la sonnette du café ou saluez Maya',
    step1: 'Étape 2 : Touchez la machine ou une carte pour commander votre boisson',
    step2: 'Étape 3 : Choisissez la taille puis confirmez',
    step3: 'Étape 4 : Choisissez une douceur en vitrine (+$2) ou passez',
    step4: 'Étape 5 : Sur place ou à emporter, puis payez par carte ou en espèces',
  },
  greetCards: [
    { title: 'Sonner et saluer Maya', english: 'Hi Maya! Good morning!' },
    { title: 'Prêt à commander poliment', english: 'Hello! I am ready to order, please.' },
  ],
  drinks: {
    coffee: { label: 'Hot Coffee', native: 'Café chaud' },
    tea: { label: 'Iced Tea', native: 'Thé glacé' },
    juice: { label: 'Orange Juice', native: 'Jus d’orange' },
  },
  sizes: {
    small: { label: 'Small · $3', confirm: 'Choisir le format Small' },
    medium: { label: 'Medium · $4', confirm: 'Choisir le format Medium' },
    large: { label: 'Large · $5', confirm: 'Choisir le format Large' },
  },
  snacks: {
    croissant: { label: 'Croissant', native: 'Croissant au beurre' },
    muffin: { label: 'Muffin', native: 'Muffin aux myrtilles' },
    donut: { label: 'Donut', native: 'Beignet glacé (Donut)' },
    none: { label: 'No Snack', native: 'Boisson seule' },
  },
  dine: {
    here: 'Sur place (For Here)',
    togo: 'À emporter (To Go)',
  },
  pay: {
    tapCard: 'Payer par carte',
    payCash: 'Payer en espèces (Cash)',
    totalLabel: 'Total',
    handedLabel: 'Donné',
    changeLabel: 'Monnaie',
    needMoreLabel: 'Reste dû',
    clear: 'Effacer',
    handCashBtn: 'Donner les espèces',
    addMoreBtn: 'Ajouter le montant',
  },
  baristaGuides: {
    afterGreet: 'Super ! Touchez maintenant Hot Coffee, Iced Tea ou Orange Juice.',
    afterDrink: 'Parfait ! Choisissez votre format : Small, Medium ou Large.',
    afterSize: 'Très bien ! Une pâtisserie de la vitrine pour accompagner ?',
    afterSnack: 'Choisissez « Sur place » ou « À emporter », puis réglez.',
    done: 'Bravo ! Vous avez commandé et réglé votre café avec aisance en anglais.',
  },
  completeBanner: 'Simulation réussie ! Commande et paiement bouclés en anglais (+50 XP).',
  replayHeading: 'Réécouter le dialogue (touchez une réplique)',
  newSimBtn: 'Nouvelle partie',
  shareChatBtn: 'Partager en chat',
};
