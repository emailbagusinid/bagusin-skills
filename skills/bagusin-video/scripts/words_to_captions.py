#!/usr/bin/env python3
"""Ubah transkrip kata + hasil potong menjadi caption per kata untuk Remotion.

    python words_to_captions.py WORK/transcript.json EDITED/manifest.json --out public/projects/X/captions.json

- Hanya kata yang jatuh di dalam `kept_spans` (waktu video asli) yang dipakai, jadi filler dan
  jeda yang dipotong otomatis hilang dari caption.
- Waktu dipetakan ke timeline video hasil edit (edited.mp4).
- Keluaran: array `Caption` dari @remotion/captions (text diawali spasi, kecuali kata pertama
  di tiap halaman), dengan `pageBreakAfter` di akhir halaman.
- `--edit edit.json` (opsional): memakai "replace" untuk memperbaiki nama yang salah dengar.

Hanya pustaka standar Python.
"""
import argparse
import json
import re
import sys

SENTENCE_END = (".", "?", "!")


def clean(token: str) -> str:
    return re.sub(r"[^\w']", "", token.lower())


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("transcript")
    ap.add_argument("manifest")
    ap.add_argument("--out", required=True)
    ap.add_argument("--edit", help="edit.json untuk peta 'replace'")
    ap.add_argument("--max-words", type=int, default=5, help="kata maksimum per halaman")
    ap.add_argument("--max-chars", type=int, default=30, help="karakter maksimum per halaman")
    ap.add_argument("--gap", type=float, default=0.45, help="jeda (detik, di timeline edit) yang memecah halaman")
    a = ap.parse_args()

    with open(a.transcript, encoding="utf-8") as fh:
        words = json.load(fh)["words"]
    with open(a.manifest, encoding="utf-8") as fh:
        manifest = json.load(fh)
    spans = manifest["kept_spans"]

    replace = {}
    if a.edit:
        with open(a.edit, encoding="utf-8") as fh:
            replace = {clean(k): v for k, v in json.load(fh).get("replace", {}).items()}

    # offset[i] = total durasi span sebelum span i (timeline hasil edit)
    offsets, total = [], 0.0
    for start, end in spans:
        offsets.append(total)
        total += end - start

    def to_edited(t: float):
        for (start, end), off in zip(spans, offsets):
            if start <= t <= end:
                return off + (t - start)
        return None

    kept = []
    for w in words:
        mid = (w["start"] + w["end"]) / 2
        if to_edited(mid) is None:
            continue
        s = to_edited(w["start"])
        e = to_edited(w["end"])
        # kata di tepi span: jepit ke batas timeline edit
        if s is None:
            s = to_edited(mid)
        if e is None:
            e = to_edited(mid)
        text = replace.get(clean(w["w"]), w["w"])
        kept.append({"text": text, "start": s, "end": max(e, s + 0.05)})

    captions, page, page_chars = [], [], 0

    def flush():
        nonlocal page, page_chars
        if not page:
            return
        for i, w in enumerate(page):
            text = w["text"] if i == 0 else " " + w["text"]
            captions.append({
                "text": text,
                "startMs": round(w["start"] * 1000),
                "endMs": round(w["end"] * 1000),
                "timestampMs": round((w["start"] + w["end"]) / 2 * 1000),
                "confidence": None,
                "pageBreakAfter": i == len(page) - 1,
            })
        page, page_chars = [], 0

    for i, w in enumerate(kept):
        if page and (len(page) >= a.max_words or page_chars + len(w["text"]) + 1 > a.max_chars
                     or w["start"] - page[-1]["end"] > a.gap):
            flush()
        page.append(w)
        page_chars += len(w["text"]) + 1
        if w["text"].rstrip().endswith(SENTENCE_END):
            flush()
    flush()

    with open(a.out, "w", encoding="utf-8") as fh:
        json.dump(captions, fh, ensure_ascii=False, indent=1)

    after = manifest.get("seconds_after")
    note = ""
    if after is not None and abs(total - after) > 0.3:
        note = f"  PERINGATAN: total span {total:.2f}s berbeda dari video hasil edit {after:.2f}s, periksa sinkron."
    print(f"{len(kept)} kata -> {len(captions)} caption, durasi {total:.2f}s -> {a.out}{note}")
    if not kept:
        sys.exit("Tidak ada kata yang jatuh di dalam kept_spans.")


if __name__ == "__main__":
    main()
