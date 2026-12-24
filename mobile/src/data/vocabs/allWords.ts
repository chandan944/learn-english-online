import type { ModularVocabEntry } from './types';
import { WAVE_01_WORDS } from './wave01';
import { WAVE_02_WORDS } from './wave02';
import { WAVE_03_WORDS } from './wave03';

export const ALL_VOCAB_WORDS: ModularVocabEntry[] = [
  ...WAVE_01_WORDS,
  ...WAVE_02_WORDS,
  ...WAVE_03_WORDS,
];
