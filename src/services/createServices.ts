import { createWebSpeechAdapter } from '../core/audio/audio';
import { createWebHapticsAdapter } from '../core/haptics/haptics';
import type { AppServices } from '../core/repositories/contracts';
import { createLocalStorageAdapter } from '../core/storage/storage';
import {
  createLocalCurriculumRepository,
  createLocalProgressRepository,
} from './local/localRepositories';

/**
 * Composition root for the entire app.
 * Steps 4–6 will swap/compose Firebase + Spring Boot repositories here
 * without rewriting any screen or feature component.
 */
export const createAppServices = (): AppServices => {
  const storage = createLocalStorageAdapter();
  return {
    storage,
    audio: createWebSpeechAdapter(),
    haptics: createWebHapticsAdapter(),
    curriculum: createLocalCurriculumRepository(),
    progress: createLocalProgressRepository(storage),
  };
};
