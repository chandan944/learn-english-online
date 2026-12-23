export type GameStepId =
  | 'key-compare'
  | 'contraction-morph'
  | 'snap-blocks'
  | 'listen-order'
  | 'sentence-flow';

export interface GameStepMeta {
  id: GameStepId;
  code: string;
  title: string;
  shortTitle: string;
  instruction: string;
  minutes: number;
}

export interface CompareCardData {
  id: string;
  register: 'Formal or informal' | 'Casual';
  greeting: string;
  pattern: string;
  fullLine: string;
  tip: string;
  speakerName: string;
  avatarId: AvatarId;
}

export interface MorphPairData {
  id: string;
  fullPrefix: string;
  droppedPart: string;
  keptSuffix: string;
  contracted: string;
  exampleName: string;
  speakFull: string;
  speakShort: string;
}

export interface MorphChallengeData {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
}

export type BlockRole = 'subject' | 'verb' | 'name';

export interface SnapTile {
  id: string;
  role: BlockRole;
  label: string;
}

export interface SnapGoal {
  id: string;
  prompt: string;
  subject: string;
  verb: string;
  name: string;
  validVerbForSubject: Record<string, string>;
}

export type AvatarId = 'maya' | 'devon' | 'priya' | 'lucas';

export interface AudioPortrait {
  id: string;
  name: string;
  line: string;
  avatarId: AvatarId;
  accent: string;
  accentSoft: string;
}

export interface UnitGamePack {
  unitCode: string;
  unitTitle: string;
  chapterTitle: string;
  chatPrompt: string;
  steps: GameStepMeta[];
  compareCards: CompareCardData[];
  compareQuiz: {
    question: string;
    correctId: string;
  };
  morphPairs: MorphPairData[];
  morphChallenges: MorphChallengeData[];
  snapGoals: SnapGoal[];
  snapTray: {
    subjects: SnapTile[];
    verbs: SnapTile[];
    names: SnapTile[];
  };
  listenOrder: {
    portraits: AudioPortrait[];
    sequenceIds: string[];
  };
  flowColumns: {
    greetings: string[];
    subjects: string[];
    verbs: string[];
    names: string[];
  };
  flowTargetCount: number;
}
