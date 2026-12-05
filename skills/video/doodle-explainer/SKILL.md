# Skill: Doodle Explainer

## Apa ini

Skill ini mengubah satu topik (misalnya kesehatan) menjadi video explainer vertikal gaya **buku catatan doodle**: latar kertas krem, garis dan gambar digambar tangan, satu maskot karakter, teks muncul kata per kata dengan highlight, kartu dan diagram yang terisi satu per satu, lalu ditutup ajakan (CTA).

Referensi yang dianalisis: video explainer 83 detik, vertikal 720x1280, 24 fps, H.264 + AAC, 8,2 MB (file referensi: `workspace/user/media_library/video/e8/e878460f0c56716f28881ddd35a8e7c5026eacae04ac1cb94b4898e0bc68037c.mp4`). Isinya tentang sistem baru penjurusan SMA (4 rumpun), ditutup ajakan cek toko buku. Gaya inilah yang dipakai ulang — bukan isinya.

**Status: v1.6, 4 Desember 2026 — TERVERIFIKASI lewat video demo pertama** (`doodle-begadang.mp4`, 67 detik, 1080x1920, 30 fps, VO Rijki — diserahkan ke Boss 29 Nov 2026 ~22.24 WIB). Pipeline Remotion + ElevenLabs di bawah ini sudah terbukti jalan end-to-end. v1.2 menambahkan aturan ilustrasi per objek + maskot baru tiap video (keputusan Boss 1 Des 2026, terverifikasi di video DBD v3). **v1.3 menambahkan style baru Kinetic Typography** (diuji 4 Des 2026, video "Kenapa Musim Hujan Bikin Gampang Sakit?", verdict Boss menunggu — lihat bagian "Style baru: Kinetic Typography"). **v1.4 menambahkan style Hybrid (Kinetic Typography + Doodle)** — retrofit video yang sama, diuji 4 Des 2026, verdict Boss menunggu (lihat bagian "Style Hybrid"). **v1.5 menambahkan style Hybrid Motion** (Kinetic Typography + Doodle + Motion) — retrofit video yang sama, diuji 4 Des 2026, disetujui Boss untuk masuk skill 4 Des 19:48 (lihat bagian "Style Hybrid Motion"). **v1.6 menambahkan style Stickman** — video baru "Whip Pink", diuji 4 Des 2026, v1 perlu revisi, v2 disetujui Boss untuk masuk skill 4 Des 21:37 (lihat bagian "Style Stickman"). Aturan Boss 4 Des 19:36: skill di-update SETELAH Boss menyetujui videonya.

## Kapan dipakai

- Pengguna meminta video gaya doodle / buku catatan / whiteboard, untuk topik apa pun (pertama: kesehatan).
- Satu video, satu topik, satu pesan utama, satu CTA.
- Jangan dipakai untuk video sinematik realistis, Reels b-roll, atau carousel — itu pekerjaan skill lain (Remotion Reels, carousel-feed).

## Sistem visual (dari video referensi — wajib dipertahankan)

### Kanvas dan latar
- Vertikal 9:16. Referensi 720x1280; produksi baru memakai **1080x1920, 30 fps** (lebih tajam untuk platform sekarang; durasi mengikuti naskah, 30–90 detik).
- Latar: kertas krem hangat (sekitar #F5EFE0), dot grid halus, vinyet lembut di tepi, satu garis horizontal tipis sebagai "garis tulis".
- Spiral binding di tepi atas (lingkaran-lingkaran kecil berderet) — ciri khas gaya ini, selalu ada.
- Dekorasi tipis yang sama di semua scene: 2–3 bintang kecil, satu pesawat kertas yang terbang pelan mengikuti garis putus-putus, lingkaran samar di pojok bawah.

### Palet
- Kertas krem #F5EFE0, tinta hitam lembut #2B2B2B, abu-abu garis #8A8A8A.
- Maskot oranye #E8703A (karakter utama).
- Highlight kuning #F5D76E / #FFE9A8 untuk kata kunci.
- Aksen merah #C0392B untuk garis bawah judul dan stempel (misalnya "CEK TOKO").
- Kartu putih #FFFFFF dengan garis tepi hitam tebal (2–3 px) dan sudut sedikit membulat.

### Tipografi
- Judul: serif tebal (gaya buku), huruf besar untuk kata kunci (misalnya "SATU RUMPUN").
- Isi: serif/sans yang mudah dibaca, hitam di atas kertas.
- Label kecil di atas judul (misalnya "pilih 1", "kabar baru"): huruf kecil tebal di atas blok highlight kuning, digarisbawahi merah.
- Kata kunci di dalam kalimat diberi highlight kuning, bukan diganti warna hurufnya.

### Maskot
- Maskot BERGANTI tiap video (aturan Boss, 1 Des 2026): dulu HP oranye tetap; sekarang satu karakter baru per video (contoh: nyamuk di DBD v2/v3) + gaya sepupu doodle berotasi (Sketsa, Sains, Infografis, Simulasi). Maskot tetap dibangun sebagai **SVG berparameter** (ekspresi: senang, kaget, bingung, melambai; pose: berdiri, menunjuk, membawa kaca pembesar, membawa bendera). Jangan menggambar ulang dari nol tiap video.
- Maskot bukan narator yang bicara terus-menerus; ia bereaksi (kaget saat fakta mengejutkan, berpikir saat pertanyaan, melambai saat CTA) dan ukurannya mengecil saat kartu/diagram menjadi fokus.

### Tata gerak (motion grammar)
- **Draw-on:** garis, kotak, dan ikon "digambar" (stroke-dashoffset) seolah tangan sedang menulis — ini nyawa gaya doodle. Kecepatan sedang, tidak terburu-buru.
- **Teks muncul kata per kata** (typewriter), kata kunci terakhir mendapat highlight kuning.
- **Kartu/diagram:** muncul satu per satu (pop kecil + sedikit rotasi), kotak garis putus-putus terisi kontennya, lalu centang hijau muncul.
- **Grafik:** batang tumbuh dari bawah, satu per satu.
- **Transisi antar scene:** potongan keras (hard cut) dengan pergantian isi kertas, kadang pesawat kertas terbang melewati layar sebagai penghubung. Tanpa zoom kamera berlebihan, tanpa goyangan.
- **Tidak ada:** teks AI yang berantakan, logo merek, kemasan produk yang bisa dikenali (kecuali foto produk asli yang memang disuplai pengguna untuk CTA).

## Aturan ritme dan variasi — standar workflow video kesehatan (keputusan Boss, 29 Nov 2026)

Video demo pertama dinilai Boss terlalu sedikit animasinya, monoton, dan jedanya terlalu lama. Aturan berikut adalah standar wajib untuk semua video doodle kesehatan berikutnya — tujuannya satu: penonton tidak berhenti menonton sampai akhir karena penasaran dan informasinya penting.

### Ritme: terus nyambung, tanpa jeda mati
- Jeda sunyi antar-scene maksimal 0,5 detik. (Demo v1 punya jeda 1,1–3,7 detik — terlalu lama.)
- Kalimat VO berikutnya mulai segera setelah kalimat sebelumnya selesai; jeda hanya untuk napas, bukan untuk menunggu.
- Setiap scene ditutup dengan jembatan rasa penasaran ke scene berikut — satu pertanyaan yang belum dijawab atau satu visual yang belum selesai (misalnya kartu ketiga masih kosong saat VO menyebutnya).
- Tidak ada frame diam: dalam 2 detik apa pun, harus ada satu elemen yang bergerak (draw-on, maskot, pesawat kertas, grafik, teks muncul).

### Animasi dan ilustrasi: bervariasi, relevan dengan isi
- Tiap scene memakai perangkat visual yang berbeda, dipilih sesuai isinya — bukan pola kartu yang sama diulang. Contoh di video begadang: S1 teks besar + maskot kaget; S2 bulan sabit + Zzz; S3 tiga kartu dengan ikon perisai/tetesan/perisai retak; S4 jam doodle; S5 garis putus-putus dengan 3 langkah; S6 palang medis; S7 batang perbandingan; S8 stempel merah.
- Ilustrasi harus menggambarkan poin yang sedang disampaikan, bukan hiasan generik. Kalau VO bicara "patroli melemah", visualnya harus menunjukkan perisai retak — bukan sekadar kartu teks.
- **Ilustrasi per objek (aturan Boss, 1 Des 2026):** setiap objek yang disebut narasi harus muncul ilustrasinya, tepat saat kata itu diucapkan — bukan hanya 3 ilustrasi kunci. Timing diambil dari timestamp kata Scribe (sudah ada, nol biaya baru). Contoh DBD v3 (`DoodleDBDV3`, 1 Des 2026): anak lemas, topeng "menipu", pembuluh bocor, tensimeter jarum jatuh + petir "syok", mata "pantau", gedung rumah sakit, perut nyeri / ember muntah / mimisan per baris, sosok lemas + tangan-kaki dingin, HP kirim + anak demam. Komponen: `src/components/HealthIllustrations.tsx` (SVG orisinal gaya sketsa + wrapper `Pop` spring+fade). Pengecualian: objek sensitif ("265 meninggal") sengaja tetap teks, tidak digambar.
- **Ikon kecil gampang terbaca seperti wajah:** dua tanda simetris = mata, lengkung bawah = mulut. Kalau ikon berisi dua tanda + lengkung, ia akan terbaca sebagai wajah. Perut nyeri butuh 2x revisi sampai lolos: satu bintang nyeri besar di tengah + kepala kesakitan terpisah + tangan dari samping. Cek ikon di frame hasil render, jangan percaya bentuk path-nya.
- Maskot selalu hidup: gerak idle (naik-turun halus, berkedip), bereaksi tiap scene (kaget, berpikir, senyum, melambai), dan menunjuk ke elemen yang sedang dibahas.
- Variasikan komposisi antar scene: teks besar penuh layar, kartu, split/banding, grafik, garis perjalanan — jangan dua scene berturut-turut memakai komposisi yang sama.

### Rasa penasaran sampai akhir
- Hook diakhiri pertanyaan terbuka, bukan pernyataan tertutup.
- Satu informasi kunci (angka, aturan, atau langkah) hanya dibuka di scene-nya, tidak dibocorkan di awal.
- Payoff (aturan praktis) tetap di akhir; CTA hanya setelah payoff.

### Musik (bagian dari ritme)
- Musik latar ringan wajib ada dan sudah diunduh sebelum render; musik mengisi jeda antar-scene supaya ritme tidak putus. Bila track tidak berhasil diperoleh, laporkan eksplisit sebelum render — jangan render diam-diam tanpa musik.

## Style baru: Kinetic Typography (diuji 4 Des 2026, verdict Boss menunggu)

Style pertama di luar keluarga doodle, diuji setelah 7 stok video aman (keputusan Boss 4 Des 2026: amankan 7 stok dulu, baru uji style lain; kandidat uji lain: Stickman, Kisah chat, Pixel, Mitos, 3D). **Setiap style baru yang teruji langsung masuk skill ini** (perintah Boss 4 Des 2026).

- **Video uji:** "Kenapa Musim Hujan Bikin Gampang Sakit?" — `out/musim-hujan-kinetic.mp4` (65,8 dtk, 1080×1920, 30 fps, h264 + AAC, 6,9 MB; -14,5 LUFS / TP -1,3 dB; VO 845 karakter suara "Arifin BSD" via n8n, Scribe 130 kata tanpa koreksi). Naskah terkunci: `naskah-musim-hujan.md`. QA: `qa/musim-hujan/QA.md`. Drive "Output Render Video": file ID `1jZ1NBte6ff5ef8PJhynVVsR53QkMRw0X`. Tidak dijadwalkan — video uji, menunggu penilaian Boss.
- **Komposisi:** `MusimHujanKinetic` di `src/CompositionMusimHujanKinetic.tsx`, terdaftar di `src/Root.tsx` (id `MusimHujanKinetic`, 1973 frame). VO per scene di `public/vo-musim-hujan/sN.mp3`; kata per kata di `src/musim-hujan-words.ts` (format sama seperti video doodle). VO frames per scene: S1 184, S2 214, S3 225, S4 151, S5 194, S6 213, S7 229, S8 256; GAP=14; lead-in S1=30 frame, S2–S8=12 frame, ekor S8=95 frame.
- **Prinsip:** teks adalah visual utama — TIDAK ada ilustrasi doodle/maskot dan TIDAK ada caption berjalan. Teks layar minimal (frasa kunci saja). Satu video satu gaya; jangan campur doodle dan kinetic dalam satu video.
- **Teknik reveal (per kata, frame dari Scribe):** mask naik dari baseline (overflow hidden, translateY 112%→0, easeOutExpo, 10 frame) = judul; fade (opacity + naik 26px, 6–8 frame) = baris pendukung; blur-in (blur 12px→0 + opacity, 12 frame) = kata penekanan; char stagger (1 frame/huruf) = kata pendek punchy saja; drop (jatuh dari -150%) dan slide (geser dari kiri -110px) = kata aksi (contoh: "VITAMIN D", "PINDAH"); punch (spring scale 1,4→1) = kata kunci/CTA. Penekanan bobot huruf diganti scale punch + warna — font terpasang bukan variable font, jadi `font-variation-settings` tidak berlaku.
- **Font:** Nunito isi, Quicksand judul, Fredoka CTA S8 (pasangan standar yang sama dengan doodle).
- **Warna (contoh musim hujan):** latar gradasi biru gelap/teal #0B2233→#0E3049→#081826 + 26 rintik hujan miring (opacity 0,05–0,11, jatuh loop) + glow radial atas; teks off-white #F4F1E8; aksen hangat amber #FFB454; aksen dingin #7ED3E0; label coral #FF6B5E / teal #1E7A8C. Palet boleh diganti per topik, tapi tetap satu palet konsisten dalam satu video.
- **Aturan timing:** reveal mulai tepat di frame kata diucapkan; cek di appearFrame+8 (animasi 10–12 frame, jadi di appearFrame persis animasi belum terlihat).
- **Audio:** musik latar volume 0,025 (±18 dB di bawah VO); loudnorm 2 pass bila single-pass linear tidak mencapai target karena gain dibatasi true peak — pass 2 linear=false; selalu ukur ulang TP file final dengan ebur128.
- **Cacat yang diketahui (4 Des 2026, belum diperbaiki):** (1) bagian bawah frame kosong ±40% — teks hanya di setengah atas layar; perbaiki dengan menaikkan blok teks ke tengah vertikal atau menambah elemen bawah (mis. progress bar / label scene); (2) baris yang sedang reveal terlihat geser ke kiri sampai semua kata muncul (kata tak terlihat tetap memakan ruang layout) — perbaiki dengan mengukur lebar baris penuh dulu atau memakai lebar tetap per baris; (3) tanpa caption berjalan, penonton tanpa suara hanya mendapat frasa kunci — pertimbangkan caption kecil bila Boss meminta; (4) durasi 65,8 dtk vs target ±60 dtk (pola GAP + lead-in yang sama seperti doodle).

## Style Hybrid: Kinetic Typography + Doodle (diuji 4 Des 2026, verdict Boss menunggu)

Retrofit video "Kenapa Musim Hujan Bikin Gampang Sakit?" — teks kinetik tetap, ditambah lapis doodle (maskot + ilustrasi draw-on) di bawah. Keputusan Boss 4 Des 2026: hybrid diuji di video ini (bukan video baru).

- **Video uji:** `out/musim-hujan-hybrid.mp4` (65,8 dtk, 1080×1920, 30 fps, 7,4 MB; -14,5 LUFS / TP -1,3 dB; bed musik 19,0 dB di bawah VO). VO + Scribe dipakai ulang dari versi kinetik murni (nol kuota baru); naskah tidak diubah. Versi kinetik murni (`out/musim-hujan-kinetic.mp4`) tetap disimpan sebagai pembanding. QA: `qa/musim-hujan-hybrid/QA.md` (20+ frame dicek, 3 render: v1→v3). Drive "Output Render Video": file ID `15ByoYK-yvN0-VmMLeATp9BmowZ09XonA`. Tidak dijadwalkan — video uji.
- **Komposisi:** `MusimHujanHybrid` di `src/CompositionMusimHujanHybrid.tsx`, terdaftar di `src/Root.tsx`, 1973 frame. Frame VO/GAP/lead-in/tail SAMA PERSIS dengan `MusimHujanKinetic` (VO S1–S8: 184/214/225/151/194/213/229/256, GAP=14, lead-in S1=30, lain=12, tail S8=95).
- **Dipakai ulang dari kinetik:** semua helper reveal (mask judul, fade baris pendukung, blur-in penekanan, char stagger kata pendek, drop "VITAMIN D", slide "PINDAH", punch kata kunci/CTA), font Nunito/Quicksand/Fredoka, palet hujan biru gelap/teal + amber, timing reveal di frame kata Scribe.
- **Baru:** `src/components/HujanHybridIllustrations.tsx` — `DrawPath` (draw-on), `FadeGroup`, `Pop`, maskot baru **HujanMascot** (karakter payung/jas hujan, ekspresi kaget/senyum/melambai, idle bob, lengan melambai), `VirusBall` (+varian `ice`), `RainDropCross`, `NoseWarm`, `VesselNarrow`, `RoomClosed`, `SunCloud`, `VitaminCapsule`, `MoonIcon`, `PlateIcon`, `HandsIcon`. Palet ilustrasi = goresan TERANG di atas gelap (PAPER #F4F1E8, AMBER #FFB454, ICE #7ED3E0, CORAL #FF6B5E, TEAL #1E7A8C, isi #14425F) — palet kertas doodle gelap tidak terbaca di latar gelap.
- **Aturan layout:** teks kinetik di ATAS (label y150, judul y320, baris isi y~500–990), ilustrasi + maskot di BAWAH (y ~980–1770). Satu fokus per momen: ilustrasi muncul di **frame kata +10** (setelah punch kata mendarat), bukan bersamaan. Maskot S1 kaget fade-in saat lead-in (frame 0–20); S8 melambai pop di lokal 262 (setelah punch terakhir 250); ikon tips pop di kata tipnya +10 (104/135/174).
- **Perbaikan "geser-kiri" (temuan penting):** pengukuran piksel di 5 timestamp membuktikan tepi kiri baris STABIL di x=73 di KEDUA versi (kinetik dan hybrid, identik) — kata tidak pernah bergeser; yang terlihat "rata kiri" saat parsial hanyalah baris yang menempati sisi kiri kotak terpusat yang hampir selebar frame. Jangan "memperbaiki" dengan memusatkan ulang kata terlihat — itu justru menimbulkan lompatan. Bentuk kanonik KLine: block + `textAlign: 'center'` dengan kata `inline-block` (kata tak terlihat opacity 0 tetap memakan lebar inline).
- **Aturan jarak antar blok teks (pelajaran dari 2 cacat tabrakan saat retrofit):** tinggi blok = fontSize × 1,1 × jumlah baris hasil wrap; beri jeda ≥15 px antar blok. KLine yang wrap 2 baris paling rawan — selalu ukur celah antar blok dengan PIL (grup baris terang harus terpisah celah gelap), jangan hanya mengandalkan hitungan top. Top final S4: 320/545/680/890; S5: 320/540/630/750; S6: 320/545/690/780.
- **Aturan draw-on:** durasi draw ilustrasi harus selesai SEBELUM cut scene (contoh RainDropCross: tetes dur 18 frame, garis X di at+10/at+14 dur 8, selesai lokal 238 < cut 240).
- **Loudnorm:** mentah → pass 1 linear (I=-14, TP=-1,5) → bila hanya mencapai ~-15,1, pass 2 linear=false → ~-14,5 LUFS; selalu ukur ulang TP file final dengan ebur128 (`framelog=quiet` supaya output tidak 100 KB+); alimiter (limit 0,79, level=false) hanya bila TP > -1 dB.
- **Jebakan batas scene:** S8 mulai frame 1610 — selalu baca konstanta s1..s8 di komposisi, jangan hitung manual dari VO saja.
- **Cacat yang diketahui (4 Des 2026):** durasi 65,8 dtk vs target ±60 dtk; ilustrasi S7 kecil dan bawah frame masih kosong ±25% di momen itu (lebih baik dari ±40% di kinetik murni).

## Style Hybrid Motion: Kinetic Typography + Doodle + Motion (diuji 4 Des 2026 — disetujui Boss untuk masuk skill, 4 Des 19:48)

Nama resmi: **Hybrid Motion**. Evolusi dari style Hybrid (ilustrasi diam) — perbedaannya: setiap frasa kunci punya visual beat-nya sendiri, gerakan bervariasi dan terus bergerak mengikuti narasi. Ini style yang Boss maksud dengan "motion" (4 Des 2026): animasi dan ilustrasi lebih banyak dan lebih bervariasi sesuai teks yang muncul, agar video lebih interaktif dan tidak membosankan.

- **Video uji:** retrofit "Kenapa Musim Hujan Bikin Gampang Sakit?" — `out/musim-hujan-motion.mp4` (65,8 dtk, 1080×1920, 30 fps, 8,5 MB; -14,4 LUFS / TP -1,1 dB; bed musik 19,6 dB di bawah VO). VO + Scribe dipakai ulang dari versi hybrid/kinetik (nol kuota baru); naskah tidak diubah. Versi kinetik murni dan hybrid tetap disimpan sebagai pembanding. QA: `qa/musim-hujan-motion/QA.md` (20 frame dicek, termasuk cek gerakan per scene). Drive "Output Render Video": file ID `1lpFYXfMLi52rA0QyiE-xJCZZ5ZqL6KO5`. Tidak dijadwalkan — video uji.
- **Komposisi:** `MusimHujanMotion` di `src/CompositionMusimHujanMotion.tsx`, terdaftar di `src/Root.tsx`, 1973 frame. Frame VO/GAP/lead-in/tail SAMA PERSIS dengan hybrid (VO S1–S8: 184/214/225/151/194/213/229/256, GAP=14, lead-in S1=30, lain=12, tail S8=95). Teks kinetik, font, palet, layout, dan bed musik tidak berubah.
- **Komponen baru:** `src/components/HujanMotionIllustrations.tsx` — wrapper gerakan umum + 4 varian ilustrasi bermotion. Dipakai ulang dari hybrid: `HujanMascot`, `VirusBall`, `RainDropCross`, `VitaminCapsule`, `DrawPath`, `FadeGroup`, `Pop`, palet terang-di-atas-gelap.
- **Aturan densitas gerakan (inti resep):** setiap frasa kunci punya visual beat-nya sendiri; satu gerakan UTAMA per momen + gerakan latar (ambient) yang terus jalan; jangan semua elemen bergerak keras bersamaan, tapi jangan ada momen layar diam. Variasikan jenis gerakan antar scene: shiver, pulse/beat, sway, float, slide, morph (squeeze), draw-on, loop naik (steam).
- **Jenis gerakan per scene:**
  - **S1:** maskot MENGGIGIL (`Shiver`: translateX sin 1,3f·3px + sin 2,7f·1,5px) + payung BERGOYANG (`Sway` ±2,5°, 0,1f) + `RainDrops` (9 tetes besar jatuh terus di zona bawah y 1000–1720, kecepatan 9–18 px/frame).
  - **S2:** virus BERDENYUT (`PulseBeat`: idle sin 0,28f·4,5% + hentakan +22% eksponensial tepat di frame kata VIRUS 157) + tetes dicoret digoyang cepat (`Sway` ±2°, 0,9f).
  - **S3:** virus BERDENYUT (hentakan di frame kata BETAH 47) + `FrostSparkle` (4 percik bintang es berkelip, opasitas |sin(0,3f+ph)|).
  - **S4:** `NoseWarmMotion` — gelombang udara hangat BERGESER terus (±10 px, sin 0,3f) + uap naik loop (3 titik, siklus 50 frame) + tetes MELELEH membesar (frame kata 80 → +24) lalu MENETES 46 px (frame +24 → +62).
  - **S5:** `VesselNarrowMotion` — dinding pembuluh MENDEKAT (morph squeeze 0→17 px, frame at+20 → at+95) + sel darah merah MENGALIR loop (3 sel, siklus 150 frame) + sel imun melayang sinus (±46 px, 0,07f).
  - **S6:** `RoomClosedMotion` — 3 orang BERGOYANG fase beda (±5 px, 0,18f) + panel pintu MENGGESER menutup (translateX 130→0, frame closeAt 104 → +22) + titik virus MELOMPAT antar orang saat PINDAH (hopAt 200, lompatan busur 42 px, siklus 46 frame, 3 titik berjeda 8 frame).
  - **S7:** `SunCloudBig` — matahari skala 1,4 (memperbaiki cacat S7 hybrid yang terlalu kecil) + sinar MEREDUP (opasitas 1→0,3 saat awan menutup) + matahari berdenyut 3% + tetes hujan jatuh dari awan setelah menutup (loop 40 frame). Kapsul vitamin `CapsuleBounce`: Pop + Float ±7 px + Sway ±4°.
  - **S8:** ikon tips dengan gerakan BERBEDA — bulan BERAYUN (±7°, 0,09f) + melayang; piring melayang + `SteamRise` (uap naik loop, siklus 55 frame); tangan MENGGOSOK (`Scrub`: rotasi sin 0,55f·±9°) + gelembung naik loop; maskot melayang ±6 px sambil melambai terus.
- **Cara mengecek gerakan hidup (QA):** ekstrak 2 frame berselang ±0,5 dtk di tiap scene, hitung PIL mean abs diff pada crop zona ilustrasi (y 1000–1750) — diff > 1,0 = bergerak jelas; 0,5–1,0 = halus, verifikasi visual (elemen tipis/kecil menekan angka); ambil juga pasangan di tengah event gerakan utama bila event-nya singkat (mis. slide awan S7 di 47,0/47,5 dtk). Selalu lihat frame-nya sendiri — angka diff saja tidak cukup (garis tipis dan titik kecil hampir tidak mengubah mean). Hasil uji 4 Des 2026: S1 2,92; S2 1,83; S3 1,92; S4 0,53 (paling halus); S5 2,63; S6 2,26; S7 2,67 saat slide / 0,73 setelah slide; S8 1,05.
- **Pelajaran render/QA:** (1) panel pintu yang tertangkap di tengah geser bukan cacat — cek frame setelah event selesai (41,4 dtk) sebelum menilai; (2) kata yang tampak sendiri di kiri saat reveal ("jadi" di S5) adalah perilaku reveal yang sudah diketahui — kata tak terlihat tetap memakan lebar layout; (3) `ebur128` dengan `framelog=quiet` supaya output tidak 100 KB+; (4) volumedetect butuh `-v info` (dengan `-v error` hasilnya kosong).
- **Cacat yang diketahui (4 Des 2026):** S4 gerakan paling halus (diff 0,53); S7 bawah frame masih kosong ±25% di momen itu; durasi 65,8 dtk vs target ±60 dtk.

## Style Stickman (diuji 4 Des 2026 — v2 disetujui Boss untuk masuk skill, 4 Des 21:37)

Tokoh garis (stick figure) SVG yang bergerak lincah sebagai bahasa visual utama, dipadukan dengan teks kinetik dan aturan motion Hybrid Motion. Cocok untuk nada peringatan yang tegas tapi tetap ringan ditonton.

- **Video uji:** baru, "Whip Pink" (peringatan N2O) — `out/whip-pink-stickman-v2.mp4` (63,2 dtk, 1080×1920, 30 fps, 5,5 MB; -14,4 LUFS / TP -1,3 dB). VO 760 karakter via n8n, Scribe 114 kata (1 koreksi "Whipped"→"Whip" di word list DAN chunk). Naskah: `naskah-whip-pink.md` (8 scene, satu pesan "jauhi Whip Pink, ini bukan mainan" + satu CTA, disclaimer hanya di layar S8). Peringatan SAJA — tanpa cara memakai/dosis/harga/glorifikasi, tanpa adegan menghirup. Fakta terverifikasi 4 Des 2026: BNN via Tribrata News 27 Jan 2026; dr. Samuel, SpParu; Prof. Zullies Ikawati (UGM) + Labkesmas Pangandaran (Kemenkes); N2O belum masuk UU Narkotika 35/2009 maupun Permenkes 7/2025. v1 (`out/whip-pink-stickman.mp4`, -13,9 LUFS / TP -1,3 dB) tetap disimpan sebagai pembanding — v1 perlu revisi (teks monoton, ilustrasi kurang variatif, area kosong S2/S3/S5). QA: `qa/whip-pink-stickman-v2/QA.md`. Drive "Output Render Video": file ID `1MvDwR6XzIiRuu5XiMpzFTwyXIEUojKLa`. Tidak dijadwalkan — video uji.
- **Komposisi:** `WhipPinkStickman` di `src/CompositionWhipPinkStickman.tsx`, terdaftar di `src/Root.tsx`, 1896 frame. VO frames S1–S8: 191/212/160/167/151/171/360/177; GAP=14; lead-in S1=30, S2–S8=12; tail S8=95. Teks kinetik (KWord/KLine mask/fade/blur/chars/drop/slide/punch) dipakai ulang dari Motion; kata di `src/whip-pink-words.ts` (prefix WHIPPINK), klip VO di `public/vo-whip-pink/s1–s8.mp3`.
- **Komponen:** `src/components/StickmanIllustrations.tsx` — `StickmanFigure` parametrik SVG (viewBox 0 0 220 360; pinggul (110,205), tanah y=335, kepala r=36; sudut anggota dalam derajat dari lurus-bawah, positif = ke depan/+x; anggota jauh lebih tipis + offset -6px; ekspresi netral/kaget/pusing/sedih/senyum/serius; hadap samping = 1 mata, hadap depan = 2 mata; `walkPose`/`runPose`; `WalkingStickman` dengan interpolasi x + bob + siklus jalan). Props: `PinkCanister` (tabung pink label N2O), `CanisterX` (X merah draw-on), `ChefDisguise` (topi koki + krim), `PhoneShop` (HP marketplace tanpa harga), `LungsO2` (O2 terdorong gas pink), `DizzyStars` (bintang orbit), `NerveCable` (kapsul B12 + segmen mielin + retak), `TingleMark` (zigzag), `Wheelchair`, `LawDoc` (UU 35/2009 + stempel BELUM MASUK), `GlobeCheck`, `WarningTriangle`, `ShareArrow`. Referensi gaya (hanya dibaca): deenukhan/stick-figure-shorts + SyedBahjat/claude-stickman-shorts (MIT) — semua SVG dibuat dari nol.
- **Latar:** GELAP (gradasi navy #0B2233→#0E3049→#081826 + 18 titik debu melayang + glow atas) — garis tipis stickman putih paling terbaca di gelap; cocok untuk nada peringatan. Garis tanah tipis y=1685; teks atas (label y150, judul y320, baris y~500–990), panggung bawah (y ~1000–1770).
- **Gerakan per scene:** S1 jalan masuk → berhenti + mundur kaget (Shiver) + tabung pop + X draw-on; S2 HP Float + tabung/topi pop saat "berkedok" + remaja pop saat "remaja"; S3 gas masuk paru saat "mendesak" + tokoh pegang dada; S4 goyang pusing + bintang orbit + JATUH telentang (wrapper `FallDown`: rotasi -90° di titik kaki, 20 frame, saat "kesadaran"); S5 retakan kabel menggambar berurutan saat "merusak"; S6 zigzag kesemutan → ganti ke kursi roda + tokoh duduk (Sequence ganda, ganti lokal 168); S7 dokumen Sway + stempel + segitiga Float + globe pop; S8 dorong tabung (wrapper `SlideAway`, dx 130) + melambai + panah kirim + teman. Ambient selalu jalan: Float/Sway/Shiver + debu + teks kinetik.
- **Variasi treatment teks (pelajaran v2 — kata-kata tetap sama dengan VO, hanya perlakuan yang divariasikan):** 2 mode reveal baru — `zoom` (tumbuh 0,5→1) dan `tilt` (miring -8°→0) — plus label pill varian `outline` (latar transparan). S1: chars/mask/slide/zoom; S2: drop/slide/punch "remaja." PINK + label outline TEAL; S3: punch "MENDESAK" + blur-in "OKSIGEN" ICE; S4: chars "PUSING." + punch "PINGSAN." CORAL + tilt/drop; S5: slide "MERUSAK" + zoom "B12" AMBER 120 px + label outline CORAL; S6: punch "KESEMUTAN" AMBER + drop "LUMPUH" CORAL; S7: "LEGAL" mask + "BUKAN" slide ICE + "AMAN." punch AMBER (judul 2 baris, rapi); S8: font Fredoka, chars "JAWAB" + punch "TIDAK." AMBER + blur-in + label outline TEAL.
- **Aset pihak ketiga (v2):** 9 ikon PNG transparan Icons8 Fluency 240×240, tercatat di `SOURCES.md` (file baru di proyek) dengan URL + lisensi: Icons8 gratis dengan atribusi berupa tautan ke https://icons8.com — bila video dipublikasikan, tautan atribusi ikut di deskripsi/caption. Pixabay TIDAK dipakai (pencarian hanya memunculkan situs PNG pihak ketiga yang lisensinya tidak terverifikasi); Unsplash/Pexels tidak dipakai (foto non-transparan merusak gaya gelap); Lottie tidak dipakai (@remotion/lottie tidak terpasang). Aturan studio: setiap aset pihak ketiga WAJIB dicatat di SOURCES.md sebelum dipakai; jangan pakai aset ber-watermark/logo/lisensi tidak jelas.
- **Gerakan tambahan v2:** Float ikon per scene (muncul di frame kata +10); SteamRise O2 di S3; retakan tanah DrawPath CORAL saat kata "lumpuh" (S6); goyang tokoh S6 diperkuat (amp 2→3). Area kosong v1 terisi: S2 (tas belanja awal), S3 (paru-paru kanan bawah), S5 (pil + otak bawah frame).
- **Cara mengecek gerakan hidup (QA):** ekstrak 2 frame ±0,5 dtk per scene dari file final, PIL mean abs diff crop zona ilustrasi (y 1000–1750): >1,0 jelas, 0,5–1,0 halus (verifikasi visual). Hasil uji v2: S1 0,82; S2 1,00; S3 1,46; S4 1,53; S5 0,91; S6 0,35 (momen tenang) → 3,14 di transisi kursi roda; S7 0,76; S8 1,02; pasangan ke-2: jalan S1 3,72, otak S5 1,27, globe S7 1,35. **Pelajaran metrik:** pasangan frame bisa kebetulan sefase pada gerak sinus (diff ~0 walau objek bergerak) — selalu cek 2 pasangan berbeda; garis tipis memberi diff kecil walau gerakannya nyata.
- **Pelajaran lain:** offset timeline `sN = s(N-1) + S(N-1)_LEN` (panjang scene SEBELUMNYA!) — verifikasi dengan still di awal tiap scene; bedakan sudut lengan/kaki supaya anggota tidak menumpuk; hitung posisi akhir SlideAway terhadap elemen tetangga; ebur128 butuh `peak=true` untuk menampilkan True Peak di build ffmpeg ini; `volumedetect` butuh `-v info`.
- **Cacat yang diketahui (v2, 4 Des 2026):** durasi 63,2 dtk vs target ±60 dtk; S1 tengah frame masih agak kosong; retakan S6 sebagian tertutup roda kursi roda.

## Riset harian topik (cron 07:00 WIB, mulai 30 Nov 2026)

- Setiap pagi 07:00 WIB, Arva meriset topik kesehatan dari sumber gratis (berita, tren sosial TikTok/YouTube Shorts/Instagram Reels Indonesia) dan mengirim 3 rekomendasi ke Boss: #1 untuk diproduksi hari itu, #2–#3 sebagai stok 2 hari berikutnya. Target: minimal 1 video per hari, stok 3 hari ke depan.
- Penilaian potensi viral: momentum tren, relatable, bisa dibagikan (bantah mitos / fakta mengejutkan / cara praktis), cocok digambar doodle, belum jenuh.
- Log topik: ~/workspace/remotion/doodle-explainer/riset-harian/log.md — wajib dicek sebelum merekomendasikan; topik di log tidak boleh diulang.
- Cron: riset-video-kesehatan-harian (harian 07:00 WIB, Asia/Jakarta); tracked item: Riset harian video kesehatan doodle.

## Memilih jenis video (aturan Boss, 29 Nov 2026)

- Sebelum membuat video apa pun, tanyakan dulu ke Boss jenis videonya mau seperti apa. Referensi jenis: 24 gaya dari belajarbuatvideoai.cloud/kuis — daftar lengkap di ~/workspace/remotion/referensi-jenis-video-belajarbuatvideoai.md (Stickman, Pixel, Mitos, Blok 3D, Kota 3D, Iklan, Fisika, Horor, Dongeng, Satelit, Infografis, Astronomi, Kartun, Usaha, Koran, Diorama, Kisah chat, Kamar, Sejarah, Simulasi, Sketsa, Sains, Matematika, Partikel).
- PENGECUALIAN LAMA (direvisi 1 Des 2026): video kesehatan dulu selalu gaya doodle explainer — sekarang maskot baru tiap video + rotasi gaya sepupu doodle (Sketsa, Sains, Infografis, Simulasi); gaya tetap ditanyakan/ditentukan per video. Detail rotasi: skill jenis-video.
- Batas yang diketahui: kuis hanya menampilkan gambar diam per gaya, bukan contoh video yang bisa diputar; 141 pelajaran di situs itu berbayar (Rp29.000) dan belum dibaca.

## Alur cerita (dari video referensi — pakai sebagai kerangka)

1. **Hook (0–10 dtk):** satu kabar/fakta mengejutkan, satu kalimat besar. Contoh referensi: "kabar baru — Penjurusan SMA bakal berubah!"
2. **Konteks (10–15 dtk):** yang lama vs yang baru, satu kalimat. Contoh: "Bukan lagi IPA, IPS & bahasa."
3. **Sistem (15–35 dtk):** isi utama dalam 3–4 kartu bernomor, satu kartu satu poin, masing-masing dengan ikon sederhana. Contoh: 4 rumpun (Teknologi & Rekayasa, Sains & Kesehatan, Sosial, Humaniora).
4. **Cara memilih / cara kerja (35–48 dtk):** satu aturan praktis yang bisa diingat (angka + syarat). Contoh: "pilih SATU rumpun — 3 mapel wajib + 1–2 mapel pilihan."
5. **Tahapan (48–60 dtk):** 3 tahap berurutan di satu garis perjalanan. Contoh: Kelas 10 semester 1 Eksplorasi → semester 2 Pemantapan → Kelas 11 semester 1 belajar sesuai rumpun.
6. **Pendamping (60–67 dtk):** siapa yang membantu + sesuai apa (minat & potensi; guru BK dan orang tua).
7. **Siap / hasil (67–74 dtk):** apa yang didapat — grafik naik (pemahaman, kemampuan, siap).
8. **CTA (74–akhir):** satu ajakan + bukti visual (foto produk asli bila ada) + stempel ajakan (misalnya "CEK TOKO").

Untuk tema kesehatan, kerangka yang sama dipakai: Hook → Konteks → Sistem/penjelasan (3–4 kartu) → Aturan praktis → Tahapan → Pendamping → Hasil → CTA.

## Angle untuk tema kesehatan (pilih satu per video)

1. **Mitos vs fakta** — "Mitos 8 gelas air sehari" / "Begadang: mitos vs apa yang terjadi di tubuh".
2. **Cara kerja tubuh** — "Kenapa begadang bikin gampang sakit?" (sistem imun, tidur, hormon — dijelaskan dengan 3–4 kartu).
3. **Langkah demi langkah** — "3 tahap tidur yang benar" / "Cara mulai jalan kaki 30 menit".
4. **Tanda peringatan** — "Tanda tubuhmu kurang cairan" (tanda umum, bukan diagnosis).
5. **Kebiasaan harian** — "Satu kebiasaan kecil sebelum tidur".
6. **Perbandingan** — "Air putih vs minuman manis: apa bedanya buat tubuh?"

Aturan angle: satu video satu angle, satu pesan, satu CTA. Jangan mencampur dua angle.

## Langkah kerja

### 1. Naskah dan angle (dikunci dulu)
- Tentukan: topik, angle (dari daftar di atas), satu pesan utama, satu CTA.
- Tulis naskah per scene mengikuti kerangka 8 langkah di atas. Tiap scene: teks di layar (kata per kata) + kalimat voiceover + visual apa yang digambar (kartu/ikon/grafik/maskot).
- Kunci naskah sebelum membangun scene. Perubahan naskah setelah scene jadi = kerja ulang.

### 2. Voiceover (ElevenLabs)
- Bahasa Indonesia, suara stok Indonesia (terbukti: "Rijki - Warm, Calm and Clear", ElevenLabs eleven_v4). Untuk video ini, pakai suara yang sama agar konsisten antar episode, kecuali Boss meminta lain.
- **Suara clone Boss juga bisa dipakai** (terverifikasi v4, 29 Nov 2026): "Arifin BSD" (voice_id `HOXjev0nYs4pfsWfhx8p`, laki-laki muda, aksen Sunda) — generate satu baris pendek dulu sebagai tes; kalau tes berhasil, lanjutkan baris lain dengan suara itu. "Bos Arifin" (`2A5L3PM0qH4uZRplWmDL`, paruh baya) juga ada di workspace yang sama, belum dipakai.
- Generate **per kalimat/scene** (bukan satu file panjang) supaya timing bisa ditempatkan tepat. Ukur durasi asli tiap file dengan ffprobe.
- **Minimalkan kartu persetujuan (aturan Boss, 29 Nov 2026, 23.10 WIB):** tiap panggilan generate memunculkan satu kartu persetujuan karena memakai kuota Boss — tidak ada saklar "setujui selamanya" (dicek: dokumen konektor tidak menyediakan preapproval, daftar izin aktif tidak ada grant ElevenLabs). Karena itu gabungkan beberapa baris berurutan dalam sesedikit mungkin panggilan, lalu potong audio per scene (deteksi jeda/silence) dan ukur tiap potongan dengan ffprobe. Cek status flow sejarang mungkin: tunggu dulu sebelum cek ulang, jangan polling cepat berulang.
- Aturan tetap Boss (29 Nov 2026): selalu setujui seluruh permintaan ke ElevenLabs.
- **Jebakan unduhan VO (terverifikasi v4, 29 Nov 2026):** URL unduhan dari `creative_get_flow_run_status` kadang berisi segmen yang teredaksi sistem (placeholder `[credential:...]` menggantikan ID workspace) — file hasil unduhan dari URL itu gagal (curl exit 3 / HTTP 403). Periksa struktur URL dulu (segmen workspace harus 32 karakter hex, sama seperti URL baris lain yang berhasil); kalau teredaksi, rekonstruksi URL dengan segmen workspace yang benar dari URL baris lain, lalu unduh lagi. Paling aman: unduh SEGERA di perintah yang sama dengan generate/cek status, sebelum URL sempat bermasalah.

### 3. Bangun scene dari komponen (Remotion)
- Proyek: `~/workspace/remotion/doodle-explainer/` (dibuat saat proof build pertama; jangan campur dengan proyek `bagusin-reels` atau `faceless-shorts`).
- Komponen yang dipakai ulang (dibangun sekali, dipakai tiap video):
  - `PaperBackground` (kertas + dot grid + spiral + dekorasi tetap)
  - `Mascot` (SVG HP oranye, props: ekspresi, pose)
  - `DoodleCard` (kartu putih garis tebal + nomor + ikon + teks)
  - `DrawOn` (animasi stroke-dashoffset untuk garis/ikon)
  - `TypewriterText` (teks kata per kata + highlight kuning kata kunci)
  - `BarChart` (batang tumbuh)
  - `StampCTA` (stempel merah + ajakan)
  - `PaperPlane` (pesawat kertas terbang di garis putus-putus)
- Render 1080x1920, 30 fps. Musik latar ringan (Pixabay, lisensi gratis komersial) + efek suara halus bila perlu; narasi jelas di atas musik.

### 4. QA (wajib sebelum serah terima)
- Ekstrak frame (awal, tengah tiap scene, akhir) dan baca langsung: teks tidak terpotong, highlight di kata yang benar, kartu tidak tumpang tindih, maskot tidak menutupi teks, tidak ada teks AI berantakan.
- Cek dengan ffprobe: 1080x1920, 30 fps, durasi sesuai naskah, H.264 + AAC.
- Cek klaim: setiap pernyataan kesehatan harus informasi umum yang benar; bila menyentuh gejala/penyakit, tambahkan teks kecil "Informasi umum, bukan pengganti saran medis." Jangan membuat diagnosis, jangan menjanjikan kesembuhan.

### 5. Serah terima
- Serahkan file MP4 + satu cover still (1080x1920 JPG) + naskah final. Jangan upload atau publish tanpa perintah Boss.

## Yang bisa direalisasikan vs yang tidak

**Bisa (dengan pipeline di atas):**
- Video doodle vertikal 30–90 detik dengan gaya yang sama persis dengan referensi: latar kertas, spiral, maskot, kartu, grafik, teks kata per kata.
- Voiceover Indonesia yang natural (ElevenLabs), musik latar, dan render Remotion yang rapi.
- Setelah komponen jadi, satu video baru sebagian besar hanya ganti naskah + timing — cepat dan konsisten.

**Tidak bisa / jujur:**
- Meniru persis goresan tangan ilustrator referensi — maskot dan doodle dibuat ulang sebagai vektor orisinal dengan gaya yang sama, bukan jiplakan file aslinya.
- Foto produk asli (misalnya sampul buku) tidak bisa dibuat dari nol — file aslinya harus disuplai Boss; kalau tidak ada, CTA memakai teks/stempel saja, bukan foto palsu.
- Gambar AI generatif untuk bagian doodle tidak dipakai — hasilnya cenderung "kelihatan AI" dan merusak konsistensi gaya garis tangan. Bagian visual semuanya SVG/kode.
- Klaim medis spesifik (dosis, diagnosis, "menyembuhkan X") tidak dibuat — hanya informasi kesehatan umum yang benar.

## Resource yang dibutuhkan per video

- **Naskah/angle:** dari Boss, atau dibuatkan dulu lalu dikunci Boss (satu putaran revisi naskah sudah termasuk).
- **Voiceover:** ElevenLabs (sudah terhubung; suara stok Indonesia terbukti; perkiraan ±1.000–2.000 karakter per video 60–90 detik dari kuota gratis 10.000 karakter/bulan).
- **Musik:** Pixabay Content License (gratis komersial) — satu track ringan/ceria, dipakai ulang antar episode bila cocok.
- **Foto produk (opsional, hanya bila CTA menampilkan produk):** file asli dari Boss.
- **Waktu:** proof build pertama (komponen + satu video demo) adalah pekerjaan besar; video berikutnya jauh lebih cepat karena komponen sudah ada.

## Pelajaran dari proof build pertama (29 Nov 2026)

- **BarChart:** garis lantai jangan diposisikan absolute dengan `top` yang dihitung dari perkiraan tinggi judul — letakkan di flow normal di bawah baris label, supaya tidak pernah memotong teks. (Cacat v1: garis memotong label "Begadang"/"Tidur cukup" ~9 px; diperbaiki di `src/components/BarChart.tsx` dan terverifikasi di frame v2.)
- **DrawOn bulan sabit:** pusatkan bentuk di viewBox (sabit dari dua arc condong ke kiri dalam viewBox lebar); cek posisi visual lewat frame, bukan asumsi. (Cacat v1: sabit tampak miring ke kiri; diperbaiki lewat viewBox dan terverifikasi di frame v2.)
- **Musik:** demo pertama dirender tanpa musik latar karena URL CDN Pixabay tidak berhasil diperoleh dengan cepat saat build. Untuk video berikutnya, cari dan unduh track dulu sebelum render — jangan menganggap musik sudah ada. Bila tidak ada track, laporkan eksplisit, jangan diam.
- **DrawOn jangan render sebelum startFrame:** `strokeLinecap="round"` + `strokeDashoffset` penuh meninggalkan satu titik kecil di ujung awal path sebelum garis mulai digambar (di v3: dua titik hijau kecil di kanan S5 sebelum centang langkah 2–3 muncul). Perbaiki dengan `return null` bila `frame < startFrame` di `src/components/DrawOn.tsx`; terverifikasi hilang di frame render ulang v3.

## Pelajaran dari regenerasi v3 (29 Nov 2026, aturan ritme & variasi)

- **Ritme:** rapatkan timeline sampai VO berikutnya mulai ≤0,5 detik setelah VO sebelumnya selesai (di v3: jeda VO-ke-VO 14 frame = 0,47 detik di semua batas scene); musik latar kontinu (volume 0,2) mengisi sisa jeda sehingga `silencedetect` tidak menemukan jeda sunyi antar-scene. Satu-satunya jeda sunyi yang tersisa adalah fade-in musik 0–0,74 detik di awal video, sebelum VO pertama — itu bukan jeda antar-scene.
- **Musik v3:** "Happy - Happy Background" oleh NastelBom, Pixabay Content License (gratis komersial, tanpa atribusi wajib), durasi asli 1:29; dipakai sebagai `public/music-fade.mp3` (dipotong 60 detik, fade-in 1 detik, fade-out 2 detik terakhir). Catatan: URL halaman Pixabay dan URL CDN unduhan tidak tersimpan dari sesi pengunduhan — identitas track diverifikasi ulang lewat durasi file (89,36 detik = 1:29) dan katalog mirror; untuk video berikutnya simpan URL sumber di `ASSETS.md` proyek saat mengunduh.
- **Durasi total v3:** 60,0 detik (v2: 67 detik) dengan naskah dan VO yang sama — penghematan murni dari pemotongan jeda mati, tanpa memotong kata VO.

## Pelajaran dari v4 — naskah dikte Boss + suara clone (29 Nov 2026)

- **Naskah dikte Boss menggantikan naskah lama kata per kata** (file `naskah-vo-boss-2026-11-29.md`): perubahan kunci — target "minimal tujuh jam" (BUKAN "7–8 jam"), hook jadi pernyataan (BUKAN pertanyaan), tidak ada kata "pilek". Teks layar wajib ikut berubah: S4 "7–8 JAM" → "MINIMAL 7 JAM" (dua baris besar), S8 hapus bagian "tidur 7–8 jam".
- **Scene tanpa VO di naskah baru (S7 hasil): JANGAN mengarang VO.** Keputusan v4: scene grafik batang dipertahankan sebentar dengan musik saja (105 frame, ~3,5 detik, tanpa teks VO baru) — teks layar "Tidur cukup → daya tahan tubuh naik" tetap tampil sebagai payoff visual. Catatan: grafik lengkap (kedua batang + "↑ naik!") hanya terlihat ~1,2 detik di akhir scene — kalau Boss merasa terlalu cepat, perpanjang S7 di versi berikutnya.
- **VO v4 (suara "Arifin BSD", eleven_v4):** 9 file di `public/vo-v4/` (jangan timpa `public/vo/` milik v3). Durasi terukur: s1 4,72 dtk, s2 2,88 dtk, s3a 3,68 dtk, s3b 4,32 dtk, s3c 5,12 dtk, s4 3,76 dtk, s5 12,16 dtk, s6 3,44 dtk, s8 4,24 dtk. Total VO 44,32 dtk; video 58,3 dtk (1748 frame). Musik dipakai ulang dari v3 (`public/music-fade.mp3`, volume 0,04 sejak v4.1 — sebelumnya 0,2, terlalu kencang, lihat pelajaran level musik di bawah).
- **Level musik — ukur dulu, jangan tebak (perbaikan v4.1, 29 Nov 2026):** track "Happy - Happy Background" ternyata direkam sangat kencang (mean −10,9 dB, max 0 dB) sementara VO mean ≈ −20 dB; di volume 0,2 musiknya cuma 4,5 dB di bawah VO — Boss komplain backsound mengganggu suara utama. Aturan: ukur mean VO dan mean musik dengan `volumedetect`, lalu pilih volume musik supaya bed-nya ≈18 dB di bawah mean VO. Di v4.1: volume 0,04 → bed terukur di file jadi −40,2 dB (jendela S7 tanpa VO) vs −22,8 dB (jendela S3 ber-VO) = 17,4 dB; puncak musik −27,8 dB vs puncak VO −6,3 dB. Verifikasi di file jadi dengan membandingkan jendela tanpa VO (S7) dengan jendela ber-VO — jangan hanya mengandalkan angka volume di kode.
- **Komposisi baru per revisi naskah:** `DoodleBegadangV4` di `src/CompositionV4.tsx`, didaftarkan di `src/Root.tsx`; komponen v3 (Mascot, DrawOn, BarChart, DoodleCard, TypewriterText, StampCTA, PaperPlane, PaperBackground) dipakai ulang tanpa perubahan. Skrip build + QA: `scripts/build_v4.sh` (render, cover frame 150, ffprobe, frame per scene, silencedetect, volumedetect).
- **Hasil QA v4 (terverifikasi 29 Nov 2026):** 1080×1920, 30 fps, H.264+AAC, 58,283 dtk; peak audio maks −3,6 dB (tidak clipping), rata-rata −21,6 dB; silencedetect: satu-satunya jeda sunyi 0–0,74 dtk di awal (fade-in musik), TIDAK ADA jeda sunyi antar-scene; 11 frame dibaca (cover + 1 per scene + 3 tambahan): semua teks lengkap dan cocok dengan VO baru ("MINIMAL 7 JAM", "membantu melawan infeksi", "Kirim video ini ke temanmu yang suka begadang!"), retakan perisai kartu 3 terlihat, stempel "MULAI MALAM INI" muncul, tidak ada kata "pilek", tidak ada teks terpotong/tumpang tindih. File: `out/doodle-begadang-v4.mp4` (5,3 MB) + `out/doodle-begadang-v4-cover.jpg`. v3 tidak ditimpa.

## Pelajaran dari Fibermaxxing (30 Nov 2026)

- **Coretan (strikethrough) jangan diposisikan dengan `top` persen di dalam div teks yang di-flex-center** — dua kali percobaan (`top: '52%'`, lalu `'36%'`, lalu `top: 44`) semuanya mendarat sebagai garis bawah, bukan menembus teks (diukur piksel: garis di y 1003–1026 sementara glyph teks di y 939–997). Perbaikan yang terbukti: letakkan DrawOn sebagai sibling di level scene dengan `top` piksel absolut (di sini `top: 960, left: 390` untuk teks "50 gram" yang glyph-nya di y 939–997) — garis terukur di y 962–971, tepat menembus tengah teks. Kalau posisi garis meragukan, ukur pikselnya (PIL: cari baris merah vs baris teks), jangan menebak dari angka `top`.
- **Musik full-length vs potongan fade:** `public/music.mp3` (89,36 dtk, track yang sama dengan `music-fade.mp3` 60 dtk) dipakai dengan envelope volume berbasis frame (fade-in 30 frame, fade-out 60 frame terakhir) supaya video 78 dtk tetap bermusik sampai akhir. Volume 0,035 memberi bed 15,2 dB (kurang dari target ≈18 dB) → turunkan ke 0,025 → bed terukur 18,5 dB di file jadi. Aturan tetap: ukur bed di file jadi (jendela VO vs jendela jeda musik-saja), jangan percaya angka volume di kode.

## Penyimpanan skill

- Skill ini disimpan lokal di `~/workspace/custom-skills/doodle-explainer/` (`SKILL.md`, `skill.yaml`) dan di-push ke repo bagusin-skills (`skills/video/doodle-explainer/`); setiap perubahan terverifikasi di-push ulang dari main chat (push dari sesi background ditolak kebijakan runtime).
- Proyek Remotion pendamping: `~/workspace/remotion/doodle-explainer/`.
