export type KidsDictSectionId =
  | 'people'
  | 'appearance'
  | 'health'
  | 'home'
  | 'city_life'
  | 'food'
  | 'study'
  | 'work'
  | 'getting_around'
  | 'sports'
  | 'leisure'
  | 'environment'
  | 'natural_world'
  | 'reference';

export interface KidsDictSectionSpec {
  id: KidsDictSectionId;
  title: string;
  subtitle: string;
  color: string;
  soft: string;
  startPage: number;
  chapterCount: number;
  itemCount: number;
}

/** Compact tuple: [displayWord, cleanTtsWord, pos, xPct, yPct, croppedItemWebp?] */
export type KidsDictItemTuple = [
  word: string,
  clean: string,
  pos: string,
  xPct: number,
  yPct: number,
  img?: string,
];

export interface KidsDictRawPlate {
  page: number;
  img: string;
  aspect: number;
  sections?: string[];
  items: KidsDictItemTuple[];
}

export interface KidsDictChapterRaw {
  code: string;
  num: number;
  title: string;
  sectionId: KidsDictSectionId;
  thumb: string;
  itemCount: number;
  plates: KidsDictRawPlate[];
}

export interface KidsDictChapterMeta {
  code: string;
  num: number;
  title: string;
  sectionId: KidsDictSectionId;
  thumb: string;
  itemCount: number;
  plateCount: number;
  firstPlateImg: string;
  previewWords: string[];
}

export interface KidsDictItem {
  id: string;
  word: string;
  clean: string;
  pos: string;
  xPct: number;
  yPct: number;
  img?: string;
}

export interface KidsDictPlate {
  page: number;
  img: string;
  aspect: number;
  sections: string[];
  items: KidsDictItem[];
}

export interface KidsDictChapter {
  code: string;
  num: number;
  title: string;
  sectionId: KidsDictSectionId;
  thumb: string;
  itemCount: number;
  plates: KidsDictPlate[];
}

export interface KidsDictSearchHit {
  chapterCode: string;
  chapterNum: number;
  chapterTitle: string;
  sectionId: KidsDictSectionId;
  plateImg: string;
  platePage: number;
  item: KidsDictItem;
}
