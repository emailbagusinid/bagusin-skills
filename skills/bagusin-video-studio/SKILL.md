---
name: bagusin-video-studio
description: Jalankan studio video Bagusin / Esok Jago AI di VM Muse — setup mesin render Remotion, VO clone via n8n tanpa kartu persetujuan, render, QA, dan serah terima MP4 siap tayang.
---

# Bagusin Video Studio

## Apa ini

Skill ini menjalankan studio video Bagusin dan Esok Jago AI di VM Muse: merender video dengan Remotion + ffmpeg, membuat voiceover clone "Arifin BSD" lewat n8n tanpa kartu persetujuan per panggilan, lalu QA dan serah terima MP4. Semua pekerjaan video — edit, subtitle, VO, dan penjadwalan konten — memakai skill ini.

Skill ini **bukan** skill isi/konten. Naskah, angle, dan klaim diatur skill alur kerjanya masing-masing (misalnya doodle-explainer untuk video kesehatan). Skill ini berisi cara kerja mesin studionya: setup, render, VO, QA, dan aturan yang tidak boleh dilanggar.

## Kapan dipakai

- Pengguna meminta setup studio video di VM baru, uji render, atau produksi video dengan Remotion di VM ini.
- Pengguna meminta video dari naskah/brief yang sudah dikunci.
- Jangan dipakai untuk membangun aplikasi web/prototipe (itu pekerjaan artifact/Canvas), dan jangan dipakai untuk membuat satu konten sosial media tanpa video (pakai skill alur kontennya langsung).

## Layout proyek

- Proyek Remotion: `~/bagusin/video/` (kode, komponen, skill, dan aset bersama).
- Hasil render: `~/bagusin/video/out/<nama-proyek>/`.
- Bahan kerja: `~/bagusin/video/work/`.
- Skill dan aturan studio: `~/bagusin/video/.claude/skills/bagusin-video/` (`SKILL.md`, `brand.md`, `lessons.md`) dan `~/bagusin/video/.claude/skills/remotion-*/`.
- Naskah terkunci video kesehatan: `~/workspace/remotion/doodle-explainer/naskah-*.md`.
- Semua path yang di skill lama berbentuk Windows (`D:\...`) artinya `~/bagusin/...` di VM ini. Perintah PowerShell diganti padanan bash.

## Sumber skill: repo bagusin-skills (satu tempat)

Sejak 4 Des 2026 semua skill studio video ada di repo ini, bukan hanya di bundle tar:

| Skill | Lokasi di repo |
|---|---|
| Editor video, brand, **lessons** | `skills/bagusin-video/` (`SKILL.md`, `brand.md`, `lessons.md`, `references/`, `scripts/`) |
| Video edukasi kesehatan | `skills/health-explainer-video/` |
| Stok reels kesehatan harian | `skills/health-reels-daily/` |
| Remotion (resmi, pihak ketiga) | `vendor/remotion-skills/remotion-*/` |
| Instagram (MIT, pihak ketiga) | `vendor/ig-skills/ig-*/` |

Di VM: clone/pull repo ini (mis. `~/bagusin-skills`), lalu salin ke proyek agar Claude Code memuatnya otomatis:

```bash
cd ~/bagusin-skills && git pull
mkdir -p ~/bagusin/video/.claude/skills ~/bagusin/.claude/skills
rsync -a skills/bagusin-video/ ~/bagusin/video/.claude/skills/bagusin-video/
rsync -a vendor/remotion-skills/ vendor/ig-skills/ ~/bagusin/video/.claude/skills/ --exclude LICENSE --exclude SOURCE.md
rsync -a skills/health-explainer-video skills/health-reels-daily ~/bagusin/.claude/skills/
```

Pelajaran baru: tulis di `lessons.md` salinan proyek, lalu salin balik ke `skills/bagusin-video/lessons.md` di repo dan kirim lewat branch + pull request (jangan push langsung ke `main`).

## Sebelum mengerjakan video apa pun

1. Baca `skills/bagusin-video/SKILL.md`, `brand.md`, dan `lessons.md` (atau salinannya di `~/bagusin/video/.claude/skills/bagusin-video/`).
2. Untuk Remotion, baca skill `remotion-*` yang relevan (mulai dari `remotion-best-practices`).
3. Untuk video edukasi kesehatan: `health-explainer-video`. Untuk stok reels harian: `health-reels-daily`.
4. Untuk Instagram: `ig-*`.

## Setup studio di VM baru

Sumber: bundle `bagusin-vps.tar.gz` (dibuat dari laptop Boss; berisi skill, kode Remotion, aturan/pelajaran, dan memori — bukan hasil kerja `out/`/`work/`).

1. Ekstrak bundle ke `~/bundle`.
2. Baca `~/bundle/README-VPS.md` sampai habis.
3. Jalankan `bash ~/bundle/setup-vps.sh` (bila ada `bagusin-music.tar.gz`: `MUSIC_TGZ=<path-nya> bash ~/bundle/setup-vps.sh`).
4. Bila ada langkah yang gagal (misalnya sudo/apt tidak diizinkan): BERHENTI dan laporkan perintah yang gagal, pesan error lengkap, dan usulan jalan keluar. Jangan mencari cara menembus batasan keamanan VM, dan jangan mengunduh paket dari situs yang tidak resmi tanpa persetujuan Boss.
5. Setelah selesai, laporkan hasil: `node -v`; `ffmpeg -version | head -1`; `fc-list | grep -ci arial`; `nproc`; `free -h`; `df -h ~`; plus daftar path Windows yang ditampilkan di akhir setup.

Setup memasang: Node 22+, ffmpeg, python3 + venv, git, rsync, unzip, fonts-liberation, fonts-noto-color-emoji, ttf-mscorefonts-installer (Arial), libreoffice-impress, poppler-utils, pustaka Chrome headless; menyalin workspace ke `~/bagusin/` dan skill ke `~/.claude/`; `npm ci` di `~/bagusin/video`; `npx remotion browser ensure`; dan Claude Code global bila belum ada. Spesifikasi minimal untuk render 1080p: 4 vCPU / 8 GB RAM (`--concurrency=3`), disk ≥ 30 GB.

## Perbaikan terverifikasi 1 Des 2026

Setup pertama di VM ini gagal sebagian (30 Nov 2026, `SETUP_EXIT=1`). Perbaikan berikut sudah terverifikasi jalan dan wajib dipakai bila menemui gejala yang sama:

- **Unduhan Chrome Headless Shell timeout** (`npx remotion browser ensure` gagal: server tidak mengirim data selama 20 detik): ulangi perintahnya — percobaan kedua berhasil (102,5 MB terunduh). Jaringan VM lambat; timeout ini belum tentu berarti server mati.
- **`ttf-mscorefonts-installer` TIDAK tersedia di apt Ubuntu 24.04 VM ini** (`Candidate: none`, walau dipasang sendirian tanpa LibreOffice). Penyebab pertama adalah dependensi `libreoffice-impress` yang rusak (`libreoffice-core 4:24.2.7 not installable`, konflik `libreoffice-uiconfig-impress`), tapi paket fontnya sendiri memang tidak ada di repo VM ini. Akibatnya Arial belum terpasang; fontconfig mengganti Arial dengan **Liberation Sans** (metrik identik dengan Arial) — render tetap terlihat benar, tapi cek "font Arial" belum lolos penuh. Arial asli butuh file TTF dari laptop Boss atau unduhan dengan persetujuan Boss.
- **`sudo npm` tidak ketemu** (npm ada di `/opt/hatch-image/bin/npm`, di luar `secure_path` sudo). Pakai path penuh: `sudo /opt/hatch-image/bin/npm install -g @anthropic-ai/claude-code` → Claude Code terpasang di `/usr/bin/claude`.
- Daftar 28 path Windows dari setup tersimpan di `~/bundle/windows-paths.txt` (belum dirapikan ke `~/bagusin/`).

## Alur kerja (naskah → VO → render → QA → serah terima)

1. **Naskah terkunci.** Satu video = satu pesan, satu CTA. VO per scene + teks layar per scene ditulis dulu dan dikunci sebelum membangun scene. Perubahan naskah setelah scene jadi = kerja ulang.
2. **VO via n8n** (lihat bagian di bawah).
3. **Timestamp kata dengan Scribe** (`eleven_scribe_v1`) **1× saja via webhook n8n `https://n8n.finepro.my.id/webhook/scribe`** (POST `{"drive_id": "...", "name": "..."}` → JSON words dengan start/end detik; workflow "Scribe — Timestamp Kata", aktif 1 Des 2026, tanpa kartu persetujuan), lalu potong VO per scene. Jangan transcribe dua kali untuk audio yang sama. Transkripsi lokal (faster-whisper) sudah terbukti gagal total — jangan dipakai. Fallback bila n8n mati: Scribe via konektor ElevenLabs (kartu persetujuan muncul lagi).
4. **Render** di Remotion (lihat bagian di bawah).
5. **QA** (lihat bagian di bawah).
6. **Serah terima**: MP4 final + cover + laporan QA. Arva tidak upload/publish.

## VO clone via n8n (tanpa kartu persetujuan)

Workflow n8n "VO Clone — ElevenLabs ke Google Drive" (aktif, terverifikasi jalan 30 Nov 2026): webhook → hitung karakter → ElevenLabs TTS → upload ke Drive → balas webhook.

- Webhook: `https://n8n.finepro.my.id/webhook/vo-clone` (POST `{ "text": "...", "name": "vo-<nama>" }`).
- Suara: clone "Arifin BSD" (voice `HOXjev0nYs4pfsWfhx8p`), model `eleven_v4`, stability 0.5, similarity_boost 0.75. Jangan diubah kecuali Boss ganti suara.
- Batas: maksimal **3000 karakter per panggilan** (tolak bila kosong atau lebih). Satu batch VO video ±60 detik itu sekitar 900–1000 karakter.
- MP3 tersimpan di folder Drive "VO Clone". API key ElevenLabs disimpan di credential Header Auth n8n (header `xi-api-key`, value = secret key berawalan `sk_`) — jangan pernah tempel key di chat atau file.
- **Tanpa kartu persetujuan per panggilan** (n8n memanggil API ElevenLabs langsung, bukan lewat connector Muse). Konsekuensinya: kuota terpakai otomatis tiap workflow jalan. Pengamannya: batas 3000 karakter + workflow hanya jalan saat ada naskah baru.
- **Jebakan: webhook mengembalikan HTTP 200 dengan body kosong walau eksekusi gagal.** Sukses HANYA terbukti bila respons berisi `status: ok` + `drive_id` DAN file MP3 muncul di folder "VO Clone". Bila ElevenLabs balas 400 `invalid_api_key`: nilai yang tersimpan adalah API key ID (pengenal publik), bukan secret key — ganti dengan secret key `sk_` yang benar (bila hilang, rotasi key baru di dashboard ElevenLabs).
- **Fallback bila n8n mati:** VO via connector seperti biasa (kartu persetujuan muncul lagi), dan laporkan ke Boss.

## Render

```bash
cd ~/bagusin/video
npx remotion render <CompositionId> out/<proyek>/<nama>.mp4 --concurrency=$(( $(nproc) > 1 ? $(nproc)-1 : 1 ))
```

- Concurrency = `nproc - 1` (di VM ini nproc 4 → concurrency 3).
- Render panjang jalankan di latar belakang dan kabari Boss saat selesai.
- Bila render sangat lambat / mati di tengah: turunkan `--concurrency`, render per bagian, atau render 720p untuk preview.
- Bila render gagal "Failed to launch browser": `npx remotion browser ensure`, lalu pasang pustaka yang disebut di pesan error.
- Komposisi lama yang error "asset not found" itu normal: hanya kode yang dibawa dari laptop, bahan proyek lama tetap di laptop.
- Ekspor slide PPTX (tidak ada PowerPoint di Linux): `soffice --headless --convert-to pdf` lalu `pdftoppm -png -r 144 -scale-to-x 1920 -scale-to-y 1080`; cek ulang font dan warna terhadap versi PowerPoint. (Catatan: LibreOffice tidak terpasang di VM ini per 1 Des 2026, jadi ekspor PPTX belum bisa sampai dipasang.)

## Checklist QA (wajib sebelum serah terima)

- ffprobe: resolusi, fps, durasi video vs audio (selisih < 0,1 dtk), stream audio ada. Perintah: `ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration -of compact <file>.mp4`.
- Ambil dan LIHAT sendiri frame-nya (awal, tengah, setiap pergantian adegan, akhir): caption tidak menutupi teks penting, tidak terpotong, sinkron dengan suara; teks tidak berantakan.
- Loudness: target sekitar **-14 LUFS** untuk media sosial, tanpa clipping (**true peak ≤ -1 dB**). Ukur di file jadi (bandingkan jendela ber-VO dengan jendela musik-saja untuk bed musik vs VO ±18 dB) — jangan hanya mengandalkan angka volume di kode.
- Jujur dalam laporan: sebutkan bila audio/musik tidak bisa didengar sendiri, dan apa saja yang belum dicek.

## Aturan keras (tidak boleh dilanggar)

1. Jangan mengubah identitas wajah atau suara siapa pun, dan jangan mengubah makna ucapan.
2. Subtitle/caption harus berasal dari audio asli (transkrip), bukan dikarang.
3. Jangan menambah klaim, angka, testimoni, atau ajakan (CTA) yang tidak ada di naskah/brief.
4. Jangan memposting, menjadwalkan, atau mengirim apa pun tanpa persetujuan eksplisit Boss. Izin tayang mengikat versi, kanal, dan waktu.
5. Tanya dulu sebelum mengunduh aset apa pun (stok video, musik, gambar). Setiap aset pihak ketiga dicatat lisensi dan sumbernya di `SOURCES.md` pada folder asetnya.
6. Logo dan brand dipakai utuh (tidak diubah warna/bentuk); bila kontras kurang, beri alas.
7. Jangan memakai kredit ElevenLabs di luar kebutuhan yang Boss setujui.
8. Hasil kerja disimpan di `~/bagusin/video/out/<nama-proyek>/`, bahan kerja di `~/bagusin/video/work/`.

## Setelah setiap pekerjaan selesai

- Tambahkan pelajaran baru (apa yang berhasil/gagal, angka parameter yang dipakai) di akhir `~/bagusin/video/.claude/skills/bagusin-video/lessons.md`, dengan tanggal.
- Laporan akhir dalam Bahasa Indonesia, singkat, dan tutup dengan **satu pertanyaan langkah berikutnya**.

## Bukti verifikasi

- **Uji render MuseTest, 1 Des 2026, LOLOS.** Komposisi uji mandiri (10 detik, 1920×1080, judul + butir bertahap + caption karaoke + logo Esok Jago AI + SFX). Render 38,1 detik, 300/300 frame, keluar 1,2 MB. ffprobe: video 1920×1080 30/1, audio ada, durasi 10,005 dtk. Frame detik 1, 3, 5, 9.5 dicek: 4 butir centang kuning tampil benar, caption tengah-bawah dengan kata aktif kuning (karaoke jalan), logo Esok Jago AI utuh di kanan bawah, dan tampilannya identik dengan render laptop acuan (`muse-test-laptop.mp4`). Loudness -36,05 LUFS / true peak -22,5 dB — wajar karena audio hanya SFX (tanpa VO); target -14 LUFS berlaku untuk video jadi berisi suara.
- Spesifikasi VM saat verifikasi: Node v24.22.1, ffmpeg 8.1.2, nproc 4, RAM 7,7 GB, disk 146 GB kosong. Arial 0 (lihat perbaikan 1 Des 2026 di atas).

## Batas yang diketahui

- Arial belum terpasang (lihat perbaikan 1 Des 2026). Font pengganti: Liberation Sans.
- LibreOffice belum terpasang — ekspor PPTX belum bisa.
- Remotion gratis untuk individu dan tim kecil; perusahaan dengan lebih dari 3 orang perlu lisensi perusahaan (lihat skill `remotion-license`).
- Tidak ada browser bawaan / computer-use di VM. CapCut tetap di laptop.
- Cara Muse menafsirkan instruksi bisa berbeda dari Claude — periksa hasil beberapa pekerjaan pertama dengan teliti.

## Font standar (disetujui Boss 1 Des 2026)

Lima font SIL OFL terpasang di `~/.fonts/` (gratis komersial, sudah terverifikasi tampil lewat render contoh): Quicksand, Nunito, Fredoka, Baloo 2, Comic Neue (Regular/Bold/Italic/BoldItalic).

- **Pasangan standar: Nunito untuk caption/isi teks, Quicksand untuk judul.**
- Pelengkap animasi: Fredoka untuk judul animasi, Baloo 2 untuk penekanan/CTA, Comic Neue untuk gaya komik.
- Pasangan ini menggantikan Poppins yang di `brand.md` masih berstatus draf menunggu persetujuan Brand Owner. Instrument Serif Italic tetap dipakai untuk kata aksen judul kinetik (lihat `brand.md`).
- Arial tetap belum terpasang; bila komposisi meminta Arial, fontconfig mengganti dengan Liberation Sans.

## Aturan pembaruan skill

Apa pun yang diperintahkan Boss dan sudah terverifikasi hasilnya, langsung masukkan ke skill ini tanpa menunggu diminta lagi. Perintah yang belum terverifikasi jangan ditulis sebagai aturan yang sudah jalan.
