import type { Chapter, ChapterId, CurriculumUnit } from '../../data/pathTypes';
import { useI18n } from '../I18nContext';
import type {
  LocalizedChapterText,
  LocalizedUnitText,
  SourceLanguage,
  UnitBridgeInfo,
} from '../types';
import { DE_CHAPTERS, DE_UNITS } from './level1.de';
import { HI_CHAPTERS, HI_UNITS } from './level1.hi';
import { ZH_CHAPTERS, ZH_UNITS } from './level1.zh';
import { ES_CHAPTERS, ES_UNITS } from './level1.es';
import { AR_CHAPTERS, AR_UNITS } from './level1.ar';
import { FR_CHAPTERS, FR_UNITS } from './level1.fr';
import { getL34HubOverlay } from './level34.base';

const CHAPTERS_BY_LANG: Partial<
  Record<SourceLanguage, Partial<Record<ChapterId, LocalizedChapterText>>>
> = {
  hi: HI_CHAPTERS,
  de: DE_CHAPTERS,
  zh: ZH_CHAPTERS,
  es: ES_CHAPTERS,
  ar: AR_CHAPTERS,
  fr: FR_CHAPTERS,
};

const UNITS_BY_LANG: Partial<Record<SourceLanguage, Record<string, LocalizedUnitText>>> = {
  hi: HI_UNITS,
  de: DE_UNITS,
  zh: ZH_UNITS,
  es: ES_UNITS,
  ar: AR_UNITS,
  fr: FR_UNITS,
};

export function registerLevel1Chapters(
  lang: Exclude<SourceLanguage, 'en'>,
  chapters: Partial<Record<ChapterId, LocalizedChapterText>>
): void {
  CHAPTERS_BY_LANG[lang] = chapters;
}

export function registerLevel1Units(
  lang: Exclude<SourceLanguage, 'en'>,
  units: Record<string, LocalizedUnitText>
): void {
  UNITS_BY_LANG[lang] = { ...(UNITS_BY_LANG[lang] ?? {}), ...units };
}

export function getLocalizedChapter(
  chapter: Chapter,
  lang: SourceLanguage,
  showNativeHints = true,
): LocalizedChapterText {
  if (lang === 'en' || !showNativeHints) {
    return {
      title: chapter.title,
      shortTitle: chapter.shortTitle,
      summary: chapter.summary,
    };
  }
  return (
    CHAPTERS_BY_LANG[lang]?.[chapter.id] ?? {
      title: chapter.title,
      shortTitle: chapter.shortTitle,
      summary: chapter.summary,
    }
  );
}

export function getLocalizedUnitOverlay(
  code: string,
  lang: SourceLanguage,
  showNativeHints = true,
): LocalizedUnitText | null {
  if (lang === 'en' || !showNativeHints) return null;
  if (code.startsWith('L3-') || code.startsWith('L4-')) {
    return getL34HubOverlay(code, lang);
  }
  return UNITS_BY_LANG[lang]?.[code] ?? null;
}

export function getLocalizedUnit(
  unit: CurriculumUnit,
  lang: SourceLanguage,
  showNativeHints = true,
): {
  title: string;
  subtitle: string;
  nativeTitle: string | null;
  nativeSubtitle: string | null;
  chatPrompt: string;
  nativeChatPrompt: string | null;
  bridge: UnitBridgeInfo | null;
} {
  const ov = getLocalizedUnitOverlay(unit.code, lang, showNativeHints);
  return {
    title: unit.title,
    subtitle: unit.subtitle,
    nativeTitle: ov?.title ?? null,
    nativeSubtitle: ov?.subtitle ?? null,
    chatPrompt: unit.chatPrompt,
    nativeChatPrompt: ov?.chatPrompt ?? null,
    bridge: ov?.bridge ?? null,
  };
}

export function getLocalizedUnitTitle(
  code: string,
  fallbackEnglishTitle: string,
  lang: SourceLanguage,
  showNativeHints = true,
): string {
  const ov = getLocalizedUnitOverlay(code, lang, showNativeHints);
  return ov ? `${fallbackEnglishTitle} · ${ov.title}` : fallbackEnglishTitle;
}

export function getUnitBridge(
  code: string,
  lang: SourceLanguage,
  showNativeHints = true,
): UnitBridgeInfo | null {
  const ov = getLocalizedUnitOverlay(code, lang, showNativeHints);
  return ov?.bridge ?? null;
}

export function useUnitLabels() {
  const {
    t,
    sourceLang,
    showNativeHints,
    showTranslit,
    speakTarget,
    speakNative,
  } = useI18n();

  return {
    sourceLang,
    showNativeHints,
    showTranslit,
    speakTarget,
    speakNative,
    checkAnswer: t('unitCheckAnswer'),
    tryAgain: t('unitTryAgain'),
    nextStep: t('unitNextStep'),
    finishUnit: t('unitFinishUnit'),
    scoreLabel: t('unitScoreLabel'),
    tapToHear: t('unitTapToHear'),
    clear: t('clear'),
    next: t('next'),
    prev: t('prev'),
    listen: t('listen'),
    hear: t('hear'),
    gotIt: t('gotIt'),
  };
}
