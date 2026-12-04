"""Bangun ulang draf CapCut dari EDL agar isinya sama dengan video final Remotion.

Sumber struktur: cadangan draf ASLI (sebelum ditambah apa pun) supaya hasil bersih dan dapat diulang.
Track yang dibuat (bawah -> atas): Utama (master.mp4 terpotong + punch-in, lalu kartu CTA), B-roll,
Motion (MOV transparan dipotong sama), Subtitle (MOV transparan), dan track audio "Musik & SFX".
CapCut harus tertutup; draf saat ini dicadangkan dulu.

Pakai:
  python capcut_build_edit.py "<folder draf>" "<cadangan asli>" <folder cadangan> \
     --edl public/projects/coach/edl.json --master public/projects/coach/master.mp4 \
     --motion out/coach/coach-motion.mov --subs out/coach/coach-subs.mov \
     --bed public/projects/coach/bed.wav --cta out/coach/cta.mp4 --stock public/stock \
     --audio-template .claude/skills/bagusin-video/templates/capcut_audio_template.json
"""
import argparse
import copy
import json
import pathlib
import shutil
import subprocess
import time
import uuid

CANVAS_W, CANVAS_H = 1080, 1920
VIDEO_REF_KINDS = ("speeds", "placeholder_infos", "canvases", "sound_channel_mappings", "material_colors",
                   "realtime_denoises", "vocal_separations")


def us(sec: float) -> int:
    return int(round(sec * 1_000_000))


def probe(path: str) -> dict:
    out = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height",
                                   "-show_entries", "format=duration", "-of", "json", path], text=True)
    j = json.loads(out)
    v = next((s for s in j["streams"] if s["codec_type"] == "video"), None)
    return {"w": v["width"] if v else 0, "h": v["height"] if v else 0, "us": us(float(j["format"]["duration"])),
            "audio": any(s["codec_type"] == "audio" for s in j["streams"])}


def capcut_running() -> bool:
    return "CapCut.exe" in subprocess.run(["tasklist", "/FI", "IMAGENAME eq CapCut.exe"], capture_output=True, text=True).stdout


def nid() -> str:
    return str(uuid.uuid4()).upper()


def cover(w: int, h: int) -> float:
    fit = min(CANVAS_W / w, CANVAS_H / h)
    return max(CANVAS_W / w, CANVAS_H / h) / fit


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("draft")
    ap.add_argument("pristine")
    ap.add_argument("backup_root")
    ap.add_argument("--edl", required=True)
    ap.add_argument("--master", required=True)
    ap.add_argument("--motion", required=True)
    ap.add_argument("--subs", required=True)
    ap.add_argument("--bed", required=True)
    ap.add_argument("--cta", required=True)
    ap.add_argument("--cta-seconds", type=float, default=3.0)
    ap.add_argument("--stock", required=True)
    ap.add_argument("--audio-template", required=True)
    ap.add_argument("--name", default="", help="nama draf baru (mengisi draft_name, jalur, dan id agar CapCut menampilkannya sebagai draf terpisah)")
    a = ap.parse_args()

    draft, pristine = pathlib.Path(a.draft), pathlib.Path(a.pristine)
    if capcut_running():
        raise SystemExit("CapCut masih berjalan. Tutup CapCut sepenuhnya lalu ulangi.")
    if (draft / ".locked").exists():
        raise SystemExit("Ada file .locked di folder draf; tutup CapCut dengan benar lalu ulangi.")

    proj = json.load(open(pristine / "Timelines" / "project.json", encoding="utf-8"))
    tl_rel = pathlib.Path("Timelines") / proj["main_timeline_id"] / "draft_content.json"
    backup = pathlib.Path(a.backup_root) / f"{draft.name}-{time.strftime('%Y%m%d-%H%M%S')}"
    shutil.copytree(draft, backup)
    print("cadangan draf saat ini:", backup)

    content = json.load(open(pristine / tl_rel, encoding="utf-8"))
    meta = json.load(open(pristine / "draft_meta_info.json", encoding="utf-8"))
    if a.name:
        meta["draft_name"] = a.name
        meta["draft_fold_path"] = str(draft).replace("\\", "/")
        meta["draft_id"] = str(uuid.uuid4()).upper()
    tpl = json.load(open(a.audio_template, encoding="utf-8"))
    edl = json.load(open(a.edl, encoding="utf-8"))
    mats = content["materials"]
    base_track = content["tracks"][0]
    base_seg = base_track["segments"][0]
    base_video = mats["videos"][0]
    meta_list = meta["draft_materials"][0]["value"]
    total = edl["duration"] + a.cta_seconds

    def clone_refs(ref_ids: list[str], denoise: bool) -> list[str]:
        out = []
        for rid in ref_ids:
            for kind in VIDEO_REF_KINDS:
                hit = next((m for m in mats.get(kind, []) if m["id"] == rid), None)
                if hit:
                    c = copy.deepcopy(hit)
                    c["id"] = nid()
                    if kind == "realtime_denoises":
                        c["is_denoise"] = denoise
                    mats[kind].append(c)
                    out.append(c["id"])
                    break
        return out

    cache: dict[str, tuple[str, dict]] = {}

    def video_mat(path: str) -> tuple[str, dict]:
        p = pathlib.Path(path).resolve()
        key = str(p)
        if key in cache:
            return cache[key]
        info = probe(key)
        mid, lid = nid(), str(uuid.uuid4())
        vm = copy.deepcopy(base_video)
        vm.update({"id": mid, "unique_id": uuid.uuid4().hex, "duration": info["us"], "path": key.replace("\\", "/"),
                   "has_audio": info["audio"], "width": info["w"], "height": info["h"], "material_name": p.name,
                   "local_material_id": lid})
        mats["videos"].append(vm)
        meta_list.append({"ai_group_type": "", "create_time": int(time.time()), "duration": info["us"], "enter_from": 0,
                          "extra_info": p.name, "file_Path": key.replace("\\", "/"), "height": info["h"], "id": lid,
                          "import_time": int(time.time()), "import_time_ms": int(time.time() * 1e6), "item_source": 1,
                          "material_color_tag": "", "md5": "", "metetype": "video",
                          "roughcut_time_range": {"duration": info["us"], "start": 0},
                          "sub_time_range": {"duration": -1, "start": -1}, "type": 0, "width": info["w"]})
        cache[key] = (mid, info)
        return cache[key]

    def vseg(mid: str, src: int, tgt: int, dur: int, k: int, scale: float, volume: float, denoise: bool) -> dict:
        s = copy.deepcopy(base_seg)
        s.update({"id": nid(), "source_timerange": {"start": src, "duration": dur},
                  "target_timerange": {"start": tgt, "duration": dur}, "material_id": mid,
                  "extra_material_refs": clone_refs(base_seg["extra_material_refs"], denoise),
                  "render_index": 0 if k == 0 else 11000 + k * 1000, "track_render_index": k,
                  "volume": volume, "last_nonzero_volume": 1.0})
        s["clip"] = copy.deepcopy(base_seg["clip"])
        s["clip"]["scale"] = {"x": scale, "y": scale}
        s["uniform_scale"] = {"on": True, "value": scale}
        return s

    def track(name: str, segs: list[dict]) -> dict:
        t = copy.deepcopy(base_track)
        t.update({"id": nid(), "segments": segs, "name": name, "is_default_name": name == ""})
        return t

    # --- Track utama: master terpotong + punch-in, lalu kartu CTA ---
    m_id, _ = video_mat(a.master)
    main_segs = []
    for s in edl["segments"]:
        dur = us(s["outEnd"]) - us(s["outStart"])
        main_segs.append(vseg(m_id, us(s["rawStart"]), us(s["outStart"]), dur, 0, s["scale"], 1.0, False))
    c_id, c_info = video_mat(a.cta)
    cta_dur = min(c_info["us"], us(a.cta_seconds))
    main_segs.append(vseg(c_id, 0, us(edl["duration"]), cta_dur, 0, 1.0, 0.0, False))
    main = copy.deepcopy(base_track)
    main["segments"] = main_segs
    tracks = [main]

    # --- B-roll ---
    b_segs = []
    for b in edl["broll"]:
        mid, info = video_mat(str(pathlib.Path(a.stock) / b["clip"]))
        dur = us(b["outEnd"]) - us(b["outStart"])
        src = us(b["from"])
        if src + dur > info["us"]:
            src = max(0, info["us"] - dur)
        b_segs.append(vseg(mid, src, us(b["outStart"]), dur, 1, cover(info["w"], info["h"]), 0.0, False))
    if b_segs:  # jalur kosong (tanpa B-roll) membuat CapCut bermasalah, jadi dilewati
        tracks.append(track("B-roll", b_segs))

    # --- Motion dan Subtitle: MOV waktu-asli dipotong dengan EDL yang sama ---
    for k, (name, mov) in enumerate((("Motion", a.motion), ("Subtitle", a.subs)), start=2):
        mid, info = video_mat(mov)
        segs = []
        for s in edl["segments"]:
            dur = us(s["outEnd"]) - us(s["outStart"])
            src = us(s["rawStart"])
            if src + dur > info["us"]:
                dur = info["us"] - src
            segs.append(vseg(mid, src, us(s["outStart"]), dur, k, 1.0, 0.0, False))
        tracks.append(track(name, segs))

    # --- Audio: musik + SFX (bed) ---
    bed = pathlib.Path(a.bed).resolve()
    b_info = probe(str(bed))
    am = copy.deepcopy(tpl["material"])
    am_lid = str(uuid.uuid4())
    am.update({"id": nid(), "name": bed.name, "duration": b_info["us"], "path": str(bed).replace("\\", "/"),
               "music_id": str(uuid.uuid4()), "local_material_id": am_lid, "wave_points": []})
    mats.setdefault("audios", []).append(am)
    a_refs = []
    for r in tpl["refs"]:
        c = copy.deepcopy(r["material"])
        c["id"] = nid()
        mats.setdefault(r["kind"], []).append(c)
        a_refs.append(c["id"])
    aseg = copy.deepcopy(tpl["segment"])
    adur = min(b_info["us"], us(total))
    aseg.update({"id": nid(), "source_timerange": {"start": 0, "duration": adur},
                 "target_timerange": {"start": 0, "duration": adur}, "material_id": am["id"],
                 "extra_material_refs": a_refs, "volume": 1.0, "track_render_index": len(tracks)})
    atrack = copy.deepcopy(tpl["track"])
    atrack.update({"id": nid(), "segments": [aseg], "name": "Musik & SFX", "is_default_name": False})
    tracks.append(atrack)
    meta_list.append({"ai_group_type": "", "create_time": int(time.time()), "duration": b_info["us"], "enter_from": 0,
                      "extra_info": bed.name, "file_Path": str(bed).replace("\\", "/"), "height": 0, "id": am_lid,
                      "import_time": int(time.time()), "import_time_ms": int(time.time() * 1e6), "item_source": 1,
                      "material_color_tag": "", "md5": "", "metetype": "music",
                      "roughcut_time_range": {"duration": b_info["us"], "start": 0},
                      "sub_time_range": {"duration": -1, "start": -1}, "type": 0, "width": 0})

    content["tracks"] = tracks
    content["duration"] = us(total)
    meta["tm_duration"] = us(total)
    meta["tm_draft_modified"] = int(time.time() * 1e6)

    # --- validasi ---
    ids = {m["id"] for arr in mats.values() if isinstance(arr, list) for m in arr if isinstance(m, dict) and "id" in m}
    for t in tracks:
        prev_end = -1
        for s in sorted(t["segments"], key=lambda x: x["target_timerange"]["start"]):
            assert s["material_id"] in ids, "material hilang"
            for r in s["extra_material_refs"]:
                assert r in ids, f"ref hilang {r}"
            st, du = s["target_timerange"]["start"], s["target_timerange"]["duration"]
            assert st >= prev_end - 1, f"segmen tumpang tindih di track {t.get('name')}"
            assert du > 0
            prev_end = st + du
        assert prev_end <= content["duration"] + 1, f"track {t.get('name')} melewati durasi"

    text = json.dumps(content, ensure_ascii=False, separators=(",", ":"))
    for target in (draft / tl_rel, draft / "draft_content.json"):
        target.write_text(text, encoding="utf-8")
    (draft / "draft_meta_info.json").write_text(json.dumps(meta, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    names = [t.get("name") or "(utama)" for t in tracks]
    print(f"selesai: durasi {total:.2f}s, track {names}, segmen utama {len(main_segs)}, B-roll {len(b_segs)}")


if __name__ == "__main__":
    main()
