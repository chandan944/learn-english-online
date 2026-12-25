export type VocabCatId =
  | 'cat01' | 'cat02' | 'cat03' | 'cat04' | 'cat05' | 'cat06'
  | 'cat07' | 'cat08' | 'cat09' | 'cat10' | 'cat11' | 'cat12'
  | 'cat13' | 'cat14' | 'cat15' | 'cat16' | 'cat17' | 'cat18'
  | 'cat19' | 'cat20' | 'cat21' | 'cat22' | 'cat23' | 'cat24'
  | 'cat25' | 'cat26' | 'cat27' | 'cat28' | 'cat29' | 'cat30'
  | 'cat31' | 'cat32' | 'cat33' | 'cat34' | 'cat35' | 'cat36';

export interface VocabCategorySpec {
  id: VocabCatId;
  num: string;
  title: string;
  wave: number;
  ready: boolean;
  color: string;
  soft: string;
  diagramWords: string[];
}

export interface ModularVocabEntry {
  id: string;
  catId: VocabCatId;
  word: string;
  hint: string;
  uk?: string;
  svg: string;
}
