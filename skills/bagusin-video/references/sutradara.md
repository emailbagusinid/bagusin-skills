# Sutradara AI (arahan konten + analisis rekaman)

Tugas: memberi arahan **bagaimana konten dibuat** untuk 24 jenis konten, lalu (bila rekaman ada) menganalisis ucapan dan intonasi dan mengusulkan elemen layar. Data jenis: `director/types.json` (4 kelompok: A Edukasi & Informasi, B Cerita & Otoritas, C Hiburan & Komunitas, D Pemasaran & Konversi). Mesin: `scripts/director_plan.py`. UI: tab **Sutradara** di Studio.

## Cara memakai di sesi Claude (tanpa Studio)
1. Tanyakan tujuan; pilih jenis dari `director/types.json` (boleh campuran; tentukan jenis utama).
2. Beri **arahan produksi** sebelum merekam: struktur beat + persentase waktu, naskah kerangka (`say`), visual, shot list, rumus hook, ritme, gaya yang disarankan, musik, ajakan, aturan, risiko.
3. Setelah rekaman ada: `python scripts/director_plan.py <transcript.json> director/types.json --type <id> --audio <audio> --cues <cues.json> --out plan.json`, lalu tinjau usulan, perbaiki dengan penilaian sendiri, masukkan ke cues.

## Isi jenis konten (`types.json`)
`id, group, no, name, example, purpose, duration[min,max], beats[{id,label,share,goal,say,visual,onscreen}], hooks[], theme{recommend,why}, pace{cutEverySec,punchPer10s,text,transition}, icons, music, cta[], shots[], rules[], risks[], markers[], evidence`.
`onscreen` menentukan jenis usulan di beat itu (hook, keyword, steps, takeaway, lowerThird, asset). `evidence: true` = jenis yang membawa klaim/bukti (testimoni, studi kasus, ulasan, promo, demo, perbandingan, mitos, FAQ, dll.) sehingga Sutradara menandai klaim angka dan kata jaminan.

## Cara kerja mesin (aturan, bukan model AI)
- **Intonasi** dari angka: energi RMS per kata, nada (autokorelasi), durasi per huruf, jeda sebelum kata -> skor penekanan (z-score berbobot). Per kalimat: jenis `plain | emphasis | question | reveal | calm` (tanda tanya/kata tanya/nada naik > 5 semiton = pertanyaan; jeda >= 0,8 dtk + tenaga = reveal; tenaga tinggi = penekanan; rendah = tenang). Perkenalan diri dikecualikan dari hook/punch/kata kunci.
- **Beat**: kalimat dipetakan ke struktur jenis berdasarkan proporsi waktu bicara.
- **Usulan** (semua teks dikutip dari ucapan, tiap usulan membawa `why`): hook, kata kunci + `treatment`, kartu langkah (kalimat bermarka urutan), ringkasan, lower third (akun personal), ikon bervariasi (kamus konsep -> ikon Lucide, tiap ikon sekali, `motion` pop/float/slide/wiggle bergilir), transisi di batas beat (dip/leak/push tidak berulang berturut-turut), punch-in (>= 10 dtk antar punch, jumlah mengikuti jenis).
- **Peringatan**: klaim angka (persen/juta/Rp/..., durasi), kata jaminan/superlatif, keterbukaan hubungan komersial (review, bandingan, demo, promo), izin tayang (testimoni, wawancara, podcast), ajakan hilang, durasi di luar rentang, beat tanpa ucapan, kepadatan elemen > 4,5 per 10 dtk.
- Hasil disimpan di `public/projects/<id>/director.json`; jenis, tujuan, platform di `project.json`.

## Perlakuan teks menurut intonasi (render)
`keywords[].treatment` dirender pada tema **hook** dan **serif**: plain (kata terakhir bersorot), emphasis (lebih besar, 2 kata bersorot, pop), question (seluruh baris ber-plat), reveal (muncul lambat setelah jeda), calm (hanya pudar, lebih kecil). Tema editorial belum membedakan perlakuan. `assets[].motion`: pop, float, slide, wiggle.

## Memperkaya dengan Claude/ChatGPT (opsional)
Studio: **Salin prompt** (struktur + aturan + transkrip beserta jenis intonasi + skema JSON) -> tempel ke AI pilihan -> **Muat sebagai usulan**. Server membersihkan hasil: waktu dibatasi, teks dipotong, treatment/motion/transisi divalidasi, nama ikon harus berbentuk NamaIkon. Transkrip dikirim ke layanan yang Anda pilih sendiri; jangan kirim bila berisi data rahasia.

## Hasil uji render (8 Nov 2026)
Video penuh tema Hook Kuning dengan perlakuan emphasis/reveal/calm dan ikon pop/float/slide dirender lewat Studio; bingkai diperiksa; tiga cacat ditemukan dan diperbaiki (lihat lessons.md), perbaikan diverifikasi lewat still, belum dirender ulang penuh.

## Batas
- Intonasi diukur lewat angka, tidak didengar; perlakuan teks pedoman saja.
- Pemetaan beat berdasarkan proporsi waktu: kasar bila rekaman tidak mengikuti struktur jenis.
- Usulan teks dari kalimat utuh; belum meringkas atau menulis ulang (itu tugas AI eksternal bila dipakai).
- Proyek FINAL: analisis ditolak server tanpa konfirmasi (duplikat dulu).
- Jenis campuran (mis. storytelling + promo) belum didukung dalam satu analisis; jalankan jenis utama lalu sunting manual.

## ALUR UTAMA (diputuskan pemilik, 8 Nov 2026): Sutradara AI = menu terpisah SEBELUM merekam
1. **Tema dan ide** ditentukan pengguna: tema*, ide/sudut pandang, audiens, tujuan, platform, durasi, **gaya penyampaian** (storytelling, naratif, deskriptif, langkah demi langkah, santai, tegas, tanya-jawab, analitis, atau gaya bebas), nada, pengalaman/bukti nyata, hal yang dihindari.
2. **Pertanyaan dan jenis**: Studio menyarankan 3 jenis konten dari 24 (skor lokal dari tema, tujuan, gaya, durasi); pengguna memilih. Opsional: prompt pertanyaan lanjutan -> AI -> tempel -> pengguna menjawab.
3. **Rekomendasi (mesin B, salin-tempel)**: Studio menyusun prompt lengkap (permintaan, struktur jenis, aturan keras: tanpa karangan fakta, penanda `[ISI: ...]`, tanpa kata jaminan) -> pengguna menempelkannya ke Claude/ChatGPT -> menempel jawaban JSON -> Studio membersihkan dan membatasi (3 hook, <= 14 bagian, teks dipotong, jenis divalidasi).
4. **Hook dan naskah**: pilih 1 dari 3 hook (bisa disunting), naskah utama per bagian (ucapan, visual, teks layar, detik) yang bisa disunting; Studio menghitung kata dan perkiraan durasi (2,5 kata/dtk), menandai penanda [ISI] yang belum diisi, angka, kata jaminan, dan daftar klaim yang harus diverifikasi.
5. **Rekam dan editor**: pengguna merekam; "Unggah rekaman ke Editor" membuat proyek yang TERHUBUNG ke rencana (project.json: briefId, contentType, goal, platform; brief.projectId). Di Editor, tab **Cek rekaman** menampilkan naskah sebagai acuan dan menganalisis rekaman terhadap jenis yang sama.

Data: `studio/data/briefs/<id>.json` (lokal; hapus = pindah ke `_hapus`, wajib mengetik judul). API: `/api/briefs` (POST/GET), `/api/briefs/:id` (GET/PUT/DELETE), `/api/briefs/:id/prompt?kind=questions|recommend`, `/api/briefs/:id/import {kind,json}`, `/api/director/styles`. Kode: `studio/server.mjs` (bagian Sutradara AI: rencana konten), `studio/app/SutradaraStudio.tsx`.
Pemakaian di sesi Claude tanpa Studio: ikuti 5 langkah yang sama; Claude menulis hook dan naskah langsung dengan aturan keras di atas.
Batas: kualitas naskah ditentukan AI yang dipakai pengguna; Studio tidak menulis naskah sendiri. Pemeriksaan klaim hanya pola kata/angka.
