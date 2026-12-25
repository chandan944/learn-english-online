import type { LocalizedVocabGloss, SourceLanguage } from '../types';
import { DE_WAVE_01 } from './de/wave01';
import { HI_WAVE_01 } from './hi/wave01';

const HI_VOCAB_MAP: Record<string, LocalizedVocabGloss> = {
  ...HI_WAVE_01,
};

const DE_VOCAB_MAP: Record<string, LocalizedVocabGloss> = {
  ...DE_WAVE_01,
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
