# Cara memakai skill ini di Claude

Cara terbaik: salin seluruh folder `skills/bagusin-video/` ke `.claude/skills/bagusin-video/` di proyek (file pendukung seperti `references/`, `scripts/`, `templates/` ikut terpakai). Alternatif: tempel isi di bawah ke Project di Claude sebagai instruksi proyek.

---

---
name: bagusin-video
description: Editor video profesional untuk BAGUSIN dan Coach Arifin (Bustanul Arifin). Pakai untuk SEMUA permintaan video - edit talking head dari rekaman (potong retake/jeda, punch-in, subtitle Indonesia, kata kunci, kartu kerangka, B-roll, musik/SFX, CTA, -14 LUFS), intro/outro, motion graphics, reels/TikTok/Shorts, serta menulis atau menyunting draf CapCut (track baru, pustaka efek/transisi/filter CapCut) di belakang layar. Lokal di laptop tanpa GPU dan tanpa API berbayar (Remotion + ffmpeg + faster-whisper + MediaPipe). Baca lessons.md di awal dan catat pelajaran baru di akhir.
---

# bagusin-video

Editor video dengan standar "editor profesional bayaran 5 juta per video": hasil final MP4 siap unggah **dan** draf CapCut yang isinya sama, dikerjakan di belakang layar.

Semua perintah dijalankan dari root proyek Remotion, walaupun sesi dibuka dari folder lain: `Set-Location`/`cd` ke sana dulu.

- Laptop (Windows, PowerShell): `D:\AI WORKSPACE\bagusin Claude Video Editor\video`
- VM Muse / VPS (Linux, bash): `~/bagusin/video` — perintah PowerShell di bawah diganti padanan bash (`.venv/bin/python`, `/` sebagai pemisah path).

Sumber kebenaran skill ini adalah repo `bagusin-skills` (`skills/bagusin-video/`). Salinan di `.claude/skills/bagusin-video` proyek diperbarui dari repo; pelajaran baru di `lessons.md` dikirim balik ke repo lewat pull request supaya laptop dan Muse memakai pelajaran yang sama.

```powershell
$PY = ".\.venv\Scripts\python"
$S  = ".claude\skills\bagusin-video\scripts"
$E  = ".claude\skills\bagusin-video\vendor\video-editing-skill\scripts"
```

## Baca dulu, setiap sesi

1. [lessons.md](lessons.md): pelajaran dan jebakan dari proyek sebelumnya (wajib, sampai habis).
2. Panduan gaya **akun yang dikerjakan** (satu akun = satu panduan):
   - BAGUSIN: [brand.md](brand.md) (ink/violet/lilac, Poppins + Instrument Serif, komponen `TalkingHead`).
   - Brand lain: [references/brand-kit.md](references/brand-kit.md) (`brands/<id>/` + `public/brands/<id>/`, pemuat `src/brandKit.ts`).
   - Coach Arifin: [references/gaya-coach-arifin.md](references/gaya-coach-arifin.md) (salinan GAYA.md: navy/amber, Plus Jakarta Sans, safe zone, kartu kerangka, larangan efek flashy). Nilai bertanda [VERIFIKASI] dipakai apa adanya dan **disebutkan di akhir jawaban**.
3. [components.md](components.md) untuk komponen yang sudah ada; [references/kreatif.md](references/kreatif.md), [references/audio.md](references/audio.md), [references/indonesia.md](references/indonesia.md), [references/auto-motion.md](references/auto-motion.md) (katalog gaya yang sudah/belum dibangun), [references/gaya-hook-kuning.md](references/gaya-hook-kuning.md) (gaya edukasi: judul 2 baris + kata kuning, latar grid, mockup HP, coret merah, checklist; dipakai bila pemilik minta "gaya Hook Kuning"), [references/sutradara.md](references/sutradara.md) (Sutradara AI: menu terpisah SEBELUM merekam: tema -> pertanyaan -> jenis konten -> 3 hook + naskah (salin-tempel ke Claude/ChatGPT) -> rekam -> Editor; plus arahan 24 jenis konten dan analisis rekaman; data `director/types.json`, mesin `scripts/director_plan.py`), [references/studio-app.md](references/studio-app.md) (Studio Video: UI web lokal, `npm run studio`), [references/cara-instruksi.md](references/cara-instruksi.md) (template instruksi dari pemilik), [references/gaya-serif-highlight.md](references/gaya-serif-highlight.md), [references/ig-skills.md](references/ig-skills.md) (skill ig-* untuk naskah/hook/caption/jadwal Instagram, adaptasi Indonesia, zona aman `src/safeZone.ts`, data seri di `series/CEO100/`) (teks serif kata demi kata + plat highlight, subtitle kecil, coretan tangan, glitch, ikon, mockup; warna/font ikut brand).

## Aturan wajib

1. **Jangan edit makna.** Hanya retake, jeda napas, filler yang dibuang. Teks layar diambil dari ucapan; tidak mengarang angka, testimoni, atau hasil klien (pakai `[DATA: ...]` bila perlu).
2. **Periksa sebelum menyerahkan.** Render still/frame di titik penting (hook, punch-in, B-roll, kartu, CTA), ukur loudness, dan katakan jujur apa yang tidak bisa diperiksa (audio tidak bisa didengar; draf CapCut hanya terbukti bila dibuka).
3. **CapCut:** tutup CapCut sepenuhnya sebelum menulis draf (X di editor hanya kembali ke beranda; tutup berandanya juga). Skrip menolak jalan bila `CapCut.exe` berjalan atau ada `.locked`. Selalu cadangkan draf ke `work/capcut-backup/` (di luar folder CapCut Drafts). Track lama tidak diubah kecuali pengguna meminta edit penuh.
4. **Unduhan dan lisensi:** minta izin sebelum mengunduh apa pun (font, model, musik, stok). Catat sumber dan lisensi di `public/stock/SOURCES.md` atau `public/music/SOURCES.md`.
5. **Kerja di belakang layar.** Computer use di CapCut lambat; pakai hanya bila diminta atau untuk hal yang tidak bisa lewat file (mis. membuat proyek Katalog).
6. **Catat pelajaran.** Setiap koreksi pengguna masuk ke lessons.md sebelum sesi ditutup.

## Jalur A: edit penuh talking head (rekomendasi)

Hasil: `out/<nama>-final.mp4` + draf CapCut identik. Contoh lengkap: proyek `coach` (uji-1), lihat lessons.md bagian "Edit penuh di belakang layar".

1. **Audio jernih + transkrip:** buat `work/<p>/clean.mp4` dengan rantai di [references/audio.md](references/audio.md), lalu
   `& $PY $E\transcribe.py work\<p>\raw.mp4 --out work\<p>\t --engine local --model medium --lang id --terms "Bustanul Arifin, BAGUSIN, ..."`.
   Baca seluruh `transcript.txt`; perbaiki salah dengar lewat `fixWords`/`mergeNext` di cues.
2. **Cues** (`public/projects/<p>/cues.json`, waktu ASLI rekaman): `hook`, `keywords` (+`icon`), `cards` (list/steps/compare), `broll` (klip dari `public/stock`), `cuts` (retake), `punch` (kalimat kunci, maks 1 per 10 dtk), `cta`.
3. **Arahan motion + subtitle:** `& $PY $S\coach_direction.py work\<p>\t\transcript.json public\projects\<p>\cues.json public\projects\<p>\direction.json` (gaya kata kunci bergilir tiap 10 dtk).
4. **Master video:** ffmpeg 1080x1920 30 fps (lanczos, eq ringan, unsharp) + audio clean dengan `alimiter=...:level=false` (puncak <= -1,5 dBFS).
5. **EDL:** `& $PY $S\coach_edl.py <transcript> <cues> public\projects\<p>\edl.json --audio work\<p>\clean.mp4 --silence-db -33 --min-gap 0.6` (cek: tidak boleh ada "PERINGATAN kata terpotong").
6. **Audio:** `& $PY $S\coach_bed.py <master> <edl> public\projects\<p> --music public\music\mixkit-close-up.mp3 --sfx-dir public\sfx --tail 3 --music-under 18`.
7. **Still uji** `npx remotion still CoachFinal out\x.png --frame=N`, lalu **render** `npx remotion render CoachFinal out\<p>-final-nomix.mp4` dan `& $PY $S\loudnorm2.py out\<p>-final-nomix.mp4 out\<p>-final.mp4` (-14 LUFS, -1,5 dBTP). Salinan 720p < 30 MB untuk dikirim.
8. **Draf CapCut identik:** render MOV transparan `npx remotion render CoachOverlay out\<p>\motion.mov --props={directionSrc,layer:"motion"|"subs",only:""} --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png`, kartu CTA `--frames=<awal>-<akhir> --muted`, lalu
   `& $PY $S\capcut_build_edit.py "<folder draf>" "<cadangan asli draf>" work\capcut-backup --edl ... --master ... --motion ... --subs ... --bed ... --cta ... --stock public\stock --audio-template .claude\skills\bagusin-video\templates\capcut_audio_template.json`.

Komposisi saat ini memakai gaya Coach Arifin (`src/coach.ts`, `CoachOverlay`, `CoachFinal`). Untuk BAGUSIN, pakai `TalkingHead` (Jalur C) atau buat varian token brand bila diminta.

## Jalur B: menambah ke draf CapCut yang sudah ada

- **Track overlay/B-roll tanpa mengubah track lama:** `capcut_add_tracks.py` (idempoten; nama track sama diganti).
- **Pustaka aset CapCut** (transisi, filter, efek video, template teks, stiker, animasi): [capcut-library/library.md](capcut-library/library.md). Panen dari draf: `capcut_harvest.py`. Pasang lewat rencana JSON: `capcut_apply_presets.py "<draf>" capcut-library\library.json plan.json work\capcut-backup`.
  - Terbukti tampil: **filter, efek video**; transisi tercatat. **Stiker belum tampil** dan template teks belum diuji; jangan dipakai di video klien sampai diperbaiki.
  - Aset baru: minta pengguna (atau lewat computer use) memasangnya di proyek **Katalog** (`1107 (1)`), tunggu terunduh, tutup CapCut, lalu panen ulang.

## Jalur C: gaya BAGUSIN dengan `TalkingHead`

Alur lama berbasis vendor (`edit_video.py` -> `words_to_captions.py` -> `build_direction.py`) dengan props `look` (`brand`/`film`), `grade`, `subjectSrc` + `facesSrc` (teks di belakang kepala, `track_face.py`), dan direction: `titles` (`anim`: rise/pop/typewriter/stamp/marker, `behind`), `stickers`, `transitions` (flash/leak/burn/wipe/dip), `cards`, `doodles`, `media` (phone/pip, `bg`), `lowerThirds`. Musik/SFX: `synth_sfx.py`, `mix_audio.py --music-lufs -21`. Rincian dan aturan tiap gaya ada di lessons.md dan components.md.

## Jalur D: motion graphics dari nol (intro, outro, kartu, promo)

Buat komposisi di `src/`, daftarkan di `src/Root.tsx` dengan `defaultProps` inline, periksa dengan `npx remotion still <Id> out\cek.png --frame=N` di awal/tengah/akhir. Pakai ulang komponen yang ada (components.md).

## Jika ada yang gagal

- **Transkrip buruk:** `--model large-v3-turbo`, tambah `--terms`; jangan memotong dari transkrip jelek.
- **`--props` di PowerShell:** susun jalur ke variabel dulu (`"--props=$p"`); ekspresi di argumen membuat Remotion merender komposisi bawaan tanpa galat.
- **Loudness/limiter aneh:** lihat lessons.md (alimiter `level=false`, `loudnorm2.py`).
- **Draf CapCut tidak terbuka:** pulihkan dari `work/capcut-backup/`, laporkan pesan galatnya.
- **Tidak yakin:** tanyakan; catat jawabannya di lessons.md.

## Meningkatkan skill ini

Kerjakan, minta review, catat. Pelajaran yang berulang dua kali dinaikkan dari lessons.md menjadi aturan di file ini. File ini adalah indeks: perbarui setiap kali alur atau skrip baru ditambahkan.
