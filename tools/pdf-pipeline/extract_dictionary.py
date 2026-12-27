"""
Extract clean text-free WebP plates, cover thumbnails, isolated item crops,
and coordinate-mapped hotspot labels from ILLUSTRATION DICTIONARY.pdf.
"""
import io
import json
import math
import os
import re
import fitz
from PIL import Image

PDF_PATH = r"c:\Users\lenovo\Desktop\Learn english  online\content\ENGLISH FOR EVERYONE\ILLUSTRATION DICTIONARY.pdf"
CDN_OUT = r"C:\Users\lenovo\.gemini\antigravity\brain\adc1d3c1-3600-4234-becd-a4a8f496da6d\scratch\cdn-assets"
META_OUT = r"C:\Users\lenovo\.gemini\antigravity\brain\adc1d3c1-3600-4234-becd-a4a8f496da6d\scratch\extract_meta"

PLATES_DIR = os.path.join(CDN_OUT, "dict", "plates")
THUMBS_DIR = os.path.join(CDN_OUT, "dict", "thumbs")
ITEMS_DIR = os.path.join(CDN_OUT, "dict", "items")

for d in (PLATES_DIR, THUMBS_DIR, ITEMS_DIR, META_OUT):
    os.makedirs(d, exist_ok=True)


def slugify(text: str) -> str:
    s = re.sub(r"\([^)]*\)", "", text.lower()).strip()
    s = re.split(r"[/,;]", s)[0].strip()
    s = re.sub(r"[^a-z0-9]+", "_", s).strip("_")
    return s[:48] or "item"


def parse_wordlist_pos(doc: fitz.Document) -> dict:
    """Parse word list pp 372-401 into word -> POS mapping."""
    pos_map = {}
    for p in range(371, 401):
        lines = doc[p].get_text().splitlines()
        for raw in lines:
            s = re.sub(r"\s+", " ", raw).strip()
            m = re.match(r"^(.+?)\s+(n|v|adj|adv|phr|prep|conj|pron|det)\s+\d+", s)
            if m:
                w = m.group(1).strip().lower()
                w_clean = re.sub(r"\s*\((us|uk)\)", "", w).strip()
                pos_map[w_clean] = m.group(2)
    return pos_map


def extract_segments_and_labels(pg: fitz.Page):
    w, h = pg.rect.width, pg.rect.height
    segments = []
    for d in pg.get_drawings():
        for it in d["items"]:
            if it[0] == "l":
                p1, p2 = it[1], it[2]
                dist = math.hypot(p2.x - p1.x, p2.y - p1.y)
                if 4 <= dist <= 280:
                    segments.append(((p1.x, p1.y), (p2.x, p2.y)))

    # Collect callout speech bubble rectangles to exclude dialogue prose
    box_rects = []
    for d in pg.get_drawings():
        r = d["rect"]
        rw, rh = r.x1 - r.x0, r.y1 - r.y0
        if 45 <= rw <= 240 and 22 <= rh <= 90 and d.get("fill") is not None:
            box_rects.append(r)

    items = []
    section_titles = []
    see_also_rect = None
    for b in pg.get_text("dict")["blocks"]:
        if b["type"] != 0:
            continue
        btxt = " ".join("".join(s["text"] for s in l["spans"]) for l in b["lines"])
        if "See also:" in btxt:
            bx0, by0, bx1, by1 = b["bbox"]
            see_also_rect = (bx0 - 10, by0 - 8, 560.0, by1 + 44)
            break

    for b in pg.get_text("dict")["blocks"]:
        if b["type"] != 0:
            continue
        if see_also_rect is not None:
            sx0, sy0, sx1, sy1 = see_also_rect
            bx0, by0, bx1, by1 = b["bbox"]
            if bx0 >= sx0 and by0 >= sy0 and by0 <= sy1:
                continue
        # Merge bullet-separated chunks carefully line-by-line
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

                # Skip page header number (y > 630), chapter big title (>= 16pt), or tiny footnotes (<= 7.2pt)
                if y0 > 625 or avg_sz >= 16.0 or avg_sz <= 7.2:
                    continue
                if re.fullmatch(r"\d+(?:\.\d+)?", text):
                    continue
                if text.startswith("See also"):
                    continue

                # Section headers are ~13pt uppercase headings
                if 11.2 <= avg_sz <= 15.5 and text.upper() == text:
                    section_titles.append({"title": text.title(), "yPct": round(y0 / h, 4)})
                    continue

                # Skip multi-sentence callout bubbles (> 6 words ending in . or ! inside speech box)
                if len(text.split()) >= 5 and text.endswith((".", "!", "?")):
                    continue

                # Trace leader line endpoint if present
                cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
                best_pt = None
                best_d = 20.0
                for p1, p2 in segments:
                    dx1 = max(x0 - p1[0], 0, p1[0] - x1)
                    dy1 = max(y0 - p1[1], 0, p1[1] - y1)
                    d1 = math.hypot(dx1, dy1)
                    dx2 = max(x0 - p2[0], 0, p2[0] - x1)
                    dy2 = max(y0 - p2[1], 0, p2[1] - y1)
                    d2 = math.hypot(dx2, dy2)
                    if d1 < best_d:
                        best_d = d1
                        best_pt = p2
                    if d2 < best_d:
                        best_d = d2
                        best_pt = p1

                px, py = best_pt if best_pt else (cx, max(82.0, y0 - 24.0))
                items.append({
                    "label": text,
                    "x0": round(x0, 1),
                    "y0": round(y0, 1),
                    "x1": round(x1, 1),
                    "y1": round(y1, 1),
                    "xPct": round(max(0.03, min(0.97, px / w)), 4),
                    "yPct": round(max(0.06, min(0.96, py / h)), 4),
                    "hasLeader": best_pt is not None,
                })

    # Merge multi-line wrapped labels belonging to the exact same item column/leader
    # (e.g., "budgerigar /" + "budgie", or "gray (US)" + "grey (UK)")
    merged = []
    skip_idx = set()
    for i, a in enumerate(items):
        if i in skip_idx:
            continue
        cur = dict(a)
        for j in range(i + 1, min(i + 4, len(items))):
            if j in skip_idx:
                continue
            b = items[j]
            dy = b["y0"] - cur["y1"]
            dx = abs(((b["x0"] + b["x1"]) / 2) - ((cur["x0"] + cur["x1"]) / 2))
            same_row_wrap = (
                -2 <= dy <= 6.5
                and (dx < 26 or abs(b["x0"] - cur["x0"]) < 14)
                and (
                    cur["label"].endswith(("/", "-", "to", "a", "the", "and", "(US)"))
                    or b["label"].startswith("(")
                    or "(UK)" in b["label"]
                    or "(US)" in cur["label"]
                )
            )
            if same_row_wrap:
                cur["label"] = f"{cur['label']} {b['label']}".strip()
                cur["y1"] = max(cur["y1"], b["y1"])
                cur["x1"] = max(cur["x1"], b["x1"])
                cur["x0"] = min(cur["x0"], b["x0"])
                if not cur["hasLeader"] and b["hasLeader"]:
                    cur["xPct"], cur["yPct"], cur["hasLeader"] = b["xPct"], b["yPct"], True
                skip_idx.add(j)
        # Drop stray single-word continuations if too short noise
        if len(cur["label"]) >= 2:
            merged.append(cur)

    return section_titles, merged


def extract_clean_item_crop(plate_rgb: Image.Image, xPct: float, yPct: float, out_path: str) -> bool:
    """Crop tightly around the center artwork without picking up adjacent grid neighbors."""
    W, H = plate_rgb.size
    cx, cy = int(xPct * W), int(yPct * H)
    rw, rh = 86, 68
    bx0 = max(12, cx - rw)
    by0 = max(68, cy - rh)
    bx1 = min(W - 12, cx + rw)
    by1 = min(H - 18, cy + rh)
    sub = plate_rgb.crop((bx0, by0, bx1, by1))
    px = sub.load()
    sw, sh = sub.size

    # Column density profile to split at the nearest pure-white valley left & right of center
    col_ink = []
    for xx in range(sw):
        c = 0
        for yy in range(0, sh, 2):
            r, g, b = px[xx, yy]
            if r < 242 or g < 242 or b < 242:
                c += 1
        col_ink.append(c)

    mid = sw // 2
    # Walk slightly around mid to find actual object core first
    core_x = mid
    if col_ink[core_x] <= 1:
        for off in range(1, min(28, mid)):
            if core_x - off >= 0 and col_ink[core_x - off] > 2:
                core_x = core_x - off
                break
            if core_x + off < sw and col_ink[core_x + off] > 2:
                core_x = core_x + off
                break

    # Walk left until >= 4 consecutive near-empty columns (white divider valley)
    minx = 0
    empty_run = 0
    for xx in range(core_x, -1, -1):
        if col_ink[xx] <= 1:
            empty_run += 1
            if empty_run >= 4 and xx < core_x - 10:
                minx = xx + 3
                break
        else:
            empty_run = 0

    maxx = sw
    empty_run = 0
    for xx in range(core_x, sw):
        if col_ink[xx] <= 1:
            empty_run += 1
            if empty_run >= 4 and xx > core_x + 10:
                maxx = xx - 2
                break
        else:
            empty_run = 0

    # Row density inside [minx..maxx] to strip top/bottom horizontal divider rules
    row_ink = []
    for yy in range(sh):
        c = 0
        for xx in range(minx, maxx, 2):
            r, g, b = px[xx, yy]
            if r < 242 or g < 242 or b < 242:
                c += 1
        row_ink.append(c)

    midy = sh // 2
    core_y = midy
    if row_ink[core_y] <= 1:
        for off in range(1, min(26, midy)):
            if core_y - off >= 0 and row_ink[core_y - off] > 2:
                core_y = core_y - off
                break
            if core_y + off < sh and row_ink[core_y + off] > 2:
                core_y = core_y + off
                break

    miny, maxy = 0, sh
    empty_run = 0
    for yy in range(core_y, -1, -1):
        if row_ink[yy] <= 1:
            empty_run += 1
            if empty_run >= 4 and yy < core_y - 8:
                miny = yy + 3
                break
        else:
            empty_run = 0
    empty_run = 0
    for yy in range(core_y, sh):
        if row_ink[yy] <= 1:
            empty_run += 1
            if empty_run >= 4 and yy > core_y + 8:
                maxy = yy - 2
                break
        else:
            empty_run = 0

    # Tight non-white pixel crop within [minx..maxx, miny..maxy]
    tx0, ty0, tx1, ty1 = maxx, maxy, minx, miny
    count = 0
    for yy in range(miny, maxy):
        for xx in range(minx, maxx):
            r, g, b = px[xx, yy]
            if r < 240 or g < 240 or b < 240:
                count += 1
                if xx < tx0: tx0 = xx
                if yy < ty0: ty0 = yy
                if xx > tx1: tx1 = xx
                if yy > ty1: ty1 = yy

    if count < 40 or tx1 <= tx0 + 8 or ty1 <= ty0 + 8:
        return False
    pad = 6
    trimmed = sub.crop((max(0, tx0 - pad), max(0, ty0 - pad), min(sw, tx1 + pad), min(sh, ty1 + pad)))
    canvas = Image.new("RGB", (160, 160), (255, 255, 255))
    trimmed.thumbnail((148, 148), Image.Resampling.LANCZOS)
    canvas.paste(trimmed, ((160 - trimmed.width) // 2, (160 - trimmed.height) // 2))
    canvas.save(out_path, "WEBP", quality=82, method=4)
    return True


def main():
    doc = fitz.open(PDF_PATH)
    pos_map = parse_wordlist_pos(doc)
    toc = doc.get_toc()

    # Build L1 section + L2 unit ranges from TOC
    sections = []
    cur_sec = "General"
    units = []
    for idx, (lvl, title, pstart) in enumerate(toc):
        if lvl == 1:
            if title in ("Contents", "How to use this book", "WORD LIST", "Acknowledgments"):
                cur_sec = title
                continue
            cur_sec = title.title()
            sections.append({"id": slugify(title), "title": cur_sec, "startPage": pstart})
        elif lvl == 2:
            m = re.match(r"^(\d{2,3})\s+(.+)$", title.strip())
            if m:
                code = m.group(1).zfill(3)
                utitle = m.group(2).strip()
                units.append({
                    "code": code,
                    "num": int(m.group(1)),
                    "section": cur_sec,
                    "sectionId": slugify(cur_sec),
                    "title": utitle,
                    "startPage": pstart,
                })

    # Compute endPage per unit
    for i, u in enumerate(units):
        nxt = units[i + 1]["startPage"] if i + 1 < len(units) else 372
        u["endPage"] = max(u["startPage"], nxt - 1)

    ADULT_UNITS_SKIP = {68}  # At the bar (beer/wine/champagne)
    plates_count = 0
    crops_count = 0
    total_items = 0
    chapters_out = []
    item_thumb_index = {}  # lower clean word -> relative CDN path

    for u in units:
        if u["num"] in ADULT_UNITS_SKIP:
            continue

        ch_plates = []
        ch_items = []
        for pno in range(u["startPage"], u["endPage"] + 1):
            # p14 (01.1 The Human Body): skip naked anatomical full-body plate for Kids; p15 keeps Face & Eyes!
            if u["num"] == 1 and pno == 14:
                continue

            pg = doc[pno - 1]
            imgs = pg.get_images(full=True)
            if not imgs:
                continue
            xref = imgs[0][0]
            raw = doc.extract_image(xref)
            im_raw = Image.open(io.BytesIO(raw["image"])).convert("RGB")

            # p28 (08 Pregnancy and childhood): slice only bottom 8.2 Toys & Games (below y = 0.62)
            crop_top_frac = 0.0
            if u["num"] == 8 and pno == 28:
                crop_top_frac = 0.62
                cy = int(im_raw.height * crop_top_frac)
                im_raw = im_raw.crop((0, cy, im_raw.width, im_raw.height))

            target_w = 860
            target_h = int(round(target_w * (im_raw.height / im_raw.width)))
            im_plate = im_raw.resize((target_w, target_h), Image.Resampling.LANCZOS)

            plate_rel = f"dict/plates/ch{u['code']}_p{pno:03d}.webp"
            im_plate.save(os.path.join(CDN_OUT, plate_rel), "WEBP", quality=82, method=4)
            plates_count += 1

            # Save cover thumbnail for first safe plate of unit
            thumb_rel = f"dict/thumbs/ch{u['code']}.webp"
            if not ch_plates:
                tw = 320
                th = int(round(tw * (im_raw.height / im_raw.width)))
                im_thumb = im_raw.resize((tw, th), Image.Resampling.LANCZOS)
                im_thumb.save(os.path.join(CDN_OUT, thumb_rel), "WEBP", quality=78, method=4)

            sec_headers, labels = extract_segments_and_labels(pg)
            plate_items = []
            for idx_item, it in enumerate(labels):
                if crop_top_frac > 0:
                    if it["yPct"] < crop_top_frac + 0.02:
                        continue
                    it["yPct"] = round((it["yPct"] - crop_top_frac) / (1.0 - crop_top_frac), 4)

                clean_w = re.sub(r"\s*\((US|UK)\)", "", it["label"]).strip()
                clean_primary = re.split(r"\s*/\s*", clean_w)[0].strip()
                pos = pos_map.get(clean_primary.lower(), "")

                # Save isolated square thumbnail crop for uncluttered non-leader grid items
                crop_rel = None
                if not it["hasLeader"]:
                    slug = f"ch{u['code']}_p{pno}_{idx_item:02d}_{slugify(clean_primary)}"
                    candidate = f"dict/items/{slug}.webp"
                    if extract_clean_item_crop(im_plate, it["xPct"], it["yPct"], os.path.join(CDN_OUT, candidate)):
                        crop_rel = candidate
                        crops_count += 1
                        key_l = clean_primary.lower()
                        if key_l not in item_thumb_index:
                            item_thumb_index[key_l] = candidate

                plate_items.append({
                    "id": f"d{u['code']}-{pno}-{idx_item}",
                    "word": it["label"],
                    "clean": clean_primary,
                    "pos": pos,
                    "xPct": it["xPct"],
                    "yPct": it["yPct"],
                    "img": crop_rel,
                })
                total_items += 1

            ch_plates.append({
                "page": pno,
                "img": plate_rel,
                "aspect": round(target_h / target_w, 4),
                "sections": sec_headers,
                "items": plate_items,
            })
            ch_items.extend(plate_items)

        if ch_plates:
            title_clean = "Face & Eyes" if u["num"] == 1 else ("Toys & Childhood" if u["num"] == 8 else u["title"])
            chapters_out.append({
                "code": u["code"],
                "num": u["num"],
                "title": title_clean,
                "section": u["section"],
                "sectionId": u["sectionId"],
                "thumb": f"dict/thumbs/ch{u['code']}.webp",
                "plates": ch_plates,
                "itemCount": len(ch_items),
            })

    with open(os.path.join(META_OUT, "dictionary_manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"sections": sections, "chapters": chapters_out}, f, ensure_ascii=False, indent=1)
    with open(os.path.join(META_OUT, "dictionary_item_index.json"), "w", encoding="utf-8") as f:
        json.dump(item_thumb_index, f, ensure_ascii=False, indent=1)

    print(f"DONE ID Extraction: chapters={len(chapters_out)}, plates={plates_count}, isolated_crops={crops_count}, indexed_words={len(item_thumb_index)}, total_hotspots={total_items}")


if __name__ == "__main__":
    main()
