import sys, wave, subprocess, numpy as np
sys.path.insert(0, "D:/AI WORKSPACE/bagusin Claude Video Editor/video/shorts-science")
import mix as M
SR = M.SR; M.N = SR * 34; N = M.N
sfx = np.zeros(N); P = lambda x, t: M.place(sfx, x, t)
P(M.hiss(0.5, 0.4, 2500, 0.005, 0.18), 0.0); P(M.pop(0.7, 250), 0.02)
for s in (2.13, 6.52, 9.02, 13.08, 16.78, 19.64, 23.81, 27.67, 30.7): P(M.whoosh(0.3, 0.12, 400, 2600), s - 0.02); P(M.click(0.4, 1400), s + 0.2)
for t0 in (2.13, 2.85, 4.04): P(M.plink(0.1, 1300), t0)
P(M.pop(0.5, 160), 4.8)
t = 7.0
while t < 9.0: P(M.click(0.25, 1700), t); t += 0.25
P(M.plink(0.12, 1800), 8.55)
for t0 in (9.31, 10.41, 10.67, 11.37, 12.23): P(M.plink(0.09, 1100 + 80 * int(t0)), t0)
P(M.whoosh(1.0, 0.2, 500, 3500), 13.3); P(M.hiss(1.0, 0.2, 3000, 0.02, 0.4), 13.35); P(M.pop(0.8, 200), 13.38)
P(M.whoosh(1.2, 0.1, 400, 2500), 16.9); P(M.pop(0.8, 100), 18.57)
for t0 in (20.2, 21.0, 22.3): P(M.plink(0.1, 1300), t0); P(M.plink(0.07, 1900), t0 + 0.4)
P(M.plink(0.12, 1760), 23.96); P(M.plink(0.1, 2093), 24.1); P(M.plink(0.1, 1760), 26.95)
P(M.pop(0.9, 95), 27.67); P(M.whoosh(1.2, 0.09, 300, 2200), 28.3); P(M.plink(0.12, 2400), 29.8); P(M.plink(0.1, 1568), 30.8)
def pcm(f, ss=0, dur=None):
    a = ["ffmpeg", "-v", "error", "-ss", str(ss)] + (["-t", str(dur)] if dur else []) + ["-i", f, "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"]
    return np.frombuffer(subprocess.check_output(a), dtype=np.float32).copy()
voice = np.zeros(N); v = pcm("vo44.wav"); v = v / np.max(np.abs(v)) * 0.8; M.place(voice, v, 0.0)
mus = pcm("../begadang/music_dl/m135.mp3", 45, 34); mus = np.pad(mus, (0, max(0, N - len(mus))))[:N]
mus = mus / np.sqrt(np.mean(mus ** 2)) * 0.05
fi = int(0.6 * SR); fo = int(3.0 * SR); mus[:fi] *= np.linspace(0, 1, fi); mus[-fo:] *= np.linspace(1, 0, fo)
vd = np.convolve(np.abs(voice), np.ones(int(0.2 * SR)) / int(0.2 * SR), "same"); env = np.clip(vd / 0.15, 0, 1)
mix = voice + mus * (1 - 0.35 * env) + sfx * (1 - 0.45 * env)
mix = np.tanh(mix * 1.2) / 1.2; mix = mix / np.max(np.abs(mix)) * 0.89
with wave.open("mix_bersin.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok")
