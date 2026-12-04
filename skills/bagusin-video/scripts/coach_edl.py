"""Susun EDL (edit decision list) dari transkrip: buang retake dan jeda panjang, tambah punch-in.

GAYA.md bagian 3: jeda napas dibuang; sisakan 0,3-0,5 dtk setelah kalimat kunci; punch-in 110-115%
maks 1 kali per 10 detik, tanpa shake. Semua waktu sumber = waktu asli rekaman (raw).

Masukan cues.json: "cuts" (rentang raw yang dibuang, mis. retake), "punch" (rentang raw kalimat kunci),
"broll", "keywords", "cards", "hook" (dipakai untuk memetakan B-roll dan SFX ke timeline hasil).
Keluaran edl.json:
  segments: [{rawStart, rawEnd, outStart, outEnd, scale}]  (berurutan, menyambung tanpa celah)
  broll:    [{outStart, outEnd, clip, from}]
  sfx:      [{at, name, gain}]  (detik timeline hasil)
  speechEnd, duration (detik timeline hasil, tanpa kartu CTA)

Pakai: python coach_edl.py transcript.json cues.json edl.json [--punch-scale 1.12]
"""
import argparse
import json
import re
import subprocess


def detect_silences(path: str, db: float, min_len: float) -> list[tuple[float, float]]:
    r = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", f"silencedetect=noise={db}dB:d={min_len}", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", r.stderr)]
    return list(zip(starts, ends))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("transcript")
    ap.add_argument("cues")
    ap.add_argument("out")
    ap.add_argument("--punch-scale", type=float, default=1.12)
    ap.add_argument("--min-gap", type=float, default=0.75, help="jeda lebih dari ini dipendekkan")
    ap.add_argument("--audio", default="", help="berkas audio/video untuk silencedetect (opsional)")
    ap.add_argument("--silence-db", type=float, default=-38.0)
    args = ap.parse_args()

    tr = json.load(open(args.transcript, encoding="utf-8"))
    cues = json.load(open(args.cues, encoding="utf-8"))
    words = tr["words"]
    total = float(tr.get("duration") or words[-1]["end"] + 1.0)

    # 1) potongan: kepala, ekor, retake eksplisit, jeda panjang
    cuts: list[list[float]] = []
    head = max(0.0, words[0]["start"] - 0.25)
    if head > 0.05:
        cuts.append([0.0, head])
    for a, b in cues.get("cuts", []):
        cuts.append([a, b])
    for w, nxt in zip(words, words[1:]):
        gap = nxt["start"] - w["end"]
        if gap <= args.min_gap:
            continue
        txt = w["w"].strip()
        keep_after = 0.45 if txt[-1:] in ".?!" else 0.30 if txt[-1:] == "," else 0.22
        a, b = w["end"] + keep_after, nxt["start"] - 0.12
        if b - a > 0.12:
            cuts.append([a, b])
    # jeda dari gelombang suara (Whisper sering melebarkan akhir kata, jadi jeda transkrip terlalu kecil)
    if args.audio:
        for a, b in detect_silences(args.audio, args.silence_db, args.min_gap):
            ca, cb = a + 0.25, b - 0.12
            # jangan memotong di tengah kata yang diucapkan pelan
            if any(ca <= (w["start"] + w["end"]) / 2 <= cb for w in words):
                continue
            if cb - ca > 0.12:
                cuts.append([ca, cb])
    tail = min(total, words[-1]["end"] + 0.6)
    if total - tail > 0.05:
        cuts.append([tail, total])

    cuts.sort()
    merged: list[list[float]] = []
    for a, b in cuts:
        if merged and a <= merged[-1][1] + 0.05:
            merged[-1][1] = max(merged[-1][1], b)
        else:
            merged.append([a, b])

    # validasi: tidak boleh ada kata (titik tengahnya) yang terbuang, kecuali di potongan eksplisit (retake)
    explicit = [tuple(c) for c in cues.get("cuts", [])]
    lost = []
    for w in words:
        mid = (w["start"] + w["end"]) / 2
        if any(a <= mid < b for a, b in merged) and not any(a <= mid < b for a, b in explicit):
            lost.append(f"{w['w']}@{w['start']:.1f}")
    if lost:
        print("PERINGATAN kata terpotong:", lost)

    # 2) rentang yang dipertahankan
    keep: list[list[float]] = []
    pos = 0.0
    for a, b in merged:
        if a > pos + 0.04:
            keep.append([pos, a])
        pos = max(pos, b)
    if total > pos + 0.04:
        keep.append([pos, total])
    keep = [k for k in keep if k[1] - k[0] >= 0.2]  # serpihan < 0,2 dtk hanya mengganggu

    # 3) pecah di batas punch-in
    punches = [tuple(p) for p in cues.get("punch", [])]
    bounds = sorted({x for p in punches for x in p})
    segs = []
    for a, b in keep:
        pts = [a] + [x for x in bounds if a < x < b] + [b]
        for s, e in zip(pts, pts[1:]):
            if e - s < 0.04:
                continue
            mid = (s + e) / 2
            scale = args.punch_scale if any(p0 <= mid < p1 for p0, p1 in punches) else 1.0
            segs.append({"rawStart": round(s, 3), "rawEnd": round(e, 3), "scale": scale})

    # 3b) segmen sangat pendek (< 0,6 dtk) ikut skala tetangganya agar zoom tidak berkedip
    for i, s in enumerate(segs):
        if s["rawEnd"] - s["rawStart"] < 0.6:
            prev_ok = i > 0 and abs(segs[i - 1]["rawEnd"] - s["rawStart"]) < 1e-3
            nxt_ok = i + 1 < len(segs) and abs(segs[i + 1]["rawStart"] - s["rawEnd"]) < 1e-3
            if prev_ok:
                s["scale"] = segs[i - 1]["scale"]
            elif nxt_ok:
                s["scale"] = segs[i + 1]["scale"]
    # gabungkan segmen bersambung dengan skala sama
    joined = []
    for s in segs:
        if joined and abs(joined[-1]["rawEnd"] - s["rawStart"]) < 1e-3 and joined[-1]["scale"] == s["scale"]:
            joined[-1]["rawEnd"] = s["rawEnd"]
        else:
            joined.append(dict(s))
    segs = joined

    # 4) waktu hasil (berbasis frame 30 fps agar sambungan tepat)
    fps = 30
    out_f = 0
    for s in segs:
        n = int((s["rawEnd"] - s["rawStart"]) * fps + 1e-6)  # bulat ke bawah: tidak ada frame ganda
        s["outStart"] = round(out_f / fps, 4)
        out_f += n
        s["outEnd"] = round(out_f / fps, 4)
        s["rawEnd"] = round(s["rawStart"] + n / fps, 4)
    segs = [s for s in segs if s["outEnd"] > s["outStart"]]

    def to_out(t: float) -> float:
        for s in segs:
            if s["rawStart"] - 1e-6 <= t < s["rawEnd"]:
                return s["outStart"] + (t - s["rawStart"])
            if t < s["rawStart"]:
                return s["outStart"]  # t jatuh di potongan: geser ke awal rentang berikutnya
        return segs[-1]["outEnd"]

    # 5) B-roll dan SFX ke timeline hasil
    broll = []
    for c in cues.get("broll", []):
        a, b = to_out(c["startSec"]), to_out(c["endSec"])
        if b - a >= 1.0:
            broll.append({"outStart": round(a, 3), "outEnd": round(b, 3), "clip": c["clip"], "from": c.get("from", 0)})

    sfx = []
    hook = cues.get("hook")
    if "sfx" in cues:  # daftar eksplisit (GAYA v2: SFX hanya untuk fungsi, sangat minim)
        for e in cues["sfx"]:
            sfx.append({"at": round(to_out(e["atSec"]), 3), "name": e["name"], "gain": e.get("gain", -16)})
        hook = None
        cues = dict(cues, cards=[])
    if hook:
        sfx.append({"at": round(to_out(hook["endSec"]) - 0.25, 3), "name": "whoosh", "gain": -16})
    for card in cues.get("cards", []):
        sfx.append({"at": round(to_out(card["startSec"]), 3), "name": "pop", "gain": -14})
        if card.get("kind") == "compare":
            sfx.append({"at": round(to_out(card["right"]["atSec"]), 3), "name": "click", "gain": -12})
    # GAYA.md: maks 1-2 SFX per 10 detik
    sfx.sort(key=lambda e: e["at"])
    thinned = []
    for e in sfx:
        if sum(1 for x in thinned if e["at"] - x["at"] < 10) < 2:
            thinned.append(e)

    speech_end = segs[-1]["outEnd"]
    out = {"fps": fps, "segments": segs, "broll": broll, "sfx": thinned, "speechEnd": speech_end, "duration": speech_end}
    json.dump(out, open(args.out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    removed = total - speech_end
    print(f"{len(segs)} segmen, {len(broll)} B-roll, {len(thinned)} SFX; {total:.1f}s -> {speech_end:.1f}s (dibuang {removed:.1f}s)")


if __name__ == "__main__":
    main()
