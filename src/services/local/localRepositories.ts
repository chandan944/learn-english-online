import type {
  CurriculumRepository,
  ProgressRepository,
} from '../../core/repositories/contracts';
import type { StorageAdapter } from '../../core/storage/storage';
import { LIBRARY_BOOKS } from '../../features/library/data/books';
import {
  LEVEL_1_CHAPTERS,
  LEVEL_1_UNITS,
  TRACK_TABS,
} from '../../features/path/data/level1';

const COMPLETED_KEY = 'learn-english-online.completedUnits.v1';

export const createLocalCurriculumRepository = (): CurriculumRepository => ({
  getTracks: () => TRACK_TABS,
  getLevel1Chapters: () => LEVEL_1_CHAPTERS,
  getLevel1Units: () => LEVEL_1_UNITS,
  getLibraryBooks: () => LIBRARY_BOOKS,
});

export const createLocalProgressRepository = (
  storage: StorageAdapter
): ProgressRepository => ({
  loadCompletedUnitCodes() {
    const raw = storage.getItem(COMPLETED_KEY);
    if (!raw) return new Set();
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  },
  saveCompletedUnitCodes(codes) {
    storage.setItem(COMPLETED_KEY, JSON.stringify(Array.from(codes)));
  },
});
