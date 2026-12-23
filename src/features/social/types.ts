import type { AvatarId } from '../../design-system/icons/AvatarSet';

export interface MyProfile {
  id: string;
  authUid?: string;
  email?: string;
  displayName: string;
  handle: string;
  avatarId: AvatarId;
  dailyGoal: number;
  bio: string;
  isSignedIn: boolean;
}

export interface PeerProfile {
  id: string;
  displayName: string;
  handle: string;
  avatarId: AvatarId;
  level: number;
  unitCode: string;
  focus: string;
  isDemoPeer: boolean;
  relation: 'friend' | 'incoming' | 'outgoing' | 'suggested';
}

export interface LocalChatMessage {
  id: string;
  peerId: string;
  sender: 'me' | 'peer';
  body: string;
  promptCode?: string;
  createdAt: number;
}

export interface SocialState {
  profile: MyProfile;
  peers: PeerProfile[];
  messages: LocalChatMessage[];
  unreadByPeer: Record<string, number>;
}
