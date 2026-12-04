# Cara memakai skill ini di Claude

Cara terbaik: salin seluruh folder `skills/health-explainer-video/` ke `.claude/skills/health-explainer-video/` di proyek (file pendukung seperti `references/`, `scripts/`, `templates/` ikut terpakai). Alternatif: tempel isi di bawah ke Project di Claude sebagai instruksi proyek.

---

---
name: health-explainer-video
description: Buat video pendek vertikal (Shorts/Reels/TikTok, 9:16) bertema kesehatan atau sains populer dari sebuah brief - skrip, narasi, caption sinkron, adegan animasi Remotion, SFX, render MP4 + cover. Dua gaya - "notebook doodle" (seperti video referensi) dan "cinematic cutaway" (seperti seri popcorn/soda/pizza). Pakai saat user minta video edukasi/explainer, episode Shorts, atau menyebut video referensi bergaya doodle.
---

# Health / Science Explainer Video

Pipeline yang sudah terbukti di proyek ini (3 episode 30 dtk dirender dari brief). Semua lokal, tanpa unggah.

## 0. Aturan konten kesehatan (wajib, sebelum menulis skrip)
- Saya bukan tenaga medis. Tulis klaim hanya yang konsensus dan bisa dirujuk ke sumber umum
  (WHO, Kemenkes RI, CDC, NHS, jurnal/ulasan). Catat sumber per klaim di `sources.md`.
- Jangan mendiagnosis, menjanjikan kesembuhan, memberi dosis obat, atau menyuruh berhenti obat.
- Pakai bahasa hati-hati: "dapat", "umumnya", "pada sebagian orang". Tambahkan disclaimer singkat
  di slide/akhir: "Informasi umum, bukan pengganti saran dokter."
- Topik berisiko tinggi (obat, kehamilan, anak, kesehatan jiwa, diet ekstrem): minta user memverifikasi
  dengan tenaga kesehatan sebelum publikasi dan tandai di laporan akhir.
- Tidak memakai logo, kemasan merek, wajah orang nyata, atau klip/musik pihak ketiga.

## 1. Brief -> rencana (tanyakan jika tidak ada)
Minta: topik + fakta kunci, durasi (default 30 dtk), bahasa, gaya (doodle / cutaway), timeline
per detik (hook 0-3 dtk), aturan akurasi. Jika brief belum ada, JANGAN mengarang topik: tanya user.
Tulis skrip per baris dengan waktu mulai; muat dalam jendela adegan (kecepatan bicara ~2,5 kata/dtk).

## 2. Narasi + timing (scripts/make_vo.py)
- `spec.json` -> `python scripts/make_vo.py spec.json` menghasilkan `audio/<id>.wav` dan `timing.json`
  (waktu per kata dari whisper.cpp pada suara asli).
- Engine suara:
  - `sapi`: suara Windows (di PC ini hanya en-US: Zira/David/Mark). Terdengar robotik. Bahasa Indonesia TIDAK tersedia.
  - `external`: taruh wav sendiri; untuk bahasa Indonesia natural pakai tool TTS terhubung
    (`creative_generate_speech` / `nanogpt_text_to_speech`; memakai kredit user - konfirmasi dulu, jangan ulangi panggilan).
- Whisper: `-l id` untuk Indonesia. Model `ggml-small.bin` ada di `erlangga-video/whisper.cpp`.
- Cek durasi tiap baris < jendela adegannya; kalau kelebihan, naikkan `rate` atau pangkas kalimat.

## 3. Adegan (Remotion, entry terpisah agar tidak mengganggu Root proyek lain)
- Buat folder `video/<seri>/` dengan `index.ts`, `Root.tsx`, satu komponen per episode, salin
  `templates/common.tsx` (Stage, Captions, Tag, Shell, util easing/seeded random).
- `templates/example_cutaway_scene.tsx` = contoh lengkap adegan cutaway (kamera, gauge, label, loop cut).
- Render: `npx remotion render <seri>/index.ts <Id> out/<nama>.mp4 --codec h264 --audio-codec aac --crf 18 --pixel-format yuv420p`
  dari folder `video/`. Cover: ambil frame bersih tanpa caption (ffmpeg -ss) atau `remotion still`.
- Gunakan Write untuk file besar (heredoc bash dengan tanda kutip tunggal bisa gagal).
- Aturan visual: frame 0 sudah bergerak, tanpa kartu intro/logo, tanpa kedip cepat (>3 Hz),
  caption 3-4 kata, di x 60-850 dan tepi bawah <= y 1400 (hindari tombol kanan + overlay bawah),
  label di y >= 230. Elemen baru muncul tepat saat kata terkait diucapkan.

### Gaya A - notebook doodle (referensi: reference/reference-analysis.md)
Contoh jadi: `templates/example_doodle_scene.tsx` (episode "Kenapa kita menguap?", maskot otak orisinil, kartu, stempel, caption stabilo) + `templates/mix_yawn_doodle.py`.
Suara Indonesia yang berhasil: `creative_list_voices` (languages=["id"]) -> `creative_generate_speech` (model eleven_multilingual_v2, voice Mawar 4Yq4ejKhkWeLHtZevhaz, generations_count=1) -> `creative_get_generations` untuk `full_res_url` -> unduh mp3 dengan curl ke folder baru -> whisper `-l id -ml 1 -sow -oj` untuk waktu per kata. Tag <break> tidak menambah jeda yang berarti. `nanogpt_text_to_speech` gagal autentikasi (API key) pada sesi ini.
Caption: ditaruh di bawah garis tanah (top y=1245, font 54, maks 4 kata/baris-chunk) agar tidak menimpa maskot.
Kertas krem bergaris spiral, label topik kiri-atas, subtitle di bawah garis dengan highlight stabilo,
maskot karakter orisinil, kartu sticky-note, stempel/ceklis. 1 ide per layar (3-5 dtk).
Maskot dan ikon digambar sebagai SVG sendiri (JANGAN menjiplak maskot/merek dari referensi).
Font tulisan tangan berlisensi OFL (mis. Patrick Hand, Caveat) - unduh/verifikasi lisensi dulu.

### Gaya C - clean illustrated (default mulai ep04, tanpa maskot)
Latar mint klinis + pola plus, progress bar bab, label pill teal, caption plat putih dengan highlight stabilo, transisi slide teal. Ilustrasi relevan sebagai bintang adegan (paru, diafragma, jantung, otak organ, kuman, perisai, ponsel, jam, termometer, bintang/cap). Template: `templates/style_clean_illustrated.tsx`, contoh: `templates/style_clean_demo_scenes.tsx`. Tambah ilustrasi baru ke pustaka sesuai topik; tiap elemen muncul tepat saat kata terkait diucapkan.

### Gaya B - cinematic cutaway
Latar gelap, rim light hangat, potongan penampang skematik. Hanya boleh disebut "skematik",
bukan 3D asli atau foto makro, kecuali aset benar-benar dihasilkan (generator gambar/video/3D
yang tersedia: nanogpt_image_generate/video_generate/3d_generate; tiap panggilan memakai kredit).

### Seri 2 (lebih intens) - pelajaran dari episode begadang
Contoh: `templates/example_doodle_series2_begadang.tsx`. Prinsip: skrip rapat tanpa tag <break> (hindari ad-lib klon suara),
satu kalimat = satu adegan, transisi "page-turn" 0,24 dtk, punch-zoom tiap kalimat, tiap kata kunci punya animasi sendiri
(patroli sel imun, kubah pelindung, jam 7 jam, ponsel mati, tirai menutup, plane kertas), caption 3 kata pop-in.
Jika klon suara menyisipkan ucapan di luar naskah, potong dengan ffmpeg atrim lalu jalankan ulang whisper untuk waktu kata.
SFX asli: Mixkit (lisensi Mixkit, gratis, tanpa atribusi) - halaman https://mixkit.co/free-sound-effects/<kata>/ memuat URL mp3 di atribut
data-audio-player-preview-url-value. Musik: Mixkit "Sleepy Cat" (lo-fi, id 135) - https://assets.mixkit.co/music/135/135.mp3;
templates/mix_with_music_template.py menaruh musik -26 dBFS dengan ducking di bawah narasi. Epidemic Sound butuh login/langganan pengguna - tidak bisa diunduh otomatis.

## 4. Audio
`templates/mix_template.py`: sintesis SFX orisinil (pop, hiss, whoosh, plink, klik) + bed rendah
+ suara narasi di atas (ducking SFX saat bicara) -> `mix_<ep>.wav` -> loudnorm -14 LUFS ->
`public/<seri>/audio_<ep>.wav`, dipasang dengan `<Audio>` di Shell. Tanpa musik pihak ketiga.

## 5. QA sebelum serah
- ffprobe: 1080x1920 (atau 720x1280), fps, jumlah frame, codec h264+aac.
- Transkrip audio akhir (whisper) cocok dengan skrip; loudness ~ -14..-16 LUFS, peak < -1 dBFS.
- Contact sheet frame (ffmpeg tile) untuk cek frame 0, akurasi penampang, area aman, sinkron.
- Laporkan jujur: apa yang skematik, apa yang belum diperiksa, hak aset yang belum terverifikasi
  (suara TTS, font, ikon). Jangan unggah/publikasi.

## Kemampuan dan batas
Bisa: skrip, narasi (en lokal; id via TTS terhubung), caption sinkron, animasi SVG/Remotion,
SFX orisinil, render MP4 + cover, batch beberapa episode, ganti gaya.
Belum/terbatas: foto makro nyata dan 3D fotorealistis (butuh generator berbayar), suara Indonesia
natural tanpa layanan TTS, klaim medis tanpa verifikasi profesional, unggah otomatis.
