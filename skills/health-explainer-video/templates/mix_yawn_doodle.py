import sys, wave, numpy as np
sys.path.insert(0, "D:/AI WORKSPACE/bagusin Claude Video Editor/video/shorts-science")
import mix as M
SR = M.SR; M.N = SR * 32; N = M.N
sfx = np.zeros(N)
P = lambda x, t: M.place(sfx, x, t)
P(M.hiss(1.8, 0.22, 900, 0.25, 0.9), 0.0)
t = np.arange(int(1.6 * SR)) / SR
P(0.10 * np.sin(2 * np.pi * (200 - 70 * t / 1.6) * t) * np.minimum(t / 0.2, 1) * np.exp(-t / 0.9), 0.05)
for x in (2.1, 10.8, 16.3, 23.0, 29.2): P(M.click(0.5, 1500), x); P(M.whoosh(0.25, 0.05, 500, 2200), x - 0.12)
for i in range(9): P(M.plink(0.06, 900 + 70 * i), 6.0 + i * 0.22)
P(M.pop(0.9, 95), 8.4); P(M.click(0.6, 700), 8.4)
P(M.whoosh(1.6, 0.09, 200, 1400), 10.9)
P(M.plink(0.12, 2400), 14.0); P(M.plink(0.1, 3000), 14.15)
P(M.riser(0.35, 0.12, 300, 800), 16.5); P(M.pop(0.5, 120), 16.85)
P(M.hiss(1.3, 0.12, 900, 0.2, 0.6), 18.8); P(M.hiss(1.3, 0.12, 900, 0.2, 0.6), 20.6)
P(M.plink(0.18, 1800), 22.0)
P(M.whoosh(0.4, 0.1, 400, 1800), 25.3)
tt = np.arange(N) / SR
BED = 0.008 * (np.sin(2 * np.pi * 55 * tt) + 0.5 * np.sin(2 * np.pi * 82.4 * tt + 1)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.1 * tt)) + 0.012 * M.lp(M.noise(32), 400) * 3
voice = np.zeros(N); x = M.load.__wrapped__("vo44.wav") if hasattr(M.load, "__wrapped__") else None
import subprocess
raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", "vo44.wav", "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"])
x = np.frombuffer(raw, dtype=np.float32); x = x / np.max(np.abs(x)) * 0.8
M.place(voice, x, 0.0)
vd = np.convolve(np.abs(voice), np.ones(int(0.15 * SR)) / int(0.15 * SR), "same")
duck = 1 - 0.45 * np.clip(vd / 0.15, 0, 1)
mix = voice + sfx * duck + BED
mix = np.tanh(mix * 1.2) / 1.2; mix = mix / np.max(np.abs(mix)) * 0.89
with wave.open("mix_yawn.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok")
