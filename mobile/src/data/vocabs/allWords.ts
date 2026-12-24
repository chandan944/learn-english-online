import type { ModularVocabEntry } from './types';
import { WAVE_01_WORDS } from './wave01';
import { WAVE_02_WORDS } from './wave02';

export const ALL_VOCAB_WORDS: ModularVocabEntry[] = [
  ...WAVE_01_WORDS,
  ...WAVE_02_WORDS,
];
