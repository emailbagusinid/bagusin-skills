"""Mixing otomatis: suara asli + musik latar (ducking) + SFX dari arahan, lalu -14 LUFS.

Alur: baca direction.json -> daftar kejadian SFX -> bus SFX (numpy) -> ffmpeg (loop musik, sidechain ducking,
amix, loudnorm) -> mux ke video tanpa render ulang gambar (-c:v copy).

Pakai:
  python mix_audio.py rendered.mp4 direction.json out.mp4 --music public/music/mixkit-close-up.mp3
Opsi: --music-db -19 (level musik sebelum ducking), --sfx-db -9, --no-sfx, --sfx-dir public/sfx
"""
import argparse
import json
import pathlib
import subprocess
import tempfile
import wave

import numpy as np

SR = 44100
# kejadian SFX: (berkas, offset detik terhadap waktu elemen, gain dB)
TRANS = {
    "flash": ("flash", -0.12, 0),
    "leak": ("whoosh", -0.4, -3),
    "burn": ("impact", -0.05, -5),
    "wipe": ("whoosh", -0.25, -2),
    "dip": ("whoosh-down", -0.3, -3),
}
ANIM = {"stamp": ("stamp", 0.0, -2), "pop": ("pop", 0.0, -4), "marker": ("whoosh", 0.1, -8)}
DOODLE = {"underline": ("whoosh", 0.0, -12), "circle": ("whoosh", 0.0, -12), "arrow": ("whoosh", 0.0, -12),
          "sparkle": ("shimmer", 0.0, -8), "exclaim": ("pop", 0.0, -5), "burst": ("shimmer", 0.0, -9)}


def events(direction: dict) -> list[tuple[str, float, float]]:
    ev: list[tuple[str, float, float]] = []
    for x in direction.get("transitions", []):
        name, off, g = TRANS.get(x["kind"], ("whoosh", 0, -3))
        ev.append((name, x["atSec"] + off, g))
    for x in direction.get("titles", []):
        anim = x.get("anim", "rise")
        if anim in ANIM:
            name, off, g = ANIM[anim]
            ev.append((name, x["startSec"] + off, g))
        elif anim == "typewriter":
            n = min(14, sum(len(l["text"]) for l in x["lines"]))
            ev += [("type", x["startSec"] + i * 0.05 * 2, -14) for i in range(n)]
    for x in direction.get("stickers", []):
        if x["kind"] == "checklist":
            ev += [("pop", x["startSec"] + i * x.get("stepSec", 1.2), -5) for i in range(len(x.get("items", [])))]
        else:
            ev.append(("pop", x["startSec"], -5))
    for x in direction.get("cards", []):
        ev.append(("pop", x["startSec"], -4))
        ev.append(("shimmer", x["startSec"] + 1.0, -14))
    for x in direction.get("doodles", []):
        name, off, g = DOODLE.get(x["kind"], ("pop", 0, -6))
        ev.append((name, x["startSec"] + off, g))
    return sorted(ev, key=lambda e: e[1])


def read_wav(p: pathlib.Path) -> np.ndarray:
    with wave.open(str(p), "rb") as w:
        raw = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    return raw.astype(np.float32) / 32768.0


def duration(path: str) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], text=True
    )
    return float(out.strip())


def lufs_of(path: str) -> float:
    """Loudness terintegrasi (EBU R128) sebuah berkas, lewat ffmpeg ebur128."""
    r = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "ebur128", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    for line in reversed(r.stderr.splitlines()):
        line = line.strip()
        if line.startswith("I:") and "LUFS" in line:
            return float(line.split()[1])
    raise RuntimeError("Tidak bisa mengukur loudness " + path)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("direction")
    ap.add_argument("out")
    ap.add_argument("--music", default="")
    ap.add_argument("--music-lufs", type=float, default=-21.0,
                    help="loudness musik sebelum ducking; suara ~ -14 LUFS, jadi -21 = 7 LU di bawah suara")
    ap.add_argument("--sfx-db", type=float, default=-9.0)
    ap.add_argument("--sfx-dir", default="public/sfx")
    ap.add_argument("--no-sfx", action="store_true")
    ap.add_argument("--start", type=float, default=0.0, help="offset detik bila video adalah potongan dari timeline")
    args = ap.parse_args()

    dur = duration(args.video)
    direction = json.load(open(args.direction, encoding="utf-8"))
    tmp = pathlib.Path(tempfile.mkdtemp(prefix="mix_"))

    inputs = ["-i", args.video]
    filters = ["[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=2[voice][vkey]"]
    labels = ["[voice]"]

    if args.music:
        inputs += ["-stream_loop", "-1", "-i", args.music]
        # musik: ukur loudness aslinya, naikkan/turunkan ke --music-lufs, loop, fade, lalu ducking ringan
        gain = args.music_lufs - lufs_of(args.music)
        filters.append(
            f"[1:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:{dur:.3f},asetpts=PTS-STARTPTS,"
            f"volume={gain:.2f}dB,afade=t=in:st=0:d=1.5,afade=t=out:st={max(0.0, dur - 2.5):.3f}:d=2.5[mraw]"
        )
        # ducking ringan (sekitar 3-5 dB): musik tetap terdengar saat bicara
        filters.append("[mraw][vkey]sidechaincompress=threshold=0.06:ratio=2.5:attack=20:release=500:makeup=1[mduck]")
        labels.append("[mduck]")

    sfx_idx = None
    if not args.no_sfx:
        ev = events(direction)
        bus = np.zeros(int(SR * dur) + SR, dtype=np.float32)
        cache: dict[str, np.ndarray] = {}
        placed = 0
        for name, at, gdb in ev:
            at -= args.start
            if at < 0 or at > dur:
                continue
            if name not in cache:
                cache[name] = read_wav(pathlib.Path(args.sfx_dir) / f"{name}.wav")
            s = cache[name] * (10 ** ((gdb + args.sfx_db) / 20))
            i = int(at * SR)
            bus[i:i + len(s)] += s[: len(bus) - i]
            placed += 1
        bus = np.clip(bus, -1, 1)
        wav_path = tmp / "sfx_bus.wav"
        with wave.open(str(wav_path), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((bus * 32767).astype(np.int16).tobytes())
        inputs += ["-i", str(wav_path)]
        sfx_idx = 2 if args.music else 1
        filters.append(f"[{sfx_idx}:a]aformat=sample_rates=44100:channel_layouts=stereo[sfx]")
        labels.append("[sfx]")
        print(f"{placed} kejadian SFX")

    filters.append(
        f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0:duration=first,"
        f"loudnorm=I=-14:TP=-1.5:LRA=9[aout]"
    )
    cmd = [
        "ffmpeg", "-v", "error", "-y", *inputs,
        "-filter_complex", ";".join(filters),
        "-map", "0:v", "-map", "[aout]",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest",
        args.out,
    ]
    subprocess.run(cmd, check=True)
    print("selesai:", args.out)


if __name__ == "__main__":
    main()
