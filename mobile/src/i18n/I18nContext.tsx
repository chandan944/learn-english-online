import React, { createContext, useContext, useMemo } from 'react';
import { speakText, tapHaptic } from '../core/adapters';
import { LANGUAGE_TRACKS, type LanguageTrackMeta, type SourceLanguage } from './types';
import { DE_UI } from './ui/de';
import { EN_UI, type UiKey } from './ui/en';
import { HI_UI } from './ui/hi';

const UI_BUNDLES: Record<SourceLanguage, Record<UiKey, string>> = {
  en: EN_UI,
  hi: HI_UI,
  de: DE_UI,
};

export function getUiBundle(lang: SourceLanguage = 'en'): Record<UiKey, string> {
  return UI_BUNDLES[lang] ?? EN_UI;
}

interface I18nContextValue {
  sourceLang: SourceLanguage;
  showNativeHints: boolean;
  showTranslit: boolean;
  trackMeta: LanguageTrackMeta;
  t: (key: UiKey) => string;
  setSourceLang: (lang: SourceLanguage) => void;
  setShowNativeHints: (show: boolean) => void;
  setShowTranslit: (show: boolean) => void;
  speakTarget: (text: string, rate?: number) => void;
  speakNative: (text: string, rate?: number) => void;
}

const I18nContext = createContext<I18nContextValue>({
  sourceLang: 'en',
  showNativeHints: true,
  showTranslit: true,
  trackMeta: LANGUAGE_TRACKS.en,
  t: (k) => EN_UI[k],
  setSourceLang: () => {},
  setShowNativeHints: () => {},
  setShowTranslit: () => {},
  speakTarget: (txt, rate) => speakText(txt, { lang: 'en-US', rate }),
  speakNative: (txt, rate) => speakText(txt, { lang: 'en-US', rate }),
});

export const I18nProvider: React.FC<{
  sourceLang?: SourceLanguage;
  showNativeHints?: boolean;
  showTranslit?: boolean;
  onChangePrefs: (patch: {
    sourceLang?: SourceLanguage;
    showNativeHints?: boolean;
    showTranslit?: boolean;
  }) => void;
  children: React.ReactNode;
}> = ({
  sourceLang = 'en',
  showNativeHints = true,
  showTranslit = true,
  onChangePrefs,
  children,
}) => {
  const value = useMemo<I18nContextValue>(() => {
    const bundle = UI_BUNDLES[sourceLang] ?? EN_UI;
    const trackMeta = LANGUAGE_TRACKS[sourceLang] ?? LANGUAGE_TRACKS.en;

    return {
      sourceLang,
      showNativeHints,
      showTranslit,
      trackMeta,
      t: (key: UiKey) => bundle[key] ?? EN_UI[key],
      setSourceLang: (nextLang) => {
        tapHaptic('light');
        onChangePrefs({ sourceLang: nextLang });
      },
      setShowNativeHints: (nextShow) => {
        tapHaptic('light');
        onChangePrefs({ showNativeHints: nextShow });
      },
      setShowTranslit: (nextTranslit) => {
        tapHaptic('light');
        onChangePrefs({ showTranslit: nextTranslit });
      },
      speakTarget: (text: string, rate?: number) => {
        speakText(text, { lang: 'en-US', rate });
      },
      speakNative: (text: string, rate?: number) => {
        speakText(text, { lang: trackMeta.bcp47, rate });
      },
    };
  }, [sourceLang, showNativeHints, showTranslit, onChangePrefs]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
