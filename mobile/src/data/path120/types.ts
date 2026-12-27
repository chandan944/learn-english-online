import type { GrammarChapterId } from '../pathTypes';

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type FormulaTone = 'subj' | 'aux' | 'verb' | 'obj' | 'time' | 'mod';

export interface FormulaTile {
  label: string;
  tone: FormulaTone;
}

export interface GrammarExample {
  ok: string;
  note: string;
  bad?: string;
}

export type GrammarDrill =
  | {
      kind: 'choice';
      prompt: string;
      options: string[];
      answer: string;
      explain: string;
    }
  | {
      kind: 'gap';
      before: string;
      after: string;
      options: string[];
      answer: string;
      explain: string;
    }
  | {
      kind: 'fix';
      buggy: string;
      highlight: string;
      options: string[];
      answer: string;
      explain: string;
    }
  | {
      kind: 'order';
      words: string[];
      answer: string;
      explain: string;
    };

export interface GrammarLevelUnit {
  num: number;
  code: string; // 'G001'..'G120'
  chapterId: GrammarChapterId;
  cefr: CefrLevel;
  pdfPages: string;
  title: string;
  subtitle: string;
  ruleSummary: string;
  formulaTiles: FormulaTile[];
  examples: GrammarExample[];
  drills: GrammarDrill[];
  chatPrompt: string;
  linkedSceneCode?: string;
}

export interface GrammarChapter {
  id: GrammarChapterId;
  index: number;
  title: string;
  shortTitle: string;
  summary: string;
  cefrRange: string;
  unitRange: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
}
