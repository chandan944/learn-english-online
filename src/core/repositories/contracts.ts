import type { Chapter, CurriculumUnit, TrackTab } from '../../features/path/types';
import type { LibraryBook } from '../../features/library/types';
import type { AudioAdapter } from '../audio/audio';
import type { HapticsAdapter } from '../haptics/haptics';
import type { StorageAdapter } from '../storage/storage';

export interface CurriculumRepository {
  getTracks(): TrackTab[];
  getLevel1Chapters(): Chapter[];
  getLevel1Units(): CurriculumUnit[];
  getLibraryBooks(): LibraryBook[];
}

export interface ProgressRepository {
  loadCompletedUnitCodes(): Set<string>;
  saveCompletedUnitCodes(codes: Set<string>): void;
}

/** Future Step 4 contract — backed by Firebase Auth + Firestore Spark tier. */
export interface LearnerProfile {
  id: string;
  displayName: string;
  handle: string;
  currentLevel: number;
  currentUnitCode: string;
  dailyGoal: number;
}

export interface AuthRepository {
  getCurrentLearner(): Promise<LearnerProfile | null>;
  signOut(): Promise<void>;
}

/** Future Step 4–5 contracts — backed by Firestore realtime + Spring Boot validation API. */
export interface FriendRequest {
  id: string;
  fromLearnerId: string;
  toLearnerId: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  body: string;
  unitPromptCode?: string;
  createdAt: string;
}

export interface AppServices {
  storage: StorageAdapter;
  audio: AudioAdapter;
  haptics: HapticsAdapter;
  curriculum: CurriculumRepository;
  progress: ProgressRepository;
}
