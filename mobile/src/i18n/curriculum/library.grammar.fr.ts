import type {
  GrammarStudioLocale,
  LocalizedGrammarBlueprint,
  LocalizedGrammarSection,
} from './library.grammar';

export const FR_GRAMMAR_UI: GrammarStudioLocale = {
  cardsTabFmt: (solved, total) => `Fiches (${solved}/${total})`,
  mapTabFmt: (count) => `Carte thématique (${count})`,
  allBlueprintsFmt: (count) => `Tous les schémas (${count})`,
  deductionTitle: 'Quel est votre degré de certitude ? (Déduction modale)',
  deductionModes: {
    cant: "0% Can't be",
    might: '50% Might be',
    must: '99% Must be',
  },
  deductionHints: {
    cant: '0 % impossible : Ce ne peut pas être Sam, il est à Tokyo ! Employez toujours « can’t be », jamais « mustn’t be ».',
    might: '50 % incertain : Elle est peut-être dans le train en ce moment (« might be »).',
    must: '99 % quasi sûr : Sa lampe est allumée, donc il doit être au bureau (« must be »).',
  },
  checkPrefix: 'Vérifier :',
};

export const FR_GRAMMAR_BLUEPRINTS: Record<string, LocalizedGrammarBlueprint> = {
  g1: {
    title: 'Présent continu (Present Continuous)',
    tip: 'Pour ce qui se déroule sous vos yeux (ou la tenue portée aujourd’hui), l’anglais exige « am/is/are + verbe-ing » ; le présent simple est impossible ici.',
    exampleNative: 'Elle porte aujourd’hui une veste jaune éclatante.',
  },
  g2: {
    title: 'Comparatif (-er / more)',
    tip: 'Adjectifs courts en -er (faster), adjectifs longs précédés de « more » (more comfortable). Ne cumulez jamais les deux (« more faster » est fautif) !',
    exampleNative: 'Le train est plus rapide et plus confortable que le bus.',
  },
  g3: {
    title: 'Questions au passé (Did + base verbale)',
    tip: 'Règle d’or : puisque « Did » porte déjà le passé, le verbe principal revient toujours à l’infinitif nu (« Did you visit? », jamais « visited »).',
    exampleNative: 'As-tu visité le musée des sciences hier ?',
  },
  g4: {
    title: 'Futur : Going to contre Will',
    tip: 'Projets déjà arrêtés avant de parler -> « going to » ; réactions spontanées sur le vif ou promesses rapides -> « will (’ll) ».',
    exampleNative: 'Je m’envole pour Rome vendredi. — Attends, je prends vite mon manteau !',
  },
  g5: {
    title: 'Premier conditionnel (futur probable)',
    tip: 'Jamais de « will » juste après « if » ! Mettez le présent simple après « if » (« If it rains ») et gardez « will » pour la conséquence.',
    exampleNative: 'S’il pleut demain, nous visiterons le musée d’art.',
  },
  g6: {
    title: 'Present Perfect : expériences (have/has + V3)',
    tip: 'Pour vos expériences de vie sans date précise : « have/has + participe passé ». Retenez : allé et revenu = been, jamais gone !',
    exampleNative: 'Es-tu déjà monté à bord d’un sous-marin ?',
  },
  g7: {
    title: 'Mise en relief au passif (Passive Voice)',
    tip: 'Quand l’objet compte plus que l’auteur (là où le français dit souvent « on »), utilisez « be + participe passé (V3) ».',
    exampleNative: 'Ces chaises en bois ont été fabriquées à la main à Kyoto.',
  },
  g8: {
    title: 'Deuxième conditionnel et inversion C1',
    tip: 'Hypothèse imaginaire présente : « If + prétérit ... would ». En C1, si vous ouvrez par un adverbe négatif (« Rarely / Seldom »), l’auxiliaire passe avant le sujet !',
    exampleNative: 'Si je parlais cinq langues, je travaillerais aux Nations unies.',
  },
  g9: {
    title: 'Habitudes révolues (Used to)',
    tip: 'Décrit ce que vous faisiez jadis et ne faites plus. En question et négation le -d disparaît : « didn’t use to » / « Did you use to...? ».',
    exampleNative: 'Je jouais autrefois aux jeux vidéo tous les soirs, mais maintenant j’étudie l’anglais.',
  },
  g10: {
    title: 'Modaux de déduction logique (Must / Can’t)',
    tip: 'Certitude logique fondée sur un indice -> « must be » ; son exact contraire (0 % impossible) est TOUJOURS « can’t be », jamais « mustn’t be » !',
    exampleNative: 'Ce ne peut pas être Sam qui frappe à la porte — il est à Kyoto aujourd’hui !',
  },
  g11: {
    title: 'Pronoms relatifs (Who / Which / Where)',
    tip: 'who pour les personnes, which/that pour les choses ; pour un lieu où se passe l’action (« dans cette boulangerie »), préférez « where ».',
    exampleNative: 'Voici la boulangerie où nous achetons des croissants tout chauds.',
  },
  g12: {
    title: 'Discours indirect et concordance (Reported Speech)',
    tip: 'Différence clé say/tell : après « tell », mentionnez toujours la personne (« told me ») ; après « say », jamais directement la personne (« said that... »).',
    exampleNative: '« Je suis occupé maintenant. » -> Il m’a dit qu’il était occupé à ce moment-là.',
  },
  g13: {
    title: 'Troisième conditionnel : passé irréel',
    tip: 'Pour récrire un passé achevé : « If + had + V3 ... would have + V3 ». Jamais de « would » dans la partie avec « if ».',
    exampleNative: 'Si nous étions partis plus tôt, nous aurions attrapé le ferry.',
  },
  g14: {
    title: 'Insistance en phrase clivée (What-Cleft)',
    tip: 'Unité 87 : ouvrez par « What ... is/was ... » pour braquer le projecteur sur l’information clé en fin de phrase.',
    exampleNative: 'Ce qui fonctionne le mieux dans l’apprentissage visuel, c’est le contexte clair.',
  },
  g15: {
    title: 'Futur antérieur (Future Perfect)',
    tip: 'Pour une étape achevée avant une date limite (« by Friday ») : « will have + participe passé (V3) ».',
    exampleNative: 'D’ici vendredi soir, nous aurons achevé tous les niveaux.',
  },
  g16: {
    title: 'Souhaits et regrets (Wish)',
    tip: 'Souhait sur le présent -> « wish + prétérit » (« I wish I spoke... ») ; regret d’un fait passé -> « wish + had + V3 ».',
    exampleNative: 'Si seulement je parlais japonais ! Ah, si j’avais pris mon parapluie hier !',
  },
  g17: {
    title: 'Questions tags',
    tip: 'Au lieu du seul « n’est-ce pas ? », l’anglais inverse positif/négatif en reprenant exactement le même auxiliaire (« haven’t you? », « isn’t it? »).',
    exampleNative: 'Tu es déjà allé à Londres auparavant, n’est-ce pas ?',
  },
  g18: {
    title: 'Verbes à particule séparables',
    tip: 'Lorsque le complément est un pronom (« it / them »), il se glisse OBLIGATOIREMENT au milieu : « Turn it off », jamais « Turn off it ».',
    exampleNative: 'Éteins la lampe (« Turn it off ») avant d’aller dormir.',
  },
  g19: {
    title: 'Comparaison d’égalité (as ... as)',
    tip: 'Entre les deux « as », gardez l’adjectif pur sans suffixe (« as crisp as », jamais -er ni more).',
    exampleNative: 'Cette piste sonne aussi net qu’un enregistrement de studio.',
  },
  g20: {
    title: 'Ordre inversé : Too contre Enough',
    tip: 'Attention au piège français ! Contrairement à « assez chaud », enough se place APRÈS l’adjectif (« warm enough ») mais AVANT le nom (« enough time »).',
    exampleNative: 'Le sac est trop lourd, mais nous sommes assez forts et avons assez de temps.',
  },
  g21: {
    title: 'Voix passive au présent et au passé',
    tip: 'Unité 24 : placez d’abord l’élément concerné suivi de « is / are / was / were + participe passé (V3) ».',
    exampleNative: 'Ces illustrations ont été dessinées à la main puis mises en ligne hier.',
  },
  g22: {
    title: 'Négation et question avec Used to',
    tip: 'Unité 15 : dès que « did / didn’t » entre dans la phrase, « used » perd son -d final et redevient « use to » !',
    exampleNative: 'J’avais l’habitude d’aller à l’école à pied chaque matin de pluie.',
  },
  g23: {
    title: 'Échelle de déduction (Must / Might / Can’t)',
    tip: 'Unité 61 : indice très fort -> « must be » ; doute -> « might be » ; impossible logiquement -> « can’t be ».',
    exampleNative: 'Son parapluie ruisselle — il doit forcément pleuvoir dehors !',
  },
  g24: {
    title: 'Relatifs de lieu (Who / Which / Where)',
    tip: 'Unité 81 : lorsque la subordonnée signifie « dans ce lieu », employez « where » (sauf si vous rejetez « in » à la fin avec which).',
    exampleNative: 'Voici la bibliothèque où j’ai appris 1 500 mots.',
  },
  g25: {
    title: 'Questions indirectes polies (sans inversion)',
    tip: 'Unité 38 : après « Could you tell me... », gardez l’ordre affirmatif (« where the station IS », jamais « where IS the station » !).',
    exampleNative: 'Pourriez-vous me dire où se trouve la gare, s’il vous plaît ?',
  },
  g26: {
    title: 'Jalons au futur antérieur (will have + V3)',
    tip: 'Unité 21 : après « will », utilisez toujours la base « have » (jamais « has », même avec he ou she !).',
    exampleNative: 'D’ici décembre, nous aurons maîtrisé plus de 1 500 mots anglais.',
  },
};

export const FR_GRAMMAR_SECTIONS: LocalizedGrammarSection[] = [
  { title: 'Bases du présent et du passé', summary: 'Présent simple/continu, impératif, prétérit, Present Perfect et used to.' },
  { title: 'Futur, passif et conditionnelles', summary: 'Going to / Will, futur antérieur, voix passive et conditionnelles 1, 2 et 3.' },
  { title: 'Questions et discours indirect', summary: 'Questions sujet, question tags, style indirect et concordance des temps.' },
  { title: 'Verbes, particules et modaux', summary: 'Verbes d’état, phrasals séparables et déduction par certitude.' },
  { title: 'Déterminants, relatives et mise en relief', summary: 'Articles, quantifieurs, relatives, clivées et inversion négative.' },
  { title: 'Adjectifs, liaison et fluidité', summary: 'Comparaison, adverbes, prépositions clés et échange naturel.' },
];
