import type { UnitGamePack } from '../types';

/**
 * Original interactive content aligned to Unit 01: Introducing yourself.
 * Future units (02–48) follow this exact JSON-friendly schema so they can be
 * loaded lazily from static Cloudflare Pages packs.
 */
export const UNIT_01_GAME_PACK: UnitGamePack = {
  unitCode: '01',
  unitTitle: 'Introducing yourself',
  chapterTitle: 'Chapter 01 · Foundations',
  chatPrompt: 'Hi! My name’s ___. What’s your name?',
  steps: [
    {
      id: 'key-compare',
      code: '1.1',
      title: 'Key language: Saying your name',
      shortTitle: 'Compare',
      instruction: 'Tap each card to hear formal and casual ways to introduce yourself.',
      minutes: 1,
    },
    {
      id: 'contraction-morph',
      code: '1.2',
      title: 'Contraction morph',
      shortTitle: 'Morph',
      instruction: 'Tap a phrase to fold it into natural spoken English, then answer two quick checks.',
      minutes: 2,
    },
    {
      id: 'snap-blocks',
      code: '1.3',
      title: 'Snap-lock blocks',
      shortTitle: 'Blocks',
      instruction: 'Lock a Subject, "to be" verb, and Name together in the right order.',
      minutes: 2,
    },
    {
      id: 'listen-order',
      code: '1.4',
      title: 'Listen & order portraits',
      shortTitle: 'Listen',
      instruction: 'Play the audio sequence, then tap each portrait in the order they spoke.',
      minutes: 2,
    },
    {
      id: 'sentence-flow',
      code: '1.5',
      title: 'Branching sentence flowchart',
      shortTitle: 'Flow',
      instruction: 'Trace a valid path across all four columns. Discover at least 4 unique sentences.',
      minutes: 1,
    },
  ],
  compareCards: [
    {
      id: 'hello-iam',
      register: 'Formal or informal',
      greeting: 'Hello!',
      pattern: 'I am',
      fullLine: 'Hello! I am Maya.',
      tip: 'Use "I am" followed by your name in almost any situation.',
      speakerName: 'Maya',
      avatarId: 'maya',
    },
    {
      id: 'hi-myname',
      register: 'Casual',
      greeting: 'Hi!',
      pattern: 'My name is',
      fullLine: 'Hi! My name is Devon.',
      tip: 'Common in friendly, everyday conversations with new peers.',
      speakerName: 'Devon',
      avatarId: 'devon',
    },
  ],
  compareQuiz: {
    question: 'Which greeting feels more casual when meeting a study friend?',
    correctId: 'hi-myname',
  },
  morphPairs: [
    {
      id: 'iam',
      fullPrefix: 'I ',
      droppedPart: 'a',
      keptSuffix: 'm',
      contracted: "I'm",
      exampleName: 'Priya.',
      speakFull: 'I am Priya.',
      speakShort: "I'm Priya.",
    },
    {
      id: 'mynameis',
      fullPrefix: 'My name ',
      droppedPart: 'i',
      keptSuffix: 's',
      contracted: "My name's",
      exampleName: 'Lucas.',
      speakFull: 'My name is Lucas.',
      speakShort: "My name's Lucas.",
    },
  ],
  morphChallenges: [
    {
      id: 'c1',
      prompt: 'I am Nora.',
      options: ["I'm Nora.", "I's Nora.", 'Am Nora.'],
      answer: "I'm Nora.",
    },
    {
      id: 'c2',
      prompt: 'My name is Arun.',
      options: ["My name're Arun.", "My name's Arun.", "My's name Arun."],
      answer: "My name's Arun.",
    },
  ],
  snapGoals: [
    {
      id: 'g1',
      prompt: 'Build a formal intro for Tara using "My name".',
      subject: 'My name',
      verb: 'is',
      name: 'Tara.',
      validVerbForSubject: { 'My name': 'is', I: 'am' },
    },
    {
      id: 'g2',
      prompt: 'Build a direct intro for Lucas using "I".',
      subject: 'I',
      verb: 'am',
      name: 'Lucas.',
      validVerbForSubject: { 'My name': 'is', I: 'am' },
    },
  ],
  snapTray: {
    subjects: [
      { id: 's-myname', role: 'subject', label: 'My name' },
      { id: 's-i', role: 'subject', label: 'I' },
    ],
    verbs: [
      { id: 'v-is', role: 'verb', label: 'is' },
      { id: 'v-am', role: 'verb', label: 'am' },
    ],
    names: [
      { id: 'n-tara', role: 'name', label: 'Tara.' },
      { id: 'n-lucas', role: 'name', label: 'Lucas.' },
    ],
  },
  listenOrder: {
    portraits: [
      {
        id: 'p-maya',
        name: 'Maya',
        line: 'Hello! My name is Maya.',
        avatarId: 'maya',
        accent: '#0F766E',
        accentSoft: '#E7F4F2',
      },
      {
        id: 'p-lucas',
        name: 'Lucas',
        line: "Hi! I'm Lucas.",
        avatarId: 'lucas',
        accent: '#0369A1',
        accentSoft: '#E8F3FA',
      },
      {
        id: 'p-priya',
        name: 'Priya',
        line: "Hello! I'm Priya.",
        avatarId: 'priya',
        accent: '#C2410C',
        accentSoft: '#FCF0E9',
      },
      {
        id: 'p-devon',
        name: 'Devon',
        line: "Hi! My name's Devon.",
        avatarId: 'devon',
        accent: '#6D28D9',
        accentSoft: '#F2EDFD',
      },
    ],
    // Speaking order played aloud
    sequenceIds: ['p-priya', 'p-devon', 'p-maya', 'p-lucas'],
  },
  flowColumns: {
    greetings: ['Hi!', 'Hello!'],
    subjects: ['My name', 'I'],
    verbs: ['is', 'am'],
    names: ['Asha.', 'Liam.', 'Nora.'],
  },
  flowTargetCount: 4,
};
