import type {
  LocalizedIdiomGloss,
  LocalizedPhraseGloss,
  PhrasesStudioLocale,
} from './library.phrases';

export const ES_PHRASES_UI: PhrasesStudioLocale = {
  polite: 'Cortés (Polite)',
  casual: 'Cotidiano (Casual)',
  allCountFmt: (count) => `Todo (${count})`,
  scenarios: {
    Cafe: 'Cafetería',
    Travel: 'Viajes',
    Shopping: 'Compras',
    Clinic: 'Clínica y salud',
    Directions: 'Indicaciones',
    Work: 'Oficina',
    Weekend: 'Fin de semana',
    Opinions: 'Opiniones',
    Idioms: 'Modismos',
  },
  idiomsHeadingFmt: (count) => `Modismos cotidianos y laborales (${count} correcciones ilustradas)`,
  fixPrefix: 'Mejora:',
  directionsMapTitle: 'Mapa interactivo de calles',
  routes: {
    straight: 'Todo recto',
    left: 'Gira a la izquierda',
    right: 'Gira a la derecha',
    second_right: 'Segunda a la derecha',
  },
  routeHints: {
    straight: 'Sigue todo recto pasando la cafetería (US: straight ahead / UK: straight on).',
    left: 'Pasa la cafetería de la esquina y gira en la primera bocacalle a la izquierda.',
    right: 'Gira a la derecha justo en el cruce junto al banco.',
    second_right: 'Pasa la primera calle lateral y toma la segunda a la derecha.',
  },
  scenarioEyebrowFmt: (scenarioLabel) => `${scenarioLabel} · Situación real`,
  speakBtn: 'Escuchar',
  sendToFriendBtn: 'Enviar a un amigo',
};

export const ES_PHRASES_MAP: Record<string, LocalizedPhraseGloss> = {
  p1: {
    casual: '¿Me pones un latte helado y un cruasán, porfa?',
    polite: 'Disculpa, ¿podría ponerme un latte helado y un cruasán, por favor?',
    note: 'Uso natural de "Could I have..." y "Can I get..." al pedir en barra.',
  },
  p2: {
    casual: '¡Quédate el cambio, gracias!',
    polite: '¿Nos podría traer la cuenta cuando le venga bien, por favor?',
    note: 'Cuenta de restaurante: US usa check y Reino Unido usa bill.',
  },
  p3: {
    casual: '¿Cuál es la puerta para el vuelo a Londres?',
    polite: 'Perdone, ¿podría indicarme hacia dónde está la recogida de equipajes?',
    note: 'Frases clave en embarque y recogida de maletas (baggage claim).',
  },
  p4: {
    casual: '¿Tienen esta chaqueta en talla mediana (M)?',
    polite: '¿Sería posible ver estas deportivas en una talla más pequeña?',
    note: '"Does it come in..." se usa para preguntar por colores o tallas.',
  },
  p5: {
    casual: 'Me duele la garganta desde el martes.',
    polite: 'Tengo un dolor de cabeza leve y algo de fiebre.',
    note: 'Con "since" (desde el martes) en inglés se usa presente perfecto ("I’ve had").',
  },
  p6: {
    casual: 'Sigue recto pasando el banco y gira a la izquierda.',
    polite: 'Disculpe, ¿sabe si hay alguna farmacia a distancia a pie?',
    note: 'Apoyarse en referencias visibles (landmarks) hace las indicaciones clarísimas.',
  },
  p7: {
    casual: 'Comparto mi pantalla para que podáis ver el borrador.',
    polite: '¿Podríamos mover la llamada del jueves al viernes por la mañana?',
    note: 'Vocabulario esencial de videollamadas y cambios en agenda.',
  },
  p8: {
    casual: 'La verdad, estoy totalmente de acuerdo contigo.',
    polite: 'Entiendo tu punto, aunque lo veo de un modo algo distinto.',
    note: 'Validar primero al interlocutor suaviza cualquier desacuerdo profesional.',
  },
  p9: {
    casual: '¿Tienes leche de avena para el café?',
    polite: '¿Me puede poner una magdalena de arándanos para llevar, por favor?',
    note: 'Para llevar: UK dice takeaway; EE. UU. dice to go.',
  },
  p10: {
    casual: '¿Dónde puedo coger un taxi hacia el centro?',
    polite: '¿Podría comprobar si mi asiento de ventanilla está confirmado?',
    note: 'Confirmación rápida en mostradores de estación y aeropuerto.',
  },
  p11: {
    casual: '¿Este bolso de cuero tiene descuento hoy?',
    polite: '¿Puedo devolverlo con el recibo si no le queda bien?',
    note: 'En inglés "recibo/tique" de compra es receipt (con p muda: "ri-SÍT").',
  },
  p12: {
    casual: 'Me empezó a doler la rodilla justo después de correr.',
    polite: '¿Debo tomar estas pastillas antes o después de las comidas?',
    note: 'Diferencia clave en consultas médicas y farmacias.',
  },
  p13: {
    casual: 'Está justo enfrente de la oficina de correos.',
    polite: '¿Qué es más rápido desde aquí: ir andando o en metro?',
    note: '"Opposite the post office" (sin preposición "of" tras opposite).',
  },
  p14: {
    casual: 'Hablemos rápido después de la presentación para ponernos al día.',
    polite: '¿Podría añadir nuestras cifras del cuarto trimestre al orden del día?',
    note: '"Touch base" significa hacer un contacto rápido de seguimiento.',
  },
  p15: {
    casual: '¿Te apetece una caminata por la montaña este sábado?',
    polite: '¿Estaría libre para comer juntos en el café del paseo marítimo?',
    note: 'Contrastes de registro entre invitación informal y formal.',
  },
  p16: {
    casual: 'Esta noche prefiero quedarme en casa tranquilo.',
    polite: 'Suena estupendo: quedemos entonces el domingo por la tarde.',
    note: 'Rechazar planes con amabilidad y confirmar un horario concreto.',
  },
  p17: {
    casual: '¡Esta explicación tiene todo el sentido para mí!',
    polite: 'En mi opinión, practicar en voz alta cada día funciona mejor.',
    note: 'Expresar acuerdo y opinar con naturalidad ("In my opinion").',
  },
  p18: {
    casual: 'Perdón por el retraso: mi vuelo sufrió una demora de una hora.',
    polite: '¿Necesito mostrar el pasaporte para este ferri?',
    note: '"My flight was delayed" (no "had a delay" como calco frecuente).',
  },
  p19: {
    casual: 'Cerremos por hoy anotando las tareas pendientes.',
    polite: 'En resumen, todo el equipo coincide en la propuesta actual.',
    note: 'Frases de cierre eficaz para reuniones con próximos pasos.',
  },
  p20: {
    casual: '¿Aceptan pago sin contacto con tarjeta o móvil?',
    polite: '¿Podría envolverme esta caja de madera para regalo, por favor?',
    note: 'Preguntas frecuentes en caja al pagar y pedir papel de regalo.',
  },
  p21: {
    casual: 'Pasa el banco y toma la segunda calle a la derecha.',
    polite: 'Perdone, ¿hay algún sendero peatonal hacia la estación de tren?',
    note: 'Acera / camino: footpath y pavement en UK; sidewalk en US.',
  },
  p22: {
    casual: 'Gira a la izquierda nada más pasar el ayuntamiento.',
    polite: '¿Podría señalarme en el mapa por dónde queda ese puente?',
    note: 'Cómo pedir referencias visivas directamente sobre el mapa.',
  },
  p23: {
    casual: '¿Han cambiado la puerta de embarque en la pantalla?',
    polite: '¿De qué andén sale el tren rápido hacia allí?',
    note: 'Andén: platform en inglés británico; track en EE. UU.',
  },
  p24: {
    casual: '¿Puedo dejar las maletas en recepción antes del check-in?',
    polite: 'Me gustaría ampliar mi estancia en el hotel una noche más.',
    note: 'Consigna de equipaje y ampliación de reserva hotelera.',
  },
  p25: {
    casual: 'Hoy estoy desbordado (snowed under): ¿te puedo llamar a las tres?',
    polite: '¿Podemos revisar un minuto los avances antes de comer?',
    note: '"Snowed under" describe gráficamente tener muchísimo trabajo acumulado.',
  },
  p26: {
    casual: '¿Me puedes dar una cifra aproximada (ballpark figure) antes de las cinco?',
    polite: 'En pocas palabras (in a nutshell), el lanzamiento sigue según lo previsto.',
    note: 'Dos modismos clave de negocios para estimar y resumir rápido.',
  },
  p27: {
    casual: '¿Nos dais una mesa para dos junto a la ventana?',
    polite: '¿Podríamos echar un vistazo también a la carta de postres?',
    note: 'Pedir mesa especial y carta de postres.',
  },
  p28: {
    casual: 'Sólo estoy echando un vistazo, gracias.',
    polite: '¿Puedo cambiar la talla antes de treinta días?',
    note: '"I’m just looking, thanks" es la frase salvadora ante vendedores.',
  },
  p29: {
    casual: '¿Debería volver a revisión la próxima semana?',
    polite: '¿Podría confirmarme la dosis diaria de estas pastillas?',
    note: 'Aclaración importante sobre seguimiento y posología.',
  },
  p30: {
    casual: 'Trato hecho: vayamos adelante con el plan B.',
    polite: 'No podría estar más de acuerdo con tu resumen.',
    note: '"I couldn’t agree more" significa ¡totalmente de acuerdo!',
  },
  p31: {
    casual: 'Disculpa, ¿está libre este asiento de ventanilla?',
    polite: '¿Qué tren me recomienda para ir directo al centro?',
    note: 'Cortesía al sentarse en transporte público y consulta de rutas.',
  },
  p32: {
    casual: 'Tenemos una reserva a nombre de Maya Lin.',
    polite: '¿Sería posible entrar un poco antes hoy a la habitación?',
    note: 'Registro en hoteles y petición de early check-in.',
  },
  p33: {
    casual: 'El mío sin azúcar añadido, por favor.',
    polite: '¿Sería posible cambiar la leche normal por leche de avena?',
    note: 'Personalización habitual de bebidas en cafeterías.',
  },
  p34: {
    casual: '¿Tienen alguna mesa libre junto a la ventana?',
    polite: 'Perdone, ¿podríamos pedir un trozo más de tarta?',
    note: 'Selección de asiento y pedido adicional en restaurantes.',
  },
  p35: {
    casual: '¿Puedo pagar aquí con tarjeta sin contacto?',
    polite: '¿Me podría meter estos artículos en bolsas separadas?',
    note: 'Pago rápido con tarjeta o móvil y embalaje separado.',
  },
  p36: {
    casual: 'Esta camisa me queda un poco estrecha en los hombros.',
    polite: 'Me gustaría cambiarla con mi recibo por otra talla.',
    note: 'Expresar cómo sienta una prenda ("feels a little tight") y cambios.',
  },
  p37: {
    casual: 'Me duele la garganta cada vez que trago.',
    polite: '¿Debo tomar esta medicina con el estómago lleno o vacío?',
    note: 'Descripción clara de síntomas y pautas de toma.',
  },
  p38: {
    casual: 'Pasa la biblioteca y gira a la izquierda al final.',
    polite: '¿Podría indicarme hacia dónde queda la boca de metro más cercana?',
    note: 'Indicaciones urbanas con referencias conocidas.',
  },
  p39: {
    casual: 'Está apenas a cinco minutos andando desde aquí.',
    polite: '¿Voy bien encaminado por aquí hacia el ayuntamiento?',
    note: 'Comprobar dirección sobre la marcha ("am I heading the right way?").',
  },
  p40: {
    casual: '¿Podemos pasar nuestra reunión de hoy a las tres de la tarde?',
    polite: 'Comparto mi pantalla un momento para que todos veáis la diapositiva.',
    note: 'Reagendar reuniones y compartir diapositivas en directo.',
  },
  p41: {
    casual: '¡Muchas gracias por mandarlo tan rápido!',
    polite: 'Por favor, avísame qué te parece cuando hayas revisado el informe.',
    note: 'Agradecimiento ágil y petición cordial de feedback.',
  },
  p42: {
    casual: '¿Te apetece cenar fuera el viernes después del trabajo?',
    polite: '¿Te gustaría acompañarnos este domingo por la mañana de excursión?',
    note: 'Invitar informalmente entre semana frente a planes de domingo.',
  },
  p43: {
    casual: '¡Suena genial! ¡Cuenta conmigo (Count me in)!',
    polite: 'Me encantaría — ¡muchas gracias por la invitación!',
    note: '"Count me in" equivale exactamente a "¡Apúntame / Cuenta conmigo!".',
  },
  p44: {
    casual: 'Sinceramente, prefiero el diseño sencillo y limpio.',
    polite: 'Desde mi punto de vista, los dibujos claros ayudan mucho a principiantes.',
    note: 'Defender preferencias visuales en equipo con argumentos amables.',
  },
  p45: {
    casual: 'Espera un segundo — ¿qué quieres decir con eso exactamente?',
    polite: '¿Podría ponerme un breve ejemplo para entenderlo del todo?',
    note: 'Fórmulas amables para pedir aclaraciones sin perder el hilo.',
  },
};

export const ES_IDIOMS_LIST: LocalizedIdiomGloss[] = [
  { meaning: 'Seguir las normas estrictamente al pie de la letra', note: 'Cumplir cada regla y procedimiento oficial sin atajos.' },
  { meaning: 'Compartir todos el mismo criterio y estar sincronizados', note: 'Asegura que el equipo comprende igual las prioridades (Unidad 41).' },
  { meaning: 'Cambiar las reglas a mitad del proceso de forma injusta', note: 'Alterar los criterios cuando el trabajo ya estaba avanzado.' },
  { meaning: 'Burocracia excesiva y trámites lentos innecesarios', note: 'Exceso de formularios oficiales que frenan decisiones simples.' },
  { meaning: 'Trabajar a contrarreloj antes de la hora límite', note: 'Correr para cumplir un plazo estricto (Unidad 08).' },
  { meaning: 'Quedarse indeciso sin tomar partido por ningún lado', note: 'Dudando entre dos opciones sin mojarse (Unidad 08).' },
  { meaning: 'Pensar con creatividad rompiendo esquemas habituales', note: 'Buscar ideas frescas fuera de la rutina (Unidad 41).' },
  { meaning: 'Ahora la pelota está en tu tejado — te toca mover ficha', note: 'Pasa la responsabilidad del siguiente paso al interlocutor (Unidad 41).' },
  { meaning: 'Estar sepultado de trabajo / no dar abasto', note: 'Tener tantísimas tareas pendientes como una avalancha (Unidad 39.5).' },
  { meaning: 'Hacer un esfuerzo adicional superando lo esperado', note: 'Aportar cuidado y dedicación extra al cliente o equipo (Unidad 39.5).' },
  { meaning: 'Poner al día rápidamente a alguien con las novedades', note: 'Resumir avances recientes a un compañero que acaba de llegar.' },
  { meaning: 'Recibir luz verde oficial para arrancar', note: 'Aprobación definitiva para iniciar el proyecto.' },
  { meaning: 'Dar por terminada la jornada laboral por hoy', note: 'Expresión cordial para cerrar sesión y descansar.' },
  { meaning: 'Volver a la casilla de salida / replantear todo desde cero', note: 'Reiniciar el diseño tras comprobar que el primer intento falló.' },
];
