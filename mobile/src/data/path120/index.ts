import { GRAMMAR_120_CHAPTERS } from './chapters';
import { ENRICH_G001_020 } from './enrich001_020';
import { ENRICH_G021_040 } from './enrich021_040';
import { ENRICH_G041_060 } from './enrich041_060';
import { ENRICH_G061_080 } from './enrich061_080';
import { ENRICH_G081_100 } from './enrich081_100';
import { ENRICH_G101_120 } from './enrich101_120';
import { UNITS_G001_020 } from './g001_020';
import { UNITS_G021_040 } from './g021_040';
import { UNITS_G041_060 } from './g041_060';
import { UNITS_G061_080 } from './g061_080';
import { UNITS_G081_100 } from './g081_100';
import { UNITS_G101_120 } from './g101_120';
import type { GrammarChapter, GrammarLevelUnit, GrammarUnitEnrichment } from './types';

export * from './types';
export { GRAMMAR_120_CHAPTERS };
export { PATH_CHAPTER_BANNERS, PATH_SCENE_ART, type PathSceneArtId } from './pathArt';

const ENRICHMENTS: Record<string, GrammarUnitEnrichment> = {
  ...ENRICH_G001_020,
  ...ENRICH_G021_040,
  ...ENRICH_G041_060,
  ...ENRICH_G061_080,
  ...ENRICH_G081_100,
  ...ENRICH_G101_120,
};

const RAW_GRAMMAR_120_UNITS: GrammarLevelUnit[] = [
  ...UNITS_G001_020,
  ...UNITS_G021_040,
  ...UNITS_G041_060,
  ...UNITS_G061_080,
  ...UNITS_G081_100,
  ...UNITS_G101_120,
];

export const GRAMMAR_120_UNITS: GrammarLevelUnit[] = RAW_GRAMMAR_120_UNITS.map((unit) => {
  const extra = ENRICHMENTS[unit.code];
  if (!extra) return unit;
  return {
    ...unit,
    mechanic: extra.mechanic,
    heroVisual: extra.heroVisual,
    formulaTiles: extra.formulaTiles ?? unit.formulaTiles,
    examples: extra.examples,
    visualLab: extra.visualLab,
    readingCard: extra.readingCard ?? unit.readingCard,
    drills: extra.drills,
  };
});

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
