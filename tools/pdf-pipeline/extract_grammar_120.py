"""
Extract all 120 Grammar Guide units (metadata, official rule descriptions, exercise prompts)
and export page images + run WinRT OCR text extraction in parallelizable JSON for Path 1-120.
"""
import json
import os
import re
import fitz

PDF_PATH = r"c:\Users\lenovo\Desktop\Learn english  online\content\ENGLISH FOR EVERYONE\GRAMMAR GUIDE.pdf"
META_OUT = r"C:\Users\lenovo\.gemini\antigravity\brain\adc1d3c1-3600-4234-becd-a4a8f496da6d\scratch\extract_meta"
GG_PAGES_DIR = r"C:\Users\lenovo\.gemini\antigravity\brain\adc1d3c1-3600-4234-becd-a4a8f496da6d\scratch\gg_pages"
os.makedirs(META_OUT, exist_ok=True)
os.makedirs(GG_PAGES_DIR, exist_ok=True)


def main():
    doc = fitz.open(PDF_PATH)
    toc = doc.get_toc()

    # Collect units from TOC and sort by physical PDF page order to establish exact page ranges
    raw_units = []
    for lvl, title, pg in toc:
        m = re.match(r"^(\d{1,3})\s+(.+)$", title.strip())
        if m:
            raw_units.append({
                "num": int(m.group(1)),
                "code": m.group(1).zfill(3),
                "title": m.group(2).strip(),
                "startPage": pg,
            })

    by_page = sorted(raw_units, key=lambda u: u["startPage"])
    for i, u in enumerate(by_page):
        nxt = by_page[i + 1]["startPage"] if i + 1 < len(by_page) else 290
        u["endPage"] = max(u["startPage"], nxt - 1)

    # Sort strictly by unit number 01..120 for Path order
    units = sorted(by_page, key=lambda u: u["num"])

    extracted = []
    for u in units:
        summary_lines = []
        exercise_headings = []
        for pno in range(u["startPage"], u["endPage"] + 1):
            pg = doc[pno - 1]
            # First page of unit contains the crisp vector explanation paragraph at top
            blocks = pg.get_text("dict")["blocks"]
            for b in blocks:
                if b["type"] != 0:
                    continue
                txt = re.sub(r"\s+", " ", " ".join("".join(s["text"] for s in l["spans"]) for l in b["lines"])).strip()
                if not txt or re.fullmatch(r"\d+", txt):
                    continue
                avg_sz = sum(s["size"] for l in b["lines"] for s in l["spans"]) / max(1, sum(len(l["spans"]) for l in b["lines"]))
                if txt == u["title"] or u["title"].lower() in txt.lower() and avg_sz >= 18:
                    continue
                if txt.upper() == txt and len(txt) >= 8:
                    exercise_headings.append(txt)
                elif pno == u["startPage"] and len(txt) > 35:
                    summary_lines.append(txt)

            # Save crisp 130-dpi grayscale PNG for WinRT OCR pass
            out_png = os.path.join(GG_PAGES_DIR, f"p{pno:03d}.png")
            if not os.path.exists(out_png):
                pg.get_pixmap(dpi=130, colorspace=fitz.csGRAY).save(out_png)

        extracted.append({
            "num": u["num"],
            "code": u["code"],
            "title": u["title"],
            "startPage": u["startPage"],
            "endPage": u["endPage"],
            "ruleSummary": " ".join(summary_lines).strip(),
            "exerciseHeadings": exercise_headings,
        })

    # Also render Answers pages (290-320) for OCR verification
    for pno in range(290, len(doc) + 1):
        out_png = os.path.join(GG_PAGES_DIR, f"p{pno:03d}.png")
        if not os.path.exists(out_png):
            doc[pno - 1].get_pixmap(dpi=130, colorspace=fitz.csGRAY).save(out_png)

    with open(os.path.join(META_OUT, "grammar_120_meta.json"), "w", encoding="utf-8") as f:
        json.dump(extracted, f, ensure_ascii=False, indent=1)

    print(f"DONE GG Meta + Grayscale renders: units={len(extracted)}, pages_rendered={len(os.listdir(GG_PAGES_DIR))}")


if __name__ == "__main__":
    main()
