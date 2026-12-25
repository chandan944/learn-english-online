import type { LocalizedVocabGloss, SourceLanguage } from '../types';
import { DE_WAVE_01 } from './de/wave01';
import { DE_WAVE_02 } from './de/wave02';
import { DE_WAVE_03 } from './de/wave03';
import { DE_WAVE_04 } from './de/wave04';
import { DE_WAVE_05 } from './de/wave05';
import { DE_WAVE_06 } from './de/wave06';
import { DE_WAVE_07 } from './de/wave07';
import { DE_WAVE_08 } from './de/wave08';
import { DE_WAVE_09 } from './de/wave09';
import { DE_WAVE_10 } from './de/wave10';
import { DE_WAVE_11 } from './de/wave11';
import { DE_WAVE_12 } from './de/wave12';
import { HI_WAVE_01 } from './hi/wave01';
import { HI_WAVE_02 } from './hi/wave02';
import { HI_WAVE_03 } from './hi/wave03';
import { HI_WAVE_04 } from './hi/wave04';
import { HI_WAVE_05 } from './hi/wave05';
import { HI_WAVE_06 } from './hi/wave06';
import { HI_WAVE_07 } from './hi/wave07';
import { HI_WAVE_08 } from './hi/wave08';
import { HI_WAVE_09 } from './hi/wave09';
import { HI_WAVE_10 } from './hi/wave10';
import { HI_WAVE_11 } from './hi/wave11';
import { HI_WAVE_12 } from './hi/wave12';

const HI_VOCAB_MAP: Record<string, LocalizedVocabGloss> = {
  ...HI_WAVE_01,
  ...HI_WAVE_02,
  ...HI_WAVE_03,
  ...HI_WAVE_04,
  ...HI_WAVE_05,
  ...HI_WAVE_06,
  ...HI_WAVE_07,
  ...HI_WAVE_08,
  ...HI_WAVE_09,
  ...HI_WAVE_10,
  ...HI_WAVE_11,
  ...HI_WAVE_12,
};

const DE_VOCAB_MAP: Record<string, LocalizedVocabGloss> = {
  ...DE_WAVE_01,
  ...DE_WAVE_02,
  ...DE_WAVE_03,
  ...DE_WAVE_04,
  ...DE_WAVE_05,
  ...DE_WAVE_06,
  ...DE_WAVE_07,
  ...DE_WAVE_08,
  ...DE_WAVE_09,
  ...DE_WAVE_10,
  ...DE_WAVE_11,
  ...DE_WAVE_12,
};

export function getVocabGloss(
  wordId: string,
  lang: SourceLanguage,
): LocalizedVocabGloss | null {
  if (lang === 'hi') return HI_VOCAB_MAP[wordId] ?? null;
  if (lang === 'de') return DE_VOCAB_MAP[wordId] ?? null;
  return null;
}

export function formatGlossTitle(
  gloss: LocalizedVocabGloss | null,
  lang: SourceLanguage,
  showTranslit: boolean,
): string | null {
  if (!gloss) return null;
  if (lang === 'hi' && showTranslit && gloss.translit) {
    return `${gloss.native} · ${gloss.translit}`;
  }
  return gloss.native;
}
