import type {
  GrammarStudioLocale,
  LocalizedGrammarBlueprint,
  LocalizedGrammarSection,
} from './library.grammar';

export const ES_GRAMMAR_UI: GrammarStudioLocale = {
  cardsTabFmt: (solved, total) => `Tarjetas (${solved}/${total})`,
  mapTabFmt: (count) => `Mapa temático (${count})`,
  allBlueprintsFmt: (count) => `Todos los esquemas gramaticales (${count})`,
  deductionTitle: '¿Qué nivel de certeza tienes? (Deducción modal)',
  deductionModes: {
    cant: "0% Can't be",
    might: '50% Might be',
    must: '99% Must be',
  },
  deductionHints: {
    cant: '0% imposible: ¡No puede ser Sam, porque está en Tokio! Usa siempre "can\'t be", nunca "mustn\'t be".',
    might: '50% incierto: Puede que esté en el tren ahora mismo (usa "might be").',
    must: '99% casi seguro: Su lámpara está encendida, así que debe de estar en el despacho (usa "must be").',
  },
  checkPrefix: 'Comprobar:',
};

export const ES_GRAMMAR_BLUEPRINTS: Record<string, LocalizedGrammarBlueprint> = {
  g1: {
    title: 'Presente continuo (Present Continuous)',
    tip: 'Para acciones que pasan justo ahora (y ropa que llevas puesta hoy), el inglés exige siempre "am/is/are + verbo-ing"; nunca uses presente simple.',
    exampleNative: 'Ella lleva puesta hoy una chaqueta amarilla llamativa.',
  },
  g2: {
    title: 'Comparativo (-er / more)',
    tip: 'Adjetivos cortos añaden -er (faster) y los largos llevan "more" delante (more comfortable). ¡Jamás juntes los dos ("more faster" es error)!',
    exampleNative: 'El tren es más rápido y más cómodo que el autobús.',
  },
  g3: {
    title: 'Preguntas en pasado (Did + infinitivo)',
    tip: '¡Regla de oro! Como el auxiliar "Did" ya marca pasado, el verbo principal vuelve siempre a su forma base ("Did you visit?", nunca "visited").',
    exampleNative: '¿Visitaste ayer el museo de ciencias?',
  },
  g4: {
    title: 'Futuro: Going to frente a Will',
    tip: 'Planes ya decididos antes de hablar usan "going to"; decisiones espontáneas tomadas al instante o promesas rápidas usan "will (\'ll)".',
    exampleNative: 'Voy a volar a Roma el viernes. — ¡Espera, ahora mismo cojo mi abrigo!',
  },
  g5: {
    title: 'Primer condicional (futuro probable)',
    tip: '¡Jamás pongas "will" dentro de la cláusula con "if"! En inglés tras "if" va presente simple ("If it rains") y "will" en la consecuencia.',
    exampleNative: 'Si llueve mañana, visitaremos el museo de arte.',
  },
  g6: {
    title: 'Presente perfecto: experiencias (have/has + V3)',
    tip: 'Para vivencias vitales sin fecha concreta usa "have/has + participio". Ojo: "haber estado y vuelto" es siempre "been", no "gone".',
    exampleNative: '¿Has montado alguna vez en submarino?',
  },
  g7: {
    title: 'Enfoque en voz pasiva (Passive Voice)',
    tip: 'Cuando importa el objeto recibido más que quién lo hizo (o no se sabe quién fue), usa "be + participio (V3)". En inglés se usa muchísimo más que el "se" impersonal.',
    exampleNative: 'Estas sillas de madera fueron hechas a mano en Kioto.',
  },
  g8: {
    title: 'Segundo condicional e inversión C1',
    tip: 'Supuestos imaginarios usan "If + pasado ... would". En nivel C1, al empezar por adverbios negativos ("Rarely / Seldom"), el auxiliar salta delante del sujeto!',
    exampleNative: 'Si hablara cinco idiomas, trabajaría en las Naciones Unidas.',
  },
  g9: {
    title: 'Hábitos pasados (Used to)',
    tip: 'Describe rutinas antiguas que ya no haces. En negativas y preguntas desaparece la -d final: "didn\'t use to" / "Did you use to...?".',
    exampleNative: 'Antes jugaba a videojuegos todas las noches, pero ahora estudio inglés.',
  },
  g10: {
    title: 'Modales de deducción lógica (Must / Can\'t)',
    tip: 'Certeza positiva por pistas usa "must be"; su opuesto lógico (0% imposible) es SIEMPRE "can\'t be", ¡nunca "mustn\'t be"!',
    exampleNative: 'Ese no puede ser Sam llamando a la puerta — ¡está en Kioto hoy!',
  },
  g11: {
    title: 'Pronombres relativos (Who / Which / Where)',
    tip: 'Usa "who" para personas y "which/that" para cosas; cuando el lugar es donde ocurre la acción ("en esa panadería"), sustituye por "where".',
    exampleNative: 'Esta es la panadería donde compramos cruasanes recién hechos.',
  },
  g12: {
    title: 'Estilo indirecto y retroceso verbal (Reported Speech)',
    tip: '¡Ojo "say" vs "tell"! Con "tell" pones siempre la persona detrás ("told me"); con "say" nunca pones persona directa ("said that..." o "said to me").',
    exampleNative: '"Estoy ocupado ahora." -> Me dijo que estaba ocupado en ese momento.',
  },
  g13: {
    title: 'Tercer condicional: pasado hipotético',
    tip: 'Para imaginar otro final en el pasado usa "If + had + V3 ... would have + V3". Recuerda no poner nunca "would" tras "if".',
    exampleNative: 'Si hubiéramos salido antes, habríamos cogido el ferri.',
  },
  g14: {
    title: 'Énfasis con cláusula hendida (What-Cleft)',
    tip: 'Unidad 87: abre con "What ... is/was ..." para destacar justo la idea clave al final de la oración.',
    exampleNative: 'Lo que funciona mejor en el aprendizaje visual es el contexto claro.',
  },
  g15: {
    title: 'Futuro perfecto (Future Perfect)',
    tip: 'Para hitos ya acabados antes de un punto futuro ("by Friday"): "will have + participio (V3)".',
    exampleNative: 'Para el viernes por la noche, ya habremos completado todos los niveles.',
  },
  g16: {
    title: 'Deseos y arrepentimientos (Wish)',
    tip: 'Ojalá en presente usa "wish + pasado simple" ("I wish I spoke..."); ojalá en el pasado (arrepentimiento) usa "wish + had + participio"!',
    exampleNative: '¡Ojalá hablara japonés! Ojalá hubiera cogido el paraguas ayer.',
  },
  g17: {
    title: 'Coletillas interrogativas (Question Tags)',
    tip: 'No basta decir siempre "¿no?" ni "right?": la coletilla invierte positivo/negativo y repite el mismo auxiliar de la frase ("haven\'t you?", "isn\'t it?").',
    exampleNative: 'Has estado en Londres antes, ¿verdad?',
  },
  g18: {
    title: 'Verbos compuestos separables (Separable Phrasals)',
    tip: 'Cuando el objeto es un pronombre ("it / them"), ¡va OBLIGATORIAMENTE en medio! Di "Turn it off", jamás "Turn off it".',
    exampleNative: 'Apaga la luz ("Turn it off") antes de irte a dormir.',
  },
  g19: {
    title: 'Comparación de igualdad (as ... as)',
    tip: 'Entre los dos "as" pon el adjetivo simple sin modificar ("as cold as", nunca con -er ni more).',
    exampleNative: 'Esta pista suena tan nítida como una grabación de estudio.',
  },
  g20: {
    title: 'Orden de Too frente a Enough',
    tip: '¡Ojo al orden inverso! "Enough" va DESPUÉS del adjetivo ("warm enough") pero DELANTE del sustantivo ("enough time")!',
    exampleNative: 'La bolsa pesa demasiado, pero somos bastante fuertes y tenemos tiempo suficiente.',
  },
  g21: {
    title: 'Voz pasiva en presente y pasado',
    tip: 'Unidad 24: coloca primero lo afectado (subject) seguido de "is / are / was / were + participio (V3)".',
    exampleNative: 'Estas ilustraciones fueron dibujadas a mano y subidas ayer.',
  },
  g22: {
    title: 'Negación y preguntas con Used to',
    tip: 'Unidad 15: en cuanto entra "did / didn\'t", "used" pierde la -d final y vuelve a "use to"!',
    exampleNative: 'Solía ir andando al colegio todas las mañanas de lluvia.',
  },
  g23: {
    title: 'Escala de deducción (Must / Might / Can\'t)',
    tip: 'Unidad 61: mucha evidencia -> "must be"; duda -> "might be"; imposible por evidencia -> "can\'t be".',
    exampleNative: 'Su paraguas está chorreando — ¡debe de estar lloviendo fuera!',
  },
  g24: {
    title: 'Relativos de lugar (Who / Which / Where)',
    tip: 'Unidad 81: si la frase significa "en ese lugar", usa "where" (a menos que dejes la preposición "in" al final con which).',
    exampleNative: 'Esta es la biblioteca donde aprendí 1.500 palabras.',
  },
  g25: {
    title: 'Preguntas indirectas educadas (sin inversión)',
    tip: 'Unidad 38: tras "Could you tell me..." el resto sigue orden afirmativo ("where the station IS", ¡nunca "where IS the station"!).',
    exampleNative: '¿Podría decirme dónde está la estación, por favor?',
  },
  g26: {
    title: 'Hitos en futuro perfecto (will have + V3)',
    tip: 'Unidad 21: tras "will" siempre va "have" (¡nunca "has", ni siquiera con he/she!).',
    exampleNative: 'Para diciembre habremos dominado más de 1.500 palabras inglesas.',
  },
};

export const ES_GRAMMAR_SECTIONS: LocalizedGrammarSection[] = [
  { title: 'Bases de presente y pasado', summary: 'Presente simple/continuo, imperativos, pasado, perfecto y used to.' },
  { title: 'Futuro, voz pasiva y condicionales', summary: 'Going to / Will, futuro perfecto, pasiva y condicionales 1, 2 y 3.' },
  { title: 'Preguntas y estilo indirecto', summary: 'Preguntas de sujeto, coletillas, preguntas indirectas y retroceso verbal.' },
  { title: 'Verbos, frasales y modales', summary: 'Verbos de estado, phrasals separables y deducción por grado.' },
  { title: 'Determinantes, relativas y énfasis', summary: 'Artículos, cuantificadores, relativas, hendidas e inversión negativa.' },
  { title: 'Adjetivos, enlace y fluidez', summary: 'Comparación, adverbios, preposiciones clave y conversación natural.' },
];
