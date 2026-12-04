# Skill ig-* (instagram-agent-skill) di sistem ini

Sumber: https://github.com/Jakeschincariol/instagram-agent-skill (MIT, commit d03c56b, diperiksa 13 Nov 2026; lisensi di `ig-skill-LICENSE.txt`). Diunduh ke `D:\CLAUDE\bagusin Claude Video Editor\ig-skill-src\` (salinan bersih, tidak dipakai langsung). Terpasang per proyek: `video/.claude/skills/ig-*`.

## Audit
Skrip Python hanya memakai pustaka bawaan, tanpa jaringan atau eksekusi; menulis hanya ke jalur `--out`. SKILL.md hanya instruksi teks (`ig-reel` dan `voice.md` dibaca penuh; sisanya dipindai kata kunci berisiko, hasil bersih). Tidak diberi token atau akses akun. Skill ini tidak memposting.

## Perintah (jalankan dari folder video, dengan Python venv)
```
.\.venv\Scripts\python.exe -I .claude\skills\ig-reel\hookscore_id.py hooks.txt          # nilai hook (Indonesia)
.\.venv\Scripts\python.exe -I .claude\skills\ig-reel\beats_id.py naskah.txt --target 45 # beat sheet berwaktu (140 wpm)
.\.venv\Scripts\python.exe -I .claude\skills\ig-human\humanize.py draf.txt --lexicon .claude\skills\ig-human\slop-id.json --report
.\.venv\Scripts\python.exe -I .claude\skills\ig-caption\caption.py caption.txt --keywords "kata1,kata2"
```
Versi `_id` dan `slop-id.json` adalah adaptasi lokal (kamus Indonesia); berkas asli tidak diubah. Di PowerShell tulis jalur dengan garis miring terbalik; di heredoc bash hindari backslash di regex (backslash terpotong; pakai `chr(92)`).

## Batas yang terukur (dari penulisnya)
Penilai hook membuang hook lemah (AUC 0,83) tetapi tidak memilih pemenang (AUC 0,56): pakai sebagai penyaring, bukan peramal. Kelipatan performa dihitung terhadap MEDIAN akun sendiri.

## Zona aman Reels
`src/safeZone.ts`: teks tidak di atas y=230, tidak di bawah y=1440, sisi kanan 230 px bebas. Komposisi lama menaruh subtitle di y 1500-1640 (tertutup antarmuka); komposisi baru wajib memakai konstanta ini.

## Data seri
`series/CEO100/voice.md` (salinan di `~/.claude/instagram/voice.md`), `log.md` (satu baris per video), `plan-100.md` (pilar, kuota, ide batch pertama).

## Belum dilakukan
`ig-viral` memerlukan data reel yang dikumpulkan pemilik sendiri (tanpa scraping). `ig-dm`, `ig-reply`, `ig-comment`, `ig-story`, `ig-carousel` terpasang tetapi belum diadaptasi ke bahasa Indonesia.
