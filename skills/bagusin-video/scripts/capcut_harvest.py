"""Panen aset pustaka cloud CapCut dari draf yang sudah ada menjadi pustaka preset yang bisa dipakai ulang.

Setiap aset cloud (transisi, efek, template teks, stiker, animasi, filter) di draft_content.json tercatat dengan
resource_id/effect_id dan jalur cache lokal (User Data/Cache/effect/<id>/...). Skrip ini mengumpulkan:
  - materi lengkap (JSON) sebagai templat,
  - contoh segmen/track yang memakainya (untuk tahu cara memasang),
  - status file cache (ada / sudah terhapus).
Hanya MEMBACA draf; tidak menulis ke folder CapCut.

Pakai: python capcut_harvest.py "<CapCut Drafts>" out/library.json out/library.md [--drafts 1029 1117 ...]
"""
import argparse
import json
import pathlib

KINDS = ["transitions", "effects", "video_effects", "text_templates", "stickers", "material_animations",
         "audio_effects", "filters", "flowers", "handwrites", "shapes", "ai_text_effects"]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("root")
    ap.add_argument("out_json")
    ap.add_argument("out_md")
    ap.add_argument("--drafts", nargs="*", default=[])
    a = ap.parse_args()

    root = pathlib.Path(a.root)
    drafts = [root / d for d in a.drafts] if a.drafts else [p for p in root.iterdir() if p.is_dir() and not p.name.startswith(".")]
    lib: dict[str, dict] = {}
    for d in drafts:
        f = d / "draft_content.json"
        if not f.exists():
            continue
        try:
            c = json.load(open(f, encoding="utf-8"))
        except Exception:
            print(f"{d.name}: tidak terbaca (mungkin terenkripsi), dilewati")
            continue
        mats = c.get("materials", {})
        # indeks: id materi -> (segmen, tipe track) yang memakainya
        usage: dict[str, tuple[dict, str]] = {}
        for t in c.get("tracks", []):
            for s in t.get("segments", []):
                for rid in [s.get("material_id")] + s.get("extra_material_refs", []):
                    usage.setdefault(rid, (s, t.get("type", "")))
        for kind in KINDS:
            for m in mats.get(kind, []) or []:
                if not isinstance(m, dict):
                    continue
                # animasi menyimpan daftar animasi bersarang
                entries = []
                if kind == "material_animations":
                    for an in m.get("animations", []) or []:
                        entries.append((an, m))
                else:
                    entries.append((m, m))
                for item, holder in entries:
                    rid = str(item.get("resource_id") or item.get("effect_id") or item.get("id_") or "")
                    if not rid or rid in lib:
                        continue
                    path = item.get("path", "")
                    seg, ttype = usage.get(holder.get("id"), (None, ""))
                    lib[rid] = {
                        "kind": kind,
                        "subtype": item.get("type", ""),
                        "name": item.get("name", "") or item.get("title", ""),
                        "category": item.get("category_name", ""),
                        "resource_id": rid,
                        "effect_id": item.get("effect_id", ""),
                        "path": path,
                        "cached": bool(path) and pathlib.Path(path).exists(),
                        "from_draft": d.name,
                        "material": holder,
                        "sample_segment": seg,
                        "track_type": ttype,
                    }
        print(f"{d.name}: total pustaka sekarang {len(lib)}")

    json.dump(lib, open(a.out_json, "w", encoding="utf-8"), ensure_ascii=False)
    by_kind: dict[str, list] = {}
    for v in lib.values():
        by_kind.setdefault(f"{v['kind']} / {v['subtype']}", []).append(v)
    lines = ["# Pustaka aset CapCut (hasil panen)", "",
             f"Total {len(lib)} aset unik. Kolom 'cache' = file aset masih ada di komputer (siap dipakai tanpa unduh ulang).", ""]
    for k in sorted(by_kind):
        items = by_kind[k]
        cached = sum(1 for x in items if x["cached"])
        lines.append(f"## {k} ({len(items)} aset, {cached} ada di cache)")
        lines.append("| Nama | Kategori | resource_id | Cache | Dari draf |")
        lines.append("|---|---|---|---|---|")
        for x in sorted(items, key=lambda x: (not x["cached"], x["name"]))[:60]:
            nm = (x["name"] or "(tanpa nama)").replace("|", "/")
            lines.append(f"| {nm} | {x['category']} | {x['resource_id']} | {'ya' if x['cached'] else 'tidak'} | {x['from_draft']} |")
        if len(items) > 60:
            lines.append(f"| ... {len(items) - 60} lainnya di library.json | | | | |")
        lines.append("")
    pathlib.Path(a.out_md).write_text("\n".join(lines), encoding="utf-8")
    print("selesai:", a.out_json, a.out_md)


if __name__ == "__main__":
    main()
