import type { AvatarId } from '../components/AvatarSvg';
import type { SourceLanguage } from '../i18n/types';

export interface MyProfile {
  displayName: string;
  handle: string;
  avatarId: AvatarId;
  dailyGoal: number;
  bio: string;
  xp?: number;
  streakDays?: number;
  lastStudyDate?: string;
  sourceLang?: SourceLanguage;
  showNativeHints?: boolean;
  showTranslit?: boolean;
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

export type ChatMsgStatus = 'pending' | 'sent' | 'delivered';

export interface ChatMsg {
  id: string;
  peerId: string;
  sender: 'me' | 'peer';
  body: string;
  createdAt: number;
  status?: ChatMsgStatus;
}

export interface CloudSession {
  uid: string;
  email: string | null;
  displayName?: string | null;
  isAnonymous: boolean;
  idToken: string;
  refreshToken: string;
  expiresAt: number;
  edgeUrl: string;
  firebaseApiKey: string;
  lastSyncedAt: number;
  edgeToken?: string;
  edgeTokenExpiresAt?: number;
  pushToken?: string;
}

export interface SocialData {
  profile: MyProfile;
  peers: PeerProfile[];
  messages: ChatMsg[];
  unread: Record<string, number>;
}

export const LEGACY_BOT_IDS = new Set([
  'peer-maya',
  'peer-arun',
  'peer-nora',
  'peer-lucas',
]);

export const DEMO_PEER_ID = 'demo-alex';

export const DEMO_PEER: PeerProfile = {
  id: DEMO_PEER_ID,
  displayName: 'Alex Morgan (Demo)',
  handle: '@alex_demo',
  avatarId: 'lucas',
  unitCode: '12',
  focus: 'Practice buddy · Replies right away',
  xp: 340,
  relation: 'friend',
  isCloud: false,
};

export const INITIAL_DEMO_MESSAGE: ChatMsg = {
  id: 'm-demo-welcome',
  peerId: DEMO_PEER_ID,
  sender: 'peer',
  body: 'Hi! I am Alex, your demo chat friend. Say hello or practice a sentence from Sunny Cafe!',
  createdAt: 1700000000000,
};

export function ensureDemoPeer(peers: PeerProfile[]): PeerProfile[] {
  if (peers.some((p) => p.id === DEMO_PEER_ID)) return peers;
  return [DEMO_PEER, ...peers];
}

export function generateDemoReply(userText: string, turnIndex: number): string {
  const lower = userText.trim().toLowerCase();
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(lower)) {
    return 'Hello! Nice to meet you! How is your day going today?';
  }
  if (/how are you|doing (good|great|well)|i am (good|fine|great)/.test(lower)) {
    return 'I am glad to hear that! What would you like to talk about — food, travel, or hobbies?';
  }
  if (/coffee|tea|juice|cafe|croissant|muffin|order/.test(lower)) {
    return 'That sounds delicious! At Sunny Cafe, I always order a large iced tea and a warm croissant.';
  }
  if (/family|mother|father|sister|brother|cousin|pet|dog|cat/.test(lower)) {
    return 'That is lovely! I have a friendly dog named Max. Do you have any pets or a big family?';
  }
  if (/weather|rain|sunny|cold|warm|travel|trip|vacation|visit/.test(lower)) {
    return 'It is sunny here today! Travel and weather are fun topics. Where would you like to visit?';
  }
  if (/hobby|hobbies|weekend|music|read|book|sport|cook/.test(lower)) {
    return 'Nice! I enjoy reading books and listening to calm music. What do you enjoy on weekends?';
  }
  if (/practice english|want to practice/.test(lower)) {
    return 'Yes, let us practice! Tell me one thing you did this morning in simple English.';
  }
  if (/thank|thanks|bye|see you|good night/.test(lower)) {
    return 'You are welcome! Keep practicing every day — you are doing great!';
  }
  if (lower.includes('?')) {
    return 'Great question! I study English for 15 minutes every evening. What is your favorite way to learn?';
  }
  const followUps = [
    'Nice sentence! Can you tell me what your favorite food or drink is?',
    'Well said! Where are you practicing English from today?',
    'Awesome! Try using "because" in your next message to make a longer sentence.',
    'That is great! What hobbies do you enjoy on weekends?',
  ];
  return followUps[turnIndex % followUps.length];
}

export const INITIAL_SOCIAL: SocialData = {
  profile: {
    displayName: 'Guest Learner',
    handle: '@learner',
    avatarId: 'devon',
    dailyGoal: 3,
    bio: 'Building daily English fluency.',
    xp: 120,
    streakDays: 1,
    lastStudyDate: '',
  },
  peers: [DEMO_PEER],
  messages: [INITIAL_DEMO_MESSAGE],
  unread: {},
};
