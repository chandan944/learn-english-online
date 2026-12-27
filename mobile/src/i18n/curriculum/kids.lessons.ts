import { useI18n } from '../I18nContext';
import type { SourceLanguage } from '../types';
import { DE_KIDS_LESSONS } from './kids.lessons.de';
import { HI_KIDS_LESSONS } from './kids.lessons.hi';
import { ZH_KIDS_LESSONS } from './kids.lessons.zh';
import { ES_KIDS_LESSONS } from './kids.lessons.es';
import { AR_KIDS_LESSONS } from './kids.lessons.ar';
import { FR_KIDS_LESSONS } from './kids.lessons.fr';
import type { KidsLessonsLocale } from './kids.lessons.types';

const BUNDLES: Partial<Record<SourceLanguage, KidsLessonsLocale>> = {
  hi: HI_KIDS_LESSONS,
  de: DE_KIDS_LESSONS,
  zh: ZH_KIDS_LESSONS,
  es: ES_KIDS_LESSONS,
  ar: AR_KIDS_LESSONS,
  fr: FR_KIDS_LESSONS,
};

export function useKidsLessonsLocale(): KidsLessonsLocale | null {
  const { sourceLang, showNativeHints } = useI18n();
  if (sourceLang === 'en' || !showNativeHints) return null;
  return BUNDLES[sourceLang] ?? null;
}
