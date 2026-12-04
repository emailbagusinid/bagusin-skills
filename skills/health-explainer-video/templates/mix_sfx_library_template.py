import sys, wave, json, subprocess, numpy as np
sys.path.insert(0, "D:/AI WORKSPACE/bagusin Claude Video Editor/video/shorts-science")
import mix as M
SR = M.SR; N = SR * 39
LIB = "D:/AI WORKSPACE/bagusin Claude Video Editor/video/sfx_library/mixkit/"
def pcm(f, ss=0, dur=None):
    a = ["ffmpeg", "-v", "error", "-ss", str(ss)] + (["-t", str(dur)] if dur else []) + ["-i", f, "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"]
    return np.frombuffer(subprocess.check_output(a), dtype=np.float32).copy()
def lib(name, gain, ss=0, dur=None):
    x = pcm(LIB + "files/" + name + ".mp3", ss, dur); x = x / (np.max(np.abs(x)) + 1e-9) * gain
    fo = min(len(x) // 4, int(0.12 * SR)); x[-fo:] *= np.linspace(1, 0, fo); return x
sfx = np.zeros(N)
def P(x, t):
    i = int(t * SR); x = x[: max(0, N - i)]
    if i < N: sfx[i:i + len(x)] += x
# loudest 2.2 s window of the belly growl
g = pcm(LIB + "files/belly_growl.mp3"); w = int(2.2 * SR)
e = np.convolve(g ** 2, np.ones(w), "valid"); g0 = int(np.argmax(e[::441]) * 441) / SR
P(lib("belly_growl", 0.55, g0, 2.2), 0.0); P(lib("belly_growl", 0.45, g0, 1.6), 13.3); P(lib("belly_growl", 0.3, g0, 1.4), 33.2)
for s in (2.52, 7.6, 14.6, 20.72, 25.2, 26.91, 32.04, 35.5): P(lib("whoosh_fast_sweep", 0.35), s - 0.1)
for t0 in (4.18, 4.86, 6.5, 12.14, 19.39): P(lib("pop_long", 0.3), t0)
P(lib("bubble_liquid", 0.35), 5.46); P(lib("bubble_deep_water", 0.3, 0, 2.0), 6.3)
P(lib("click_interface", 0.4), 10.38); P(lib("click_select", 0.3), 18.02)
for t0 in (21.6, 22.45): P(lib("pop_bubble_alert", 0.35), t0)
P(lib("boing_hit", 0.35), 23.5); P(lib("tone_correct", 0.35), 26.28)
for t0 in (27.94, 28.41, 29.49): P(lib("pop_message", 0.3, 0, 0.6), t0)
P(lib("bell_notification", 0.25, 0, 1.2), 30.95); P(lib("pop_hard_click", 0.45), 32.04); P(lib("air_woosh", 0.3, 0, 1.4), 32.6)
P(lib("tone_positive", 0.25), 35.6)
voice = np.zeros(N); v = pcm("vo44.wav"); v = v / np.max(np.abs(v)) * 0.8; voice[: min(N, len(v))] += v[:N]
mus = pcm("../begadang/music_dl/m135.mp3", 70, 39); mus = np.pad(mus, (0, max(0, N - len(mus))))[:N]
mus = mus / np.sqrt(np.mean(mus ** 2)) * 0.05
fi = int(0.6 * SR); fo = int(3.0 * SR); mus[:fi] *= np.linspace(0, 1, fi); mus[-fo:] *= np.linspace(1, 0, fo)
vd = np.convolve(np.abs(voice), np.ones(int(0.2 * SR)) / int(0.2 * SR), "same"); env = np.clip(vd / 0.15, 0, 1)
mix = voice + mus * (1 - 0.35 * env) + sfx * (1 - 0.4 * env)
mix = np.tanh(mix * 1.2) / 1.2; mix = mix / np.max(np.abs(mix)) * 0.89
with wave.open("mix_keroncongan.wav", "wb") as wv:
    wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok growl window", g0)
