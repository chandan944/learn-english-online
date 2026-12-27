import { LANGUAGE_TRACKS, type LocalizedVocabGloss, type SourceLanguage } from '../types';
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
import { DE_WAVE_13 } from './de/wave13';
import { DE_WAVE_14 } from './de/wave14';
import { DE_WAVE_15 } from './de/wave15';
import { DE_WAVE_16 } from './de/wave16';
import { DE_WAVE_17 } from './de/wave17';
import { DE_WAVE_18 } from './de/wave18';
import { DE_WAVE_19 } from './de/wave19';
import { DE_WAVE_20 } from './de/wave20';
import { DE_WAVE_21 } from './de/wave21';
import { DE_WAVE_22 } from './de/wave22';
import { DE_WAVE_23 } from './de/wave23';
import { DE_WAVE_24 } from './de/wave24';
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
import { HI_WAVE_13 } from './hi/wave13';
import { HI_WAVE_14 } from './hi/wave14';
import { HI_WAVE_15 } from './hi/wave15';
import { HI_WAVE_16 } from './hi/wave16';
import { HI_WAVE_17 } from './hi/wave17';
import { HI_WAVE_18 } from './hi/wave18';
import { HI_WAVE_19 } from './hi/wave19';
import { HI_WAVE_20 } from './hi/wave20';
import { HI_WAVE_21 } from './hi/wave21';
import { HI_WAVE_22 } from './hi/wave22';
import { HI_WAVE_23 } from './hi/wave23';
import { HI_WAVE_24 } from './hi/wave24';
import { ZH_VOCAB_MAP } from './zh';
import { ES_VOCAB_MAP } from './es';
import { AR_VOCAB_MAP } from './ar';
import { FR_VOCAB_MAP } from './fr';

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
  ...HI_WAVE_13,
  ...HI_WAVE_14,
  ...HI_WAVE_15,
  ...HI_WAVE_16,
  ...HI_WAVE_17,
  ...HI_WAVE_18,
  ...HI_WAVE_19,
  ...HI_WAVE_20,
  ...HI_WAVE_21,
  ...HI_WAVE_22,
  ...HI_WAVE_23,
  ...HI_WAVE_24,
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
  ...DE_WAVE_13,
  ...DE_WAVE_14,
  ...DE_WAVE_15,
  ...DE_WAVE_16,
  ...DE_WAVE_17,
  ...DE_WAVE_18,
  ...DE_WAVE_19,
  ...DE_WAVE_20,
  ...DE_WAVE_21,
  ...DE_WAVE_22,
  ...DE_WAVE_23,
  ...DE_WAVE_24,
};

const VOCAB_MAPS: Partial<
  Record<Exclude<SourceLanguage, 'en'>, Record<string, LocalizedVocabGloss>>
> = {
  hi: HI_VOCAB_MAP,
  de: DE_VOCAB_MAP,
  zh: ZH_VOCAB_MAP,
  es: ES_VOCAB_MAP,
  ar: AR_VOCAB_MAP,
  fr: FR_VOCAB_MAP,
};

export function registerVocabEntries(
  lang: Exclude<SourceLanguage, 'en'>,
  entries: Record<string, LocalizedVocabGloss>,
): void {
  VOCAB_MAPS[lang] = { ...(VOCAB_MAPS[lang] ?? {}), ...entries };
}

export function getVocabGloss(
  wordId: string,
  lang: SourceLanguage,
): LocalizedVocabGloss | null {
  if (lang === 'en') return null;
  return VOCAB_MAPS[lang]?.[wordId] ?? null;
}

export function formatGlossTitle(
  gloss: LocalizedVocabGloss | null,
  lang: SourceLanguage,
  showTranslit: boolean,
): string | null {
  if (!gloss) return null;
  if (LANGUAGE_TRACKS[lang]?.supportsTranslit && showTranslit && gloss.translit) {
    return `${gloss.native} · ${gloss.translit}`;
  }
  return gloss.native;
}
