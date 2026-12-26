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
  'demo-alex',
]);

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
  peers: [],
  messages: [],
  unread: {},
};
