import type { AvatarId } from '../components/AvatarSvg';

export interface MyProfile {
  displayName: string;
  handle: string;
  avatarId: AvatarId;
  dailyGoal: number;
  bio: string;
  xp?: number;
  streakDays?: number;
  lastStudyDate?: string;
}

export interface PeerProfile {
  id: string;
  displayName: string;
  handle: string;
  avatarId: AvatarId;
  unitCode: string;
  focus: string;
  xp: number;
  relation: 'friend' | 'incoming' | 'outgoing' | 'suggested';
  isCloud?: boolean;
}

export interface ChatMsg {
  id: string;
  peerId: string;
  sender: 'me' | 'peer';
  body: string;
  createdAt: number;
}

export interface CloudSession {
  uid: string;
  email: string | null;
  isAnonymous: boolean;
  idToken: string;
  refreshToken: string;
  expiresAt: number;
  edgeUrl: string;
  firebaseApiKey: string;
  lastSyncedAt: number;
}

export interface SocialData {
  profile: MyProfile;
  peers: PeerProfile[];
  messages: ChatMsg[];
  unread: Record<string, number>;
}

export const isLocalPracticePeer = (peerId: string): boolean => peerId.startsWith('peer-');

export const INITIAL_SOCIAL: SocialData = {
  profile: {
    displayName: 'Guest Learner',
    handle: '@learner',
    avatarId: 'devon',
    dailyGoal: 3,
    bio: 'Building calm daily English fluency.',
    xp: 120,
    streakDays: 1,
    lastStudyDate: '',
  },
  peers: [
    { id: 'peer-maya', displayName: 'Maya', handle: '@maya_l1', avatarId: 'maya', unitCode: '12', focus: 'Daily speaking & cafes', xp: 680, relation: 'friend' },
    { id: 'peer-arun', displayName: 'Arun', handle: '@arun_k', avatarId: 'arun', unitCode: '21', focus: 'Town, jobs & interviews', xp: 540, relation: 'incoming' },
    { id: 'peer-nora', displayName: 'Nora', handle: '@nora_b', avatarId: 'nora', unitCode: '30', focus: 'Countries, travel & food', xp: 420, relation: 'suggested' },
    { id: 'peer-lucas', displayName: 'Lucas', handle: '@lucas_m', avatarId: 'lucas', unitCode: '36', focus: 'Sports, past tense & chat', xp: 310, relation: 'suggested' },
  ],
  messages: [
    {
      id: 'welcome-1',
      peerId: 'peer-maya',
      sender: 'peer',
      body: "Hi! My name's Maya. Want to practice greetings or a cafe dialogue together?",
      createdAt: Date.now() - 1000 * 60 * 10,
    },
  ],
  unread: { 'peer-maya': 1 },
};

export const replyForPeer = (peer: PeerProfile, text: string): string => {
  const lower = text.toLowerCase();
  if (lower.includes('latte') || lower.includes('croissant') || lower.includes('bill') || lower.includes('check') || lower.includes('muffin')) {
    return "Coming right up! Anything else with your order, or would you like it to go?";
  }
  if (lower.includes('flight') || lower.includes('gate') || lower.includes('baggage') || lower.includes('passport') || lower.includes('taxi')) {
    return 'Gate B4 is straight ahead past security. Have a wonderful trip!';
  }
  if (lower.includes('jacket') || lower.includes('sneakers') || lower.includes('size') || lower.includes('sale') || lower.includes('return')) {
    return 'Yes! We have medium and small at the fitting mirror right over there.';
  }
  if (lower.includes('head') || lower.includes('knee') || lower.includes('sore') || lower.includes('pills') || lower.includes('fever')) {
    return 'Rest up and drink plenty of water! Take one tablet after dinner.';
  }
  if (lower.includes('agenda') || lower.includes('presentation') || lower.includes('consensus') || lower.includes('touch base') || lower.includes('call')) {
    return 'Great point—let\'s add that action item to the agenda and touch base tomorrow.';
  }
  if (lower.includes('hiking') || lower.includes('lunch') || lower.includes('sunday') || lower.includes('saturday')) {
    return 'Sunday afternoon sounds great! Let\'s meet by the park cafe around 2 PM.';
  }
  if (lower.includes('my name') || lower.includes("i'm ") || lower.includes('i am ')) {
    return `Nice to meet you! I'm ${peer.displayName}. Where are you joining from?`;
  }
  if (lower.includes('hi') || lower.includes('hello')) {
    return `Hello! Try introducing yourself using "My name's..." or ask me how my week is going.`;
  }
  if (lower.includes('from')) {
    return 'Awesome! What do you enjoy doing in your free time?';
  }
  if (lower.includes('?')) {
    return `Great question! I'm practicing Unit ${peer.unitCode} today—what are you studying right now?`;
  }
  return 'Natural phrasing! Try adding a polite follow-up question to keep the dialogue flowing.';
};
