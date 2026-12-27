"""
Parse ALL 78 units & 3,000+ words/phrases from VOCABULARY BUILDER.pdf Word List (pp. 342-359),
match high-res Dictionary WebP artwork where available, and extract clean white-background
crops from teaching spreads for remaining visual entries.
"""
import io
import json
import os
import re
import fitz
from PIL import Image

PDF_PATH = r"c:\Users\lenovo\Desktop\Learn english  online\content\ENGLISH FOR EVERYONE\VOCABULARY BUILDER.pdf"
CDN_OUT = r"C:\Users\lenovo\.gemini\antigravity\brain\adc1d3c1-3600-4234-becd-a4a8f496da6d\scratch\cdn-assets"
META_OUT = r"C:\Users\lenovo\.gemini\antigravity\brain\adc1d3c1-3600-4234-becd-a4a8f496da6d\scratch\extract_meta"
VB_ITEMS_DIR = os.path.join(CDN_OUT, "vocab", "items")
os.makedirs(VB_ITEMS_DIR, exist_ok=True)


def slugify(text: str) -> str:
    s = re.sub(r"\([^)]*\)", "", text.lower()).strip()
    s = re.split(r"[/,;]", s)[0].strip()
    s = re.sub(r"[^a-z0-9]+", "_", s).strip("_")
    return s[:48] or "word"


# Authoritative 78 Units across 13 Sections (from VOCABULARY BUILDER.pdf Contents pp 6-9)
VB_UNITS = [
    (1, "Getting Started", "Countries and nationalities"),
    (2, "Getting Started", "Numbers"),
    (3, "Getting Started", "Time expressions"),
    (4, "Getting Started", "Daily routines"),
    (5, "Getting Started", "Describing things: facts"),
    (6, "Getting Started", "Describing things: opinions"),
    (7, "Getting Started", "Sharing information"),
    (8, "Getting Started", "Common English idioms"),
    (9, "Home", "Around the house"),
    (10, "Home", "Kitchen implements and toiletries"),
    (11, "Home", "Chores and cleaning"),
    (12, "Home", "Tools and gardening"),
    (13, "Home", "Moving and renting"),
    (14, "People", "The body"),
    (15, "People", "Clothes"),
    (16, "People", "Accessories and beauty products"),
    (17, "People", "Appearance"),
    (18, "People", "Personality traits"),
    (19, "People", "Feelings and moods"),
    (20, "People", "Family tree"),
    (21, "People", "Family and relationships"),
    (22, "People", "Baby equipment and toys"),
    (23, "People", "Education"),
    (24, "People", "Studying"),
    (25, "People", "Speaking a foreign language"),
    (26, "People", "Communication and beliefs"),
    (27, "People", "Crime and the law"),
    (28, "Food and Drink", "Meat, fish, dairy, and snacks"),
    (29, "Food and Drink", "Fruit and nuts"),
    (30, "Food and Drink", "Vegetables"),
    (31, "Food and Drink", "Bread, desserts, and condiments"),
    (32, "Food and Drink", "Drinking and eating"),
    (33, "Food and Drink", "Eating in and eating out"),
    (34, "Work", "Jobs"),
    (35, "Work", "Working conditions"),
    (36, "Work", "Industries and departments"),
    (37, "Work", "Office equipment"),
    (38, "Work", "Money and finance"),
    (39, "Work", "Working"),
    (40, "Work", "Meeting and presenting"),
    (41, "Work", "Work and business idioms"),
    (42, "Work", "Applying for a job"),
    (43, "Work", "Workplace skills and abilities"),
    (44, "Travel", "Transportation and travel"),
    (45, "Travel", "Driving a car"),
    (46, "Travel", "Maps and directions"),
    (47, "Travel", "Travel and accommodation"),
    (48, "Travel", "Travel and tourism"),
    (49, "Travel", "Camping and cycling"),
    (50, "Travel", "Beach"),
    (51, "The Environment", "Weather and climate"),
    (52, "The Environment", "Geographical features"),
    (53, "The Environment", "Environmental concerns"),
    (54, "Animals", "Pets and farm animals"),
    (55, "Animals", "Wild animals"),
    (56, "Animals", "Birds and bugs"),
    (57, "Animals", "Fish, whales, and sea creatures"),
    (58, "Activities", "Free time activities"),
    (59, "Activities", "Abilities and actions"),
    (60, "Activities", "Sports"),
    (61, "Activities", "Soccer"),
    (62, "Activities", "Sports equipment and venues"),
    (63, "Arts and the Media", "Books and reading"),
    (64, "Arts and the Media", "Music"),
    (65, "Arts and the Media", "Movies and plays"),
    (66, "Arts and the Media", "TV"),
    (67, "Arts and the Media", "Media and celebrity"),
    (68, "Health", "Sickness"),
    (69, "Health", "Medicine and treatment"),
    (70, "Health", "Healthy eating"),
    (71, "Health", "Fitness and well-being"),
    (72, "Around Town", "Around town"),
    (73, "Around Town", "Shopping"),
    (74, "Around Town", "At the supermarket"),
    (75, "Around Town", "Urban life"),
    (76, "Science and Technology", "Technology and gadgets"),
    (77, "Science and Technology", "Technology and the future"),
    (78, "Science and Technology", "Science"),
]


def parse_wordlist(doc: fitz.Document):
    """Extract clean phrase -> unit list entries from Word List pages 342-359."""
    entries = []
    skip_prefixes = (
        "Word list",
        "Numbers refer to",
        "Words separated by",
        "usually indicate",
        "American",
        "British",
    )
    for p in range(341, 359):
        words = doc[p].get_text("words")  # (x0, y0, x1, y1, text, block, line, word_no)
        # Reconstruct logical visual lines by grouping words into 3 columns & clustering Y within 4pt
        cols = {0: [], 1: [], 2: []}
        for w in words:
            x0 = w[0]
            col = 0 if x0 < 190 else (1 if x0 < 365 else 2)
            cols[col].append(w)

        for col_idx in (0, 1, 2):
            cwords = sorted(cols[col_idx], key=lambda item: (round(item[1] / 5.0), item[0]))
            lines = []
            for w in cwords:
                if not lines or abs(w[1] - lines[-1]["y"]) > 4.2:
                    lines.append({"y": w[1], "words": [w]})
                else:
                    lines[-1]["words"].append(w)

            for ln in lines:
                sorted_w = sorted(ln["words"], key=lambda item: item[0])
                full = re.sub(r"\s+", " ", " ".join(w[4] for w in sorted_w)).strip()
                if not full or len(full) <= 1 or full in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
                    continue
                if any(full.startswith(sp) for sp in skip_prefixes):
                    continue
                if full.isdigit() or "see " in full.lower() and not re.search(r"\d+$", full):
                    continue

                # Parse trailing unit numbers: e.g. "apple 29, 70" -> phrase="apple", units=[29, 70]
                m = re.match(r"^(.+?)\s+(\d{1,2}(?:\s*,\s*\d{1,2})*)$", full)
                if not m:
                    continue
                phrase = m.group(1).strip()
                unit_nums = [int(n.strip()) for n in m.group(2).split(",") if 1 <= int(n.strip()) <= 78]
                if not unit_nums or len(phrase) < 2:
                    continue

                # Extract US/UK pair if indicated cleanly
                uk = None
                if "(US)" in phrase and "(UK)" in phrase:
                    parts = [p.strip() for p in re.split(r"\s*/\s*", phrase)]
                    if len(parts) == 2:
                        phrase_clean = re.sub(r"\s*\((US|UK)\)", "", parts[0]).strip()
                        uk = re.sub(r"\s*\((US|UK)\)", "", parts[1]).strip()
                        phrase = phrase_clean
                elif phrase.endswith("(UK)") or phrase.endswith("(US)"):
                    phrase = re.sub(r"\s*\((US|UK)\)", "", phrase).strip()

                entries.append({
                    "word": phrase,
                    "uk": uk,
                    "units": unit_nums,
                    "primaryUnit": unit_nums[0],
                })
    return entries


def find_dict_art(word: str, dict_idx: dict):
    w = re.sub(r"\([^)]*\)", "", word).strip().lower()
    candidates = [w, re.sub(r"^to\s+", "", w), re.sub(r"^be\s+", "", w), w.rstrip("s")]
    if "/" in w:
        candidates.extend([p.strip() for p in w.split("/")])
    for c in candidates:
        c = c.strip()
        if c in dict_idx:
            return dict_idx[c]
    return None


def find_multiword_caption(wlist, tokens):
    """Locate full sequential multi-token phrase inside teaching body (95 <= y <= 620)."""
    clean_words = [(w, re.sub(r"[^a-z0-9'-]", "", w[4].lower())) for w in wlist]
    n = len(tokens)
    clean_toks = [re.sub(r"[^a-z0-9'-]", "", t.lower()) for t in tokens]
    clean_toks = [t for t in clean_toks if t]
    if not clean_toks:
        return None
    for i in range(len(clean_words) - len(clean_toks) + 1):
        w0, tok0 = clean_words[i]
        if not (98 <= w0[1] <= 618):
            continue
        if tok0 != clean_toks[0]:
            continue
        group = [w0]
        matched = True
        for k in range(1, len(clean_toks)):
            wk, tokk = clean_words[i + k]
            if tokk != clean_toks[k] or abs(wk[1] - w0[1]) > 16:
                matched = False
                break
            group.append(wk)
        if matched:
            x0 = min(g[0] for g in group)
            y0 = min(g[1] for g in group)
            x1 = max(g[2] for g in group)
            y1 = max(g[3] for g in group)
            return (x0, y0, x1, y1)
    return None


def crop_vb_cell(pg: fitz.Page, im_rgb: Image.Image, target_word: str, out_path: str) -> bool:
    """Locate exact caption on teaching page and crop ONLY clean non-text artwork above it."""
    wlist = pg.get_text("words")
    raw_phrase = re.sub(r"\([^)]*\)", "", target_word).strip()
    tokens = [t for t in re.split(r"\s+", raw_phrase) if t]
    # Skip multi-word idioms/sentences (>= 4 words) that live in prose boxes without dedicated icon cells
    if not tokens or len(tokens) > 3:
        return False

    cap = find_multiword_caption(wlist, tokens)
    if not cap:
        return False

    x0, y0, x1, y1 = cap
    cx = (x0 + x1) / 2
    # Reject captions inside full-width text prose lines (check nearby words on same baseline)
    same_line_neighbors = sum(
        1 for w in wlist
        if abs(w[1] - y0) <= 5 and (w[2] < x0 - 4 and w[2] > x0 - 38 or w[0] > x1 + 4 and w[0] < x1 + 38)
    )
    if same_line_neighbors >= 2:
        return False

    # Candidate box directly above caption (tightly inside single cell)
    box_x0, box_y0, box_x1, box_y1 = cx - 38, y0 - 62, cx + 38, y0 - 6
    # STRICT ZERO-TEXT GUARD: reject if ANY PDF text word sits inside the illustration region!
    for w in wlist:
        wx0, wy0, wx1, wy1 = w[:4]
        if wx1 > box_x0 + 4 and wx0 < box_x1 - 4 and wy1 > box_y0 + 4 and wy0 < box_y1 - 2:
            # Allow tiny single punctuation OCR speck, reject real words/numbers
            if len(re.sub(r"[^a-zA-Z0-9]", "", w[4])) >= 2:
                return False

    sx = im_rgb.width / pg.rect.width
    sy = im_rgb.height / pg.rect.height
    px0 = max(92, int(box_x0 * sx))
    py0 = max(145, int(box_y0 * sy))
    px1 = min(im_rgb.width - 92, int(box_x1 * sx))
    py1 = min(im_rgb.height - 62, int(box_y1 * sy))
    if px1 <= px0 + 36 or py1 <= py0 + 36:
        return False

    sub = im_rgb.crop((px0, py0, px1, py1))
    px = sub.load()
    sw, sh = sub.size

    # Detect and exclude any horizontal colored/solid rule lines (>45% of width filled in a row)
    valid_rows = []
    for yy in range(sh):
        row_nonwhite = 0
        for xx in range(sw):
            r, g, b = px[xx, yy]
            if r < 236 or g < 236 or b < 236:
                row_nonwhite += 1
        # A thin colored card rule or dotted rule spanning most of width
        if row_nonwhite > sw * 0.62:
            valid_rows.append(False)
        else:
            valid_rows.append(True)

    # Trim white margins from valid (non-rule) rows and non-border columns
    tx0, ty0, tx1, ty1 = sw, sh, 0, 0
    cnt = 0
    colorful = 0
    for yy in range(4, sh - 4):
        if not valid_rows[yy]:
            continue
        for xx in range(5, sw - 5):
            r, g, b = px[xx, yy]
            if r < 236 or g < 236 or b < 236:
                cnt += 1
                if max(r, g, b) - min(r, g, b) > 18:
                    colorful += 1
                if xx < tx0: tx0 = xx
                if yy < ty0: ty0 = yy
                if xx > tx1: tx1 = xx
                if yy > ty1: ty1 = yy

    # Must have substantial artwork footprint AND real artwork color (reject faint dotted lines / black glyph specks)
    if cnt < 180 or colorful < 65 or tx1 <= tx0 + 18 or ty1 <= ty0 + 18:
        return False

    # Also verify vertical separation below any horizontal divider bar
    pad = 5
    trimmed = sub.crop((max(0, tx0 - pad), max(0, ty0 - pad), min(sw, tx1 + pad), min(sh, ty1 + pad)))
    canvas = Image.new("RGB", (160, 160), (255, 255, 255))
    trimmed.thumbnail((146, 146), Image.Resampling.LANCZOS)
    canvas.paste(trimmed, ((160 - trimmed.width) // 2, (160 - trimmed.height) // 2))
    canvas.save(out_path, "WEBP", quality=82, method=4)
    return True


def main():
    dict_idx_path = os.path.join(META_OUT, "dictionary_item_index.json")
    dict_idx = json.load(open(dict_idx_path, encoding="utf-8")) if os.path.exists(dict_idx_path) else {}

    doc = fitz.open(PDF_PATH)
    entries = parse_wordlist(doc)

    # Deduplicate by (primaryUnit, word.lower()) keeping order
    seen = set()
    by_unit = {u[0]: [] for u in VB_UNITS}
    dict_matched = 0
    vb_cropped = 0
    unmatched = 0

    for e in entries:
        key = (e["primaryUnit"], e["word"].lower())
        if key in seen:
            continue
        seen.add(key)
        by_unit[e["primaryUnit"]].append(e)

    # Cache rendered teaching spreads per unit while cropping missing icons
    out_units = []
    for unum, sec, utitle in VB_UNITS:
        p1 = (unum - 1) * 4 + 12
        p2 = p1 + 1
        pg1, pg2 = doc[p1 - 1], doc[p2 - 1]
        im1 = Image.open(io.BytesIO(pg1.get_pixmap(dpi=180).tobytes("png"))).convert("RGB")
        im2 = Image.open(io.BytesIO(pg2.get_pixmap(dpi=180).tobytes("png"))).convert("RGB")

        items_out = []
        for idx, item in enumerate(by_unit[unum]):
            # Prefer high-res Dictionary WebP art when present
            img_rel = find_dict_art(item["word"], dict_idx)
            if img_rel:
                dict_matched += 1
            else:
                slug = f"vb{unum:02d}_{idx:02d}_{slugify(item['word'])}"
                rel_path = f"vocab/items/{slug}.webp"
                abs_path = os.path.join(CDN_OUT, rel_path)
                if crop_vb_cell(pg1, im1, item["word"], abs_path) or crop_vb_cell(pg2, im2, item["word"], abs_path):
                    img_rel = rel_path
                    vb_cropped += 1
                else:
                    unmatched += 1

            items_out.append({
                "word": item["word"],
                "uk": item["uk"],
                "img": img_rel,
            })

        out_units.append({
            "unit": unum,
            "section": sec,
            "title": utitle,
            "items": items_out,
        })

    total_words = sum(len(u["items"]) for u in out_units)
    with open(os.path.join(META_OUT, "vocab_builder_manifest.json"), "w", encoding="utf-8") as f:
        json.dump(
            {
                "totalUnits": len(out_units),
                "totalWords": total_words,
                "dictMatched": dict_matched,
                "vbCropped": vb_cropped,
                "unmatched": unmatched,
                "units": out_units,
            },
            f,
            ensure_ascii=False,
            indent=1,
        )
    print(f"DONE VB Extraction: units={len(out_units)}, words={total_words}, dictMatched={dict_matched}, vbCropped={vb_cropped}, unmatched={unmatched}")


if __name__ == "__main__":
    main()
