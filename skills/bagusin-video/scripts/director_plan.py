"""Sutradara AI (aturan lokal): analisis rekaman -> rencana penyutradaraan untuk satu jenis konten.

Masukan: transkrip (kata + waktu), audio (untuk intonasi), jenis konten (director/types.json), cues sekarang (opsional).
Keluaran (JSON): beats (kalimat dipetakan ke struktur jenis konten), prosodi per kalimat (tenaga, kecepatan, nada akhir),
usulan (hook, kata kunci dengan perlakuan teks sesuai intonasi, kartu langkah, ringkasan, ikon bervariasi, transisi,
punch-in, lower third, ajakan) beserta alasannya, dan peringatan (klaim angka/jaminan, keterbukaan, ajakan hilang, durasi).

Tidak memakai AI berbayar. Tidak mengarang kata: semua teks usulan diambil dari ucapan. Intonasi diukur dari angka
(energi RMS, nada lewat autokorelasi, durasi, jeda); hasilnya perlu dinilai manusia.

Pakai: python director_plan.py transcript.json types.json --type tutorial --audio clean.wav --out plan.json
         [--cues cues.json] [--account personal] [--goal "..."] [--platform reels]
"""
import argparse
import json
import re
import subprocess
import sys

import numpy as np

SR = 16000
WIN, HOP = 640, 160  # 40 ms, 10 ms


# ---------- prosodi ----------
def load_audio(path: str) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def frame_features(x: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """(energi dB per frame, nada Hz per frame; 0 = tak bersuara)."""
    n = 1 + max(0, (len(x) - WIN) // HOP)
    energy = np.zeros(n, np.float32)
    pitch = np.zeros(n, np.float32)
    lo, hi = SR // 400, SR // 70
    win = np.hanning(WIN).astype(np.float32)
    for s in range(0, n, 3000):
        e = min(n, s + 3000)
        idx = (np.arange(s, e)[:, None] * HOP) + np.arange(WIN)[None, :]
        fr = x[idx]
        rms = np.sqrt((fr ** 2).mean(axis=1) + 1e-12)
        energy[s:e] = 20 * np.log10(rms + 1e-9)
        w = fr * win
        spec = np.fft.rfft(w, 1024, axis=1)
        ac = np.fft.irfft(np.abs(spec) ** 2, axis=1)[:, : hi + 2]
        ac0 = ac[:, 0] + 1e-9
        seg = ac[:, lo : hi + 1] / ac0[:, None]
        lag = seg.argmax(axis=1) + lo
        peak = seg.max(axis=1)
        voiced = (peak > 0.32) & (energy[s:e] > -45)
        pitch[s:e] = np.where(voiced, SR / lag, 0.0)
    return energy, pitch


def zs(vals: list[float | None]) -> list[float]:
    v = np.array([x for x in vals if x is not None], dtype=np.float64)
    if len(v) < 3 or v.std() < 1e-6:
        return [0.0 for _ in vals]
    m, sd = v.mean(), v.std()
    return [0.0 if x is None else float((x - m) / sd) for x in vals]


def prosody(words: list[dict], energy: np.ndarray, pitch: np.ndarray) -> list[dict]:
    out = []
    prev_end = 0.0
    for w in words:
        a, b = int(w["start"] * 100), max(int(w["start"] * 100) + 1, int(w["end"] * 100))
        e = energy[a:b]
        p = pitch[a:b]
        pv = p[p > 0]
        letters = max(2, len(re.sub(r"[^A-Za-z]", "", w["w"])))
        out.append({"w": w["w"], "start": w["start"], "end": w["end"], "energy": float(e.mean()) if len(e) else None,
                    "pitch": float(np.median(pv)) if len(pv) >= 2 else None,
                    "dur": (w["end"] - w["start"]) / letters, "pause": max(0.0, w["start"] - prev_end)})
        prev_end = w["end"]
    ze, zp, zd, zpa = zs([o["energy"] for o in out]), zs([None if o["pitch"] is None else float(np.log(o["pitch"])) for o in out]), zs([o["dur"] for o in out]), zs([o["pause"] for o in out])
    for i, o in enumerate(out):
        o["z"] = {"energy": ze[i], "pitch": zp[i], "dur": zd[i], "pause": zpa[i]}
        o["emph"] = round(0.45 * ze[i] + 0.25 * zp[i] + 0.2 * zd[i] + 0.1 * zpa[i], 3)
    return out


INTRO = re.compile("^[^a-z]*(halo |hai |hallo |selamat |assalamualaikum|nama saya |perkenalkan |saya ([a-z]+ ){1,2}(dari|adalah|sebagai) )", re.I)  # perkenalan diri
QUESTION_WORDS = {"apa", "apakah", "bagaimana", "kenapa", "mengapa", "siapa", "kapan", "dimana", "berapa", "mana"}


def sentence_stats(sents: list[dict], pw: list[dict], pitch: np.ndarray) -> list[dict]:
    res = []
    for i, s in enumerate(sents):
        ws = [w for w in pw if w["start"] >= s["start"] - 0.06 and w["end"] <= s["end"] + 0.06]
        if not ws:
            res.append({**s, "i": i, "intro": False, "words": 0, "emph": 0, "energyZ": 0, "rate": 0, "pauseBefore": 0, "pitchEnd": 0, "kind": "plain"})
            continue
        dur = max(0.3, s["end"] - s["start"])
        last = pitch[int(max(s["start"], s["end"] - 0.6) * 100): int(s["end"] * 100)]
        lv = last[last > 0]
        slope = 0.0
        if len(lv) >= 6:
            h = len(lv) // 2
            slope = float(12 * np.log2(np.median(lv[h:]) / np.median(lv[:h])))
        emph = float(np.mean([w["emph"] for w in ws]))
        top = float(max(w["emph"] for w in ws))
        first = s["text"].strip().split()[0].lower().strip(",.?!") if s["text"].strip() else ""
        kind = "plain"
        if s["text"].strip().endswith("?") or first in QUESTION_WORDS or slope > 5.0:
            kind = "question"
        elif ws[0]["pause"] >= 0.8 and emph > 0.1:
            kind = "reveal"
        elif emph > 0.45 or top > 1.4:
            kind = "emphasis"
        elif emph < -0.4:
            kind = "calm"
        res.append({**s, "i": i, "intro": bool(INTRO.search(s["text"])), "words": len(ws), "emph": round(emph, 3), "top": round(top, 3), "energyZ": round(float(np.mean([w["z"]["energy"] for w in ws])), 3), "rate": round(len(ws) / dur, 2), "pauseBefore": round(ws[0]["pause"], 2), "pitchEnd": round(slope, 2), "kind": kind})
    return res


# ---------- ikon ----------
ICON_RULES = [
    (r"strategi|target|tujuan|fokus|sasaran", "Target"), (r"uang|biaya|harga|omzet|untung|modal|bayar|rupiah", "Wallet"), (r"waktu|jam|hari|menit|cepat|durasi", "Clock"),
    (r"tim|karyawan|pelanggan|customer|klien|audiens|orang", "Users"), (r"data|angka|ukur|metrik|analisis|laporan|statistik", "ChartColumn"), (r"ide|gagasan|kreatif|inovasi", "Lightbulb"),
    (r"belajar|pelatihan|kelas|materi|ilmu|kursus|edukasi", "GraduationCap"), (r"marketing|pemasaran|iklan|promosi|konten", "Megaphone"), (r"produk|barang|layanan|paket", "Package"),
    (r"bisnis|usaha|kerja|perusahaan|manager|manajer", "Briefcase"), (r"sosial media|media sosial|instagram|tiktok|reels|posting", "Share2"), (r"video|rekam|tonton|view|tayang|edit", "Video"),
    (r"cari|riset|temukan|selidiki", "Search"), (r"tumbuh|naik|berkembang|skala|meningkat", "TrendingUp"), (r"turun|menurun|berkurang|sepi", "TrendingDown"), (r"risiko|aman|lindungi|amankan|keamanan", "Shield"),
    (r"kerja sama|mitra|kolaborasi|sepakat", "Handshake"), (r"diskusi|tanya|komentar|bicara|jawab", "MessageCircle"), (r"hasil|berhasil|sukses|juara", "Award"), (r"masalah|kendala|hambatan|kesalahan", "TriangleAlert"),
    (r"solusi|cara|langkah|metode", "Puzzle"), (r"cinta|suka|senang|peduli", "Heart"), (r"kunci|rahasia|akses", "Key"), (r"peta|arah|rencana|jalur", "Compass"), (r"jadwal|tanggal|kalender|deadline", "Calendar"),
    (r"lokasi|tempat|kota", "Map"), (r"cepat|kilat|instan|otomatis", "Zap"), (r"pikir|berpikir|mindset|otak", "Brain"), (r"buku|baca|artikel", "Book"), (r"ponsel|hp|aplikasi|gawai", "Smartphone"), (r"laptop|komputer|software", "Laptop"),
]
ICON_MOTION = ["pop", "float", "slide", "wiggle"]


def pick_icons(sents: list[dict], limit: int, min_gap: float) -> list[dict]:
    out, used, last_t = [], set(), -99.0
    for s in sents:
        if s["start"] - last_t < min_gap or len(out) >= limit or s["end"] - s["start"] < 1.0:
            continue
        for pat, icon in ICON_RULES:
            m = re.search(r"\b(?:" + pat + r")\b", s["text"], re.I)
            if m and icon not in used:
                out.append({"kind": "icon", "name": icon, "startSec": round(s["start"], 1), "endSec": round(min(s["start"] + 3.0, s["end"] + 0.5), 1), "label": m.group(0), "pos": "top", "motion": ICON_MOTION[len(out) % len(ICON_MOTION)], "why": f"kata \"{m.group(0)}\" di kalimat {s['i'] + 1}; ikon dan gerak diganti bergilir agar tidak monoton"})
                used.add(icon)
                last_t = s["start"]
                break
    return out


# ---------- utilitas ----------
def short(text: str, n: int) -> str:
    ws = text.strip().rstrip(".,!?").split()
    return " ".join(ws[:n])


def split_two(text: str) -> list[str]:
    ws = text.strip().rstrip(".!").split()
    if len(ws) <= 3:
        return [" ".join(ws), ""]
    cut = next((i + 1 for i, w in enumerate(ws[:-1]) if w.endswith(",")), len(ws) // 2)
    return [" ".join(ws[:cut]), " ".join(ws[cut:])]


CLAIM_NUM = re.compile(r"\b(\d[\d.,]*\s*(?:persen|%|juta|ribu|miliar|rb|jt|kali|x)|rp\s?\d|\d+\s*(?:hari|bulan|tahun|minggu)\s*(?:saja|doang)?)", re.I)
CLAIM_GUARANTEE = re.compile(r"\b(pasti|dijamin|garansi|100\s*%|terbaik|nomor satu|nomor 1|tanpa risiko|instan|dalam sekejap|auto)\b", re.I)
DISCLOSURE = re.compile(r"\b(sponsor|endorse|diberikan|dikirim|beli sendiri|dibeli sendiri|afiliasi|kerja sama|gratis dari|bukan iklan|iklan)\b", re.I)
CTA_WORDS = re.compile(r"\b(komentar|simpan|ikuti|follow|daftar|klik|tautan|link|bagikan|tulis|tanyakan|kirim|subscribe|langganan)\b", re.I)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("transcript")
    ap.add_argument("types")
    ap.add_argument("--type", required=True)
    ap.add_argument("--audio", default="")
    ap.add_argument("--out", required=True)
    ap.add_argument("--cues", default="")
    ap.add_argument("--account", default="personal")
    ap.add_argument("--goal", default="")
    ap.add_argument("--platform", default="reels")
    a = ap.parse_args()

    types = json.load(open(a.types, encoding="utf-8"))
    t = next((x for x in types["types"] if x["id"] == a.type), None)
    if not t:
        raise SystemExit(f"jenis konten tidak dikenal: {a.type}")
    tr = json.load(open(a.transcript, encoding="utf-8"))
    words, sents = tr["words"], tr["sentences"]
    if not words or not sents:
        raise SystemExit("transkrip kosong")
    cues = json.load(open(a.cues, encoding="utf-8")) if a.cues else {}
    total = float(tr.get("duration") or words[-1]["end"])

    have_audio = bool(a.audio)
    if have_audio:
        energy, pitch = frame_features(load_audio(a.audio))
    else:
        energy, pitch = np.zeros(int(total * 100) + 2, np.float32), np.zeros(int(total * 100) + 2, np.float32)
    pw = prosody(words, energy, pitch)
    ss = sentence_stats(sents, pw, pitch)

    # ---- pemetaan kalimat ke beat berdasarkan proporsi waktu bicara ----
    t0, t1 = sents[0]["start"], sents[-1]["end"]
    span = max(1.0, t1 - t0)
    beats, cum = [], 0.0
    for b in t["beats"]:
        s, e = t0 + cum * span, t0 + (cum + b["share"]) * span
        cum += b["share"]
        idx = [x["i"] for x in ss if s - 1e-6 <= (x["start"] + x["end"]) / 2 < e + (1e-6 if b is t["beats"][-1] else 0)]
        beats.append({**{k: b[k] for k in ("id", "label", "goal", "say", "visual", "onscreen")}, "start": round(s, 2), "end": round(e, 2), "sentences": idx})
    by_id = {b["id"]: b for b in beats}

    sg: dict = {"hook": None, "keywords": [], "cards": [], "takeaways": [], "assets": [], "transitions": [], "punch": [], "lowerThirds": []}
    markers = [m.lower() for m in t.get("markers", [])]

    def sent_list(b: dict) -> list[dict]:
        return [ss[i] for i in b["sentences"]]

    # hook: kalimat berenergi di beat pembuka (maks 10 kata); jika tidak ada, kalimat pertama
    hb = beats[0]
    pool = [s for s in sent_list(hb) + (sent_list(beats[1]) if len(beats) > 1 else []) if not s["intro"]] or sent_list(hb)
    cand = [s for s in pool if 3 <= len(s["text"].split()) <= 10] or pool[:1] or ss[:1]
    if cand:
        h = max(cand, key=lambda s: s["emph"] + (0.3 if s["kind"] == "question" else 0) - 0.05 * max(0, s["start"] - t0))
        sg["hook"] = {"startSec": max(0.0, round(h["start"] - 0.1, 1)), "endSec": round(min(h["start"] + 3.8, h["end"] + 0.8), 1), "lines": split_two(h["text"]), "why": f"kalimat paling berenergi di beat \"{hb['label']}\" (skor {h['emph']}, jenis {h['kind']})"}

    # kata kunci: beat ber-onscreen keyword; ambil kalimat berskor tinggi dan perlakuan sesuai intonasi
    for b in beats:
        if b["onscreen"] != "keyword":
            continue
        ranked = sorted([s for s in sent_list(b) if not s["intro"] and 3 <= len(s["text"].split()) <= 10 and s["end"] - s["start"] >= 1.0], key=lambda s: -(s["emph"] + 0.2 * sum(m in s["text"].lower() for m in markers)))
        for s in ranked[:1]:
            sg["keywords"].append({"startSec": round(s["start"], 1), "endSec": round(min(s["end"] + 0.3, s["start"] + 4.2), 1), "label": b["label"], "text": s["text"].strip().rstrip(".,"), "treatment": s["kind"], "why": f"beat \"{b['label']}\"; intonasi {s['kind']} (tenaga {s['energyZ']}, jeda sebelum {s['pauseBefore']} dtk)"})

    # kartu langkah: beat ber-onscreen steps; kalimat bermarka urutan/langkah
    for b in beats:
        if b["onscreen"] != "steps":
            continue
        items = []
        for s in sent_list(b):
            low = s["text"].lower()
            if any(m in low for m in markers) and 2 <= len(s["text"].split()) <= 14:
                items.append({"atSec": round(s["start"], 1), "label": short(s["text"], 7)})
        if len(items) >= 2:
            sg["cards"].append({"kind": "list", "layout": "steps", "startSec": round(items[0]["atSec"] - 0.3, 1), "endSec": round(min(b["end"], items[-1]["atSec"] + 3.5), 1), "title": b["label"], "items": items[:5], "why": f"{len(items)} kalimat bermarka urutan di beat \"{b['label']}\""})

    # ringkasan: beat ber-onscreen takeaway (kalimat terakhir yang bukan ajakan)
    for b in beats:
        if b["onscreen"] != "takeaway":
            continue
        ls = [s for s in sent_list(b) if not CTA_WORDS.search(s["text"]) and 2 <= len(s["text"].split()) <= 12]
        if ls:
            s = ls[-1]
            sg["takeaways"].append({"startSec": round(s["start"], 1), "endSec": round(min(s["end"] + 0.5, s["start"] + 6.0), 1), "text": s["text"].strip().rstrip("."), "sub": b["label"], "why": f"kalimat penutup beat \"{b['label']}\""})

    # nama pembicara untuk jenis dengan beat lowerThird (atau default personal di awal)
    name = "Bustanul Arifin" if a.account == "personal" else ""
    if name and (any(b["onscreen"] == "lowerThird" for b in beats) or t["group"] in ("A", "B")):
        sg["lowerThirds"].append({"startSec": round(max(0.3, ss[0]["start"] + 0.2), 1), "endSec": round(min(ss[0]["start"] + 3.2, ss[0]["end"] + 1.0), 1), "name": name, "why": "nama pembicara di awal (sesuai akun personal)"})

    # ikon bervariasi: jumlah mengikuti kerapatan teks jenis konten
    dens = {"rendah": 3, "sedang": 6, "tinggi tetapi rapi": 8}.get(t["pace"]["text"], 5)
    sg["assets"] = pick_icons(ss, dens, 6.0)

    # ikon tidak boleh tumpang tindih dengan judul/kata kunci/kartu/ringkasan (rebutan area atas layar)
    wins = [(w["startSec"], w["endSec"]) for w in ([sg["hook"]] if sg["hook"] else []) + sg["keywords"] + sg["cards"] + sg["takeaways"]]
    before = len(sg["assets"])
    sg["assets"] = [x for x in sg["assets"] if all(min(x["endSec"], e) - max(x["startSec"], s0) < 0.3 for s0, e in wins)]
    dropped_assets = before - len(sg["assets"])

    # punch-in: kalimat paling bertenaga, minimal 10 dtk antar punch, kerapatan mengikuti jenis konten
    pmax = max(1, int(round(t["pace"]["punchPer10s"] * span / 10)))
    chosen: list[dict] = []
    for s in sorted([x for x in ss if x["end"] - x["start"] >= 1.8 and not x["intro"]], key=lambda x: -(x["emph"] + (0.3 if x["kind"] in ("emphasis", "reveal") else 0))):
        if all(abs(s["start"] - c["start"]) >= 10 for c in chosen):
            chosen.append(s)
        if len(chosen) >= pmax:
            break
    sg["punch"] = [[round(s["start"], 1), round(min(s["end"], s["start"] + 5), 1)] for s in sorted(chosen, key=lambda x: x["start"])]

    # transisi di batas beat, bergantian dan tidak berulang berturut-turut
    kinds, last = ["dip", "wipe", "leak", "bars", "push", "pulse"], None
    for b in beats[1:]:
        k = next(k for k in (kinds[(len(sg["transitions"])) % len(kinds)], *kinds) if k != last)
        sg["transitions"].append({"atSec": round(b["start"], 1), "kind": k, "why": f"pergantian beat ke \"{b['label']}\"; jenis diganti agar tidak berulang"})
        last = k

    # ---- peringatan ----
    warn: list[dict] = []
    txt_all = " ".join(s["text"] for s in sents)
    if t["evidence"]:
        for s in sents:
            m = CLAIM_NUM.search(s["text"])
            if m:
                warn.append({"level": "warn", "text": f"Klaim angka \"{m.group(0)}\" pada {s['start']:.0f} dtk. Pastikan ada bukti milik Anda dan benar.", "at": round(s["start"], 1)})
            g = CLAIM_GUARANTEE.search(s["text"])
            if g:
                warn.append({"level": "warn", "text": f"Kata jaminan/superlatif \"{g.group(0)}\" pada {s['start']:.0f} dtk. Hindari kecuali bisa dibuktikan.", "at": round(s["start"], 1)})
    if t["id"] in ("review", "comparison", "demo", "promo") and not DISCLOSURE.search(txt_all):
        warn.append({"level": "warn", "text": "Tidak terdengar keterbukaan hubungan komersial (sponsor, afiliasi, produk diberikan atau beli sendiri). Tambahkan di ucapan atau teks layar."})
    if t["id"] in ("testimonial", "interview", "podcast"):
        warn.append({"level": "info", "text": "Pastikan izin tayang tertulis dari narasumber/pengguna sebelum dipublikasikan."})
    last_sents = " ".join(s["text"] for s in ss[-3:])
    if not CTA_WORDS.search(last_sents) and t["id"] not in ("skit",):
        warn.append({"level": "info", "text": "Tidak terdengar ajakan di akhir. Pertimbangkan kartu penutup dengan pertanyaan atau ajakan jelas."})
    lo, hi = t["duration"]
    kept = span
    if kept > hi * 1.25:
        warn.append({"level": "info", "text": f"Durasi bicara {kept:.0f} dtk, di atas rentang umum {lo}-{hi} dtk untuk jenis ini. Pertimbangkan memotong."})
    if kept < lo * 0.7:
        warn.append({"level": "info", "text": f"Durasi bicara {kept:.0f} dtk, di bawah rentang umum {lo}-{hi} dtk untuk jenis ini."})
    missing = [b["label"] for b in beats if not b["sentences"]]
    if missing:
        warn.append({"level": "info", "text": "Beat tanpa ucapan yang cocok: " + ", ".join(missing) + ". Rekaman mungkin tidak mengikuti struktur jenis ini."})
    if not have_audio:
        warn.append({"level": "info", "text": "Audio tidak diberikan: intonasi tidak dianalisis, perlakuan teks memakai tanda baca saja."})
    if dropped_assets:
        warn.append({"level": "info", "text": f"{dropped_assets} usulan ikon dilewati karena bertabrakan waktu dengan judul/kata kunci/kartu (area atas layar)."})
    existing_elems = sum(len(cues.get(k, []) or []) for k in ("keywords", "cards", "takeaways", "assets", "illustrations"))
    density = (existing_elems + sum(len(sg[k]) for k in ("keywords", "cards", "takeaways", "assets"))) / max(span / 10, 1)
    if density > 4.5:
        warn.append({"level": "info", "text": f"Elemen layar sangat padat (sekitar {density:.1f} per 10 dtk). Kurangi agar tetap terbaca."})

    plan = {
        "version": 1, "typeId": t["id"], "typeName": t["name"], "group": t["group"], "goal": a.goal, "platform": a.platform,
        "durationSec": round(total, 1), "speechSec": round(span, 1), "audioAnalyzed": have_audio,
        "brief": {k: t[k] for k in ("purpose", "hooks", "theme", "pace", "icons", "music", "cta", "shots", "rules", "risks", "duration", "example")},
        "beats": beats,
        "prosody": {"sentences": [{k: s[k] for k in ("i", "intro", "start", "end", "text", "kind", "emph", "energyZ", "rate", "pauseBefore", "pitchEnd")} for s in ss],
                    "top": [{"i": s["i"], "text": s["text"], "kind": s["kind"], "emph": s["emph"]} for s in sorted(ss, key=lambda x: -x["emph"])[:5]]},
        "suggestions": sg, "warnings": warn,
    }
    json.dump(plan, open(a.out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    kinds_count = {}
    for s in ss:
        kinds_count[s["kind"]] = kinds_count.get(s["kind"], 0) + 1
    print(f"{t['name']}: {len(beats)} beat, {len(ss)} kalimat {kinds_count}, usulan: hook {1 if sg['hook'] else 0}, kata kunci {len(sg['keywords'])}, kartu {len(sg['cards'])}, ikon {len(sg['assets'])}, punch {len(sg['punch'])}; peringatan {len(warn)}")


if __name__ == "__main__":
    sys.exit(main())
