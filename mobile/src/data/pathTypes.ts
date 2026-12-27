export type ChapterId =
  | 'foundations'
  | 'routines'
  | 'questions'
  | 'town'
  | 'home'
  | 'hobbies'
  | 'abilities';

export type GrammarChapterId =
  | 'g_present'
  | 'g_past'
  | 'g_future'
  | 'g_passive'
  | 'g_conditionals'
  | 'g_questions'
  | 'g_reported'
  | 'g_verbs_modals'
  | 'g_nouns_det'
  | 'g_pronouns_rel'
  | 'g_adj_adv'
  | 'g_prep_discourse';

export type UnitKind = 'core' | 'vocabulary';

export type UnitStatus = 'current' | 'available' | 'completed';

export type GameMechanic =
  | 'snap-blocks'
  | 'contraction-morph'
  | 'sentence-flow'
  | 'listen-order'
  | 'visual-match'
  | 'roleplay-chat';

export interface UnitModule {
  code: string;
  title: string;
  description: string;
  mechanic: GameMechanic;
  estimatedMinutes: number;
}

export interface CurriculumUnit {
  number: number;
  code: string;
  chapterId: ChapterId;
  title: string;
  subtitle: string;
  kind: UnitKind;
  pageRef: number;
  newLanguage?: string;
  vocabulary?: string;
  skill?: string;
  mechanics: GameMechanic[];
  estimatedMinutes: number;
  status: UnitStatus;
  chatPrompt: string;
  modules?: UnitModule[];
}

export interface Chapter {
  id: ChapterId;
  index: number;
  title: string;
  shortTitle: string;
  summary: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  unitRange: string;
}

export interface TrackTab {
  id: string;
  label: string;
  shortLabel: string;
  countLabel: string;
  ready: boolean;
  description: string;
  sourceFile: string;
}
