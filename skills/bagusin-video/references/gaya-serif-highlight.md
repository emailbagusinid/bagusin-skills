# Gaya "Serif Highlight" (referensi: reel tips editing, YouTube Shorts, 43 dtk, 360x640)

Dipelajari 7 Nov 2026 dari tautan yang dikirim pemilik. Yang ditiru hanya **teknik dan struktur**, bukan akun, wajah, poster, atau materi kreatornya. Warna dan font WAJIB mengikuti brand guideline lewat tema `hookThemes` (HookTitle.tsx). Kuning/oranye di video referensi hanya warna kreatornya.

## Ciri utama
1. **Teks serif tebal di atas kepala** (huruf berkaki, kontras tinggi, putih), 1-3 kata per layar, muncul **kata demi kata** mengikuti ucapan (pop kecil 0,2 dtk). Kata penting dibungkus **plat highlight** (kotak warna aksen, teks gelap serif tebal), seperti stabilo.
2. **Subtitle kecil di dada** (sans kecil, warna aksen, kontur tipis), 2-4 kata per baris, berganti cepat. Judul besar di atas = penekanan, subtitle kecil = isi ucapan. Dua lapis teks ini berjalan bersamaan.
3. **Coretan garis tangan** (garis melengkung/ellipse hijau-kuning, digambar 0,4 dtk) di atas kepala sebagai penekanan, mis. di kata "font", "kayak gini".
4. **Latar studio hangat** (gradasi gelap ke oranye-merah di belakang talent); tidak ada plat penuh, wajah tetap dominan.
5. **Glitch invert**: 3-6 bingkai warna dibalik + cyan dingin pada kata kejut ("kayak gini") lalu kembali normal. Hemat: maksimal 1x per 20 dtk.
6. **Ikon bergambar (kartu 3D kecil)** berjajar di atas kepala: "png / warna / ..." — satu ikon per konsep, masuk berurutan 100 ms.
7. **Mockup HP** menampilkan contoh hasil (poster) miring; **mockup laptop** menampilkan antarmuka editing; **bingkai layar editor** untuk menunjukkan "begini rasanya". Layar berisi bukti, bukan hiasan.
8. **Slider UI** (garis dengan titik) di bawah untuk menjelaskan pengaturan (warna, kecerahan).
9. Gestur telunjuk dan tangan jadi penekanan; potongan dan punch-in mengikuti gestur.

## Ritme
- Teks atas berganti tiap 1,5-3 dtk; subtitle tiap 1-1,5 dtk; visual penjelas (mockup/ikon) tiap 5-8 dtk, masing-masing 3-4 dtk.
- Wajah kembali bersih (tanpa teks atas) sesaat sebelum visual penjelas, supaya napas.

## Komponen Remotion (`src/components/SerifHighlight.tsx`)
`SerifTitle` (teks serif kata demi kata + plat highlight), `Scribble` (garis tangan digambar), `InvertFlash` (glitch), `IconRow` (ikon masuk berurutan). Tema warna dari `hookThemes`.

## Font dan warna menurut brand
- **BAGUSIN (brand.md):** Poppins Bold (Paper) + **Instrument Serif Italic** untuk kata aksen warna Lilac; plat highlight Lilac #C9B3FA dengan teks Ink; coretan Violet #6236FF. Tema `bagusin`.
- **Personal Coach Arifin (GAYA v2.0):** font resmi hanya Plus Jakarta Sans. Serif **tidak** ada di GAYA: memakainya = pengecualian atas arahan pemilik (catat di cues). Default tetap Plus Jakarta Sans ExtraBold, plat Soft White #F5F5F3 teks Ink. Tema `personal`.
- Jangan memakai kuning/oranye referensi kecuali diminta.

## Batas etika
- Poster/mockup berisi contoh milik kreator asli jangan disalin; pakai karya pemilik atau label "contoh/ilustrasi".
- Glitch/invert hemat dan tidak dipakai di momen serius (GAYA: tanpa efek flashy).

## Varian B "Hook angka" (video kedua, YouTube Shorts 36 dtk, 360x640)
Dipelajari 7 Nov 2026. Struktur naratif 36 dtk: **klaim jujur** ("Jujur ya!") -> **masalah** (view cuma ratusan) -> **ambisi** (jutaan view) -> **penyebab** ("bukan di niat, tapi di cara") -> **kebutuhan** (hook, momentum) -> **bukti/produk** (poster di kartu) -> **bonus** -> **CTA** ("klik link di bawah").
Teknik tambahan:
1. **Dua lapis judul**: baris kecil serif tinggi-sempit (putih/krem) + **kata besar sans tebal berwarna aksen** ("clipper", "editing"). Serif tinggi-sempit juga dipakai untuk frasa panjang yang menyala sebagai "stabilo" di atas kepala.
2. **Panah merah ganda ke bawah** di kiri-kanan frame saat bicara "view turun/sepi": masuk dari atas 0,3 dtk lalu bergoyang pelan (translateY +-10 px). Padanan brand: panah warna `strike`.
3. **Baris kartu bukti** (3 thumbnail dengan lencana jumlah tayang) di atas kepala sebagai pembuka; kartu **tidak boleh berisi angka/tangkapan layar fiktif**: pakai tangkapan milik pemilik atau kosong berlabel "contoh".
4. **Kartu poster/produk masuk dengan blur-ke-tajam** (whip 6-8 bingkai) lalu diam 2-3 dtk dengan glow lembut; wajah mundur ke latar kabur.
5. **Latar spotlight hangat**: vinyet gelap di tepi + cahaya oranye di belakang kepala; wajah dominan, tanpa plat penuh.
6. **Subtitle bawah**: kalimat penuh 2 baris putih kecil (bukan 2-4 kata), kiri-bawah, kontur tipis; judul atas menjadi satu-satunya "pop".
7. Pace: judul atas berganti tiap 1-2 dtk; kartu 3-4 dtk; CTA 3 dtk dengan tangan menunjuk bawah.
Komponen tambahan di SerifHighlight.tsx: `ArrowPair`, `BlurReveal`, `Spotlight`.

## Varian C "Plat Kata Aksi" (video ketiga, YouTube Shorts 26 dtk, tutorial singkat, 360x640)
Dipelajari 7 Nov 2026. Format **tutorial 1 teknik dalam 25 dtk**: judul masalah -> demo layar editor -> hasil -> ajakan. Teknik:
1. **Judul bertumpuk di lingkaran terang**: awal video, latar putih bergrid dalam bentuk **lingkaran** (clip-path circle) di atas wajah gelap; 2 baris besar tebal sans (baris 2 memudar ke bawah seperti pantulan/gradasi). Lingkaran mengecil/menutup lalu wajah penuh.
2. **Plat kata aksi** di tengah-bawah: kotak solid warna aksen, teks putih tebal, **satu langkah = satu kata/frasa** ("klik remove", "di belakang", "di keyframe", "kejadian ini", "wajib jago"), berganti mengikuti ucapan tiap 0,8-1,2 dtk. Di atas subtitle kalimat penuh kecil putih (kiri-bawah).
3. **Rekaman layar editor** (timeline, panel efek) mengisi 2/3 layar bawah, wajah talent mengecil menjadi **lingkaran PIP** di kanan-atas yang berpindah ukuran (keyframe). Cara menjelaskan: tunjukkan layar, sebut tombolnya di plat.
4. **Panah doodle tangan melengkung** menunjuk ke elemen (aset, overlay), digambar 0,4 dtk.
5. **Transisi tinta/asap** warna aksen (blob menutup layar 0,3 dtk, ganti adegan) sebelum CTA; **whip blur** untuk pindah ke rekaman layar.
6. CTA: plat kecil "klik link di bawah" + ajakan kelas; subtitle penutup.
Komponen di SerifHighlight.tsx: `ActionPlate`, `CircleReveal`, `StackedTitle`. Tema dari `hookThemes`. Warna ungu referensi dekat dengan Violet BAGUSIN #6236FF: pakai tema `bagusin` (plat Violet, teks Paper).
Catatan: materi ajar (nama kelas, tangkapan UI aplikasi orang lain) jangan disalin; rekaman layar harus milik pemilik.

## Varian D "Papan Tulis + Kursor" (video kelima, YouTube Shorts 31 dtk, tutorial fitur, 360x640)
Dipelajari 7 Nov 2026. Format: **3 alasan di papan tulis -> demo layar -> bukti -> CTA berkursor**. Teknik:
1. **Daftar tulisan tangan di papan tulis fisik**: talent memegang papan; poin 1/2/3 muncul **ditulis** (goresan digambar) di atas papan, berurutan sesuai ucapan. Papan diberi **glow tepi** warna aksen saat dibahas (kotak mengikuti papan). Di Remotion: overlay teks tulisan-tangan (stroke dashoffset) yang ditempel ke posisi papan; bila papan bergerak, pakai pelacakan (`track_face.py`/template matching seperti `blur_region.py`).
2. **Judul besar 1-2 kata bertumpuk** di latar ungu gradasi (satu klik / font character space), baris ke-2 boleh serif miring untuk kata teknis. Latar berisi ilustrasi/ornamen soft (otak, tangan) dengan kontur putih tipis.
3. **Rekaman layar 16:9 di dalam frame 9:16**: layar ditaruh di tengah, **isi atas-bawah memakai salinan talent yang diburamkan** (BlurFillFrame), bukan bar hitam. Talent menjadi PIP lingkaran kecil kanan-atas.
4. **Plat pil dengan kursor**: pil berwarna aksen, sudut membulat penuh, kursor panah putih bergerak lalu **mengeklik** (skala 0,9 -> 1) di CTA (@akun, "klik link di bawah"). Kursor juga dipakai menunjuk bagian layar.
5. **Grid hasil/portofolio** di layar HP (tilt) untuk bukti "sudah diterapkan di banyak video": isinya harus karya milik pemilik.
6. **Poster penawaran** (kartu besar) hanya di penutup, 3-4 dtk; angka/harga di poster hanya bila dari pemilik (jangan menyalin harga kreator asli).
7. Ritme: plat kata aksi 0,8-1 dtk; layar 5-6 dtk per langkah; potongan wajah-layar-wajah tiap 4-6 dtk.
Komponen di SerifHighlight.tsx: `CursorPlate`, `EdgeGlow`, `HandwrittenList`, `BlurFillFrame`.

## Varian E "Cutout Relate" (video keenam, YouTube Shorts 26 dtk, 360x640)
Dipelajari 7 Nov 2026. Format **relate -> masalah -> bukti pengalaman -> CTA**. Teknik:
1. **Cutout talent bergaris putih (sticker outline)** di atas latar ilustrasi satu warna (siluet low-poly ungu). Talent dipotong dengan `selfie_segmenter` (sudah ada di `video/models/`), diberi kontur putih 6-10 px (dilate mask), lalu digeser ke sudut sambil latar berganti. Ini transisi utama: wajah -> cutout -> latar ilustrasi.
2. **Properti genggam sebagai penanda topik**: kaca pembesar, papan bulat berisi judul ("editor agency"). Di Remotion: lingkaran bergaris + teks miring dipasang di posisi tangan (pelacakan), atau diganti stiker.
3. **Baris 3 thumbnail** di atas ("talking head format") sebagai contoh; thumbnail harus contoh milik pemilik atau label "contoh".
4. **Teks atas bertumpuk 2 baris** (baris 1 putih sans tipis besar, baris 2 tebal) di atas ilustrasi; plat aksen lebar penuh di tengah-bawah ("kejadian ini", "pengalaman" serif + plat "nama brand").
5. **Plat kata tunggal bergaya pil bulat** ("kalo", "sudah") di tengah-bawah, satu kata per ucapan penting.
6. **Penutup**: kartu poster besar + konfeti + pil akun berkursor; transisi masuk dengan **spin-whip blur** (rotasi 15 derajat + blur radial 6-8 bingkai).
7. **B-roll lokasi** (studio/ring light) 2 dtk dengan teks serif + plat sebagai bab "pengalaman".
8. Subtitle kiri-bawah kalimat penuh kecil; nama bab dan plat bergantian, tidak bersamaan.
Cara memakai komponen yang ada: `SerifTitle`, `ActionPlate`, `CursorPlate`, `BlurReveal`; cutout via `blur_region.py`-style mask (tambahkan dilate untuk outline). Belum ada komponen cutout khusus.

## Varian F "Bukti Hasil" (video ketujuh, YouTube Shorts 28 dtk, 360x640)
Dipelajari 7 Nov 2026. Format **kondisi -> solusi -> hasil -> bonus**. Teknik: judul serif tinggi satu kata besar ("clipper", "editing") dengan emoji kecil di kiri-kanan; kartu contoh dengan lencana tayang; **hasil berupa tangkapan layar saldo + hujan uang hijau**; poster penawaran dengan whip blur; kata penutup serif satu kata ("penuh!"); latar studio biru-ungu.
Peringatan: klaim penghasilan dan tangkapan layar saldo termasuk klaim sensitif. Di skill ini dipakai hanya bila **angka dan bukti milik pemilik dan benar**; jika tidak ada, ganti dengan ilustrasi tanpa angka. Jangan meniru efek hujan uang untuk klaim yang tidak bisa dibuktikan.
