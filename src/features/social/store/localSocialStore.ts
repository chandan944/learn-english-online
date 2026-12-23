import type { StorageAdapter } from '../../../core/storage/storage';
import { createDefaultSocialState } from '../data/starterPeers';
import type { SocialState } from '../types';

const SOCIAL_KEY = 'learn-english-online.social.v1';

export const loadSocialState = (storage: StorageAdapter): SocialState => {
  const raw = storage.getItem(SOCIAL_KEY);
  if (!raw) return createDefaultSocialState();
  try {
    const parsed = JSON.parse(raw) as SocialState;
    if (!parsed.profile || !Array.isArray(parsed.peers) || !Array.isArray(parsed.messages)) {
      return createDefaultSocialState();
    }
    return parsed;
  } catch {
    return createDefaultSocialState();
  }
};

export const saveSocialState = (storage: StorageAdapter, state: SocialState): void => {
  storage.setItem(SOCIAL_KEY, JSON.stringify(state));
};

export const exportBackupJson = (
  social: SocialState,
  completedUnits: Set<string>
): string =>
  JSON.stringify(
    {
      app: 'learn-english-online',
      exportedAt: new Date().toISOString(),
      completedUnits: Array.from(completedUnits),
      profile: {
        displayName: social.profile.displayName,
        handle: social.profile.handle,
        avatarId: social.profile.avatarId,
        dailyGoal: social.profile.dailyGoal,
        bio: social.profile.bio,
      },
      messages: social.messages,
    },
    null,
    2
  );
