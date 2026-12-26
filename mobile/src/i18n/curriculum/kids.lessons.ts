import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { DE_KIDS_LESSONS } from './kids.lessons.de';
import { HI_KIDS_LESSONS } from './kids.lessons.hi';
import type { KidsLessonsLocale } from './kids.lessons.types';

const BUNDLES: Partial<Record<SourceLanguage, KidsLessonsLocale>> = {
  hi: HI_KIDS_LESSONS,
  de: DE_KIDS_LESSONS,
};

export function useKidsLessonsLocale(): KidsLessonsLocale | null {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return null;
  return BUNDLES[sourceLang] ?? null;
}
