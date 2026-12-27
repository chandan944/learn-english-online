import { KIDS_DICT_CHAPTERS, KIDS_DICT_SECTIONS } from './sections';
import { KIDS_DICT_PLATES_01 } from './plates01';
import { KIDS_DICT_PLATES_02 } from './plates02';
import { KIDS_DICT_PLATES_03 } from './plates03';
import { KIDS_DICT_PLATES_04 } from './plates04';
import { KIDS_DICT_PLATES_05 } from './plates05';
import { KIDS_DICT_PLATES_06 } from './plates06';
import type {
  KidsDictChapter,
  KidsDictChapterMeta,
  KidsDictChapterRaw,
  KidsDictItem,
  KidsDictPlate,
  KidsDictSearchHit,
  KidsDictSectionId,
  KidsDictSectionSpec,
} from './types';

export * from './types';
export { KIDS_DICT_CHAPTERS, KIDS_DICT_SECTIONS };

const ALL_RAW_CHAPTERS: KidsDictChapterRaw[] = [
  ...KIDS_DICT_PLATES_01,
  ...KIDS_DICT_PLATES_02,
  ...KIDS_DICT_PLATES_03,
  ...KIDS_DICT_PLATES_04,
  ...KIDS_DICT_PLATES_05,
  ...KIDS_DICT_PLATES_06,
];

const RAW_BY_CODE = new Map<string, KidsDictChapterRaw>(
  ALL_RAW_CHAPTERS.map((c) => [c.code, c])
);

const SECTION_BY_ID = new Map<KidsDictSectionId, KidsDictSectionSpec>(
  KIDS_DICT_SECTIONS.map((s) => [s.id, s])
);

function hydrateChapter(raw: KidsDictChapterRaw): KidsDictChapter {
  const plates: KidsDictPlate[] = raw.plates.map((p) => {
    const items: KidsDictItem[] = p.items.map((t, idx) => ({
      id: `${raw.code}-${p.page}-${idx}`,
      word: t[0],
      clean: t[1],
      pos: t[2],
      xPct: t[3],
      yPct: t[4],
      ...(t[5] ? { img: t[5] } : {}),
    }));
    return {
      page: p.page,
      img: p.img,
      aspect: p.aspect,
      sections: p.sections ?? [],
      items,
    };
  });
  return {
    code: raw.code,
    num: raw.num,
    title: raw.title,
    sectionId: raw.sectionId,
    thumb: raw.thumb,
    itemCount: raw.itemCount,
    plates,
  };
}

const HYDRATED_CACHE = new Map<string, KidsDictChapter>();

export function getKidsDictChapter(code: string): KidsDictChapter | null {
  const cached = HYDRATED_CACHE.get(code);
  if (cached) return cached;
  const raw = RAW_BY_CODE.get(code);
  if (!raw) return null;
  const hydrated = hydrateChapter(raw);
  HYDRATED_CACHE.set(code, hydrated);
  return hydrated;
}

export function getKidsDictSection(sectionId: KidsDictSectionId): KidsDictSectionSpec | undefined {
  return SECTION_BY_ID.get(sectionId);
}

export function getKidsDictChaptersBySection(sectionId: KidsDictSectionId): KidsDictChapterMeta[] {
  return KIDS_DICT_CHAPTERS.filter((c) => c.sectionId === sectionId);
}

/** Collect deduplicated CDN media paths for offline download packs by section or single chapter. */
export function getKidsDictMediaPathsForSection(sectionId: KidsDictSectionId): string[] {
  const paths = new Set<string>();
  for (const ch of ALL_RAW_CHAPTERS) {
    if (ch.sectionId !== sectionId) continue;
    paths.add(ch.thumb);
    for (const p of ch.plates) {
      paths.add(p.img);
      for (const it of p.items) {
        if (it[5]) paths.add(it[5]);
      }
    }
  }
  return Array.from(paths);
}

export function getKidsDictMediaPathsForChapter(code: string): string[] {
  const ch = RAW_BY_CODE.get(code);
  if (!ch) return [];
  const paths = new Set<string>([ch.thumb]);
  for (const p of ch.plates) {
    paths.add(p.img);
    for (const it of p.items) {
      if (it[5]) paths.add(it[5]);
    }
  }
  return Array.from(paths);
}

export function searchKidsDictItems(query: string, limit = 36): KidsDictSearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const hits: KidsDictSearchHit[] = [];
  for (const ch of ALL_RAW_CHAPTERS) {
    for (const p of ch.plates) {
      for (let idx = 0; idx < p.items.length; idx++) {
        const t = p.items[idx];
        if (t[1].toLowerCase().includes(q) || t[0].toLowerCase().includes(q)) {
          hits.push({
            chapterCode: ch.code,
            chapterNum: ch.num,
            chapterTitle: ch.title,
            sectionId: ch.sectionId,
            plateImg: p.img,
            platePage: p.page,
            item: {
              id: `${ch.code}-${p.page}-${idx}`,
              word: t[0],
              clean: t[1],
              pos: t[2],
              xPct: t[3],
              yPct: t[4],
              ...(t[5] ? { img: t[5] } : {}),
            },
          });
          if (hits.length >= limit) return hits;
        }
      }
    }
  }
  return hits;
}
