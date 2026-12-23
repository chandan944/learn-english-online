import type { LocalChatMessage, PeerProfile, SocialState } from '../types';

export const STARTER_PEERS: PeerProfile[] = [
  {
    id: 'peer-maya',
    displayName: 'Maya',
    handle: '@maya_l1',
    avatarId: 'maya',
    level: 1,
    unitCode: '01',
    focus: 'Daily speaking & introductions',
    isDemoPeer: true,
    relation: 'friend',
  },
  {
    id: 'peer-arun',
    displayName: 'Arun',
    handle: '@arun_k',
    avatarId: 'arun',
    level: 1,
    unitCode: '03',
    focus: 'Pronunciation & work chats',
    isDemoPeer: true,
    relation: 'incoming',
  },
  {
    id: 'peer-nora',
    displayName: 'Nora',
    handle: '@nora_b',
    avatarId: 'nora',
    level: 1,
    unitCode: '02',
    focus: 'Travel & countries vocab',
    isDemoPeer: true,
    relation: 'suggested',
  },
  {
    id: 'peer-lucas',
    displayName: 'Lucas',
    handle: '@lucas_m',
    avatarId: 'lucas',
    level: 1,
    unitCode: '04',
    focus: 'Casual everyday phrases',
    isDemoPeer: true,
    relation: 'suggested',
  },
];

export const STARTER_MESSAGES: LocalChatMessage[] = [
  {
    id: 'msg-welcome-1',
    peerId: 'peer-maya',
    sender: 'peer',
    body: "Hi! My name's Maya. Want to practice Unit 01 introductions together?",
    promptCode: '01',
    createdAt: Date.now() - 1000 * 60 * 12,
  },
];

export const createDefaultSocialState = (): SocialState => ({
  profile: {
    id: 'local-guest',
    displayName: 'Guest Learner',
    handle: '@learner',
    avatarId: 'devon',
    dailyGoal: 3,
    bio: 'Building calm daily English fluency.',
    isSignedIn: false,
  },
  peers: STARTER_PEERS,
  messages: STARTER_MESSAGES,
  unreadByPeer: {
    'peer-maya': 1,
  },
});

export const buildPracticeReply = (peer: PeerProfile, userText: string): string => {
  const lower = userText.toLowerCase();
  if (lower.includes("my name") || lower.includes("i'm ") || lower.includes('i am ')) {
    return `Nice to meet you! I'm ${peer.displayName}. Where are you joining from?`;
  }
  if (lower.includes('hi') || lower.includes('hello')) {
    return `Hello! Great start. Try introducing yourself with "My name's..." or "I'm...".`;
  }
  if (lower.includes('from') || lower.includes('live')) {
    return 'Awesome! That sounds super natural. What do you enjoy doing in your free time?';
  }
  if (lower.includes('?')) {
    return `I'm practicing Unit ${peer.unitCode} today! What unit are you working on?`;
  }
  return `Clean sentence! Try adding a question at the end to keep our dialogue going.`;
};

export const UNIT_PHRASE_HELPERS: Array<{ label: string; text: string }> = [
  { label: 'Casual intro', text: "Hi! My name's " },
  { label: 'Formal intro', text: 'Hello! I am ' },
  { label: 'Ask back', text: "What's your name?" },
  { label: 'Nice reply', text: 'Nice to meet you!' },
];
