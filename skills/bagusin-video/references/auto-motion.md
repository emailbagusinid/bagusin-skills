# Katalog gaya dari "Auto Motion" (analisis 6 Nov 2026)

Sumber: `auto_motion.html` dari pemilik, aplikasi Gemini Canvas buatan ContentScaleUp (berhak cipta). Kita **tidak menyalin kodenya**. Yang diambil hanya taksonomi: apa saja jenis elemen yang dipakai editor profesional. Semuanya ditulis ulang sendiri di Remotion dengan token brand bagusin. Pembeda utama: aplikasi itu memakai AI berbayar (Gemini) dan render di browser; kita lokal, gratis, dan hasilnya identik tiap render.

## Taksonomi yang dipelajari
| Kelompok | Isi di Auto Motion | Status di skill kita |
|---|---|---|
| Animasi teks | pop, naik halus, blur masuk, zoom dari besar, jatuh memantul, mesin ketik, gelombang, huruf acak, glitch, huruf acak + glow, naik dari balik garis, belah atas-bawah, cap hentak, huruf merapat, balik per huruf, stabilo menyapu | Ada: blur+naik (KineticTitle). Prioritas tambah: pop, mesin ketik, cap hentak, stabilo, belah |
| Transisi (32) | pudar, geser, swipe naik, zoom tembus, iris, sapuan miring, balok, blur, glitch, kilat putih, putar, whip streak, light leak, film burn, push, lewat hitam, tirai, shutter, tekan, jatuh, terlalu terang, jarum jam, match, bentuk, lineSweep | Ada: whip zoom-blur (ClipScene). Prioritas tambah: kilat putih, light leak, film burn, sapuan, iris |
| Hook judul | front, **behind** (teks di belakang badan), ghost | Belum. **Dibangun sekarang** (BehindText) |
| Stiker | pop, behind, rain | Belum. Dibangun (StickerPop berbasis SVG/Lucide, tanpa unduhan) |
| Kartu | stat, compare, replace, info, ring, timer, profile | Sebagian (arah/compare). Tambah: stat, ring |
| Daftar | strike (coret), check (centang), number | Ada: list cross/check/question. Tambah: number tracker |
| Media | behind, full, split, card, phone (mockup HP), grid, pip (wajah di lingkaran), hero, closeup | Ada: full. Tambah: split, card, phone, pip |
| Latar | blur, gradient, aurora, hud, studio, paper, color | Ada: BrandBackground. Tambah: aurora, paper |
| Doodle | tanda seru, panah, kilau, lingkaran, garis bawah, mahkota, kurung, coretan, ledakan | Belum. Kandidat DoodleOverlay (SVG animasi) |
| Kamera | angles (multi-kamera), jump-cut, zoom halus, diam | Ada: CameraZoom |
| Grade warna | none, cinematic, warm, cool, moody, vivid, bw, vintage | Ada: film. Tambah grade lain lewat filter CSS |
| Overlay | grain, vignette, progress bar, outline teks | Ada: grain + vignette |
| Audio | SFX otomatis (whoosh, click, type, impact), musik per mood: lofi, corporate, hype, cinematic, tech, happy, dramatic | Belum. Butuh sumber berlisensi; minta izin sebelum mengunduh |

## Paket niche (aturan editing per jenis konten)
Bagian paling berharga: setiap paket = preset gaya + aturan penempatan. Dipetakan ke kebutuhan bagusin:
- **Bisnis & otoritas:** latar agak pudar, kata kunci besar merah/putih, zoom kejut di hook, bukti dan angka muncul sebagai kartu stat; masalah berwarna merah, solusi putih/emas.
- **Tutorial software/AI:** judul besar di belakang badan, panel UI melayang, push-in ke layar saat menyebut fitur.
- **Energi tinggi:** teks meledak di ketukan, stiker dekat kepala, shake/flash di kalimat keras.
- **Investigasi/dokumenter:** sepia + grain, serif klasik, mesin ketik, bab seperti arsip, coretan merah.
- **Edukasi dan lainnya:** aturan serupa per jenis.
Untuk bagusin: buat paket sendiri (`bisnis-umkm`, `edukasi-ruang`, `stiker-casual`) di `references/niche/` bila sudah teruji.

## Pelajaran desain (disimpulkan, bukan dikutip)
1. Pisahkan **gaya** (warna, font, animasi, transisi, grade) dari **aturan penempatan** (kapan hook, kapan kartu). Gaya = token, aturan = pedoman niche.
2. Setiap video punya satu pasangan warna aksen + satu font tampilan; variasi datang dari animasi dan penempatan, bukan palet baru.
3. Hook 1,5 sampai 3 detik pertama selalu spesial (judul di belakang badan, balasan komentar, zoom kejut).
4. Kata kunci diberi perlakuan beda (besar, berwarna, glow) dibanding kata biasa.
5. Transisi dipilih dari himpunan kecil per gaya, bukan acak dari semua.
6. Kegagalan harus aman: jika wajah/siluet gagal terdeteksi, jatuh ke teks di depan dan bukan merusak bingkai.

## Urutan pembangunan
1. Lapisan subjek (matte) + BehindText + SpaceText aman-wajah. **Sedang dibangun.**
2. Stiker kepala, lencana "FACT", daftar centang (gaya @mara_hasan).
3. Animasi teks tambahan (pop, mesin ketik, cap hentak, stabilo) dan transisi (kilat, light leak, film burn).
4. Kartu stat/ring, mockup HP, wajah-di-lingkaran.
5. Doodle SVG, grade tambahan, SFX dan musik berlisensi.

## Pembaruan 7 Nov 2026
Selesai: animasi teks (pop, mesin ketik, cap, stabilo), transisi overlay (kilat, light leak, film burn, sapuan, dip), kartu stat/ring, doodle SVG. Sisa: mockup HP, wajah-di-lingkaran (PIP), grade warna tambahan, SFX dan musik berlisensi.


7 Nov 2026 (lanjutan): mockup HP dan wajah-di-lingkaran (PIP) selesai. Sisa katalog: grade warna tambahan, scene latar (aurora, paper), kartu info/profil, split/grid media.


7 Nov 2026 (lanjutan 2): grade warna (8), latar aurora/kertas, kartu profil selesai. Sisa katalog: kartu info, split/grid media, scene latar penuh lain, doodle tambahan.

