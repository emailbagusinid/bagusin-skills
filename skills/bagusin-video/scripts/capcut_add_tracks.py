"""Tambahkan track overlay ke draf CapCut TANPA mengubah track yang sudah ada.

Aturan (GAYA.md catatan 4): motion grafik = MOV transparan di track baru; track lama tidak disentuh;
CapCut harus tertutup. Skrip menolak berjalan bila proses CapCut masih ada atau file .locked ada.
Sebelum menulis, seluruh folder draf dicadangkan ke folder cadangan (di luar CapCut Drafts).
Idempoten: track yang namanya sama dengan yang akan ditambahkan dihapus dulu (beserta materialnya),
jadi menjalankan ulang tidak menumpuk. Track utama tidak pernah dihapus.

Spesifikasi track (urutan = dari bawah ke atas):
  "Nama=path/ke/overlay.mov"                      satu klip penuh (MOV transparan)
  "Nama=broll:cues.json:folder/stok"              B-roll: banyak segmen dari cues["broll"] (waktu detik),
                                                   klip dari folder stok, dibisukan, di-cover ke kanvas

Pakai:
  python capcut_add_tracks.py "C:/Program Files/CapCut/CapCut Drafts/video-071126" backup_dir \
      "B-roll=broll:public/projects/coach/cues.json:public/stock" \
      "Motion=out/coach/coach-motion.mov" "Subtitle=out/coach/coach-subs.mov"
Format CapCut yang dipakai: 9.7.1 (draft_content.json polos, tanpa enkripsi). Versi lain belum diuji.
"""
import copy
import json
import pathlib
import shutil
import subprocess
import sys
import time
import uuid

CANVAS_W, CANVAS_H = 1080, 1920
WANTED = ("speeds", "placeholder_infos", "canvases", "sound_channel_mappings", "material_colors", "vocal_separations")


def probe(path: str) -> dict:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height", "-show_entries", "format=duration",
         "-of", "json", path], text=True)
    j = json.loads(out)
    v = next(s for s in j["streams"] if s["codec_type"] == "video")
    audio = any(s["codec_type"] == "audio" for s in j["streams"])
    return {"w": v["width"], "h": v["height"], "us": int(float(j["format"]["duration"]) * 1_000_000), "audio": audio}


def capcut_running() -> bool:
    out = subprocess.run(["tasklist", "/FI", "IMAGENAME eq CapCut.exe"], capture_output=True, text=True).stdout
    return "CapCut.exe" in out


def new_id() -> str:
    return str(uuid.uuid4()).upper()


def cover_scale(w: int, h: int) -> float:
    fit = min(CANVAS_W / w, CANVAS_H / h)
    return max(CANVAS_W / w, CANVAS_H / h) / fit


def main() -> None:
    draft = pathlib.Path(sys.argv[1])
    backup_root = pathlib.Path(sys.argv[2])
    specs = [a.split("=", 1) for a in sys.argv[3:]]

    if capcut_running():
        sys.exit("CapCut masih berjalan. Tutup CapCut sepenuhnya (cek Task Manager) lalu ulangi.")
    if (draft / ".locked").exists():
        sys.exit("Ada file .locked di folder draf; tutup CapCut dengan benar lalu ulangi.")

    proj = json.load(open(draft / "Timelines" / "project.json", encoding="utf-8"))
    tl_dir = draft / "Timelines" / proj["main_timeline_id"]

    backup = backup_root / f"{draft.name}-{time.strftime('%Y%m%d-%H%M%S')}"
    shutil.copytree(draft, backup)
    print("cadangan:", backup)

    content = json.load(open(tl_dir / "draft_content.json", encoding="utf-8"))
    meta = json.load(open(draft / "draft_meta_info.json", encoding="utf-8"))
    mats = content["materials"]
    base_track = content["tracks"][0]
    base_seg = base_track["segments"][0]
    base_video = mats["videos"][0]
    timeline_us = content["duration"]
    meta_videos = meta["draft_materials"][0]["value"]

    # --- hapus track buatan sendiri dengan nama sama (idempoten); track utama tidak disentuh ---
    names = {n for n, _ in specs}
    keep, drop = [content["tracks"][0]], []
    for tr in content["tracks"][1:]:
        (drop if tr.get("name") in names else keep).append(tr)
    drop_ids: set[str] = set()
    drop_local: set[str] = set()
    for tr in drop:
        for sg in tr["segments"]:
            drop_ids.add(sg["material_id"])
            drop_ids.update(sg["extra_material_refs"])
    for v in mats["videos"]:
        if v["id"] in drop_ids:
            drop_local.add(v.get("local_material_id", ""))
    for key, arr in mats.items():
        if isinstance(arr, list):
            mats[key] = [m for m in arr if not (isinstance(m, dict) and m.get("id") in drop_ids)]
    meta["draft_materials"][0]["value"] = [m for m in meta_videos if m.get("id") not in drop_local]
    meta_videos = meta["draft_materials"][0]["value"]
    content["tracks"] = keep
    if drop:
        print(f"dihapus {len(drop)} track lama buatan sendiri: {sorted(names)}")

    def clone_refs(ref_ids: list[str]) -> list[str]:
        refs = []
        for ref_id in ref_ids:
            for kind in WANTED:
                for m in mats.get(kind, []):
                    if m["id"] == ref_id:
                        c = copy.deepcopy(m)
                        c["id"] = new_id()
                        mats[kind].append(c)
                        refs.append(c["id"])
                        break
                else:
                    continue
                break
        return refs

    # referensi dasar diambil dari segmen track utama yang masih ada
    base_refs = base_seg["extra_material_refs"]
    added_size = 0
    material_cache: dict[str, tuple[str, dict]] = {}

    def video_material(path: pathlib.Path) -> tuple[str, dict]:
        key = str(path.resolve())
        if key in material_cache:
            return material_cache[key]
        info = probe(key)
        mat_id, local_id = new_id(), str(uuid.uuid4())
        vm = copy.deepcopy(base_video)
        vm.update({
            "id": mat_id, "unique_id": uuid.uuid4().hex, "duration": info["us"], "path": key.replace("\\", "/"),
            "has_audio": info["audio"], "width": info["w"], "height": info["h"], "material_name": path.name,
            "local_material_id": local_id,
        })
        mats["videos"].append(vm)
        meta_videos.append({
            "ai_group_type": "", "create_time": int(time.time()), "duration": info["us"], "enter_from": 0,
            "extra_info": path.name, "file_Path": key.replace("\\", "/"), "height": info["h"], "id": local_id,
            "import_time": int(time.time()), "import_time_ms": int(time.time() * 1_000_000), "item_source": 1,
            "material_color_tag": "", "md5": "", "metetype": "video",
            "roughcut_time_range": {"duration": info["us"], "start": 0}, "sub_time_range": {"duration": -1, "start": -1},
            "type": 0, "width": info["w"],
        })
        material_cache[key] = (mat_id, info)
        return material_cache[key]

    def make_segment(mat_id: str, src_start: int, tgt_start: int, dur: int, k: int, scale: float) -> dict:
        seg = copy.deepcopy(base_seg)
        seg.update({
            "id": new_id(),
            "source_timerange": {"start": src_start, "duration": dur},
            "target_timerange": {"start": tgt_start, "duration": dur},
            "material_id": mat_id,
            "extra_material_refs": clone_refs(base_refs),
            "render_index": 11000 + k * 1000,
            "track_render_index": k + 1,
            "volume": 0.0,
            "last_nonzero_volume": 1.0,
        })
        seg["clip"] = copy.deepcopy(base_seg["clip"])
        seg["clip"]["scale"] = {"x": scale, "y": scale}
        seg["uniform_scale"] = {"on": True, "value": scale}
        return seg

    for k, (name, spec) in enumerate(specs):
        segments = []
        if spec.startswith("broll:"):
            rest = spec[len("broll:"):]
            # format <cues.json>:<folder stok>; pisahkan pada titik dua terakhir yang bukan huruf drive
            idx = rest.rfind(":")
            if idx == 1:  # hanya "C:" tanpa pemisah
                sys.exit("Format B-roll: broll:<cues.json>:<folder stok>")
            cues_path, stock_dir = rest[:idx], rest[idx + 1:]
            cues = json.load(open(cues_path, encoding="utf-8"))
            for cue in sorted(cues["broll"], key=lambda c: c["startSec"]):
                clip_path = pathlib.Path(stock_dir) / cue["clip"]
                mat_id, info = video_material(clip_path)
                dur = int((cue["endSec"] - cue["startSec"]) * 1_000_000)
                src = int(cue.get("from", 0) * 1_000_000)
                if src + dur > info["us"]:
                    src = max(0, info["us"] - dur)
                tgt = int(cue["startSec"] * 1_000_000)
                if tgt + dur > timeline_us:
                    dur = timeline_us - tgt
                segments.append(make_segment(mat_id, src, tgt, dur, k, cover_scale(info["w"], info["h"])))
                added_size += clip_path.stat().st_size
            print(f"track '{name}': {len(segments)} segmen B-roll")
        else:
            mov = pathlib.Path(spec)
            mat_id, info = video_material(mov)
            dur = min(info["us"], timeline_us)
            segments.append(make_segment(mat_id, 0, 0, dur, k, 1.0))
            added_size += mov.stat().st_size
            print(f"track '{name}': {mov.name} {info['w']}x{info['h']} {dur / 1e6:.2f}s")
        track = copy.deepcopy(base_track)
        track.update({"id": new_id(), "segments": segments, "name": name, "is_default_name": False})
        content["tracks"].append(track)

    meta["draft_timeline_materials_size_"] = int(meta.get("draft_timeline_materials_size_", 0)) + added_size
    meta["tm_draft_modified"] = int(time.time() * 1_000_000)

    # validasi: setiap referensi ada, tidak ada segmen melewati timeline
    all_ids = {m["id"] for arr in mats.values() if isinstance(arr, list) for m in arr if isinstance(m, dict) and "id" in m}
    for tr in content["tracks"]:
        for sg in tr["segments"]:
            assert sg["material_id"] in all_ids, "material_id tidak ditemukan"
            for r in sg["extra_material_refs"]:
                assert r in all_ids, f"ref hilang: {r}"
            end = sg["target_timerange"]["start"] + sg["target_timerange"]["duration"]
            assert end <= timeline_us + 1, "segmen melewati timeline"
    assert content["tracks"][0]["id"] == base_track["id"]

    text = json.dumps(content, ensure_ascii=False, separators=(",", ":"))
    for target in (tl_dir / "draft_content.json", draft / "draft_content.json"):
        target.write_text(text, encoding="utf-8")
    (draft / "draft_meta_info.json").write_text(json.dumps(meta, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("selesai:", len(content["tracks"]), "track:", [t.get("name") or "(utama)" for t in content["tracks"]])


if __name__ == "__main__":
    main()
