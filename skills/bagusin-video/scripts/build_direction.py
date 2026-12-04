#!/usr/bin/env python3
"""Susun "arahan sutradara" video: scene B-roll, callout, dan zoom kamera, dalam timeline video hasil edit.

    python build_direction.py direction-source.json WORK/transcript.json EDITED/manifest.json --out public/projects/X/direction.json

direction-source.json memakai WAKTU VIDEO ASLI (detik), supaya bisa ditulis langsung dari transcript.txt:
{
  "scenes": [
    {"kind": "list|pause|arah", "start": 29.6, "end": 36.4, "title": "...",
     "items": [{"at": 30.3, "label": "Tim", "icon": "Users", "mark": "cross|check|question", "sub": "..."}]},
    {"kind": "clip", "start": 3.6, "end": 6.2, "clip": {"src": "stock/pexels-1.mp4", "from": 2.0, "rate": 1.0}}
  ],
  "callouts": [{"start": 6.8, "end": 10.4, "text": "...", "emphasis": "kata"}],
  "titles": [{"start": 3.6, "end": 6.2, "y": 0.6, "lines": [{"text": "Seharian"}, {"text": "sibuk", "accent": true}]}],
  "zoom": {"enabled": true, "min_gap": 6.0, "wide": [1.0, 1.05], "tight": [1.09, 1.06]}
}

Zoom dibuat otomatis dari batas frasa (tidak di dalam scene B-roll), bergantian antara bingkai lebar
dengan push-in pelan dan bingkai rapat; pergantian itu berfungsi sebagai potongan penyegar.
Waktu di dalam bagian yang dipotong dijepit ke bagian terdekat yang dipakai; item yang jatuh di luar
scene diabaikan dengan pesan. Hanya pustaka standar Python.
"""
import argparse
import json
import sys


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("source")
    ap.add_argument("transcript")
    ap.add_argument("manifest")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()

    with open(a.source, encoding="utf-8") as fh:
        src = json.load(fh)
    with open(a.transcript, encoding="utf-8") as fh:
        transcript = json.load(fh)
    with open(a.manifest, encoding="utf-8") as fh:
        spans = json.load(fh)["kept_spans"]

    offsets, total = [], 0.0
    for start, end in spans:
        offsets.append(total)
        total += end - start

    def to_edited(t: float):
        for (start, end), off in zip(spans, offsets):
            if start <= t <= end:
                return off + (t - start)
        return None

    def next_kept(t: float):
        """Awal bagian terpakai pertama setelah t (untuk waktu yang jatuh di potongan)."""
        for (start, _), off in zip(spans, offsets):
            if start >= t:
                return off
        return None

    def prev_kept(t: float):
        for (start, end), off in reversed(list(zip(spans, offsets))):
            if end <= t:
                return off + (end - start)
        return None

    scenes, notes = [], []
    for sc in src.get("scenes", []):
        s = to_edited(sc["start"])
        e = to_edited(sc["end"])
        s = next_kept(sc["start"]) if s is None else s
        e = prev_kept(sc["end"]) if e is None else e
        if s is None or e is None or e - s < 1.2:
            notes.append(f"scene dilewati (di luar bagian terpakai atau terlalu pendek): {sc.get('title') or sc['kind']}")
            continue
        items = []
        for it in sc.get("items", []):
            at = to_edited(it["at"])
            if at is None:
                at = next_kept(it["at"])
            if at is None or at > e:
                notes.append(f"  item dilewati: {it['label']!r}")
                continue
            item = {"atSec": round(max(at, s), 3), "label": it["label"]}
            for key in ("icon", "mark", "sub"):
                if it.get(key):
                    item[key] = it[key]
            items.append(item)
        scene = {"kind": sc["kind"], "startSec": round(s, 3), "endSec": round(e, 3), "items": items}
        if sc.get("clip"):
            scene["clip"] = sc["clip"]
        if sc.get("title"):
            scene["title"] = sc["title"]
        scenes.append(scene)

    callouts = []
    for c in src.get("callouts", []):
        s = to_edited(c["start"])
        e = to_edited(c["end"])
        s = next_kept(c["start"]) if s is None else s
        e = prev_kept(c["end"]) if e is None else e
        if s is None or e is None or e - s < 0.8:
            notes.append(f"callout dilewati: {c['text']!r}")
            continue
        # callout tidak boleh bertabrakan dengan scene B-roll (scene sudah punya teksnya sendiri)
        if any(s < sc["endSec"] and e > sc["startSec"] for sc in scenes):
            notes.append(f"callout bertabrakan dengan scene, dilewati: {c['text']!r}")
            continue
        item = {"startSec": round(s, 3), "endSec": round(e, 3), "text": c["text"]}
        if c.get("emphasis"):
            item["emphasis"] = c["emphasis"]
        callouts.append(item)

    titles = []
    for tt in src.get("titles", []):
        s = to_edited(tt["start"])
        e = to_edited(tt["end"])
        s = next_kept(tt["start"]) if s is None else s
        e = prev_kept(tt["end"]) if e is None else e
        if s is None or e is None or e - s < 0.8:
            notes.append(f"title dilewati: {tt['lines'][0]['text']!r}")
            continue
        item = {"startSec": round(s, 3), "endSec": round(e, 3), "lines": tt["lines"]}
        if "y" in tt:
            item["y"] = tt["y"]
        titles.append(item)

    zooms = []
    z = src.get("zoom", {"enabled": True})
    if z.get("enabled", True):
        wide = z.get("wide", [1.0, 1.05])
        tight = z.get("tight", [1.09, 1.06])
        min_gap = z.get("min_gap", 6.0)
        starts = [0.0]
        # batas frasa: kata setelah tanda baca penutup atau jeda lebih dari 0,25 detik
        words = transcript.get("words", [])
        boundaries = []
        for prev, cur in zip(words, words[1:]):
            if prev["w"][-1:] in ",.?!" or cur["start"] - prev["end"] > 0.25:
                boundaries.append(cur["start"])
        for orig in boundaries:
            t = to_edited(orig)
            if t is None:
                continue
            if t - starts[-1] < min_gap:
                continue
            if any(sc["startSec"] - 0.5 <= t <= sc["endSec"] + 0.5 for sc in scenes):
                continue
            if total - t < min_gap * 0.6:
                continue
            starts.append(t)
        for i, t0 in enumerate(starts):
            t1 = starts[i + 1] if i + 1 < len(starts) else total
            lo, hi = (wide if i % 2 == 0 else tight)
            zooms.append({"startSec": round(t0, 3), "endSec": round(t1, 3), "from": lo, "to": hi})

    with open(a.out, "w", encoding="utf-8") as fh:
        json.dump({"scenes": scenes, "callouts": callouts, "titles": titles, "zooms": zooms}, fh, ensure_ascii=False, indent=1)

    cut_time = sum(sc["endSec"] - sc["startSec"] for sc in scenes)
    print(f"{len(scenes)} scene B-roll ({cut_time:.1f}s dari {total:.1f}s = {cut_time / total:.0%}), "
          f"{len(callouts)} callout, {len(titles)} judul kinetik, {len(zooms)} jendela zoom -> {a.out}")
    for n in notes:
        print(" ", n)
    if not scenes and not callouts and not titles:
        sys.exit("Tidak ada scene maupun callout yang terpakai.")


if __name__ == "__main__":
    main()
