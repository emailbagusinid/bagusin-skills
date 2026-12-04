"""Lacak wajah pembicara dan (opsional) hasilkan matte siluet, lokal di CPU.

Model MediaPipe (Apache-2.0) ada di video/models/: blaze_face_short_range.tflite, selfie_segmenter.tflite.

faces.json: {"fps", "w", "h", "samples": [{"t", "cx", "cy", "w", "h"}]}, koordinat 0-1 terhadap bingkai.
Celah (wajah menoleh/hilang) diisi interpolasi lalu dihaluskan.

Pakai:
  python track_face.py edited.mp4 faces.json [--step 3]
  python track_face.py edited.mp4 faces.json --matte matte.mp4   (juga tulis matte hitam-putih, satu bingkai tiap bingkai)
"""
import argparse
import json
import pathlib

import av
import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision

MODELS = pathlib.Path(__file__).resolve().parents[4] / "models"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--step", type=int, default=3, help="deteksi wajah tiap N bingkai")
    ap.add_argument("--matte", default="", help="jalur mp4 matte siluet (kosong = lewati)")
    args = ap.parse_args()

    det = vision.FaceDetector.create_from_options(
        vision.FaceDetectorOptions(
            base_options=mpt.BaseOptions(model_asset_path=str(MODELS / "blaze_face_short_range.tflite")),
            min_detection_confidence=0.4,
        )
    )
    seg = None
    if args.matte:
        seg = vision.ImageSegmenter.create_from_options(
            vision.ImageSegmenterOptions(
                base_options=mpt.BaseOptions(model_asset_path=str(MODELS / "selfie_segmenter.tflite")),
                output_category_mask=False,
                output_confidence_masks=True,
            )
        )

    cap = cv2.VideoCapture(args.video)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    W = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    H = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    writer = None
    if seg:
        out = av.open(args.matte, "w")
        stream = out.add_stream("libx264", rate=round(fps))
        stream.width, stream.height, stream.pix_fmt = W, H, "yuv420p"
        stream.options = {"crf": "14", "preset": "veryfast"}

    ts, rows = [], []
    i = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        img = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
        if i % args.step == 0:
            res = det.detect(img)
            ts.append(i / fps)
            if res.detections:
                b = max(res.detections, key=lambda d: d.bounding_box.width * d.bounding_box.height).bounding_box
                rows.append([(b.origin_x + b.width / 2) / W, (b.origin_y + b.height / 2) / H, b.width / W, b.height / H])
            else:
                rows.append([np.nan] * 4)
        if seg:
            m = seg.segment(img).confidence_masks[0].numpy_view()
            m = np.clip((m - 0.35) / 0.4, 0, 1)  # perkeras tepi supaya bersih
            m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2)
            gray = (m * 255).astype(np.uint8)
            vf = av.VideoFrame.from_ndarray(cv2.cvtColor(gray, cv2.COLOR_GRAY2RGB), format="rgb24")
            for p in stream.encode(vf):
                out.mux(p)
        i += 1
    cap.release()
    if seg:
        for p in stream.encode():
            out.mux(p)
        out.close()

    arr = np.array(rows, dtype=float)
    t = np.array(ts)
    miss = float(np.isnan(arr[:, 0]).mean()) if len(arr) else 1.0
    for c in range(4):
        good = ~np.isnan(arr[:, c])
        if good.sum() == 0:
            raise SystemExit("Tidak ada wajah terdeteksi.")
        arr[:, c] = np.interp(t, t[good], arr[good, c])
    k = 5  # rerata bergerak ~0,25 detik
    pad = np.pad(arr, ((k, k), (0, 0)), mode="edge")
    kernel = np.ones(2 * k + 1) / (2 * k + 1)
    sm = np.stack([np.convolve(pad[:, c], kernel, mode="valid") for c in range(4)], axis=1)

    samples = [
        {"t": round(float(a), 3), "cx": round(float(b[0]), 4), "cy": round(float(b[1]), 4),
         "w": round(float(b[2]), 4), "h": round(float(b[3]), 4)}
        for a, b in zip(t, sm)
    ]
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump({"fps": fps / args.step, "w": W, "h": H, "samples": samples}, f)
    print(f"{len(samples)} sampel, wajah tak terdeteksi di {miss:.0%} sampel (diisi interpolasi).")


if __name__ == "__main__":
    main()
