"""Bangun direction.json untuk komposisi CoachOverlay dari transkrip + cue manual.

Subtitle (GAYA.md bagian 5): per frasa 2-4 kata, sentence case apa adanya dari ucapan, tanpa emoji.
Frasa dipotong di tanda baca atau jeda >= 0,5 dtk, maksimal 4 kata; frasa 1 kata digabung ke tetangga.
Koreksi salah dengar ASR lewat "fixWords" di cues.json.

Pakai: python coach_direction.py transcript.json cues.json out/direction.json
"""
import json
import sys


def _norm(t: str) -> str:
    return t.strip().strip(".,?!“”\"").lower()


def apply_phrases(words: list[dict], phrases: list[dict]) -> list[dict]:
    """Koreksi frasa multi-kata dari Studio: {"from": "Mas Perang Indonesia.", "to": "Emas Perak Indonesia."}.
    Pencocokan abaikan huruf besar/kecil dan tanda baca tepi; hasil dipecah kembali per kata dengan waktu dibagi rata
    agar pemenggalan frasa subtitle tetap benar. Tanda baca akhir asli dipertahankan bila 'to' tidak memilikinya.
    'to' kosong = kata dihapus dari subtitle (suara tidak berubah)."""
    plist = [(p["from"].split(), p.get("to", "")) for p in phrases if p.get("from", "").strip()]
    plist.sort(key=lambda x: -len(x[0]))
    out: list[dict] = []
    i = 0
    while i < len(words):
        hit = None
        for src, to in plist:
            n = len(src)
            if i + n <= len(words) and all(_norm(words[i + k]["w"]) == _norm(src[k]) for k in range(n)):
                hit = (n, to)
                break
        if not hit:
            out.append(words[i])
            i += 1
            continue
        n, to = hit
        first, last = words[i], words[i + n - 1]
        lt = last["w"].strip()
        tail = lt[len(lt.rstrip(".,?!")):]
        parts = to.split()
        if parts:
            if tail and parts[-1][-1] not in ".,?!":
                parts[-1] += tail
            span = (last["end"] - first["start"]) / len(parts)
            for k, w in enumerate(parts):
                t = dict(first)
                t["w"] = w
                t["start"] = first["start"] + k * span
                t["end"] = first["start"] + (k + 1) * span
                t["glue"] = k < len(parts) - 1  # jangan dipenggal di antara kata hasil koreksi
                out.append(t)
        i += n
    return out


def build_subs(words: list[dict], fix: dict[str, str], merge: dict[str, str], phrases: list[dict] | None = None) -> list[dict]:
    if phrases:
        words = apply_phrases(words, phrases)
    # koreksi kata
    toks = []
    i = 0
    while i < len(words):
        w = dict(words[i])
        text = w["w"].strip()
        # gabung dua kata menjadi satu bila ada di mergeNext (mis. "di" + "jenak?" -> "sejenak?")
        if i + 1 < len(words):
            key = f"{text}|{words[i + 1]['w'].strip()}"
            if key in merge:
                w["w"] = merge[key]
                w["end"] = words[i + 1]["end"]
                toks.append(w)
                i += 2
                continue
        bare = text.rstrip(".,?!")
        tail = text[len(bare):]
        if bare in fix:
            text = fix[bare] + tail
        w["w"] = text
        toks.append(w)
        i += 1

    # potong menjadi frasa yang mengikuti napas dan tata bahasa (GAYA v2 §8: hindari pemenggalan janggal):
    # - selalu potong di tanda baca atau jeda >= 0,5 dtk
    # - potong SEBELUM kata sambung/awal klausa bila frasa sudah >= 2 kata
    # - jangan akhiri frasa dengan kata fungsi (yang, dan, apa, ke, ...) kecuali sudah melewati batas keras
    def bare(x: str) -> str:
        return x.lower().strip(".,?!“”\"")
    break_before = {"tapi", "apakah", "kalau", "sampai", "sebelum", "kemudian", "nah", "bisa", "karena", "sebab",
                    "bahwa", "lalu", "terus", "jadi", "atau", "padahal", "supaya", "agar", "bandingkan"}
    no_end = {"yang", "dan", "apa", "ke", "di", "dari", "dengan", "untuk", "itu", "ini", "tapi", "kalau", "atau",
              "lebih", "mau", "akan", "sih", "deh", "para", "si", "saya", "kita", "mereka", "jumlah",
              "setelah", "bagian", "lihat"}
    phrases: list[list[dict]] = []
    cur: list[dict] = []
    for k, w in enumerate(toks):
        cur.append(w)
        nxt = toks[k + 1] if k + 1 < len(toks) else None
        gap = (nxt["start"] - w["end"]) if nxt else 99
        hard = w["w"][-1] in ".,?!" or gap >= 0.5 or nxt is None
        soft_next = nxt is not None and bare(nxt["w"]) in break_before and len(cur) >= 1
        full = len(cur) >= MAX_WORDS
        ends_badly = bare(w["w"]) in no_end or bool(w.get("glue"))
        if hard or (soft_next and not ends_badly) or (full and not ends_badly) or len(cur) >= MAX_WORDS + 2:
            phrases.append(cur)
            cur = []
    if cur:
        phrases.append(cur)

    # gabungkan frasa 1 kata: ke frasa BERIKUTNYA bila sebelumnya sudah akhir kalimat atau katanya pembuka klausa
    # (mis. "Nah,"), selain itu ke frasa sebelumnya (maks MAX_WORDS + 1 kata).
    merged: list[list[dict]] = []
    carry: list[dict] = []
    for p in phrases:
        p = carry + p
        carry = []
        if len(p) == 1:
            prev_ends = bool(merged) and merged[-1][-1]["w"][-1:] in ".?!"
            opener = bare(p[0]["w"]) in break_before
            can_prev = bool(merged) and len(merged[-1]) + 1 <= MAX_WORDS + 1 and p[0]["start"] - merged[-1][-1]["end"] < 0.6
            if (prev_ends or opener or not can_prev) and p is not phrases[-1]:
                carry = p
                continue
            if can_prev:
                merged[-1].extend(p)
                continue
        merged.append(p)
    if carry:
        merged.append(carry)

    subs = []
    for idx, p in enumerate(merged):
        start = max(0.0, p[0]["start"] - 0.05)
        nxt = merged[idx + 1][0]["start"] if idx + 1 < len(merged) else p[-1]["end"] + 0.4
        end = min(p[-1]["end"] + 0.25, nxt - 0.02)
        if end <= start:
            end = p[-1]["end"] + 0.1
        subs.append({"startSec": round(start, 3), "endSec": round(end, 3),
                     "words": [{"w": w["w"], "start": round(w["start"], 3), "end": round(w["end"], 3)} for w in p]})
    return subs


MAX_WORDS = 4  # GAYA v1: 2-4 kata; GAYA v2 editorial: hingga 6 (pakai --max-words 5)


def main() -> None:
    global MAX_WORDS
    if "--max-words" in sys.argv:
        i = sys.argv.index("--max-words")
        MAX_WORDS = int(sys.argv[i + 1])
        del sys.argv[i:i + 2]
    tr = json.load(open(sys.argv[1], encoding="utf-8"))
    cues = json.load(open(sys.argv[2], encoding="utf-8"))
    # Gaya kata kunci bergilir tiap 10 detik supaya motion berganti: pill, underline, tab, stack, icon, marker
    styles = ["pill", "underline", "tab", "stack", "icon", "marker"]
    keywords = []
    for k in cues.get("keywords", []):
        k = dict(k)
        k.setdefault("style", styles[int(k["startSec"] // 10) % len(styles)])
        keywords.append(k)
    out = {
        "hook": cues.get("hook"),
        "keywords": keywords,
        "cards": cues.get("cards", []),
        "subs": build_subs(tr["words"], cues.get("fixWords", {}), cues.get("mergeNext", {}), cues.get("fixPhrases", [])),
    }
    # elemen tambahan gaya editorial (GAYA v2) diteruskan apa adanya
    for key in ("quotes", "lowerThirds", "takeaways", "illustrations", "transitions", "assets", "subStyle"):
        if key in cues:
            out[key] = cues[key]
    json.dump(out, open(sys.argv[3], "w", encoding="utf-8"), ensure_ascii=False)
    print(f"{len(out['subs'])} frasa subtitle, {len(out['keywords'])} kata kunci, {len(out['cards'])} kartu")


if __name__ == "__main__":
    main()

