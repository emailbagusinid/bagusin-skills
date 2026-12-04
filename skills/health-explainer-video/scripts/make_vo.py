"""Generate narration + word timing for a vertical explainer video.

Usage:  python make_vo.py spec.json

spec.json
{
  "outdir": "D:/.../project/shorts",          # audio/, tr/, timing.json are written here
  "episode": "ep01",
  "lang": "en",                                # whisper language code: en, id, ...
  "engine": "sapi",                            # "sapi" = Windows voice (en-US only on this PC)
                                               # "external" = you already placed audio/<id>.wav
                                               #   (e.g. from creative_generate_speech / nanogpt TTS)
  "voice": "Microsoft Zira Desktop",
  "rate": 0,
  "whisper_dir": "D:/AI WORKSPACE/bagusin Claude Video Editor/erlangga-video/whisper.cpp",
  "lines": [ {"id": "l1", "start": 0.15, "text": "..."} ]
}

Output timing.json:  {episode: {"words":[{w,s,e,line}], "vo":[{file,start,end}]}}
Word times are the script words spread across the real speech span measured by
whisper.cpp for each line (so captions follow actual audio even if ASR mishears a word).
"""
import json, os, subprocess, sys

spec = json.load(open(sys.argv[1], encoding="utf8"))
out = spec["outdir"].replace("\\", "/").rstrip("/")
os.makedirs(out + "/audio", exist_ok=True)
os.makedirs(out + "/tr", exist_ok=True)
here = os.path.dirname(os.path.abspath(__file__))
W = spec.get("whisper_dir", "D:/AI WORKSPACE/bagusin Claude Video Editor/erlangga-video/whisper.cpp")


def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]))


words, vo = [], []
for ln in spec["lines"]:
    n = ln["id"]
    wav = f"{out}/audio/{n}.wav"
    if spec.get("engine", "sapi") == "sapi":
        subprocess.check_call(["powershell", "-NoProfile", "-File", here + "/tts_sapi.ps1", "-Voice", spec.get("voice", "Microsoft Zira Desktop"),
                               "-Rate", str(spec.get("rate", 0)), "-Text", ln["text"], "-Out", wav.replace("/", "\\")])
    elif not os.path.exists(wav):
        sys.exit(f"missing external audio: {wav}")
    k16 = f"{out}/tr/{n}.16k.wav"
    subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", wav, "-ar", "16000", "-ac", "1", k16])
    subprocess.run([f"{W}/main.exe", "-m", f"{W}/ggml-small.bin", "-f", k16, "-ml", "1", "-sow", "-oj", "-of", f"{out}/tr/{n}", "-l", spec.get("lang", "en")],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tr = [t for t in json.load(open(f"{out}/tr/{n}.json", encoding="utf8"))["transcription"] if t["text"].strip()]
    a, b = tr[0]["offsets"]["from"] / 1000, tr[-1]["offsets"]["to"] / 1000
    toks = ln["text"].split()
    tot, c = sum(len(t) for t in toks), 0
    for t in toks:
        w0 = a + (b - a) * c / tot
        c += len(t)
        w1 = a + (b - a) * c / tot
        words.append({"w": t, "s": round(ln["start"] + w0, 3), "e": round(ln["start"] + w1, 3), "line": n})
    d = dur(wav)
    vo.append({"file": f"{n}.wav", "start": ln["start"], "end": round(ln["start"] + d, 2)})
    print(f"{n}: {ln['start']:.2f} -> {ln['start'] + d:.2f}s")

json.dump({spec.get("episode", "ep"): {"words": words, "vo": vo}}, open(out + "/timing.json", "w", encoding="utf8"), indent=1, ensure_ascii=False)
print("wrote", out + "/timing.json")
