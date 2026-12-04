"""Normalisasi loudness dua tahap (linear) ke -14 LUFS / -1,5 dBTP tanpa render ulang gambar.

Pakai: python loudnorm2.py in.mp4 out.mp4 [--i -14] [--tp -1.5]
"""
import argparse
import json
import re
import subprocess


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--i", type=float, default=-14.0)
    ap.add_argument("--tp", type=float, default=-1.5)
    ap.add_argument("--lra", type=float, default=11.0)
    a = ap.parse_args()
    base = f"loudnorm=I={a.i}:TP={a.tp}:LRA={a.lra}"
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", a.src, "-af", base + ":print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    m = json.loads(re.findall(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S)[-1])
    af = (f"{base}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
          f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.src, "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "256k",
                    "-movflags", "+faststart", a.dst], check=True)
    r2 = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", a.dst, "-af", "ebur128=peak=true", "-f", "null", "-"],
                        capture_output=True, text=True)
    i = re.findall(r"I:\s+(-?[\d.]+) LUFS", r2.stderr)[-1]
    p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r2.stderr)[-1]
    print(f"masuk {m['input_i']} LUFS -> keluar {i} LUFS, puncak {p} dBFS")


if __name__ == "__main__":
    main()
