import sys, wave, subprocess, numpy as np
sys.path.insert(0, "D:/AI WORKSPACE/bagusin Claude Video Editor/video/shorts-science")
import mix as M
SR = M.SR; M.N = SR * 38; N = M.N
sfx = np.zeros(N); P = lambda x, t: M.place(sfx, x, t)
for h in (0.12, 0.85, 1.43, 13.35, 33.35, 33.9): P(M.pop(0.55, 330), h); P(M.click(0.5, 1200), h)
for s in (2.19, 6.42, 11.29, 13.82, 19.14, 22.75, 24.42, 30.78, 34.02): P(M.whoosh(0.3, 0.12, 400, 2600), s - 0.02); P(M.click(0.4, 1400), s + 0.2)
P(M.plink(0.1, 1500), 3.37); P(M.plink(0.08, 1200), 5.2)
P(M.pop(0.85, 90), 7.69); P(M.click(0.5, 800), 7.7)
P(M.whoosh(1.0, 0.08, 300, 1600), 9.67)
P(M.click(0.9, 900), 12.12); P(M.pop(0.6, 200), 12.2)
for t0 in (14.45, 16.0, 17.3): P(M.plink(0.1, 1300), t0)
for i in range(3): P(M.plink(0.08, 700 + 120 * i), 19.3 + 0.25 * i)
for i in range(4): P(M.plink(0.05, 1800 - 150 * i), 22.9 + 0.25 * i)
P(M.plink(0.12, 1760), 23.7); P(M.plink(0.1, 2093), 23.85)
for t0 in (24.9, 25.6, 26.12): P(M.click(0.5, 1100), t0)
for t0 in (27.69, 28.21, 28.8): P(M.plink(0.09, 1000 + 100 * (t0 > 28)), t0)
P(M.pop(0.9, 95), 29.32); P(M.pop(0.9, 95), 30.78)
P(M.whoosh(1.2, 0.09, 300, 2200), 31.4); P(M.plink(0.1, 1568), 34.1)
def pcm(f, ss=0, dur=None):
    a = ["ffmpeg", "-v", "error", "-ss", str(ss)] + (["-t", str(dur)] if dur else []) + ["-i", f, "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"]
    return np.frombuffer(subprocess.check_output(a), dtype=np.float32).copy()
voice = np.zeros(N); v = pcm("vo44.wav"); v = v / np.max(np.abs(v)) * 0.8; M.place(voice, v, 0.0)
mus = pcm("../begadang/music_dl/m135.mp3", 20, 38); mus = np.pad(mus, (0, max(0, N - len(mus))))[:N]
mus = mus / np.sqrt(np.mean(mus ** 2)) * 0.05
fi = int(0.6 * SR); fo = int(3.0 * SR); mus[:fi] *= np.linspace(0, 1, fi); mus[-fo:] *= np.linspace(1, 0, fo)
vd = np.convolve(np.abs(voice), np.ones(int(0.2 * SR)) / int(0.2 * SR), "same"); env = np.clip(vd / 0.15, 0, 1)
mix = voice + mus * (1 - 0.35 * env) + sfx * (1 - 0.45 * env)
mix = np.tanh(mix * 1.2) / 1.2; mix = mix / np.max(np.abs(mix)) * 0.89
with wave.open("mix_cegukan.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok")
