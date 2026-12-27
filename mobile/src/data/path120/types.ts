import type { AvatarId } from '../../components/AvatarSvg';
import type { WordIconRef } from '../../components/IllustratedWord';
import type { GrammarChapterId } from '../pathTypes';
import type { PathSceneArtId } from './pathArt';

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type FormulaTone = 'subj' | 'aux' | 'verb' | 'obj' | 'time' | 'mod';

export type EpisodeMechanic =
  | 'jigsaw'
  | 'timeline'
  | 'flip'
  | 'spectrum'
  | 'contrast'
  | 'comic'
  | 'flowchart'
  | 'scene_board';

export interface VisualCue {
  scene?: PathSceneArtId;
  svg: WordIconRef;
  cdnImg?: string;
}

export interface FormulaTile {
  label: string;
  tone: FormulaTone;
}

export interface GrammarExample {
  ok: string;
  note: string;
  bad?: string;
  highlight?: string;
  scene?: PathSceneArtId;
  svg?: WordIconRef;
  cdnImg?: string;
}

export interface VisualLabJigsawPreset {
  mode: string;
  pieces: { role: string; text: string; tone: FormulaTone }[];
  speak: string;
  tip: string;
}

export interface VisualLabTimelinePoint {
  pos: number; // 12..88 percentage along time axis
  tag: string;
  sentence: string;
  caption: string;
  tone: FormulaTone;
  isOngoing?: boolean;
}

export interface VisualLabFlipPair {
  label: string;
  beforeTag: string;
  before: string;
  afterTag: string;
  after: string;
  note: string;
}

export interface VisualLabSpectrumStep {
  pct: number;
  label: string;
  sentence: string;
  note: string;
  svg: WordIconRef;
  scene?: PathSceneArtId;
}

export interface VisualLabContrastPair {
  leftTag: string;
  leftText: string;
  leftSvg: WordIconRef;
  leftScene?: PathSceneArtId;
  rightTag: string;
  rightText: string;
  rightSvg: WordIconRef;
  rightScene?: PathSceneArtId;
  tip: string;
}

export interface VisualLabComicLine {
  avatar: AvatarId;
  speaker: string;
  line: string;
  focus?: string;
  gloss: string;
}

export interface VisualLabFlowCol {
  role: string;
  tone: FormulaTone;
  items: string[];
}

export interface VisualLabSceneCard {
  label: string;
  sentence: string;
  note: string;
  svg: WordIconRef;
  scene?: PathSceneArtId;
  cdnImg?: string;
}

export type VisualLabSpec =
  | { kind: 'jigsaw'; title: string; subtitle: string; presets: VisualLabJigsawPreset[] }
  | { kind: 'timeline'; title: string; subtitle: string; points: VisualLabTimelinePoint[] }
  | { kind: 'flip'; title: string; subtitle: string; pairs: VisualLabFlipPair[] }
  | { kind: 'spectrum'; title: string; subtitle: string; steps: VisualLabSpectrumStep[] }
  | { kind: 'contrast'; title: string; subtitle: string; pairs: VisualLabContrastPair[] }
  | { kind: 'comic'; title: string; subtitle: string; scene?: PathSceneArtId; lines: VisualLabComicLine[] }
  | { kind: 'flowchart'; title: string; subtitle: string; columns: VisualLabFlowCol[] }
  | { kind: 'scene_board'; title: string; subtitle: string; cards: VisualLabSceneCard[] };

export interface ReadingSnippet {
  format: 'email' | 'article' | 'chat' | 'note';
  header: string;
  body: string;
  highlightPhrases: string[];
}

export interface PicMatchChoice {
  text: string;
  svg?: WordIconRef;
  scene?: PathSceneArtId;
  cdnImg?: string;
}

export type GrammarDrill =
  | {
      kind: 'choice';
      prompt: string;
      options: string[];
      answer: string;
      explain: string;
      visual?: VisualCue;
    }
  | {
      kind: 'gap';
      before: string;
      after: string;
      options: string[];
      answer: string;
      explain: string;
      visual?: VisualCue;
    }
  | {
      kind: 'fix';
      buggy: string;
      highlight: string;
      options: string[];
      answer: string;
      explain: string;
      visual?: VisualCue;
    }
  | {
      kind: 'order';
      words: string[];
      answer: string;
      explain: string;
      visual?: VisualCue;
    }
  | {
      kind: 'pic_match';
      prompt: string;
      promptVisual?: VisualCue;
      choices: PicMatchChoice[];
      answer: string;
      explain: string;
    }
  | {
      kind: 'word_spot';
      prompt: string;
      tokens: string[];
      bugIndex: number;
      options: string[];
      answer: string;
      explain: string;
      visual?: VisualCue;
    }
  | {
      kind: 'pair_check';
      prompt: string;
      options: string[];
      answer: string;
      explain: string;
      visual?: VisualCue;
    }
  | {
      kind: 'transform';
      prompt: string;
      sourceTag: string;
      sourceSentence: string;
      targetTag: string;
      options: string[];
      answer: string;
      explain: string;
      visual?: VisualCue;
    }
  | {
      kind: 'listen_pick';
      prompt: string;
      spokenText: string;
      choices: PicMatchChoice[];
      answer: string;
      explain: string;
    };

export interface GrammarUnitEnrichment {
  mechanic: EpisodeMechanic;
  heroVisual: VisualCue;
  formulaTiles?: FormulaTile[];
  examples: GrammarExample[];
  visualLab: VisualLabSpec;
  readingCard?: ReadingSnippet;
  drills: GrammarDrill[];
}

export interface GrammarLevelUnit {
  num: number;
  code: string; // 'G001'..'G120'
  chapterId: GrammarChapterId;
  cefr: CefrLevel;
  pdfPages: string;
  title: string;
  subtitle: string;
  ruleSummary: string;
  mechanic?: EpisodeMechanic;
  heroVisual?: VisualCue;
  formulaTiles: FormulaTile[];
  examples: GrammarExample[];
  visualLab?: VisualLabSpec;
  readingCard?: ReadingSnippet;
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
