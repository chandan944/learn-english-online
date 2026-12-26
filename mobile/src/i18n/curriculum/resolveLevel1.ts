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
import { getL34HubOverlay } from './level34.base';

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
  const map = lang === 'hi' ? HI_CHAPTERS : DE_CHAPTERS;
  return map[chapter.id as ChapterId] ?? {
    title: chapter.title,
    shortTitle: chapter.shortTitle,
    summary: chapter.summary,
  };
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
  const map = lang === 'hi' ? HI_UNITS : DE_UNITS;
  return map[code] ?? null;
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
