"""Audio untuk edit Coach: suara terpotong per EDL + bed musik/SFX sesuai GAYA.md bagian 8.

Keluaran (di folder out):
  voice.wav  suara hasil potong EDL, tiap sambungan diberi fade 8 ms agar tidak "klik"
  bed.wav    musik (di-loop, -20 LU di bawah suara, fade-in 0,5 dtk / fade-out 1 dtk, ducking ringan)
             + SFX (maks 1-2 per 10 dtk, sudah dipilih di edl.json)
Durasi = edl.duration + --tail (kartu CTA).

Pakai: python coach_bed.py master.mp4 edl.json outdir --music public/music/mixkit-close-up.mp3 --sfx-dir public/sfx --tail 3
"""
import argparse
import json
import pathlib
import re
import subprocess
import wave

import numpy as np

SR = 48000


def lufs(path: str) -> float:
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", "ebur128", "-f", "null", "-"],
                       capture_output=True, text=True)
    vals = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    return float(vals[-1])


def read_wav_mono(path: pathlib.Path) -> np.ndarray:
    out = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"])
    return np.frombuffer(out, dtype=np.float32).copy()


def write_wav(path: pathlib.Path, x: np.ndarray) -> None:
    x = np.clip(x, -1, 1)
    st = np.stack([x, x], axis=1)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("master")
    ap.add_argument("edl")
    ap.add_argument("outdir")
    ap.add_argument("--music", default="")
    ap.add_argument("--sfx-dir", default="public/sfx")
    ap.add_argument("--tail", type=float, default=3.0)
    ap.add_argument("--music-under", type=float, default=20.0, help="musik berapa LU di bawah suara (GAYA: 20-24)")
    args = ap.parse_args()

    out = pathlib.Path(args.outdir)
    out.mkdir(parents=True, exist_ok=True)
    edl = json.load(open(args.edl, encoding="utf-8"))
    total = edl["duration"] + args.tail

    # 1) suara: potong per segmen, fade 8 ms, sambung, tambah sunyi untuk kartu CTA
    parts, labels = [], []
    for i, s in enumerate(edl["segments"]):
        d = s["outEnd"] - s["outStart"]
        parts.append(
            f"[0:a]atrim=start={s['rawStart']:.4f}:duration={d:.4f},asetpts=PTS-STARTPTS,"
            f"afade=t=in:d=0.008,afade=t=out:st={max(0.0, d - 0.008):.4f}:d=0.008[a{i}]"
        )
        labels.append(f"[a{i}]")
    graph = ";".join(parts) + f";{''.join(labels)}concat=n={len(labels)}:v=0:a=1,aresample={SR},apad=whole_dur={total:.3f}[v]"
    voice = out / "voice.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", args.master, "-filter_complex", graph, "-map", "[v]",
                    "-ac", "2", "-ar", str(SR), "-t", f"{total:.3f}", str(voice)], check=True)
    v_lufs = lufs(str(voice))

    # 2) musik: loop, set loudness relatif ke suara, fade, ducking ringan terhadap suara
    bed = np.zeros(int(total * SR) + SR, dtype=np.float32)
    if args.music:
        m_lufs = lufs(args.music)
        gain = (v_lufs - args.music_under) - m_lufs
        music_tmp = out / "_music.wav"
        subprocess.run([
            "ffmpeg", "-v", "error", "-y", "-stream_loop", "-1", "-i", args.music, "-i", str(voice),
            "-filter_complex",
            f"[0:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:{total:.3f},asetpts=PTS-STARTPTS,"
            f"volume={gain:.2f}dB,afade=t=in:d=0.5,afade=t=out:st={total - 1.0:.3f}:d=1.0[m];"
            f"[1:a]aformat=channel_layouts=stereo[k];"
            f"[m][k]sidechaincompress=threshold=0.05:ratio=3:attack=25:release=500:makeup=1[d]",
            "-map", "[d]", "-t", f"{total:.3f}", str(music_tmp)], check=True)
        mus = read_wav_mono(music_tmp)
        bed[: len(mus)] += mus[: len(bed)]
        music_tmp.unlink()

    # 3) SFX di titik yang sudah dipetakan EDL; level relatif ke suara
    sfx_ref = 10 ** ((v_lufs + 14.0) / 20)  # suara -14 LUFS -> skala 1
    for e in edl.get("sfx", []):
        clip = read_wav_mono(pathlib.Path(args.sfx_dir) / f"{e['name']}.wav") * (10 ** (e["gain"] / 20)) * sfx_ref
        i = int(e["at"] * SR)
        if 0 <= i < len(bed):
            bed[i:i + len(clip)] += clip[: len(bed) - i]

    write_wav(out / "bed.wav", bed[: int(total * SR)])
    print(f"suara {v_lufs:.1f} LUFS; musik target {v_lufs - args.music_under:.1f} LUFS; durasi {total:.2f}s; "
          f"{len(edl.get('sfx', []))} SFX -> {out / 'voice.wav'}, {out / 'bed.wav'}")


if __name__ == "__main__":
    main()
