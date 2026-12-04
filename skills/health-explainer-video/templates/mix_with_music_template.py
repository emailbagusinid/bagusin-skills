import sys, wave, subprocess, numpy as np
sys.path.insert(0, "D:/AI WORKSPACE/bagusin Claude Video Editor/video/shorts-science")
import mix as M
SR = M.SR; M.N = SR * 44; N = M.N
sfx = np.zeros(N)
P = lambda x, t: M.place(sfx, x, t)
def glide(d, f0, f1, g, dec=0.12):
    n = int(d * SR); t = np.arange(n) / SR; f = np.linspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return g * np.sin(ph) * np.exp(-t / dec) * np.minimum(t / 0.004, 1)
# A hook
P(M.hiss(0.4, 0.32, 1500, 0.02, 0.12), 0.0); P(M.pop(0.5, 200), 0.05)
for x in (0.14, 1.62, 2.11): P(M.pop(0.6, 110), x)
P(M.pop(0.9, 90), 2.9); P(M.click(0.6, 800), 2.9)
# page turns
for s in (3.94, 9.28, 13.06, 17.42, 21.44, 33.66, 36.6, 40.5): P(M.whoosh(0.3, 0.12, 400, 2600), s - 0.02); P(M.click(0.4, 1400), s + 0.2)
# B
P(M.plink(0.1, 1400), 4.0); P(M.plink(0.08, 900), 5.95)
for h in (7.5, 8.15, 8.75): P(glide(0.2, 1500, 220, 0.16, 0.1), h - 0.14); P(M.pop(0.5, 260), h); P(M.plink(0.08, 2200), h + 0.05)
# C
P(M.riser(1.8, 0.05, 300, 900), 10.5)
for i in range(12): P(M.plink(0.07, 1400 + 60 * i), 9.84 + 0.16 * i)
for x in (12.3, 12.75): P(M.pop(0.45, 300), x)
# D
P(glide(0.6, 320, 90, 0.2, 0.3), 14.49); P(M.whoosh(1.2, 0.07, 200, 900), 15.58)
P(M.riser(0.3, 0.14, 300, 800), 16.7); P(M.pop(0.5, 140), 17.0)
# E
for i in range(8): P(M.click(0.35, 1800 + 60 * i), 19.55 + 0.17 * i)
P(M.pop(0.9, 100), 20.1); P(M.click(0.5, 900), 20.1)
# F
for i in range(3): P(M.plink(0.08, 1100 + 150 * i), 22.45 + 0.1 * i)
for i in range(4): P(M.click(0.18, 1500), 25.4 + 0.5 * i)
P(M.click(0.8, 900), 27.0); P(M.plink(0.1, 700), 27.05)
for i in range(5): P(M.plink(0.07, 1300 + 100 * i), 28.95 + 0.4 * i)
P(M.whoosh(0.8, 0.07, 200, 1200), 32.3); P(M.plink(0.09, 1900), 33.0)
# G
t = 33.7
while t < 35.5: P(M.click(0.16, 1600), t); t += 0.25
P(M.plink(0.12, 1760), 35.6); P(M.plink(0.1, 2093), 35.75); P(M.plink(0.08, 1500), 36.0)
# H
P(M.pop(0.9, 95), 36.6); P(M.whoosh(1.3, 0.09, 300, 2200), 37.9)
P(M.plink(0.1, 2400), 39.3); P(M.plink(0.08, 3000), 39.4)
# I
P(M.plink(0.1, 1568), 40.6); P(M.plink(0.08, 2093), 40.72)

def pcm(f, ss=0, dur=None):
    a = ["ffmpeg", "-v", "error", "-ss", str(ss)] + (["-t", str(dur)] if dur else []) + ["-i", f, "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"]
    return np.frombuffer(subprocess.check_output(a), dtype=np.float32).copy()
voice = np.zeros(N); v = pcm("vo44.wav"); v = v / np.max(np.abs(v)) * 0.8; M.place(voice, v, 0.0)
mus = pcm("music_dl/m135.mp3", 0, 44); mus = np.pad(mus, (0, max(0, N - len(mus))))[:N]
mus = mus / np.sqrt(np.mean(mus ** 2)) * 0.05           # ~ -26 dBFS rms bed under narration
fi = int(0.6 * SR); fo = int(3.0 * SR); mus[:fi] *= np.linspace(0, 1, fi); mus[-fo:] *= np.linspace(1, 0, fo)
vd = np.convolve(np.abs(voice), np.ones(int(0.2 * SR)) / int(0.2 * SR), "same")
env = np.clip(vd / 0.15, 0, 1)
mix = voice + mus * (1 - 0.35 * env) + sfx * (1 - 0.45 * env)
mix = np.tanh(mix * 1.2) / 1.2; mix = mix / np.max(np.abs(mix)) * 0.89
with wave.open("mix_begadang.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok")
