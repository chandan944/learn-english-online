import type { CafeLocalePack } from './cafe.localized';

export const ES_CAFE_LOCALE: CafeLocalePack = {
  stepLabels: ['Saludo', 'Bebida', 'Tamaño', 'Snack', 'Pago', 'Listo'],
  roleTitle: 'MAYA · BARISTA',
  youSpeakLabel: 'TE TOCA HABLAR (TOCA PARA PRACTICAR)',
  initialPromptNative: 'Toca el timbre del mostrador o elige un saludo en inglés para empezar.',
  actionPrompts: {
    step0: 'Paso 1: Toca el timbre o saluda amablemente a la barista',
    step1: 'Paso 2: Elige café caliente, té helado o jugo en la barra',
    step2: 'Paso 3: Compara los tamaños y confirma el que prefieras',
    step3: 'Paso 4: Añade un croissant, muffin o dona (+$2) o elige sin snack',
    step4: 'Paso 5: Selecciona para tomar aquí o llevar, y paga con tarjeta o efectivo',
  },
  greetCards: [
    { title: 'Saludo alegre de mañana', english: 'Hi Maya! Good morning!' },
    { title: 'Indicar que ya estás listo para pedir', english: 'Hello! I am ready to order, please.' },
  ],
  drinks: {
    coffee: { label: 'Hot Coffee', native: 'Café caliente' },
    tea: { label: 'Iced Tea', native: 'Té helado' },
    juice: { label: 'Orange Juice', native: 'Jugo de naranja' },
  },
  sizes: {
    small: { label: 'Small · $3', confirm: 'Confirmar Small (Pequeño)' },
    medium: { label: 'Medium · $4', confirm: 'Confirmar Medium (Mediano)' },
    large: { label: 'Large · $5', confirm: 'Confirmar Large (Grande)' },
  },
  snacks: {
    croissant: { label: 'Croissant', native: 'Croissant recién horneado' },
    muffin: { label: 'Muffin', native: 'Muffin de arándanos' },
    donut: { label: 'Donut', native: 'Dona glaseada' },
    none: { label: 'No Snack', native: 'Sin acompañamiento' },
  },
  dine: {
    here: 'Para tomar aquí (For Here)',
    togo: 'Para llevar (To Go)',
  },
  pay: {
    tapCard: 'Pagar con tarjeta sin contacto',
    payCash: 'Pagar en efectivo (Cash)',
    totalLabel: 'Total a pagar',
    handedLabel: 'Entregado',
    changeLabel: 'Tu cambio',
    needMoreLabel: 'Falta aún',
    clear: 'Reiniciar',
    handCashBtn: 'Entregar efectivo',
    addMoreBtn: 'Completa el total',
  },
  baristaGuides: {
    afterGreet: '¡Hola! Bienvenido. Toca la máquina de café, té helado o jugo para prepararlo.',
    afterDrink: '¡Marchando esa bebida! Ahora elige Small, Medium o Large.',
    afterSize: '¡Tamaño anotado! ¿Quieres acompañarlo con algo dulce o prefieres No Snack?',
    afterSnack: '¡Casi listo! Elige tomar aquí (For Here) o llevar (To Go) y finaliza el pago.',
    done: '¡Pedido completado! Pediste y pagaste con total naturalidad en inglés.',
  },
  completeBanner: '¡Simulación superada! Dominaste tu pedido real de cafetería (+50 XP).',
  replayHeading: 'REPASA EL DIÁLOGO COMPLETO (TOCA CADA LÍNEA)',
  newSimBtn: 'Repetir pedido',
  shareChatBtn: 'Compartir en el chat',
};
