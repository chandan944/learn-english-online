import type { AvatarId } from '../components/AvatarSvg';

export interface MyProfile {
  displayName: string;
  handle: string;
  avatarId: AvatarId;
  dailyGoal: number;
  bio: string;
}

export interface PeerProfile {
  id: string;
  displayName: string;
  handle: string;
  avatarId: AvatarId;
  unitCode: string;
  focus: string;
  relation: 'friend' | 'incoming' | 'outgoing' | 'suggested';
}

export interface ChatMsg {
  id: string;
  peerId: string;
  sender: 'me' | 'peer';
  body: string;
  createdAt: number;
}

export interface SocialData {
  profile: MyProfile;
  peers: PeerProfile[];
  messages: ChatMsg[];
  unread: Record<string, number>;
}

export const INITIAL_SOCIAL: SocialData = {
  profile: {
    displayName: 'Guest Learner',
    handle: '@learner',
    avatarId: 'devon',
    dailyGoal: 3,
    bio: 'Building calm daily English fluency.',
  },
  peers: [
    { id: 'peer-maya', displayName: 'Maya', handle: '@maya_l1', avatarId: 'maya', unitCode: '01', focus: 'Daily speaking & intros', relation: 'friend' },
    { id: 'peer-arun', displayName: 'Arun', handle: '@arun_k', avatarId: 'arun', unitCode: '03', focus: 'Ages & work chats', relation: 'incoming' },
    { id: 'peer-nora', displayName: 'Nora', handle: '@nora_b', avatarId: 'nora', unitCode: '02', focus: 'Countries & travel vocab', relation: 'suggested' },
    { id: 'peer-lucas', displayName: 'Lucas', handle: '@lucas_m', avatarId: 'lucas', unitCode: '04', focus: 'Family & everyday chat', relation: 'suggested' },
  ],
  messages: [
    {
      id: 'welcome-1',
      peerId: 'peer-maya',
      sender: 'peer',
      body: "Hi! My name's Maya. Want to practice Unit 01 introductions together?",
      createdAt: Date.now() - 1000 * 60 * 10,
    },
  ],
  unread: { 'peer-maya': 1 },
};

export const replyForPeer = (peer: PeerProfile, text: string): string => {
  const lower = text.toLowerCase();
  if (lower.includes("my name") || lower.includes("i'm ") || lower.includes('i am ')) {
    return `Nice to meet you! I'm ${peer.displayName}. Where are you from?`;
  }
  if (lower.includes('hi') || lower.includes('hello')) {
    return `Hello! Try introducing yourself using "My name's..." or "I'm...".`;
  }
  if (lower.includes('from')) {
    return 'Awesome! What do you enjoy doing in your free time?';
  }
  if (lower.includes('?')) {
    return `I'm practicing Unit ${peer.unitCode} today! What unit are you on?`;
  }
  return 'Clean sentence! Add a quick question at the end to keep chatting.';
};
