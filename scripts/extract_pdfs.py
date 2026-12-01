from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path
from typing import Any

import pypdf

BASE_DIR = Path(__file__).resolve().parent.parent
PDF_DIR = BASE_DIR / "有机化学"
OUT_DIR = BASE_DIR / "materials" / "extracted"

CHAPTER_META: dict[int, dict[str, Any]] = {
    0: {
        "id": "ch00",
        "chapterNumber": 0,
        "slug": "ch00-nomenclature",
        "title": "有机化合物命名",
    },
    1: {
        "id": "ch11",
        "chapterNumber": 11,
        "slug": "ch11-overview",
        "title": "第十一章 有机化学概述",
    },
    2: {
        "id": "ch12",
        "chapterNumber": 12,
        "slug": "ch12-stereochemistry",
        "title": "第十二章 立体化学",
    },
    3: {
        "id": "ch13",
        "chapterNumber": 13,
        "slug": "ch13-aliphatic-hydrocarbons",
        "title": "第十三章 脂肪烃",
    },
    4: {
        "id": "ch14",
        "chapterNumber": 14,
        "slug": "ch14-aromatic-hydrocarbons",
        "title": "第十四章 芳香烃",
    },
    5: {
        "id": "ch15",
        "chapterNumber": 15,
        "slug": "ch15-haloalkanes",
        "title": "第十五章 卤代烃",
    },
    6: {
        "id": "ch16",
        "chapterNumber": 16,
        "slug": "ch16-alcohols-phenols-ethers",
        "title": "第十六章 醇、酚、醚",
    },
    7: {
        "id": "ch17",
        "chapterNumber": 17,
        "slug": "ch17-aldehydes-ketones",
        "title": "第十七章 醛酮",
    },
    8: {
        "id": "ch18",
        "chapterNumber": 18,
        "slug": "ch18-carboxylic-acids",
        "title": "第十八章 羧酸、取代羧酸及羧酸衍生物",
    },
    9: {
        "id": "ch19",
        "chapterNumber": 19,
        "slug": "ch19-nitrogen-compounds",
        "title": "第十九章 含氮有机化合物",
    },
    10: {
        "id": "ch20",
        "chapterNumber": 20,
        "slug": "ch20-heterocycles-alkaloids",
        "title": "第二十章 杂环化合物和生物碱",
    },
    11: {
        "id": "ch21",
        "chapterNumber": 21,
        "slug": "ch21-carbohydrates",
        "title": "第二十一章 糖类",
    },
    13: {
        "id": "ch23",
        "chapterNumber": 23,
        "slug": "ch23-amino-acids-proteins",
        "title": "第二十三章 氨基酸、多肽、蛋白质",
    },
}

HEADING_PATTERNS = [
    re.compile(r"^第[一二三四五六七八九十百零]+章"),
    re.compile(r"^第[一二三四五六七八九十百零]+节"),
    re.compile(r"^[一二三四五六七八九十]+、"),
    re.compile(r"^（[一二三四五六七八九十\d]+）"),
    re.compile(r"^\([一二三四五六七八九十\d]+\)"),
    re.compile(r"^\d+[\.、]\s*\S"),
    re.compile(r"^[uüvØ◆●▪■]\s*\S"),
]


def normalize_text(raw: str) -> str:
    lines = [line.rstrip() for line in raw.replace("\r\n", "\n").replace("\r", "\n").split("\n")]
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()
    return "\n".join(lines)


def non_ws_len(text: str) -> int:
    return len(re.sub(r"\s+", "", text))


def extract_page_headings(text: str) -> list[str]:
    headings: list[str] = []
    seen: set[str] = set()
    for raw_line in text.split("\n"):
        line = raw_line.strip()
        if not line or len(line) > 55:
            continue
        cleaned = re.sub(r"^[uüvØ◆●▪■]\s*", "", line).strip()
        if any(p.match(line) for p in HEADING_PATTERNS):
            if cleaned and cleaned not in seen:
                seen.add(cleaned)
                headings.append(cleaned)
    if not headings:
        for raw_line in text.split("\n"):
            line = raw_line.strip()
            if 2 <= len(line) <= 36 and re.search(r"[\u4e00-\u9fff]", line):
                headings.append(line)
                break
    return headings[:6]


def inspect_page_images(page: pypdf.PageObject) -> tuple[list[dict[str, Any]], list[str]]:
    images_info: list[dict[str, Any]] = []
    warnings: list[str] = []
    try:
        raw_images = page.images
    except Exception as exc:
        return [], [f"page.images decode error: {exc}"]

    for idx, img in enumerate(raw_images):
        try:
            name = getattr(img, "name", f"img_{idx}")
            pil_img = getattr(img, "image", None)
            if pil_img is not None:
                width, height = pil_img.size
            else:
                width, height = 0, 0
            images_info.append(
                {
                    "name": str(name),
                    "width": int(width),
                    "height": int(height),
                }
            )
        except Exception as exc:
            warnings.append(f"image[{idx}] inspect error: {exc}")
    return images_info, warnings


def is_garbled_char(ch: str) -> bool:
    code = ord(ch)
    if ch == "\ufffd":
        return True
    if 0xE000 <= code <= 0xF8FF:
        return True
    return False


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    pdf_files = list(PDF_DIR.glob("*.pdf"))

    def sort_key(path: Path) -> tuple[int, str]:
        m = re.match(r"^(\d+)-", path.name)
        return (int(m.group(1)) if m else 999, path.name)

    pdf_files.sort(key=sort_key)
    if not pdf_files:
        raise FileNotFoundError(f"No PDF files found in {PDF_DIR}")

    summary_chapters: list[dict[str, Any]] = []
    toc_tree: list[dict[str, Any]] = []

    for pdf_path in pdf_files:
        m = re.match(r"^(\d+)-", pdf_path.name)
        prefix_num = int(m.group(1)) if m else -1
        meta = CHAPTER_META.get(
            prefix_num,
            {
                "id": f"ch_extra_{prefix_num}",
                "chapterNumber": prefix_num,
                "slug": f"ch{prefix_num:02d}-extra",
                "title": pdf_path.stem,
            },
        )

        reader = pypdf.PdfReader(str(pdf_path))
        total_pages = len(reader.pages)

        # Pass 1: count image signatures per page to identify PPT template backgrounds
        sig_page_counts: Counter[tuple[str, int, int]] = Counter()
        pass1_images: list[list[dict[str, Any]]] = []
        pass1_warnings: list[list[str]] = []

        for page in reader.pages:
            imgs, warns = inspect_page_images(page)
            pass1_images.append(imgs)
            pass1_warnings.append(warns)
            unique_sigs = {(im["name"], im["width"], im["height"]) for im in imgs}
            for sig in unique_sigs:
                sig_page_counts[sig] += 1

        template_sigs: set[tuple[str, int, int]] = set()
        for sig, cnt in sig_page_counts.items():
            name, w, h = sig
            if total_pages >= 5 and (cnt / total_pages) >= 0.30:
                template_sigs.add(sig)
            elif (w, h) in {(682, 513), (682, 512), (960, 720), (720, 540)} and cnt >= 2:
                template_sigs.add(sig)

        # Pass 2: extract page text, headings, and content images
        pages_data: list[dict[str, Any]] = []
        txt_blocks: list[str] = []
        outline_items: list[dict[str, Any]] = []

        total_chars = 0
        total_cjk = 0
        total_garbled = 0
        low_text_pages: list[int] = []
        image_heavy_pages: list[int] = []
        content_image_pages = 0
        total_content_images = 0
        all_warnings: list[dict[str, Any]] = []

        for page_idx, page in enumerate(reader.pages):
            page_num = page_idx + 1
            raw_text = page.extract_text() or ""
            text = normalize_text(raw_text)
            char_count = non_ws_len(text)
            cjk_count = len(re.findall(r"[\u4e00-\u9fff]", text))
            garbled_count = sum(1 for ch in text if is_garbled_char(ch))

            total_chars += char_count
            total_cjk += cjk_count
            total_garbled += garbled_count

            is_low_text = char_count < 30
            if is_low_text:
                low_text_pages.append(page_num)

            content_images: list[dict[str, Any]] = []
            bg_images_count = 0
            for im in pass1_images[page_idx]:
                sig = (im["name"], im["width"], im["height"])
                if sig in template_sigs:
                    bg_images_count += 1
                else:
                    content_images.append(im)

            if content_images:
                content_image_pages += 1
                total_content_images += len(content_images)

            is_likely_image_heavy = (len(content_images) >= 2) or (is_low_text and len(content_images) >= 1)
            if is_likely_image_heavy:
                image_heavy_pages.append(page_num)

            headings = extract_page_headings(text)
            for h in headings:
                outline_items.append({"page": page_num, "heading": h})

            if pass1_warnings[page_idx]:
                all_warnings.append({"page": page_num, "warnings": pass1_warnings[page_idx]})

            pages_data.append(
                {
                    "pageNumber": page_num,
                    "charCount": char_count,
                    "cjkCount": cjk_count,
                    "isLowText": is_low_text,
                    "isLikelyImageHeavy": is_likely_image_heavy,
                    "templateBgCount": bg_images_count,
                    "contentImageCount": len(content_images),
                    "contentImages": content_images,
                    "headings": headings,
                    "text": text,
                }
            )

            txt_blocks.append(
                f"=== Page {page_num} (chars={char_count}, contentImgs={len(content_images)}, lowText={is_low_text}) ===\n{text}\n"
            )

        extractable_pages = total_pages - len(low_text_pages)
        text_extractability_rate = round((extractable_pages / total_pages) * 100, 1) if total_pages else 0.0
        avg_chars = round(total_chars / total_pages, 1) if total_pages else 0.0

        # Deduplicate outline headings preserving first occurrence page
        dedup_outline: list[dict[str, Any]] = []
        seen_headings: set[str] = set()
        for item in outline_items:
            h = item["heading"]
            if h not in seen_headings:
                seen_headings.add(h)
                dedup_outline.append(item)

        chapter_payload = {
            "id": meta["id"],
            "chapterNumber": meta["chapterNumber"],
            "slug": meta["slug"],
            "title": meta["title"],
            "sourceFile": pdf_path.name,
            "stats": {
                "totalPages": total_pages,
                "totalNonWsChars": total_chars,
                "avgCharsPerPage": avg_chars,
                "totalCjkChars": total_cjk,
                "garbledChars": total_garbled,
                "extractablePages": extractable_pages,
                "textExtractabilityRatePct": text_extractability_rate,
                "lowTextPageCount": len(low_text_pages),
                "lowTextPages": low_text_pages,
                "contentImagePages": content_image_pages,
                "totalContentImages": total_content_images,
                "imageHeavyPages": image_heavy_pages,
                "templateBackgroundSignatures": [
                    {"name": s[0], "width": s[1], "height": s[2], "pageCount": sig_page_counts[s]}
                    for s in sorted(template_sigs)
                ],
                "warnings": all_warnings,
            },
            "outline": dedup_outline,
            "pages": pages_data,
        }

        json_out = OUT_DIR / f"{meta['slug']}.json"
        txt_out = OUT_DIR / f"{meta['slug']}.txt"
        json_out.write_text(json.dumps(chapter_payload, ensure_ascii=False, indent=2), encoding="utf-8")
        txt_out.write_text("\n".join(txt_blocks), encoding="utf-8")

        summary_chapters.append(
            {
                "id": meta["id"],
                "chapterNumber": meta["chapterNumber"],
                "slug": meta["slug"],
                "title": meta["title"],
                "sourceFile": pdf_path.name,
                "status": "available",
                "totalPages": total_pages,
                "avgCharsPerPage": avg_chars,
                "textExtractabilityRatePct": text_extractability_rate,
                "lowTextPages": low_text_pages,
                "contentImagePages": content_image_pages,
                "totalContentImages": total_content_images,
                "imageHeavyPages": image_heavy_pages,
                "garbledChars": total_garbled,
                "extractedJson": f"materials/extracted/{meta['slug']}.json",
                "extractedTxt": f"materials/extracted/{meta['slug']}.txt",
            }
        )

        toc_tree.append(
            {
                "id": meta["id"],
                "chapterNumber": meta["chapterNumber"],
                "title": meta["title"],
                "status": "available",
                "totalPages": total_pages,
                "outlineCount": len(dedup_outline),
                "outline": dedup_outline,
            }
        )

    # Insert explicit missing chapter 22 marker in logical order (between ch21 and ch23)
    ch22_summary = {
        "id": "ch22",
        "chapterNumber": 22,
        "slug": "ch22-reserved",
        "title": "第二十二章（暂缺）",
        "sourceFile": None,
        "status": "missing",
        "note": "当前资料库暂缺第二十二章，已预留扩展注册位",
    }
    ch22_toc = {
        "id": "ch22",
        "chapterNumber": 22,
        "title": "第二十二章（暂缺）",
        "status": "missing",
        "note": "当前资料库暂缺第二十二章，已预留扩展注册位",
        "outline": [],
    }

    summary_chapters.sort(key=lambda x: x["chapterNumber"])
    toc_tree.sort(key=lambda x: x["chapterNumber"])

    def insert_ch22(items: list[dict[str, Any]], marker: dict[str, Any]) -> list[dict[str, Any]]:
        out: list[dict[str, Any]] = []
        inserted = False
        for item in items:
            if not inserted and item["chapterNumber"] > 22:
                out.append(marker)
                inserted = True
            out.append(item)
        if not inserted:
            out.append(marker)
        return out

    summary_chapters = insert_ch22(summary_chapters, ch22_summary)
    toc_tree = insert_ch22(toc_tree, ch22_toc)

    available = [c for c in summary_chapters if c["status"] == "available"]
    total_pages_all = sum(c["totalPages"] for c in available)
    total_content_imgs_all = sum(c["totalContentImages"] for c in available)

    summary_report = {
        "generatedBy": "scripts/extract_pdfs.py",
        "pdfCount": len(available),
        "missingChapters": [22],
        "totalPagesAllPdfs": total_pages_all,
        "totalContentImagesAllPdfs": total_content_imgs_all,
        "chapters": summary_chapters,
        "tocTree": toc_tree,
    }

    (OUT_DIR / "summary_report.json").write_text(
        json.dumps(summary_report, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"Extracted {len(available)} PDFs ({total_pages_all} pages, {total_content_imgs_all} content images).")


if __name__ == "__main__":
    main()
