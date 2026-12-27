"""
Build clean, kid-safe TypeScript Picture Dictionary manifests under mobile/src/data/kidsDict/
from dictionary_manifest.json + ILLUSTRATION DICTIONARY.pdf block-level line grouping.

Also preserves 100% of verified CDN WebP asset paths (scratch/cdn-assets/dict/...).
"""
import json
import os
import re
import sys

sys.path.insert(
    0,
    r"C:\Users\lenovo\.gemini\antigravity\brain\adc1d3c1-3600-4234-becd-a4a8f496da6d\scratch\pdfinspect",
)
import fitz  # noqa: E402

PDF_PATH = r"c:\Users\lenovo\Desktop\Learn english  online\content\ENGLISH FOR EVERYONE\ILLUSTRATION DICTIONARY.pdf"
SCRATCH = r"C:\Users\lenovo\.gemini\antigravity\brain\adc1d3c1-3600-4234-becd-a4a8f496da6d\scratch"
MANIFEST_PATH = os.path.join(SCRATCH, "extract_meta", "dictionary_manifest.json")
CDN_ASSETS = os.path.join(SCRATCH, "cdn-assets")
OUT_DIR = r"c:\Users\lenovo\Desktop\Learn english  online\mobile\src\data\kidsDict"

SKIP_CHAPTERS = {"004", "068"}

SECTION_STYLES = {
    "People": ("people", "People & Life", "Family, feelings & daily routines", "#0F766E", "#E6F4F1"),
    "Appearance": ("appearance", "Body & Clothes", "Body parts, hair & outfits", "#BE123C", "#FCECEF"),
    "Health": ("health", "Health & Care", "Body care, doctor & hospital", "#047857", "#E6F5EE"),
    "Home": ("home", "At Home", "Rooms, furniture & chores", "#C2410C", "#FDF0E6"),
    "City Life": ("city_life", "City & Shops", "Neighborhood, bank & stores", "#0369A1", "#E7F2FA"),
    "Food": ("food", "Food & Drinks", "Produce, cooking & café menu", "#D97706", "#FEF3C7"),
    "Study": ("study", "School & Study", "Subjects, science & classroom", "#1D4ED8", "#EAF1FE"),
    "Work": ("work", "Work & Office", "Jobs, tools & careers", "#6D28D9", "#F2ECFD"),
    "Getting Around": ("getting_around", "Travel & Vehicles", "Cars, trains, airport & maps", "#0F766E", "#E5F5F3"),
    "Sports": ("sports", "Sports & Games", "Ball sports, track & water play", "#BE185D", "#FCE7F3"),
    "Leisure": ("leisure", "Music, Art & Fun", "Instruments, hobbies & theater", "#7C3AED", "#F2EBFE"),
    "Environment": ("environment", "Planet & Weather", "Climate, energy & landscapes", "#047857", "#D1FAE5"),
    "Natural World": ("natural_world", "Animals & Plants", "Pets, wildlife, flowers & trees", "#4D7C0F", "#EEF6E2"),
    "Reference": ("reference", "World & Phrases", "Countries, time, numbers & expressions", "#4338CA", "#EBEFFD"),
}

ADULT_BLOCK_RE = re.compile(
    r"\b("
    r"testicle|vagina|penis|scrotum|vulva|seminal|prostate|uterus|ovary|cervix|fallopian|"
    r"bra|sports bra|panties|knickers|lingerie|corset|basque|garter|nipple|"
    r"red wine|white wine|ros[eé] wine|wine list|wine glass|beer|whiskey|whisky|vodka|"
    r"champagne|cocktail|cognac|brandy|tequila|rum|gin|liqueur|ale|stout|lager|"
    r"cigarette|cigar|tobacco|ashtray|groin"
    r")\b",
    re.I,
)

CROSS_REF_RE = re.compile(r"^\d+(?:-\d+)?\s+[A-Z].*\d+(?:-\d+)?\s+[A-Z]")


def extract_page_multiline_sequences(pg: fitz.Page) -> list[list[str]]:
    """Return lists of stacked PDF caption lines belonging to the same label."""
    sequences: list[list[str]] = []
    for b in pg.get_text("dict")["blocks"]:
        if b["type"] != 0:
            continue
        lines_data = []
        for l in b["lines"]:
            chunks = []
            cur = []
            for s in l["spans"]:
                fn = s["font"].lower()
                if "clearbullet" in fn or "dingbat" in fn or "symbol" in fn:
                    if cur:
                        chunks.append(cur)
                        cur = []
                    continue
                if s["text"].strip():
                    cur.append(s)
            if cur:
                chunks.append(cur)
            for ch in chunks:
                text = re.sub(r"\s+", " ", " ".join(s["text"].strip() for s in ch)).strip()
                if not text:
                    continue
                avg_sz = sum(s["size"] for s in ch) / len(ch)
                x0 = min(s["bbox"][0] for s in ch)
                y0 = min(s["bbox"][1] for s in ch)
                x1 = max(s["bbox"][2] for s in ch)
                y1 = max(s["bbox"][3] for s in ch)
                if y0 > 625 or avg_sz >= 16.0 or avg_sz <= 7.2:
                    continue
                if re.fullmatch(r"\d+(?:\.\d+)?", text) or text.startswith("See also"):
                    continue
                if 11.2 <= avg_sz <= 15.5 and text.upper() == text:
                    continue
                lines_data.append(
                    {"text": text, "x0": x0, "y0": y0, "x1": x1, "y1": y1, "sz": avg_sz}
                )
        groups: list[list[dict]] = []
        for ld in lines_data:
            if groups:
                prev = groups[-1][-1]
                vgap = ld["y0"] - prev["y1"]
                same_sz = abs(ld["sz"] - prev["sz"]) <= 1.0
                same_col = (
                    abs(ld["x0"] - prev["x0"]) <= 18.0
                    or abs(((ld["x0"] + ld["x1"]) / 2) - ((prev["x0"] + prev["x1"]) / 2)) <= 18.0
                )
                if -2.0 <= vgap <= 5.2 and same_sz and same_col:
                    groups[-1].append(ld)
                    continue
            groups.append([ld])
        for grp in groups:
            if len(grp) >= 2:
                sequences.append([g["text"] for g in grp])
    return sequences


def join_fragments(parts: list[str]) -> str:
    out = parts[0].strip()
    for p in parts[1:]:
        nxt = p.strip()
        if out.endswith("-") and not out.endswith(" -"):
            out = out + nxt
        elif nxt.startswith("/"):
            out = f"{out} {nxt}"
        else:
            out = f"{out} {nxt}"
    out = re.sub(r"\s+", " ", out).strip()
    # Normalize noisy DK "(or have)" parentheticals when merged
    out = re.sub(r"^to take \(or have\)\s+", "to take / have ", out)
    out = re.sub(r"^to have \(or eat\)\s+", "to have / eat ", out)
    out = re.sub(r"^to have \(or get\)\s+", "to have / get ", out)
    return out


def normalize_clean(word: str) -> str:
    s = word.strip()
    # Remove bracketed UK/US annotations cleanly for TTS/clean form
    if "(US)" in s:
        # Take primary US/first phrasing before "(US)"
        left = s.split("(US)")[0].strip()
        left = re.sub(r"\s*/\s*$", "", left).strip()
        s = left or s
    s = re.sub(r"\s*\((US|UK|formal|informal)\)\s*", " ", s).strip()
    s = re.split(r"\s*/\s*", s)[0].strip()
    # Remove leading parenthetical helper notes or inline "(...)" for crisp quiz target
    s = re.sub(r"\s*\([^)]{1,30}\)\s*", " ", s).strip()
    s = re.sub(r"\s+", " ", s).strip(" /,-")
    return s or re.sub(r"\s+", " ", word).strip()


def merge_plate_items(items: list[dict], ml_seqs: list[list[str]]) -> tuple[list[dict], int]:
    """Merge multi-line split items matching PDF block sequences + obvious spatial splits."""
    seq_set = {tuple(seq) for seq in ml_seqs}
    # Index 2- and 3-grams from PDF sequences
    merged: list[dict] = []
    merges = 0
    i = 0
    n = len(items)
    while i < n:
        cur = items[i]
        # Try 3-item match then 2-item match from PDF sequences
        matched_len = 1
        for k in (3, 2):
            if i + k <= n:
                cand_words = [items[i + idx]["word"].strip() for idx in range(k)]
                if tuple(cand_words) in seq_set:
                    # Verify spatial proximity (either same anchor or tightly stacked)
                    ok_dist = True
                    for idx in range(1, k):
                        dx = abs(items[i + idx]["xPct"] - items[i]["xPct"])
                        dy = abs(items[i + idx]["yPct"] - items[i]["yPct"])
                        if dx > 0.04 or dy > 0.045:
                            ok_dist = False
                            break
                    if ok_dist:
                        matched_len = k
                        break
        # Fallback spatial rule for obvious broken continuation fragments or speech-bubble tails
        if matched_len == 1 and i + 1 < n:
            nxt = items[i + 1]
            w0 = cur["word"].strip()
            w1 = nxt["word"].strip()
            dx = abs(nxt["xPct"] - cur["xPct"])
            dy = nxt["yPct"] - cur["yPct"]
            is_tail_punct = (
                w1.endswith((".", "!", "?"))
                and not w0.endswith((".", "!", "?"))
                and (
                    w1[0].islower()
                    or w1.startswith(("to ", "and ", "for ", "with ", "in ", "on ", "of ", "the ", "or "))
                )
            )
            if (
                (dx <= 0.03 and -0.005 <= dy <= 0.035 and (
                    w1.startswith("/")
                    or w0.endswith("-")
                    or (w0.count("(") > w0.count(")") and w1.count(")") >= 1)
                    or is_tail_punct
                    or w0 in ("We’ve just", "moved into this")
                ))
                or (w0 == "Here’s my prescription" and w1 == "for some antibiotics.")
                or (w0 == "I love this crime" and w1.startswith("novel."))
            ):
                matched_len = 2

        if matched_len > 1:
            # Greedily absorb trailing stacked continuation lines belonging to the same speech bubble
            while i + matched_len < n:
                nxt = items[i + matched_len]
                prev_it = items[i + matched_len - 1]
                pw = prev_it["word"].strip()
                nw = nxt["word"].strip()
                dx = abs(nxt["xPct"] - prev_it["xPct"])
                dy = nxt["yPct"] - prev_it["yPct"]
                if (
                    dx <= 0.03
                    and -0.005 <= dy <= 0.035
                    and not pw.endswith((".", "!", "?"))
                    and (nw[0].islower() or nw.startswith(("to ", "and ", "for ", "with ", "in ", "on ", "of ", "the ", "or ", "moved ")))
                ):
                    matched_len += 1
                else:
                    break
            grp = items[i : i + matched_len]
            combined_word = join_fragments([g["word"] for g in grp])
            best_img = next((g.get("img") for g in grp if g.get("img")), None)
            best_pos = next((g.get("pos", "") for g in grp if g.get("pos")), "")
            merged.append(
                {
                    "word": combined_word,
                    "clean": normalize_clean(combined_word),
                    "pos": best_pos,
                    "xPct": round(grp[0]["xPct"], 4),
                    "yPct": round(grp[0]["yPct"], 4),
                    "img": best_img,
                }
            )
            merges += matched_len - 1
            i += matched_len
        else:
            w = re.sub(r"\s+", " ", cur["word"]).strip()
            merged.append(
                {
                    "word": w,
                    "clean": normalize_clean(w),
                    "pos": cur.get("pos", ""),
                    "xPct": round(cur["xPct"], 4),
                    "yPct": round(cur["yPct"], 4),
                    "img": cur.get("img"),
                }
            )
            i += 1
    return merged, merges


def ts_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(MANIFEST_PATH, encoding="utf-8") as f:
        raw = json.load(f)
    doc = fitz.open(PDF_PATH)

    chapters_out = []
    total_merges = 0
    total_filtered = 0
    missing_assets = []
    remaining_weird = []

    section_stats = {}
    for ch in raw["chapters"]:
        if ch["code"] in SKIP_CHAPTERS:
            continue
        sec_info = SECTION_STYLES[ch["section"]]
        sec_id = sec_info[0]
        if not os.path.exists(os.path.join(CDN_ASSETS, ch["thumb"])):
            missing_assets.append(ch["thumb"])

        plates_out = []
        ch_item_count = 0
        for p in ch["plates"]:
            if not os.path.exists(os.path.join(CDN_ASSETS, p["img"])):
                missing_assets.append(p["img"])
            ml_seqs = extract_page_multiline_sequences(doc[p["page"] - 1])
            merged_items, m_cnt = merge_plate_items(p["items"], ml_seqs)
            total_merges += m_cnt

            clean_items = []
            seen_plate = set()
            for it in merged_items:
                w = it["word"]
                c = it["clean"]
                if not c or len(c) < 2 or not re.search(r"[A-Za-z0-9]", c):
                    total_filtered += 1
                    continue
                if CROSS_REF_RE.match(w):
                    total_filtered += 1
                    continue
                if ADULT_BLOCK_RE.search(w) or ADULT_BLOCK_RE.search(c):
                    total_filtered += 1
                    continue
                if w.lower() == "wine":
                    total_filtered += 1
                    continue
                xp = max(0.04, min(0.96, round(it["xPct"], 4)))
                yp = max(0.04, min(0.96, round(it["yPct"], 4)))
                dedup_key = (c.lower(), round(xp, 2), round(yp, 2))
                if dedup_key in seen_plate:
                    continue
                seen_plate.add(dedup_key)

                img_path = it.get("img")
                if img_path:
                    if not os.path.exists(os.path.join(CDN_ASSETS, img_path)):
                        missing_assets.append(img_path)
                        img_path = None

                if (
                    w.startswith("/")
                    or w.endswith("/")
                    or w.count("(") != w.count(")")
                    or len(c) < 2
                ):
                    remaining_weird.append((ch["code"], p["page"], w, c))

                tup = [w, c, it.get("pos", ""), xp, yp]
                if img_path:
                    tup.append(img_path)
                clean_items.append(tup)

            ch_item_count += len(clean_items)
            # Filter noisy cross-ref section headers if any
            sec_headers = [
                sh["title"]
                for sh in p.get("sections", [])
                if sh.get("title") and not sh["title"].startswith("See Also")
            ]
            plates_out.append(
                {
                    "page": p["page"],
                    "img": p["img"],
                    "aspect": round(float(p.get("aspect", 1.1953)), 4),
                    "sections": sec_headers,
                    "items": clean_items,
                }
            )

        ch_rec = {
            "code": ch["code"],
            "num": int(ch["num"]),
            "title": ch["title"],
            "sectionId": sec_id,
            "thumb": ch["thumb"],
            "itemCount": ch_item_count,
            "plates": plates_out,
        }
        chapters_out.append(ch_rec)

        st = section_stats.setdefault(sec_id, {"chapters": 0, "items": 0})
        st["chapters"] += 1
        st["items"] += ch_item_count

    print(
        f"Processed {len(chapters_out)} chapters | merges={total_merges} | filtered={total_filtered} | missing_cdn={len(missing_assets)} | remaining_weird={len(remaining_weird)}"
    )
    if remaining_weird:
        for rw in remaining_weird[:25]:
            print("  WEIRD:", rw)
    assert not missing_assets, f"Missing CDN assets: {missing_assets[:5]}"

    # Split chapters into 6 roughly equal chunks: plates01.ts .. plates06.ts
    chunk_size = (len(chapters_out) + 5) // 6
    chunk_files = []
    for idx in range(6):
        chunk = chapters_out[idx * chunk_size : (idx + 1) * chunk_size]
        var_name = f"KIDS_DICT_PLATES_0{idx + 1}"
        fname = f"plates0{idx + 1}.ts"
        chunk_files.append((var_name, fname))
        lines = [
            "import type { KidsDictChapterRaw } from './types';",
            "",
            f"export const {var_name}: KidsDictChapterRaw[] = [",
        ]
        for ch in chunk:
            lines.append("  {")
            lines.append(
                f"    code: {ts_str(ch['code'])}, num: {ch['num']}, title: {ts_str(ch['title'])}, sectionId: {ts_str(ch['sectionId'])}, thumb: {ts_str(ch['thumb'])}, itemCount: {ch['itemCount']},"
            )
            lines.append("    plates: [")
            for p in ch["plates"]:
                lines.append("      {")
                lines.append(
                    f"        page: {p['page']}, img: {ts_str(p['img'])}, aspect: {p['aspect']}, sections: {json.dumps(p['sections'], ensure_ascii=False)},"
                )
                lines.append("        items: [")
                for it in p["items"]:
                    lines.append(f"          {json.dumps(it, ensure_ascii=False)},")
                lines.append("        ],")
                lines.append("      },")
            lines.append("    ],")
            lines.append("  },")
        lines.append("];")
        with open(os.path.join(OUT_DIR, fname), "w", encoding="utf-8", newline="\n") as f:
            f.write("\n".join(lines) + "\n")

    # Emit sections.ts (lightweight 14 sections + 178 chapter metadata)
    sec_lines = [
        "import type { KidsDictChapterMeta, KidsDictSectionSpec } from './types';",
        "",
        "export const KIDS_DICT_SECTIONS: KidsDictSectionSpec[] = [",
    ]
    for s in raw["sections"]:
        sid, title, sub, color, soft = SECTION_STYLES[s["title"]]
        st = section_stats.get(sid, {"chapters": 0, "items": 0})
        sec_lines.append(
            f"  {{ id: {ts_str(sid)}, title: {ts_str(title)}, subtitle: {ts_str(sub)}, color: {ts_str(color)}, soft: {ts_str(soft)}, startPage: {s['startPage']}, chapterCount: {st['chapters']}, itemCount: {st['items']} }},"
        )
    sec_lines.append("];")
    sec_lines.append("")
    sec_lines.append("export const KIDS_DICT_CHAPTERS: KidsDictChapterMeta[] = [")
    for ch in chapters_out:
        preview = []
        for p in ch["plates"]:
            for it in p["items"]:
                if (
                    it[1] not in preview
                    and len(it[1]) <= 20
                    and not it[0].endswith((".", "!", "?"))
                ):
                    preview.append(it[1])
                if len(preview) >= 4:
                    break
            if len(preview) >= 4:
                break
        first_img = ch["plates"][0]["img"] if ch["plates"] else ch["thumb"]
        sec_lines.append(
            f"  {{ code: {ts_str(ch['code'])}, num: {ch['num']}, title: {ts_str(ch['title'])}, sectionId: {ts_str(ch['sectionId'])}, thumb: {ts_str(ch['thumb'])}, itemCount: {ch['itemCount']}, plateCount: {len(ch['plates'])}, firstPlateImg: {ts_str(first_img)}, previewWords: {json.dumps(preview, ensure_ascii=False)} }},"
        )
    sec_lines.append("];")
    with open(os.path.join(OUT_DIR, "sections.ts"), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(sec_lines) + "\n")

    # Emit index.ts
    idx_lines = [
        "import { KIDS_DICT_CHAPTERS, KIDS_DICT_SECTIONS } from './sections';",
        "import { KIDS_DICT_PLATES_01 } from './plates01';",
        "import { KIDS_DICT_PLATES_02 } from './plates02';",
        "import { KIDS_DICT_PLATES_03 } from './plates03';",
        "import { KIDS_DICT_PLATES_04 } from './plates04';",
        "import { KIDS_DICT_PLATES_05 } from './plates05';",
        "import { KIDS_DICT_PLATES_06 } from './plates06';",
        "import type {",
        "  KidsDictChapter,",
        "  KidsDictChapterMeta,",
        "  KidsDictChapterRaw,",
        "  KidsDictItem,",
        "  KidsDictPlate,",
        "  KidsDictSearchHit,",
        "  KidsDictSectionId,",
        "  KidsDictSectionSpec,",
        "} from './types';",
        "",
        "export * from './types';",
        "export { KIDS_DICT_CHAPTERS, KIDS_DICT_SECTIONS };",
        "",
        "const ALL_RAW_CHAPTERS: KidsDictChapterRaw[] = [",
        "  ...KIDS_DICT_PLATES_01,",
        "  ...KIDS_DICT_PLATES_02,",
        "  ...KIDS_DICT_PLATES_03,",
        "  ...KIDS_DICT_PLATES_04,",
        "  ...KIDS_DICT_PLATES_05,",
        "  ...KIDS_DICT_PLATES_06,",
        "];",
        "",
        "const RAW_BY_CODE = new Map<string, KidsDictChapterRaw>(",
        "  ALL_RAW_CHAPTERS.map((c) => [c.code, c])",
        ");",
        "",
        "const SECTION_BY_ID = new Map<KidsDictSectionId, KidsDictSectionSpec>(",
        "  KIDS_DICT_SECTIONS.map((s) => [s.id, s])",
        ");",
        "",
        "function hydrateChapter(raw: KidsDictChapterRaw): KidsDictChapter {",
        "  const plates: KidsDictPlate[] = raw.plates.map((p) => {",
        "    const items: KidsDictItem[] = p.items.map((t, idx) => ({",
        "      id: `${raw.code}-${p.page}-${idx}`,",
        "      word: t[0],",
        "      clean: t[1],",
        "      pos: t[2],",
        "      xPct: t[3],",
        "      yPct: t[4],",
        "      ...(t[5] ? { img: t[5] } : {}),",
        "    }));",
        "    return {",
        "      page: p.page,",
        "      img: p.img,",
        "      aspect: p.aspect,",
        "      sections: p.sections ?? [],",
        "      items,",
        "    };",
        "  });",
        "  return {",
        "    code: raw.code,",
        "    num: raw.num,",
        "    title: raw.title,",
        "    sectionId: raw.sectionId,",
        "    thumb: raw.thumb,",
        "    itemCount: raw.itemCount,",
        "    plates,",
        "  };",
        "}",
        "",
        "const HYDRATED_CACHE = new Map<string, KidsDictChapter>();",
        "",
        "export function getKidsDictChapter(code: string): KidsDictChapter | null {",
        "  const cached = HYDRATED_CACHE.get(code);",
        "  if (cached) return cached;",
        "  const raw = RAW_BY_CODE.get(code);",
        "  if (!raw) return null;",
        "  const hydrated = hydrateChapter(raw);",
        "  HYDRATED_CACHE.set(code, hydrated);",
        "  return hydrated;",
        "}",
        "",
        "export function getKidsDictSection(sectionId: KidsDictSectionId): KidsDictSectionSpec | undefined {",
        "  return SECTION_BY_ID.get(sectionId);",
        "}",
        "",
        "export function getKidsDictChaptersBySection(sectionId: KidsDictSectionId): KidsDictChapterMeta[] {",
        "  return KIDS_DICT_CHAPTERS.filter((c) => c.sectionId === sectionId);",
        "}",
        "",
        "/** Collect deduplicated CDN media paths for offline download packs by section or single chapter. */",
        "export function getKidsDictMediaPathsForSection(sectionId: KidsDictSectionId): string[] {",
        "  const paths = new Set<string>();",
        "  for (const ch of ALL_RAW_CHAPTERS) {",
        "    if (ch.sectionId !== sectionId) continue;",
        "    paths.add(ch.thumb);",
        "    for (const p of ch.plates) {",
        "      paths.add(p.img);",
        "      for (const it of p.items) {",
        "        if (it[5]) paths.add(it[5]);",
        "      }",
        "    }",
        "  }",
        "  return Array.from(paths);",
        "}",
        "",
        "export function getKidsDictMediaPathsForChapter(code: string): string[] {",
        "  const ch = RAW_BY_CODE.get(code);",
        "  if (!ch) return [];",
        "  const paths = new Set<string>([ch.thumb]);",
        "  for (const p of ch.plates) {",
        "    paths.add(p.img);",
        "    for (const it of p.items) {",
        "      if (it[5]) paths.add(it[5]);",
        "    }",
        "  }",
        "  return Array.from(paths);",
        "}",
        "",
        "export function searchKidsDictItems(query: string, limit = 36): KidsDictSearchHit[] {",
        "  const q = query.trim().toLowerCase();",
        "  if (q.length < 2) return [];",
        "  const hits: KidsDictSearchHit[] = [];",
        "  for (const ch of ALL_RAW_CHAPTERS) {",
        "    for (const p of ch.plates) {",
        "      for (let idx = 0; idx < p.items.length; idx++) {",
        "        const t = p.items[idx];",
        "        if (t[1].toLowerCase().includes(q) || t[0].toLowerCase().includes(q)) {",
        "          hits.push({",
        "            chapterCode: ch.code,",
        "            chapterNum: ch.num,",
        "            chapterTitle: ch.title,",
        "            sectionId: ch.sectionId,",
        "            plateImg: p.img,",
        "            platePage: p.page,",
        "            item: {",
        "              id: `${ch.code}-${p.page}-${idx}`,",
        "              word: t[0],",
        "              clean: t[1],",
        "              pos: t[2],",
        "              xPct: t[3],",
        "              yPct: t[4],",
        "              ...(t[5] ? { img: t[5] } : {}),",
        "            },",
        "          });",
        "          if (hits.length >= limit) return hits;",
        "        }",
        "      }",
        "    }",
        "  }",
        "  return hits;",
        "}",
    ]
    with open(os.path.join(OUT_DIR, "index.ts"), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(idx_lines) + "\n")

    print("Wrote types.ts, sections.ts, plates01..06.ts, index.ts to", OUT_DIR)


if __name__ == "__main__":
    main()
