export type VocabCatId =
  | 'cat01' | 'cat02' | 'cat03' | 'cat04' | 'cat05' | 'cat06'
  | 'cat07' | 'cat08' | 'cat09' | 'cat10' | 'cat11' | 'cat12'
  | 'cat13' | 'cat14' | 'cat15' | 'cat16' | 'cat17' | 'cat18'
  | 'cat19' | 'cat20' | 'cat21' | 'cat22' | 'cat23' | 'cat24'
  | 'cat25' | 'cat26' | 'cat27' | 'cat28' | 'cat29' | 'cat30'
  | 'cat31' | 'cat32' | 'cat33' | 'cat34' | 'cat35' | 'cat36'
  | 'cat37' | 'cat38' | 'cat39' | 'cat40' | 'cat41' | 'cat42'
  | 'cat43' | 'cat44' | 'cat45' | 'cat46' | 'cat47' | 'cat48'
  | 'cat49' | 'cat50' | 'cat51' | 'cat52' | 'cat53' | 'cat54'
  | 'cat55' | 'cat56' | 'cat57' | 'cat58' | 'cat59' | 'cat60'
  | 'cat61' | 'cat62' | 'cat63' | 'cat64' | 'cat65' | 'cat66'
  | 'cat67' | 'cat68' | 'cat69' | 'cat70' | 'cat71' | 'cat72';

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
  img?: string;
}
