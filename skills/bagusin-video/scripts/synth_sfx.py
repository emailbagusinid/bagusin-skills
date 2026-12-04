"""Buat efek suara sendiri (milik bagusin, tanpa lisensi pihak lain) dengan numpy murni.

Keluaran: public/sfx/*.wav (mono 44,1 kHz, 16-bit, puncak -3 dBFS).
Pakai: python synth_sfx.py public/sfx
"""
import pathlib
import sys
import wave

import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def t_axis(sec: float) -> np.ndarray:
    return np.arange(int(SR * sec)) / SR


def lowpass(x: np.ndarray, cutoff: np.ndarray) -> np.ndarray:
    """Lowpass satu kutub dengan cutoff berubah terhadap waktu."""
    a = 1 - np.exp(-2 * np.pi * np.clip(cutoff, 20, SR / 2.2) / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += a[i] * (x[i] - acc)
        y[i] = acc
    return y


def highpass(x: np.ndarray, cutoff: float) -> np.ndarray:
    return x - lowpass(x, np.full(len(x), cutoff))


def env(n: int, attack: float, release_pow: float = 3.0) -> np.ndarray:
    a = max(1, int(attack * SR))
    e = np.ones(n)
    e[:a] = np.linspace(0, 1, a)
    e[a:] = (1 - np.linspace(0, 1, n - a)) ** release_pow
    return e


def whoosh(sec: float = 0.6, up: bool = True) -> np.ndarray:
    n = int(SR * sec)
    noise = rng.standard_normal(n)
    sweep = np.linspace(400, 7000, n) if up else np.linspace(7000, 400, n)
    y = lowpass(noise, sweep)
    y = highpass(y, 180)
    shape = np.sin(np.pi * np.linspace(0, 1, n)) ** 1.6
    return y * shape


def pop() -> np.ndarray:
    t = t_axis(0.16)
    f = 900 * np.exp(-t * 18) + 180
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(len(t), 0.002, 4.0)


def click() -> np.ndarray:
    n = int(SR * 0.05)
    y = highpass(rng.standard_normal(n), 2500)
    return y * env(n, 0.0005, 6.0)


def impact() -> np.ndarray:
    t = t_axis(0.9)
    f = 90 * np.exp(-t * 4) + 38
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.003, 2.2)
    burst = lowpass(rng.standard_normal(len(t)), np.full(len(t), 2500)) * env(len(t), 0.001, 12.0) * 0.5
    return body + burst


def shimmer() -> np.ndarray:
    t = t_axis(0.9)
    y = np.zeros_like(t)
    for k, f in enumerate([1568, 2093, 2637, 3136, 4186]):
        d = 0.04 * k
        y += np.sin(2 * np.pi * f * t) * env(len(t), 0.01, 3.0) * np.clip(1 - d * 6, 0.2, 1) * (t > d)
    return y * 0.4


def stamp() -> np.ndarray:
    return impact()[: int(SR * 0.5)] * 1.0


def riser(sec: float = 1.2) -> np.ndarray:
    n = int(SR * sec)
    noise = rng.standard_normal(n)
    y = lowpass(noise, np.geomspace(300, 9000, n))
    return highpass(y, 200) * np.linspace(0, 1, n) ** 2


def write_wav(path: pathlib.Path, x: np.ndarray) -> None:
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (-3 / 20)
    fade = int(SR * 0.004)
    x[:fade] *= np.linspace(0, 1, fade)
    x[-fade:] *= np.linspace(1, 0, fade)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def main() -> None:
    out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "sfx")
    out.mkdir(parents=True, exist_ok=True)
    sounds = {
        "whoosh": whoosh(0.6, True),
        "whoosh-down": whoosh(0.5, False),
        "flash": np.concatenate([whoosh(0.22, True), shimmer()[: int(SR * 0.3)] * 0.6]),
        "pop": pop(),
        "click": click(),
        "type": click() * 0.8,
        "impact": impact(),
        "stamp": stamp(),
        "shimmer": shimmer(),
        "riser": riser(),
    }
    for name, x in sounds.items():
        write_wav(out / f"{name}.wav", x)
        print(f"{name}.wav {len(x) / SR:.2f}s")


if __name__ == "__main__":
    main()
