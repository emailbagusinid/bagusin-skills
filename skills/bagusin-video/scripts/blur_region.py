"""Buramkan satu area latar (mis. poster bernama anak) yang ikut bergerak bersama kamera genggam.

Cara kerja (lokal, CPU):
  1. Template area diambil dari bingkai awal (--box x,y,w,h pada resolusi tampilan video).
  2. Tiap bingkai: cari template di jendela sekitar posisi terakhir (cv2.matchTemplate). Skor rendah
     (tertutup kepala/blur gerak) -> posisi lama dipertahankan; posisi dihaluskan.
  3. Area diburamkan kuat, TETAPI piksel orang (masker MediaPipe selfie_segmenter) tidak ikut diburamkan,
     sehingga kepala yang lewat di depan poster tetap tajam.
Keluaran: video baru dengan audio asli disalin.

Pakai: python blur_region.py in.mp4 out.mp4 --box 85,458,177,116 --t0 1.0 [--pad 18]
"""
import argparse
import pathlib
import subprocess

import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision

MODELS = pathlib.Path(__file__).resolve().parents[4] / "models"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("dst")
    ap.add_argument("--box", required=True, help="x,y,w,h pada bingkai --t0")
    ap.add_argument("--t0", type=float, default=0.0)
    ap.add_argument("--pad", type=int, default=18)
    ap.add_argument("--search", type=int, default=90, help="radius pencarian (px) di sekitar posisi terakhir")
    a = ap.parse_args()

    x, y, w, h = [int(v) for v in a.box.split(",")]
    cap = cv2.VideoCapture(a.src)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    cap.set(cv2.CAP_PROP_POS_MSEC, a.t0 * 1000)
    ok, ref = cap.read()
    if not ok:
        raise SystemExit("tidak bisa membaca bingkai awal")
    H, W = ref.shape[:2]
    tmpl = cv2.cvtColor(ref[y:y + h, x:x + w], cv2.COLOR_BGR2GRAY)
    cap.release()

    seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(
        base_options=mpt.BaseOptions(model_asset_path=str(MODELS / "selfie_segmenter.tflite")),
        output_confidence_masks=True, output_category_mask=False))

    cap = cv2.VideoCapture(a.src)
    tmp = pathlib.Path(a.dst).with_suffix(".noaudio.mp4")
    enc = subprocess.Popen([
        "ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", f"{fps:.6f}",
        "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-pix_fmt", "yuv420p", str(tmp)],
        stdin=subprocess.PIPE)

    px, py = float(x), float(y)
    n = lost = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        sx0 = max(0, int(px) - a.search)
        sy0 = max(0, int(py) - a.search)
        sx1 = min(W, int(px) + w + a.search)
        sy1 = min(H, int(py) + h + a.search)
        win = gray[sy0:sy1, sx0:sx1]
        if win.shape[0] >= h and win.shape[1] >= w:
            res = cv2.matchTemplate(win, tmpl, cv2.TM_CCOEFF_NORMED)
            _, score, _, loc = cv2.minMaxLoc(res)
            if score > 0.45:
                nx, ny = sx0 + loc[0], sy0 + loc[1]
                px, py = 0.6 * px + 0.4 * nx, 0.6 * py + 0.4 * ny
            else:
                lost += 1

        bx0 = max(0, int(px) - a.pad)
        by0 = max(0, int(py) - a.pad)
        bx1 = min(W, int(px) + w + a.pad)
        by1 = min(H, int(py) + h + a.pad)
        roi = frame[by0:by1, bx0:bx1]
        if roi.size:
            blurred = cv2.GaussianBlur(roi, (0, 0), 16)
            blurred = cv2.GaussianBlur(blurred, (0, 0), 10)
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            m = seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)).confidence_masks[0].numpy_view()
            person = cv2.GaussianBlur(m[by0:by1, bx0:bx1].astype(np.float32), (0, 0), 2)[..., None]
            # tepi kotak dilunakkan agar tidak terlihat seperti kotak tajam
            fh, fw = roi.shape[:2]
            feather = np.ones((fh, fw), np.float32)
            r = 10
            ramp = np.linspace(0, 1, r)
            feather[:r, :] *= ramp[:, None]
            feather[-r:, :] *= ramp[::-1][:, None]
            feather[:, :r] *= ramp[None, :]
            feather[:, -r:] *= ramp[::-1][None, :]
            alpha = feather[..., None] * (1 - np.clip(person, 0, 1))
            frame[by0:by1, bx0:bx1] = (blurred * alpha + roi * (1 - alpha)).astype(np.uint8)
        enc.stdin.write(frame.tobytes())
        n += 1
    cap.release()
    enc.stdin.close()
    enc.wait()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-i", a.src, "-map", "0:v", "-map", "1:a?", "-c", "copy",
                    "-shortest", a.dst], check=True)
    tmp.unlink()
    print(f"{n} bingkai; template tidak ditemukan di {lost} bingkai (posisi lama dipakai)")


if __name__ == "__main__":
    main()
