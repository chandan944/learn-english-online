import { GRAMMAR_120_CHAPTERS } from './chapters';
import { UNITS_G001_020 } from './g001_020';
import { UNITS_G021_040 } from './g021_040';
import { UNITS_G041_060 } from './g041_060';
import { UNITS_G061_080 } from './g061_080';
import { UNITS_G081_100 } from './g081_100';
import { UNITS_G101_120 } from './g101_120';
import type { GrammarChapter, GrammarLevelUnit } from './types';

export * from './types';
export { GRAMMAR_120_CHAPTERS };

export const GRAMMAR_120_UNITS: GrammarLevelUnit[] = [
  ...UNITS_G001_020,
  ...UNITS_G021_040,
  ...UNITS_G041_060,
  ...UNITS_G061_080,
  ...UNITS_G081_100,
  ...UNITS_G101_120,
];

export const GRAMMAR_120_MAP: Record<string, GrammarLevelUnit> = Object.fromEntries(
  GRAMMAR_120_UNITS.map((u) => [u.code, u])
);

export const GRAMMAR_120_CHAPTER_MAP: Record<string, GrammarChapter> = Object.fromEntries(
  GRAMMAR_120_CHAPTERS.map((c) => [c.id, c])
);

export function resolveGrammarUnit(code?: string | null): GrammarLevelUnit | undefined {
  if (!code) return undefined;
  return GRAMMAR_120_MAP[code];
}

export function resolveGrammarNextCode(code: string): string | null {
  const idx = GRAMMAR_120_UNITS.findIndex((u) => u.code === code);
  if (idx < 0 || idx + 1 >= GRAMMAR_120_UNITS.length) return null;
  return GRAMMAR_120_UNITS[idx + 1].code;
}
