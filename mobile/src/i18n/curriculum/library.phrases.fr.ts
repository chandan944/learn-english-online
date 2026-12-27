import type {
  LocalizedIdiomGloss,
  LocalizedPhraseGloss,
  PhrasesStudioLocale,
} from './library.phrases';

export const FR_PHRASES_UI: PhrasesStudioLocale = {
  polite: 'Poli (Polite)',
  casual: 'Familier (Casual)',
  allCountFmt: (count) => `Tout (${count})`,
  scenarios: {
    Cafe: 'Café',
    Travel: 'Voyage',
    Shopping: 'Achats',
    Clinic: 'Santé / Clinique',
    Directions: 'Itinéraire',
    Work: 'Bureau',
    Weekend: 'Week-end',
    Opinions: 'Avis',
    Idioms: 'Expressions',
  },
  idiomsHeadingFmt: (count) => `Idiomes du quotidien et du travail (${count} astuces visuelles)`,
  fixPrefix: 'À dire :',
  directionsMapTitle: 'Plan de rues interactif',
  routes: {
    straight: 'Tout droit',
    left: 'Tournez à gauche',
    right: 'Tournez à droite',
    second_right: '2e à droite',
  },
  routeHints: {
    straight: 'Continuez tout droit après le café (US : straight ahead / UK : straight on).',
    left: 'Dépassez le café du coin et prenez la première rue à gauche.',
    right: 'Tournez à droite juste au carrefour près de la banque.',
    second_right: 'Laissez la première petite rue et prenez la deuxième à droite.',
  },
  scenarioEyebrowFmt: (scenarioLabel) => `${scenarioLabel} · Situation réelle`,
  speakBtn: 'Écouter',
  sendToFriendBtn: 'Envoyer à un ami',
};

export const FR_PHRASES_MAP: Record<string, LocalizedPhraseGloss> = {
  p1: {
    casual: 'Je peux prendre un latte glacé et un croissant, s’il te plaît ?',
    polite: 'Excusez-moi, pourrais-je avoir un latte glacé et un croissant, s’il vous plaît ?',
    note: 'Formules naturelles « Could I have... » et « Can I get... » pour commander au comptoir.',
  },
  p2: {
    casual: 'Gardez la monnaie, merci !',
    polite: 'Pourriez-vous nous apporter l’addition quand vous aurez un moment ?',
    note: 'Addition au restaurant : check aux États-Unis, bill au Royaume-Uni.',
  },
  p3: {
    casual: 'Quelle est la porte d’embarquement pour le vol vers Londres ?',
    polite: 'Excusez-moi, pourriez-vous m’indiquer la récupération des bagages ?',
    note: 'Phrases clés à la porte d’embarquement et aux tapis à bagages (baggage claim).',
  },
  p4: {
    casual: 'Avez-vous cette veste en taille moyenne (M) ?',
    polite: 'Serait-il possible d’essayer ces baskets une pointure en dessous ?',
    note: '« Does it come in... » sert à demander d’autres tailles ou coloris.',
  },
  p5: {
    casual: 'J’ai mal à la gorge depuis mardi.',
    polite: 'J’ai un léger mal de tête et un peu de fièvre.',
    note: 'Avec « since Tuesday », l’anglais impose le Present Perfect (« I’ve had »), pas le présent simple.',
  },
  p6: {
    casual: 'Continue tout droit après la banque puis tourne à gauche.',
    polite: 'Excusez-moi, y a-t-il une pharmacie accessible à pied par ici ?',
    note: 'S’appuyer sur des repères visuels rend votre itinéraire aussitôt clair.',
  },
  p7: {
    casual: 'Je partage mon écran pour que vous puissiez voir le brouillon.',
    polite: 'Pourrions-nous décaler l’appel de jeudi à vendredi matin ?',
    note: 'Indispensable en visioconférence et pour ajuster un agenda.',
  },
  p8: {
    casual: 'Honnêtement, je suis tout à fait d’accord avec toi.',
    polite: 'Je comprends bien ton point de vue, même si je le vois un peu différemment.',
    note: 'Valider d’abord son interlocuteur adoucit élégamment un désaccord pro.',
  },
  p9: {
    casual: 'Avez-vous du lait d’avoine pour le café ?',
    polite: 'Puis-je prendre un muffin aux myrtilles à emporter, s’il vous plaît ?',
    note: 'À emporter : takeaway au Royaume-Uni ; to go aux États-Unis.',
  },
  p10: {
    casual: 'Où puis-je trouver un taxi pour le centre-ville ?',
    polite: 'Pourriez-vous vérifier si mon siège hublot est bien confirmé ?',
    note: 'Vérification rapide aux comptoirs de gare ou d’aéroport.',
  },
  p11: {
    casual: 'Ce sac en cuir est-il soldé aujourd’hui ?',
    polite: 'Puis-je le retourner avec le ticket si la taille ne convient pas ?',
    note: 'Piège de prononciation sur receipt (ticket de caisse) : le p est muet (« ri-SÎT ») !',
  },
  p12: {
    casual: 'Mon genou a commencé à me faire mal juste après mon footing.',
    polite: 'Dois-je prendre ces comprimés avant ou après les repas ?',
    note: 'Question clé en consultation et pharmacie sur la prise d’un traitement.',
  },
  p13: {
    casual: 'C’est juste en face du bureau de poste.',
    polite: 'Qu’est-ce qui est le plus rapide d’ici : à pied ou en métro ?',
    note: '« Opposite the post office » s’emploie directement sans « of » après opposite.',
  },
  p14: {
    casual: 'Faisons un point rapide après la présentation pour se caler.',
    polite: 'Pourriez-vous ajouter nos chiffres du T4 à l’ordre du jour ?',
    note: '« Touch base » signifie reprendre rapidement contact pour suivre un dossier (faux ami : agenda -> schedule / minutes ; ordre du jour = agenda !).',
  },
  p15: {
    casual: 'Ça te dit une rando ce samedi ?',
    polite: 'Seriez-vous libre pour déjeuner au café du bord de mer cette semaine ?',
    note: 'Nuances de registre entre invitation amicale et proposition formelle.',
  },
  p16: {
    casual: 'Ce soir, je préfère rester tranquille à la maison.',
    polite: 'Ça a l’air parfait — fixons donc cela à dimanche après-midi.',
    note: 'Décliner poliment une sortie ou confirmer un horaire.',
  },
  p17: {
    casual: 'Cette explication est tout à fait logique pour moi !',
    polite: 'À mon avis, pratiquer à voix haute chaque jour est ce qui marche le mieux.',
    note: '« Makes total sense » est la formule reine pour dire « c’est très clair / logique ».',
  },
  p18: {
    casual: 'Désolé du retard : mon vol a eu une heure de retard.',
    polite: 'Dois-je présenter mon passeport pour embarquer sur ce ferry ?',
    note: 'On dit « My flight was delayed » (au passif), bien plus naturel que had a delay.',
  },
  p19: {
    casual: 'Bouclons pour aujourd’hui en notant les prochaines actions.',
    polite: 'En résumé, toute l’équipe approuve la proposition actuelle.',
    note: 'Conclusions nettes de réunion avec actions concrètes.',
  },
  p20: {
    casual: 'Acceptez-vous le paiement sans contact par carte ou téléphone ?',
    polite: 'Pourriez-vous faire un paquet cadeau pour ce coffret en bois, s’il vous plaît ?',
    note: 'Utile en caisse (contactless payment) et pour demander un emballage cadeau.',
  },
  p21: {
    casual: 'Passez la banque et prenez la deuxième rue à droite.',
    polite: 'Excusez-moi, y a-t-il un chemin piéton vers la gare ?',
    note: 'Trottoir : pavement/footpath au Royaume-Uni ; sidewalk aux États-Unis.',
  },
  p22: {
    casual: 'Tourne à gauche juste après l’hôtel de ville.',
    polite: 'Pourriez-vous me montrer ce pont sur la carte ?',
    note: 'Demander à quelqu’un de pointer un repère directement sur un plan.',
  },
  p23: {
    casual: 'A-t-on changé notre porte d’embarquement sur les écrans ?',
    polite: 'De quel quai part le train express ?',
    note: 'Quai de gare : platform (UK) et souvent track (US).',
  },
  p24: {
    casual: 'Puis-je laisser mes valises à l’accueil avant l’heure d’arrivée ?',
    polite: 'J’aimerais prolonger mon séjour d’une nuit supplémentaire.',
    note: 'Consigne à bagages et prolongation de réservation à l’hôtel.',
  },
  p25: {
    casual: 'Je suis débordé aujourd’hui (snowed under) — je te rappelle à 15 h ?',
    polite: 'Pouvons-nous jeter un œil au planning avant de déjeuner ?',
    note: '« Snowed under » évoque une avalanche de dossiers urgents.',
  },
  p26: {
    casual: 'Peux-tu me donner un ordre de grandeur (ballpark figure) d’ici 17 h ?',
    polite: 'En bref (in a nutshell), le lancement reste dans les temps.',
    note: 'Deux expressions incontournables en entreprise pour estimer et résumer vite.',
  },
  p27: {
    casual: 'Pourrions-nous avoir une table pour deux près de la fenêtre ?',
    polite: 'Pourrions-nous aussi consulter la carte des desserts ?',
    note: 'Choisir son emplacement et demander la carte des desserts.',
  },
  p28: {
    casual: 'Je regarde juste, merci beaucoup.',
    polite: 'Puis-je échanger la taille sous trente jours ?',
    note: '« I’m just looking, thanks » est la phrase clé polie face aux vendeurs.',
  },
  p29: {
    casual: 'Dois-je revenir pour un contrôle la semaine prochaine ?',
    polite: 'Pourriez-vous me confirmer la dose quotidienne de ces comprimés ?',
    note: 'Vérification essentielle du suivi médical et de la posologie.',
  },
  p30: {
    casual: 'Marché conclu ! Partons sur le plan B.',
    polite: 'Je ne pourrais pas être plus d’accord avec votre résumé.',
    note: '« I couldn’t agree more » veut dire « Je suis d’accord à 100 % ! ».',
  },
  p31: {
    casual: 'Excusez-moi, cette place près de la fenêtre est-elle libre ?',
    polite: 'Quel train me conseillez-vous pour rejoindre directement le centre ?',
    note: 'Politesse dans les transports en commun et choix d’itinéraire.',
  },
  p32: {
    casual: 'Nous avons une réservation au nom de Maya Lin.',
    polite: 'Serait-il possible de faire notre enregistrement un peu plus tôt aujourd’hui ?',
    note: 'Arrivée à l’hôtel et demande de early check-in.',
  },
  p33: {
    casual: 'Le mien sans sucre ajouté, s’il vous plaît.',
    polite: 'Serait-il possible de remplacer le lait classique par du lait d’avoine ?',
    note: 'Personnalisation courante des boissons en coffee shop.',
  },
  p34: {
    casual: 'Avez-vous une table libre côté fenêtre ?',
    polite: 'Excusez-moi, pourrions-nous ajouter une part de gâteau ?',
    note: 'Demander une table bien placée ou compléter sa commande.',
  },
  p35: {
    casual: 'Puis-je payer ici par carte sans contact ?',
    polite: 'Pourriez-vous mettre ces articles dans des sacs séparés ?',
    note: 'Règlement rapide et demande de sacs distincts pour cadeaux.',
  },
  p36: {
    casual: 'Cette chemise me serre un peu aux épaules.',
    polite: 'J’aimerais l’échanger avec mon reçu pour une autre taille.',
    note: 'Décrire la coupe d’un vêtement (« feels a little tight ») et échanger.',
  },
  p37: {
    casual: 'J’ai mal à la gorge dès que j’avale.',
    polite: 'Dois-je prendre ce remède l’estomac plein ou à jeun ?',
    note: 'Décrire un symptôme précis et vérifier les consignes médicales.',
  },
  p38: {
    casual: 'Dépasse la bibliothèque puis tourne à gauche au bout.',
    polite: 'Pourriez-vous m’indiquer la station de métro la plus proche d’ici ?',
    note: 'Repères clairs pour expliquer un trajet urbain.',
  },
  p39: {
    casual: 'C’est à peine à cinq minutes à pied d’ici.',
    polite: 'Suis-je bien dans la bonne direction vers l’hôtel de ville ?',
    note: 'Vérifier son cap en chemin (« am I heading the right way? »).',
  },
  p40: {
    casual: 'Peut-on décaler la réunion d’aujourd’hui à 15 heures ?',
    polite: 'Je partage mon écran un instant pour que tout le monde voie la diapo.',
    note: 'Reprogrammer un créneau et animer une présentation en ligne.',
  },
  p41: {
    casual: 'Un grand merci de l’avoir envoyé si vite !',
    polite: 'Dites-moi ce que vous en pensez dès que vous aurez relu le rapport.',
    note: 'Remerciement chaleureux et relance professionnelle polie.',
  },
  p42: {
    casual: 'Ça te dirait de dîner dehors vendredi après le boulot ?',
    polite: 'Aimeriez-vous vous joindre à nous dimanche matin pour randonner ?',
    note: 'Inviter de façon détendue ou plus formelle pour le week-end.',
  },
  p43: {
    casual: 'Super idée ! Compte sur moi (Count me in) !',
    polite: 'Ce serait avec grand plaisir — merci beaucoup pour l’invitation !',
    note: '« Count me in » signifie « Je suis partant / Compte sur moi ! ».',
  },
  p44: {
    casual: 'Franchement, je préfère la maquette sobre et épurée.',
    polite: 'À mon sens, des images nettes aident énormément les débutants.',
    note: 'Exprimer ses préférences esthétiques calmement en réunion.',
  },
  p45: {
    casual: 'Attends une seconde — qu’entends-tu exactement par là ?',
    polite: 'Pourriez-vous donner un bref exemple pour que ce soit bien clair ?',
    note: 'Demander poliment une précision sans perdre le fil de l’échange.',
  },
};

export const FR_IDIOMS_LIST: LocalizedIdiomGloss[] = [
  { meaning: 'Suivre le règlement strictement à la lettre', note: 'Appliquer chaque règle officielle sans exception ni raccourci.' },
  { meaning: 'Être exactement sur la même longueur d’onde', note: 'Garantit que toute l’équipe comprend les priorités de la même façon (Unité 41).' },
  { meaning: 'Changer les règles du jeu en cours de route', note: 'Modifier injustement les objectifs alors que le travail est déjà lancé.' },
  { meaning: 'Lourdeur administrative et paperasserie excessive', note: 'Excès de tampons et formulaires ralentissant une décision simple.' },
  { meaning: 'Travailler dans une course contre la montre', note: 'Se dépêcher sous pression avant une échéance serrée (Unité 08).' },
  { meaning: 'Hésiter sans vouloir trancher entre deux camps', note: 'Rester assis entre deux chaises sans prendre position (Unité 08).' },
  { meaning: 'Penser de façon originale hors des sentiers battus', note: 'Trouver des idées neuves loin des routines habituelles (Unité 41).' },
  { meaning: 'La balle est maintenant dans ton camp', note: 'C’est désormais à l’autre personne d’agir ou de décider (Unité 41).' },
  { meaning: 'Être noyé sous le travail / débordé', note: 'Crouler littéralement sous une montagne de tâches urgentes (Unité 39.5).' },
  { meaning: 'Se surpasser et faire un effort supplémentaire', note: 'Offrir une attention et une qualité supérieures aux attentes (Unité 39.5).' },
  { meaning: 'Mettre quelqu’un rapidement au courant des nouvelles', note: 'Résumer les faits récents à un collègue fraîchement arrivé.' },
  { meaning: 'Obtenir le feu vert officiel pour lancer le projet', note: 'Validation définitive permettant de démarrer.' },
  { meaning: 'En rester là et clore sa journée de travail', note: 'Formule amicale pour arrêter et se reposer après l’effort.' },
  { meaning: 'Revenir à la case départ et repartir à zéro', note: 'Repenser le projet depuis le début après l’échec d’un premier essai.' },
];
