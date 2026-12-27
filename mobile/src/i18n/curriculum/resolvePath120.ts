import type { GrammarChapterId } from '../../data/pathTypes';
import type { GrammarChapter, GrammarLevelUnit } from '../../data/path120/types';
import type { LocalizedPath120UnitHint } from '../../screens/games/GrammarLevelRunner';
import type { SourceLanguage } from '../types';
import { PATH120_DE } from './path120.de';
import { PATH120_HI } from './path120.hi';
import { PATH120_ZH } from './path120.zh';
import { PATH120_CHAPTERS_ZH } from './path120.zh.chapters';
import { PATH120_ES } from './path120.es';
import { PATH120_CHAPTERS_ES } from './path120.es.chapters';
import { PATH120_AR } from './path120.ar';
import { PATH120_CHAPTERS_AR } from './path120.ar.chapters';
import { PATH120_FR } from './path120.fr';
import { PATH120_CHAPTERS_FR } from './path120.fr.chapters';

export interface LocalizedGrammarChapterText {
  title: string;
  shortTitle: string;
  summary: string;
}

export const PATH120_CHAPTERS_LOCALIZED: Partial<
  Record<
    Exclude<SourceLanguage, 'en'>,
    Record<GrammarChapterId, LocalizedGrammarChapterText>
  >
> = {
  hi: {
    g_present: {
      title: 'वर्तमान काल और आज्ञार्थक वाक्य',
      shortTitle: 'वर्तमान',
      summary: 'आदतें, तथ्य, नकारात्मक वाक्य, प्रश्न, वर्तमान सतत और सीधे आदेश।',
    },
    g_past: {
      title: 'भूतकाल और पुरानी आदतें',
      shortTitle: 'भूतकाल',
      summary: 'पूर्ण भूतकाल, वर्तमान पूर्ण संबंध, पूर्व भूतकाल और used to / would।',
    },
    g_future: {
      title: 'भविष्य काल और समयरेखा',
      shortTitle: 'भविष्य',
      summary: 'going to योजनाएँ, will निर्णय, तय कार्यक्रम और भविष्य पूर्ण।',
    },
    g_passive: {
      title: 'कर्मवाच्य (Passive Voice)',
      shortTitle: 'कर्मवाच्य',
      summary: 'वर्तमान, भूत, भविष्य, मॉडल और समाचारों की कर्मवाच्य रचनाएँ।',
    },
    g_conditionals: {
      title: 'शर्तिया वाक्य और इच्छाएँ',
      shortTitle: 'शर्तिया',
      summary: 'Zero, 1st, 2nd, 3rd कंडीशनल, संभावना और wish / regret।',
    },
    g_questions: {
      title: 'प्रश्न, टैग और छोटे उत्तर',
      shortTitle: 'प्रश्न',
      summary: 'सहायक उलटफेर, Wh- शब्द, विनम्र अप्रत्यक्ष प्रश्न और Question Tags।',
    },
    g_reported: {
      title: 'परोक्ष कथन (Reported Speech)',
      shortTitle: 'परोक्ष',
      summary: 'काल परिवर्तन, समय बदलना, रिपोर्टिंग क्रियाएँ और परोक्ष प्रश्न।',
    },
    g_verbs_modals: {
      title: 'क्रियाएँ, फ़्रेज़ल और मॉडल्स',
      shortTitle: 'मॉडल्स',
      summary: 'Action vs state, gerund vs infinitive, phrasal verbs और अनुमान।',
    },
    g_nouns_det: {
      title: 'आर्टिकल, संज्ञा और मात्रा',
      shortTitle: 'संज्ञा',
      summary: 'a/an/the, संकेतक, गणनीय-अगणनीय संज्ञाएँ, संख्याएँ और परिमाण।',
    },
    g_pronouns_rel: {
      title: 'सर्वनाम, उपवाक्य और ज़ोर',
      shortTitle: 'उपवाक्य',
      summary: 'निजवाचक सर्वनाम, relative clauses, inversion, ellipsis और विकल्प।',
    },
    g_adj_adv: {
      title: 'विशेषण, क्रिया-विशेषण और तुलना',
      shortTitle: 'विशेषण',
      summary: 'विशेषण क्रम, तुलनात्मक व सर्वोत्तम रूप, तरीका, so/such, too/enough।',
    },
    g_prep_discourse: {
      title: 'पूर्वसर्ग, संयोजक और संवाद कला',
      shortTitle: 'संवाद',
      summary: 'स्थान/समय के पूर्वसर्ग, संयोजक, उपसर्ग-प्रत्यय और सहज बातचीत।',
    },
  },
  de: {
    g_present: {
      title: 'Gegenwart & Imperativ',
      shortTitle: 'Präsens',
      summary: 'Gewohnheiten, Fakten, Verneinung, Fragen, Verlaufsform und Aufforderungen.',
    },
    g_past: {
      title: 'Vergangenheit & frühere Gewohnheiten',
      shortTitle: 'Vergangenheit',
      summary: 'Past Simple, Present Perfect, Past Perfect und used to / would.',
    },
    g_future: {
      title: 'Zukunftsformen & Zeitpläne',
      shortTitle: 'Zukunft',
      summary: 'Pläne mit going to, spontanes will, Fahrpläne und Future Perfect.',
    },
    g_passive: {
      title: 'Passiv-Konstruktionen',
      shortTitle: 'Passiv',
      summary: 'Präsens-, Vergangenheits-, Zukunfts-, Modal- und Berichts-Passiv.',
    },
    g_conditionals: {
      title: 'Bedingungssätze & Wünsche',
      shortTitle: 'Konditional',
      summary: 'Typ 0, 1, 2 und 3, Möglichkeiten und Wünsche mit wish / if only.',
    },
    g_questions: {
      title: 'Fragen, Frageanhängsel & Kurzantworten',
      shortTitle: 'Fragen',
      summary: 'Inversion, Fragewörter, Subjekt-/Objektfragen, indirekte Fragen und Tags.',
    },
    g_reported: {
      title: 'Indirekte Rede (Reported Speech)',
      shortTitle: 'Indirekt',
      summary: 'Zeitenverschiebung, Verben des Sagens, Verneinung und indirekte Fragen.',
    },
    g_verbs_modals: {
      title: 'Verben, Phrasal Verbs & Modalverben',
      shortTitle: 'Modalverben',
      summary: 'Zustandsverben, Gerundium vs. Infinitiv, Pflicht, Erlaubnis und Vermutung.',
    },
    g_nouns_det: {
      title: 'Artikel, Begleiter & Nomen',
      shortTitle: 'Nomen',
      summary: 'a/an/the, Demonstrativpronomen, Zählbarkeit, Zahlen und Mengenangaben.',
    },
    g_pronouns_rel: {
      title: 'Pronomen, Relativsätze & Fokus',
      shortTitle: 'Satzbau',
      summary: 'Reflexivpronomen, Relativsätze, Clefts, Inversion, Ellipse und Ersetzung.',
    },
    g_adj_adv: {
      title: 'Adjektive, Adverbien & Steigerung',
      shortTitle: 'Adjektive',
      summary: 'Wortstellung, Komparativ, Superlativ, Gradadverbien, so/such und too/enough.',
    },
    g_prep_discourse: {
      title: 'Präpositionen, Konjunktionen & Diskurs',
      shortTitle: 'Diskurs',
      summary: 'Orts-/Zeitpräpositionen, Konnektoren, Wortbildung und Gesprächsführung.',
    },
  },
  zh: PATH120_CHAPTERS_ZH,
  es: PATH120_CHAPTERS_ES,
  ar: PATH120_CHAPTERS_AR,
  fr: PATH120_CHAPTERS_FR,
};

export const PATH120_UNITS_LOCALIZED: Partial<
  Record<Exclude<SourceLanguage, 'en'>, Record<string, LocalizedPath120UnitHint>>
> = {
  hi: { ...PATH120_HI },
  de: { ...PATH120_DE },
  zh: { ...PATH120_ZH },
  es: { ...PATH120_ES },
  ar: { ...PATH120_AR },
  fr: { ...PATH120_FR },
};

export function registerPath120ChapterLocalizations(
  lang: Exclude<SourceLanguage, 'en'>,
  chapters: Record<GrammarChapterId, LocalizedGrammarChapterText>
) {
  PATH120_CHAPTERS_LOCALIZED[lang] = chapters;
}

export function registerPath120Localizations(
  lang: Exclude<SourceLanguage, 'en'>,
  entries: Record<string, LocalizedPath120UnitHint>
) {
  const prev = PATH120_UNITS_LOCALIZED[lang] ?? {};
  PATH120_UNITS_LOCALIZED[lang] = { ...prev, ...entries };
}

export function getLocalizedGrammarChapter(
  chapter: GrammarChapter,
  lang: SourceLanguage,
  showNativeHints = true
): LocalizedGrammarChapterText {
  if (lang === 'en' || !showNativeHints) {
    return {
      title: chapter.title,
      shortTitle: chapter.shortTitle,
      summary: chapter.summary,
    };
  }
  return (
    PATH120_CHAPTERS_LOCALIZED[lang]?.[chapter.id] ?? {
      title: chapter.title,
      shortTitle: chapter.shortTitle,
      summary: chapter.summary,
    }
  );
}

export function getLocalizedPath120Unit(
  unit: GrammarLevelUnit,
  lang: SourceLanguage,
  showNativeHints = true
): LocalizedPath120UnitHint | null {
  if (lang === 'en' || !showNativeHints) return null;
  return PATH120_UNITS_LOCALIZED[lang]?.[unit.code] ?? null;
}

export function formatGrammarUnitTitle(
  unit: GrammarLevelUnit,
  lang: SourceLanguage,
  showNativeHints = true
): string {
  const ov = getLocalizedPath120Unit(unit, lang, showNativeHints);
  return `${unit.code} · ${ov ? ov.title : unit.title}`;
}
