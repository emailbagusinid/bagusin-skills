"""Pasang aset dari pustaka hasil panen (library.json) ke draf CapCut lewat file.

Jenis yang didukung (struktur dipelajari dari draf Katalog, CapCut 9.7.1):
  transition  -> materi di materials.transitions, ditautkan ke extra_material_refs segmen video SEBELUM sambungan
  filter      -> track "filter", segmen bermateri materials.effects (type filter), render_index 10000+
  effect      -> track "effect", segmen bermateri materials.video_effects, render_index 11000+
  sticker     -> track "sticker", segmen bermateri materials.stickers, render_index 14000+
Aset dicari berdasarkan nama (tidak peka huruf besar) atau resource_id.

Rencana (plan.json):
  {"items": [
     {"type": "transition", "asset": "Mix", "cut": -1, "duration": 0.5},      # cut = indeks sambungan track utama
     {"type": "filter", "asset": "Muted Island", "start": 0, "end": 121.7, "intensity": 0.4},
     {"type": "effect", "asset": "Light leak", "start": 2.2, "end": 3.4},
     {"type": "sticker", "asset": "Emphasis EN Circle arrow", "start": 40, "end": 42.5}
  ]}

Pakai: python capcut_apply_presets.py "<folder draf>" library.json plan.json <folder cadangan>
CapCut harus tertutup.
"""
import copy
import json
import pathlib
import shutil
import subprocess
import sys
import time
import uuid


def nid() -> str:
    return str(uuid.uuid4()).upper()


def us(x: float) -> int:
    return int(round(x * 1_000_000))


def find(lib: dict, name: str, kind: str) -> dict:
    want = {"transition": "transitions", "filter": "effects", "effect": "video_effects", "sticker": "stickers"}[kind]
    for v in lib.values():
        if v["kind"] != want:
            continue
        if kind == "filter" and v["subtype"] != "filter":
            continue
        if name.lower() == (v["name"] or "").lower() or name == v["resource_id"]:
            return v
    raise SystemExit(f"Aset '{name}' ({kind}) tidak ada di pustaka")


def main() -> None:
    draft = pathlib.Path(sys.argv[1])
    lib = json.load(open(sys.argv[2], encoding="utf-8"))
    plan = json.load(open(sys.argv[3], encoding="utf-8"))
    lib_by_material_id = {v["material"].get("id"): v for v in lib.values()}
    backup_root = pathlib.Path(sys.argv[4])
    if "CapCut.exe" in subprocess.run(["tasklist", "/FI", "IMAGENAME eq CapCut.exe"], capture_output=True, text=True).stdout:
        raise SystemExit("CapCut masih berjalan; tutup dulu.")
    if (draft / ".locked").exists():
        raise SystemExit("Ada .locked; tutup CapCut dengan benar.")

    proj = json.load(open(draft / "Timelines" / "project.json", encoding="utf-8"))
    tl = draft / "Timelines" / proj["main_timeline_id"] / "draft_content.json"
    shutil.copytree(draft, backup_root / f"{draft.name}-{time.strftime('%Y%m%d-%H%M%S')}")
    c = json.load(open(tl, encoding="utf-8"))
    mats = c["materials"]
    main_segs = sorted(c["tracks"][0]["segments"], key=lambda s: s["target_timerange"]["start"])
    next_ri = {"filter": 10000, "effect": 11000, "sticker": 14000}
    for t in c["tracks"]:
        for s in t["segments"]:
            for k, base in (("filter", 10000), ("effect", 11000), ("sticker", 14000)):
                ri = s.get("render_index", 0)
                if base <= ri < base + 1000:
                    next_ri[k] = max(next_ri[k], ri + 1)
    tri = 1 + max((s.get("track_render_index", 0) for t in c["tracks"] for s in t["segments"]), default=0)

    for item in plan["items"]:
        kind = item["type"]
        a = find(lib, item["asset"], kind)
        m = copy.deepcopy(a["material"])
        m["id"] = nid()
        if kind == "transition":
            i = item["cut"] if item["cut"] >= 0 else len(main_segs) + item["cut"] - 1
            seg = main_segs[i]
            m["duration"] = us(item.get("duration", 0.5))
            mats.setdefault("transitions", []).append(m)
            # ganti transisi lama di segmen itu bila ada
            old = {x["id"] for x in mats["transitions"][:-1]}
            seg["extra_material_refs"] = [r for r in seg["extra_material_refs"] if r not in old] + [m["id"]]
            print(f"transisi '{a['name']}' di sambungan {i} ({seg['target_timerange']['start'] / 1e6 + seg['target_timerange']['duration'] / 1e6:.2f}s)")
            continue

        key = {"filter": "effects", "effect": "video_effects", "sticker": "stickers"}[kind]
        if kind == "filter" and "intensity" in item:
            m["value"] = float(item["intensity"])
        mats.setdefault(key, []).append(m)
        seg = copy.deepcopy(a["sample_segment"])
        seg.update({"id": nid(), "material_id": m["id"],
                    "target_timerange": {"start": us(item["start"]), "duration": us(item["end"] - item["start"])},
                    "render_index": next_ri[kind], "track_render_index": tri})
        if seg.get("source_timerange"):
            seg["source_timerange"] = {"start": 0, "duration": us(item["end"] - item["start"])}
        # animasi stiker/teks: klon materi animasi yang dirujuk
        new_refs = []
        for r in seg.get("extra_material_refs", []):
            src = lib_by_material_id.get(r)
            if src:
                cm = copy.deepcopy(src["material"])
                cm["id"] = nid()
                mats.setdefault(src["kind"], []).append(cm)
                new_refs.append(cm["id"])
        seg["extra_material_refs"] = new_refs
        next_ri[kind] += 1
        track = {"attribute": 0, "flag": 0, "id": nid(), "is_default_name": True, "name": "", "segments": [seg],
                 "type": a["track_type"] or {"filter": "filter", "effect": "effect", "sticker": "sticker"}[kind]}
        c["tracks"].append(track)
        tri += 1
        print(f"{kind} '{a['name']}' {item['start']:.2f}-{item['end']:.2f}s")

    ids = {x["id"] for arr in mats.values() if isinstance(arr, list) for x in arr if isinstance(x, dict) and "id" in x}
    for t in c["tracks"]:
        for s in t["segments"]:
            assert s["material_id"] in ids, "materi hilang"
            for r in s.get("extra_material_refs", []):
                assert r in ids, f"ref hilang {r}"
    text = json.dumps(c, ensure_ascii=False, separators=(",", ":"))
    tl.write_text(text, encoding="utf-8")
    (draft / "draft_content.json").write_text(text, encoding="utf-8")
    print("selesai:", len(c["tracks"]), "track")


if __name__ == "__main__":
    main()
