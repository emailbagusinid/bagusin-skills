# Studio Video (aplikasi web lokal)

Antarmuka untuk memakai pipeline Jalur A tanpa mengetik perintah. Berjalan di laptop (127.0.0.1:4173), tanpa dependensi baru: server Node polos + UI React dibundel esbuild + `@remotion/player` + `lucide-react`.

## Menjalankan
- `npm run studio` di folder `video/` (membangun UI lalu menyalakan server), atau `preview_start` nama `studio` (`.claude/launch.json` di folder induk repo).
- Buka http://localhost:4173. Ubah kode UI/server -> `node studio/build.mjs` dan nyalakan ulang server.

## Alur pengguna
1. **Proyek baru** (tombol di atas): tab **Unggah berkas** (seret atau pilih; mp4, mov, m4v, webm, mkv, avi, mts, 3gp; maks 3 GB dan 20 menit) atau tab **Tautan** (Google Drive berkas yang dibagikan "Siapa saja yang memiliki tautan", atau URL https langsung ke berkas video). Tautan wajib dicentang izin unduh. Pilih akun (personal/BAGUSIN) dan musik. Studio lalu: mengunduh -> memeriksa (suara wajib ada, 5 dtk-20 mnt) -> membersihkan suara -> transkrip Whisper medium lokal -> master 1080x1920 30 fps (landscape dipotong tengah, dengan peringatan) -> cues kosong -> arahan, EDL, musik. Berkas mentah di `work/<id>/raw.*`.
   - Ditolak dengan pesan jelas: tautan http, folder Drive, YouTube/TikTok/Instagram/Facebook (butuh alat unduh khusus), alamat jaringan lokal (anti-SSRF), halaman HTML (Drive belum dibagikan), berkas terlalu kecil/besar.
2. **Sutradara** (tab pertama): pilih dari 24 jenis konten, baca arahan produksi, salin naskah kerangka, pakai gaya yang disarankan; bila ada rekaman: analisis ucapan dan intonasi, usulan elemen (Pakai/Pakai semua), peringatan klaim, prompt untuk AI eksternal. Lihat references/sutradara.md.
3. **Gaya**: GAYA v2 Editorial, Hook Kuning, Serif Highlight, GAYA v1 Klasik + akun (palet) + musik dan seberapa pelan di bawah suara. Gaya/warna langsung terlihat di pratinjau.
3. **Teks layar**: formulir judul, nama, kata kunci, kartu langkah, ringkasan, penutup, potongan, punch-in + tab **Transkrip**: klik waktu = putar dari sana; klik kata (Shift+klik untuk beberapa kata) = koreksi teks subtitle; "Ganti di seluruh video"; daftar koreksi aktif. Koreksi disimpan sebagai `cues.fixPhrases` [{from,to}] (cocok tanpa peduli huruf besar/kecil dan tanda baca tepi, tanda baca akhir asli dipertahankan, kata hasil koreksi tidak dipenggal di pergantian baris, `to` kosong = hapus dari subtitle). Suara tidak berubah.
4. **Aset**: pustaka ikon Lucide (2000+, lisensi ISC) dengan pencarian, unggah gambar sendiri (png/jpg/svg/webp <= 8 MB), daftar aset berwaktu, dan **usulan otomatis dari transkrip** (aturan kata kunci: kata kunci, punch-in, ikon berdasarkan kata utuh; tanpa AI berbayar; tidak ada yang dipakai otomatis).
5. **Timeline** (dok bawah): 8 jalur; seret blok untuk menggeser (kartu ikut menggeser langkahnya), tarik tepi untuk durasi, klik penggaris untuk loncat, Delete menghapus blok, zoom. Jeda yang dibuang otomatis tampil bergaris merah di jalur "Dibuang".
6. **Terapkan perubahan**: menyimpan cues dan pengaturan, menjalankan `coach_direction.py` -> `coach_edl.py` -> `coach_bed.py` (cadangan otomatis di `work/<id>/studio-backup/<waktu>/`), lalu memuat ulang pratinjau. Penutup, gaya, dan warna langsung terlihat tanpa menerapkan.
7. **Kelola proyek** (tombol Kelola): cari, buka, ganti nama, duplikat (menyalin berkas proyek + transkrip + audio bersih, tanpa video mentah), arsip (dipindah ke `public/projects/_arsip`, bisa dipulihkan), hapus permanen (hanya dari Arsip, wajib mengetik judul persis; menghapus juga `work/<id>`).
   - **Proyek berstatus FINAL dilindungi**: apply, render, dan ekspor CapCut ditolak server kecuali `?force=1`; UI meminta konfirmasi dan menyarankan Duplikat dulu.
8. **Render**: `remotion render CoachFinal` (jalur RELATIF karena folder induk bernama berspasi) -> `loudnorm2.py` -> 720p ke `out/studio/<id>-<waktu>.mp4`. Tidak mengunggah apa pun.
9. **Ekspor draf CapCut** (di tab Render): memeriksa CapCut tertutup (tasklist), folder draf, dan draf acuan; merender lapisan transparan `motion.mov` dan `subs.mov` (`CoachOverlay`, ProRes 4444, semua tema + aset) dan `cta.mp4`; menyalin draf acuan (`work/capcut-backup/video-071126-20261107-160711`) ke `CapCut Drafts/<nama>`, lalu `capcut_build_edit.py --name <nama>` (jalur kosong dilewati, draft_name/id diisi). Menolak nama yang sudah ada. Hasil lapisan di `out/studio/<id>-capcut/`. Belum pernah dibuka di CapCut untuk verifikasi.

## Tema render (props `theme` + `palette` pada `CoachFinal`)
`editorial` | `coach` | `hook` | `serif`; `palette`: personal (default) | personalViolet | bagusin | kuning. Kode: `src/StudioThemes.tsx` (HookLayers, SerifLayers, ThemedCta, AssetLayer), komponen di `src/components/HookTitle.tsx` dan `SerifHighlight.tsx`. Aset (`cues.assets`) dirender di SEMUA tema.

## Berkas proyek
`public/projects/<id>/{cues,direction,edl,project,master.mp4,voice.wav,bed.wav,assets/}`; `work/<id>/{raw.*,audio/,t/transcript.json}`. `project.json`: `title, status, account, theme, source, transcript, audio, music, musicUnder, silenceDb, minGap, maxWords, warnings`.

## Batas saat ini
- Satu pekerjaan berjalan pada satu waktu (apply, render, atau ingest).
- Usulan otomatis hanya aturan kata kunci sederhana; kualitasnya bergantung pada transkrip. Nama orang/istilah salah dengar perlu dikoreksi lewat tab Transkrip; koreksi tampil setelah "Terapkan perubahan".
- Ilustrasi besar dari pustaka luar (mis. unDraw) belum ada: butuh izin unduh per sumber. Yang tersedia: ikon Lucide, ilustrasi konsep bawaan GAYA v2, dan aset unggahan.
- Ekspor draf CapCut: draf hasilnya belum diverifikasi di CapCut; gerak masuk B-roll dan efek khusus Remotion hanya ada di MP4.
- Landscape dipotong tengah (belum ada penentuan titik fokus wajah).
- Server hanya mendengarkan 127.0.0.1; jangan dibuka ke jaringan tanpa menambah autentikasi.
- Tema hook dan serif sudah dirender penuh (coach3, 1:11, -14,0 LUFS, puncak -1,5 dBFS) dan diperiksa lewat kontak sheet 6 titik; audio belum didengar.

## Ikon 3D (CSS, tanpa unduhan)
- Aset ikon punya `style: "flat" | "3d"` (Studio: tab Aset, kolom "Gaya ikon"). `3d` = ubin tebal berlapis (16 lapisan translateZ) yang miring dan berayun pelan; glif ikon tetap datar di muka depan.
- Diuji dengan still frame coach3 (ikon Clock). Belum diuji sebagai render penuh atau di draf CapCut (draf hanya memuat lapisan overlay hasil render, jadi ikut tampil).
- Ikon 3D sungguhan (model, three.js, paket ilustrasi) tetap butuh izin unduh.

## Sumber aset: stiker dan ikon 3D
- Katalog: `studio/data/asset-sources.json` (Lucide terpasang; Kenney, Quaternius, Noto, LottieFiles belum diunduh; Fluent Emoji 3D terpasang 682 berkas (MIT, 6 kategori, pencarian dan filter di panel); status lisensi dicatat apa adanya, banyak yang belum terkonfirmasi di situs resmi).
- Paket lokal: taruh PNG/WebP/SVG di `public/stickers/<paket>/` (+ `pack.json` {name, license, source}). Muncul di tab Aset (bagian "Stiker dan sumber aset lain"); stiker memakai `bare: true` (tanpa bingkai).
- GIF dan Lottie belum didukung (butuh @remotion/gif, @remotion/lottie + lottie-web: unduhan npm, perlu izin). Model 3D (Quaternius) harus dirender dulu ke PNG.
- Unduh apa pun hanya setelah izin pemilik; baca LICENSE resmi dulu.


## Variasi gaya subtitle (acak per hook dan per beat)
- `cues.subStyle` = `{mode:"off"|"auto", seed, intensity:"tenang"|"seimbang"|"dinamis", hook?, lock?, hookSec?}`; diteruskan apa adanya ke `direction.json` oleh `coach_direction.py`. Tanpa `subStyle` atau `mode:"off"` = satu gaya tema lama (video lama tidak berubah).
- Perencana murni di `src/components/subPlan.ts` (`planSubStyles`): subtitle pertama (4 dtk, `hookSec`) memakai SATU gaya hook; setelah itu gaya berganti per beat (lama minimal 6/3,2/1,8 dtk untuk tenang/seimbang/dinamis), tidak pernah sama berturut-turut, menghindari 1-3 gaya terakhir dan font yang sama dengan sebelumnya. Seed sama + teks sama = hasil sama; "Acak ulang" mengganti seed. `lock` mengunci satu gaya badan.
- Gaya (src/components/SubStyles.tsx): hook = stack (Montserrat tebal-ke-tipis, cahaya), slam (Anton, satu kata), glow (Bebas Neue), serif (Playfair), plate (plat miring); badan = clean (gaya brand), lightbold, karaoke, tag, pop, caps, hand (Caveat). Kata penekanan = kata terpanjang bukan kata sambung (`emphIdx`), BUKAN dari intonasi suara (belum ada analisis prosodi).
- Warna sorot mengikuti palet: mode "plat" (personal) memakai putih/ink; mode warna memakai aksen. Editorial memakai palet personal.
- Font tambahan di `public/fonts/extra/` (Montserrat, Bebas Neue, Anton, Playfair Display, Space Grotesk, Caveat), semua SIL OFL, teks lisensi disertakan; dimuat di `src/subfonts.ts`. Diunduh dari repositori google/fonts atas izin pemilik, 8 Nov 2026.
- Panel: tab Teks layar > "Gaya subtitle" (mode, intensitas, gaya hook, kunci gaya, acak ulang), lalu Terapkan perubahan.
- Batas: layer CoachLayers (tema coach v1) tidak mendukung variasi. Uji: still semua 12 gaya (palet bagusin) dan render penuh coach3.
