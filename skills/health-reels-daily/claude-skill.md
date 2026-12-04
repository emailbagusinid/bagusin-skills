# Cara memakai skill ini di Claude

Cara terbaik: salin seluruh folder `skills/health-reels-daily/` ke `.claude/skills/health-reels-daily/` di proyek (file pendukung seperti `references/`, `scripts/`, `templates/` ikut terpakai). Alternatif: tempel isi di bawah ke Project di Claude sebagai instruksi proyek.

---

---
name: health-reels-daily
description: Workflow harian stok reels kesehatan - menjaga 3 hari stok video siap tayang, memproduksi yang kurang (naskah, suara Arifin BSD dari ElevenLabs, visual Remotion saja, musik Mixkit), menunggu persetujuan pengguna, lalu menjadwalkan ke akun Repliz bertag "kesehatan" (IG Reels, TikTok, YouTube Shorts, 19:00 WIB). Pakai saat diminta "jalankan workflow harian", "cek stok reels", "setujui epXX", atau oleh tugas terjadwal harian.
---

# Health Reels - Daily Stock Workflow

Pengaturan ada di `content/health-reels/queue.json` (`settings`). Sumber kebenaran: file itu + `backlog.md`.
Default: 1 reel/hari, stok 3 hari, tayang 19:00 WIB (= 12:00 UTC), IG + TikTok + YouTube Shorts, wajib persetujuan pengguna.
Teknik produksi: skill `health-explainer-video` (naskah, timing, Remotion, mix, QA). Jangan diulang di sini.

## Aturan keras
1. **Akun tujuan hanya yang bertag `kesehatan`** di Repliz (`repliz_list_accounts` dengan `tags:["kesehatan"]`, `status:"connected"`).
   Akun lama pengguna (Bustanul Arifin, Bagusin Silver, Melek Emas, dst.) TIDAK BOLEH dipakai. Tidak ada akun bertag = jangan menjadwalkan; hentikan di langkah 5 dan laporkan.
2. **Tidak ada yang dijadwalkan tanpa persetujuan eksplisit pengguna di chat** (`approvalRequired: true`). Tugas terjadwal otomatis hanya memproduksi dan menaruh video di `REVIEW.md`.
3. **Visual 100% Remotion.** ElevenLabs hanya untuk suara (voice Arifin BSD `HOXjev0nYs4pfsWfhx8p`, model `eleven_v3` (BUKAN multilingual_v2: v2 salah mengucapkan e pepet, mis. 'pegal'), `generations_count: 1`, tanpa tag `<break>`, tidak pernah mengulang panggilan untuk "retry").
4. Konten kesehatan: hanya topik risiko rendah/sedang dari backlog, klaim bersumber (verifikasi dengan WebSearch, catat di `content/health-reels/sources.md`), bahasa hati-hati, disclaimer di kartu akhir. Topik risiko tinggi: berhenti dan tanya pengguna.
5. Tandai post sebagai konten AI (`additionalInfo.isAiGenerated: true`) karena suara kloning + visual sintetis.
6. Maksimum 1 reel baru per hari per platform. Jangan menjadwalkan dua video di tanggal yang sama.
7. Anggaran: satu video = sekitar 450-650 kredit ElevenLabs. Jika `creative_generate_speech` gagal, laporkan; jangan ulangi otomatis.

## Aturan tambahan dari pengguna (29 Nov 2026)
- **Efek suara**: ambil dari pustaka gratis terpercaya (Mixkit; lisensi gratis komersial tanpa atribusi), bukan dari ElevenLabs. Pustaka lokal + manifest lisensi: `video/sfx_library/mixkit/manifest.json` (whoosh, pop, klik, nada benar/notifikasi, gelembung, boing, perut keroncongan, impact). Butuh suara baru: cari di `https://mixkit.co/free-sound-effects/<kata>/`, unduh `-preview.mp3` ke `files/`, tambahkan ke manifest. Contoh pemakaian: `video/keroncongan/mix_keroncongan.py` (fungsi `lib(nama, gain, ss, dur)`).
- **Durasi bervariasi**: selain 30-45 dtk, buat format panjang 60-90 dtk yang berbobot tapi tetap asyik (4-6 poin, mitos vs fakta, contoh sehari-hari, ringkasan di akhir, hook tiap 15-20 dtk). Kira-kira 1 dari tiap 2-3 episode berformat panjang. Catat `durationSec` di queue.json.
- **Repliz**: filter `tags` di `repliz_list_accounts` error (HTTP 500); ambil semua akun lalu saring `tags` berisi `kesehatan` sendiri.

- **Pengucapan**: kata dengan e pepet (pegal, pedas, beras, dll.) wajib dicek. Jika ragu, buat sampel 1 kalimat dulu dan minta pengguna mendengar sebelum narasi penuh. Satu narasi 80 dtk = sekitar 1.200 kredit.
- **Teks caption**: whisper kadang menulis en dash sebagai byte cp1252 (0x96). Baca words.json dengan `errors="replace"` dan ganti karakter rusak; jalankan Python dengan `PYTHONIOENCODING=utf-8`.
- **Ganti narasi setelah adegan jadi**: jangan tata ulang adegan; buat `warp.json` (pasangan waktu kata baru->lama) dan petakan `t = warp(useT())`, SFX dipetakan dengan `inv()` (contoh: video/pegal).

## Langkah harian
1. `python .claude/skills/health-reels-daily/scripts/stock_status.py` -> lihat `deficit` dan `next_topics`.
2. Untuk setiap kekurangan (maks 1 produksi baru per run, agar waktu render aman):
   a. Ambil topik berikutnya dari backlog. Riset sumber (WebSearch), tulis naskah Indonesia 38-45 detik: hook kuat, kalimat pendek, 1 kalimat = 1 adegan, penutup + CTA bagikan, tanpa klaim absolut.
   b. Suara: `creative_generate_speech` -> `creative_get_generations` (URL) -> unduh mp3 ke folder baru `video/<slug>/` -> whisper `-l id -ml 1 -sow -oj` -> `timing.json`. Potong ad-lib di luar naskah bila ada.
   c. Visual (GAYA BARU mulai ep04, permintaan pengguna): pakai `style_clean_illustrated.tsx` (latar mint klinis + progress bar + caption plat putih + transisi slide teal). TANPA maskot otak dan tanpa kertas notebook. Setiap adegan dipimpin ilustrasi vektor yang relevan dengan kalimatnya (organ, benda, ikon bergerak: pulse, aliran panah, jam, termometer, dsb.); gambar komponen baru di pustaka bila belum ada. Contoh adegan: `style_clean_demo_scenes.tsx`. Mix & musik: `mix_ep3_cegukan.py` / `mix_with_music_template.py`. Latar dan palet boleh divariasikan per seri, tapi jangan kembali ke maskot.
   d. Render (`remotion render`), QA: ffprobe, loudness, transkrip, contact sheet; ambil cover.
   e. Tambahkan item ke `queue.json` (`status: "rendered"`, mp4, cover, caption, sources) dan baris di `content/health-reels/REVIEW.md` (judul, durasi, klaim utama + sumber, risiko, caption + hashtag).
3. Perbarui status topik di `backlog.md`. Laporkan ringkas: stok, yang baru, yang menunggu persetujuan.

## Setelah pengguna berkata "setujui epXX" (atau "setujui semua")
Untuk setiap item disetujui, urut tanggal, mulai besok (WIB) satu per hari, 19:00 WIB:
1. `repliz_list_accounts` tags `["kesehatan"]`, connected. Pastikan ada akun IG, TikTok, YouTube; yang tidak ada dilewati dan dilaporkan.
2. Unggah: `repliz_init_file` (nama, ukuran byte, `video/mp4`) -> PUT file lokal ke `upload` dengan `curl -X PUT -H 'Content-Type: video/mp4' --data-binary @file '<upload>'` (tanpa header lain) -> `repliz_complete_file` -> simpan `url`. Unggah cover bila perlu untuk thumbnail.
3. `repliz_create_schedule` per akun:
   - Instagram: `type: "video"`, `additionalInfo.isShareToFeed: true`, `isAiGenerated: true`.
   - TikTok: `type: "video"`, `isAiGenerated: true`.
   - YouTube: `type: "video"`, `title` (<=100 karakter, tambahkan #Shorts), `privacy: "public"`, `isMadeForKids: false`, `isAiGenerated: true`.
   - `scheduleAt` = tanggal tayang pukul 12:00:00.000Z (19:00 WIB), `description` = caption + hashtag + baris sumber singkat.
4. Verifikasi dengan `repliz_list_schedules` (status pending) lalu tulis `status: "scheduled"`, `scheduledFor`, id jadwal ke `queue.json`.
5. Jangan menjadwalkan ulang item yang sudah ada jadwalnya; untuk mengubah, tanya pengguna.

## Ringkasan laporan
Tampilkan tabel: tanggal tayang, judul, status (menunggu persetujuan / terjadwal), platform. Sebutkan blokir (akun bertag belum ada, kredit habis, render gagal).
