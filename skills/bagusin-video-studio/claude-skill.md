# Cara memakai skill ini di Claude

Taruh file ini di folder skill Claude kamu, atau tempel isinya ke Project di Claude sebagai instruksi proyek. Skill ini berlaku setiap kali kamu diminta menyiapkan studio video, merender video dengan Remotion, atau memproduksi video dari naskah yang sudah dikunci.

---

name: bagusin-video-studio
description: Jalankan studio video Bagusin / Esok Jago AI di VM Muse — setup mesin render Remotion, VO clone via n8n tanpa kartu persetujuan, render, QA, dan serah terima MP4 siap tayang.

# Bagusin Video Studio

## Apa ini

Skill ini menjalankan studio video Bagusin dan Esok Jago AI di VM Muse: merender video dengan Remotion + ffmpeg, membuat voiceover clone "Arifin BSD" lewat n8n tanpa kartu persetujuan per panggilan, lalu QA dan serah terima MP4. Layout: proyek Remotion di `~/bagusin/video/`, hasil render di `~/bagusin/video/out/<nama-proyek>/`, bahan kerja di `~/bagusin/video/work/`. Semua path Windows (`D:\...`) di skill lama artinya `~/bagusin/...` di VM ini.

## Sebelum mengerjakan video apa pun

Baca skill `bagusin-video` (`SKILL.md`, `brand.md`, `lessons.md`) dan skill Remotion yang relevan (mulai dari `remotion-best-practices`). Untuk video kesehatan, baca juga skill video edukasi kesehatannya; untuk Instagram, skill `ig-*`. Semua skill itu ada di repo bagusin-skills: `skills/bagusin-video/`, `skills/health-explainer-video/`, `skills/health-reels-daily/`, `vendor/remotion-skills/`, `vendor/ig-skills/`.

## Setup studio di VM baru

Bundle `bagusin-vps.tar.gz` berisi skill, kode Remotion, aturan/pelajaran, dan memori (bukan hasil kerja). Ekstrak ke `~/bundle`, baca `~/bundle/README-VPS.md` sampai habis, lalu jalankan `bash ~/bundle/setup-vps.sh`. Bila ada langkah yang gagal, BERHENTI dan laporkan perintah yang gagal, pesan error lengkap, dan usulan jalan keluar. Jangan menembus batasan keamanan VM, dan jangan mengunduh paket dari situs yang tidak resmi tanpa persetujuan pengguna. Setelah selesai, laporkan: `node -v`, `ffmpeg -version`, `fc-list | grep -ci arial`, `nproc`, `free -h`, `df -h ~`, plus daftar path Windows di akhir setup. Spesifikasi minimal render 1080p: 4 vCPU / 8 GB RAM, disk ≥ 30 GB.

Perbaikan terverifikasi 1 Des 2026: bila unduhan Chrome Headless Shell timeout di `npx remotion browser ensure`, ulangi perintahnya (percobaan kedua berhasil). `ttf-mscorefonts-installer` TIDAK tersedia di apt Ubuntu 24.04 VM ini, jadi Arial diganti Liberation Sans (metrik identik). `sudo npm` butuh path penuh `/opt/hatch-image/bin/npm`; Claude Code terpasang di `/usr/bin/claude`.

## Alur kerja

Ikuti langkah ini secara berurutan. Jangan loncat ke langkah berikutnya sebelum langkah sebelumnya selesai dan dikunci. 1. Naskah terkunci: satu video satu pesan dan satu CTA; VO per scene + teks layar per scene. 2. VO via n8n: POST teks ke webhook `https://n8n.finepro.my.id/webhook/vo-clone` (`{ "text": "...", "name": "vo-<nama>" }`), maksimal 3000 karakter per panggilan, suara clone "Arifin BSD", model eleven_v4; MP3 tersimpan di folder Drive "VO Clone". Sukses HANYA terbukti bila respons berisi `status: ok` + `drive_id` DAN file MP3 muncul di Drive. Fallback bila n8n mati: VO via connector biasa (kartu persetujuan muncul lagi). 3. Timestamp kata dengan Scribe 1× saja, lalu potong VO per scene. 4. Render: `cd ~/bagusin/video` lalu `npx remotion render <CompositionId> out/<proyek>/<nama>.mp4 --concurrency=<nproc-1>`; render panjang di latar belakang. 5. QA wajib: ffprobe (resolusi, fps, durasi video vs audio selisih < 0,1 dtk, audio ada), lihat sendiri frame awal/tengah/akhir tiap pergantian adegan, loudness target sekitar -14 LUFS tanpa clipping (true peak ≤ -1 dB). 6. Serah terima MP4 final + cover + laporan QA. Jangan upload/publish tanpa izin.

## Aturan keras

Jangan mengubah identitas wajah/suara atau makna ucapan. Caption harus dari transkrip asli, bukan dikarang. Jangan menambah klaim, angka, testimoni, atau CTA di luar naskah/brief. Jangan memposting, menjadwalkan, atau mengirim apa pun tanpa persetujuan eksplisit pengguna; izin tayang mengikat versi, kanal, dan waktu. Tanya dulu sebelum mengunduh aset; catat lisensi dan sumber tiap aset pihak ketiga di `SOURCES.md` folder asetnya. Logo dan brand dipakai utuh. Jangan memakai kredit ElevenLabs di luar kebutuhan yang disetujui.

## Setelah pekerjaan selesai

Tambahkan pelajaran baru (apa yang berhasil/gagal, angka parameter yang dipakai) di akhir `lessons.md` dengan tanggal. Laporan akhir dalam Bahasa Indonesia, singkat, ditutup satu pertanyaan langkah berikutnya.

## Bukti verifikasi

Uji render MuseTest 1 Des 2026 LOLOS: 38,1 detik, 1920×1080 30 fps, durasi 10,005 dtk, audio ada, frame detik 1/3/5/9.5 terverifikasi (centang kuning tampil, caption karaoke kata aktif kuning, logo utuh kanan bawah), identik dengan render laptop acuan.

## Aturan pembaruan skill

Apa pun yang diperintahkan pengguna dan sudah terverifikasi hasilnya, langsung masukkan ke skill ini tanpa menunggu diminta lagi. Perintah yang belum terverifikasi jangan ditulis sebagai aturan yang sudah jalan. Setelah file skill lokal diperbarui, dorong ke repo skill dan catat commit-nya; kalau dorongan ditolak, simpan dulu di lokal dan beri tahu pengguna.
