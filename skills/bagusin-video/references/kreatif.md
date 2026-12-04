# Arahan kreatif untuk talking head

Tujuan: video terasa hidup dan profesional tanpa mengubah makna. Dua jenis B-roll: (1) **footage nyata** dari stok gratis berlisensi untuk adegan/mood (utama, gaya referensi pemilik), dan (2) **motion graphics kode** (ikon Lucide + SVG/CSS) hanya untuk data, daftar, dan perbandingan. Semuanya terikat ke kata yang diucapkan.

## Gaya referensi pemilik (5 Nov 2026)
Dua contoh yang diminta pemilik:
1. **Talking head sinematik** (kevfelixiano): rekaman dengan nuansa hangat dan bokeh, judul besar setinggi dada memadukan sans tebal dengan serif miring berwarna untuk kata kunci, B-roll nyata dari kegiatan, caption kecil polos, potongan cepat 2 sampai 3 detik.
2. **Daftar bernomor** (miliardermudaindonesia): montase B-roll nyata layar penuh, penanda bulat 1 sampai 6 di atas dengan nomor aktif disorot, subtitle serif tebal dengan kontur. Cocok untuk konten "N ide/langkah"; belum dibuat (kandidat komponen `NumberTracker`).
Gaya 1 sudah diterapkan lewat `look: "film"`, `KineticTitle`, dan `ClipScene`. Yang tidak bisa ditiru dari file ponsel: pencahayaan dan kedalaman bidang studio; pendekatannya grade + vignette + grain, bukan klaim kualitas yang sama.

## B-roll nyata (stok gratis)
- Sumber: Pexels (lisensi dibaca dan dicatat di `public/stock/SOURCES.md`). Cari lewat browser, tampilkan daftar, minta persetujuan, baru unduh. Orientasi vertikal, ukuran besar.
- Periksa isi klip (kontak sheet 3 frame) sebelum dipakai; judul slug tidak cukup.
- Satu klip satu ide; 2 sampai 4,5 detik per klip; kecepatan 0,85 untuk adegan berjalan agar sinematik.
- Jangan pakai klip orang yang dapat dikenali untuk konteks negatif.

## Prinsip
1. **Setiap elemen mendukung isi ucapan.** Tidak ada dekorasi. Tanyakan: "apa yang penonton pahami lebih cepat karena ini?".
2. **Pola interupsi tiap 3 sampai 7 detik:** pergantian bingkai (zoom lebar/rapat), cutaway, atau callout. Jangan lebih padat dari itu.
3. **Hook di 3 detik pertama tetap wajah.** Cutaway pertama baru setelah pembicara memulai.
4. **Porsi cutaway 25 sampai 35%** dari durasi. Lebih dari itu, wajah pembicara hilang dan hubungan emosional turun (pada uji pertama 35%).
5. **Cutaway tidak menutup bagian penting ucapan** yang butuh ekspresi (kalimat emosional, penutup). Caption tetap tampil di atas cutaway.
6. **Callout adalah ringkasan atau hook, bukan salinan ucapan.** Maksimal 3 sampai 5 per 2 menit; tidak bersamaan dengan scene.
7. **Tanpa ilustrasi tak berasal dari brand.** BAGU hanya untuk empty state BOS. Tanpa foto stok atau video stok kecuali pengguna menyediakan dan lisensinya jelas.
8. **Warna:** hijau dan merah hanya untuk badge status, jadi tanda "bukan" memakai coretan Lilac, bukan merah.

## Memilih jenis scene dari isi ucapan
| Isi ucapan | Scene |
|---|---|
| Daftar hal (tim, operasional, ...) | `list` dengan ikon per item, muncul saat kata diucapkan |
| "Bukan A, bukan B, bukan C" | `list` dengan `mark: cross` |
| Pertanyaan retoris berurutan | `list` dengan `mark: question` |
| Ruang, tenang, jernih, jeda | `pause` |
| Perbandingan dua hal (aktivitas vs arah) | `arah` (dua kartu) |
| Angka atau statistik | belum ada; buat scene baru dan catat di components.md |

## Alur
1. Baca seluruh `transcript.txt`; cari bagian yang berstruktur (daftar, kontras, pertanyaan, penegasan).
2. Ambil waktu kata dari `transcript.json` (lihat `words`), bukan menebak.
3. Tulis `direction-source.json` dalam waktu asli. Hindari scene di bagian yang dipotong dan jangan menimpa titik potong.
4. `build_direction.py` memetakan ke timeline hasil edit, membuat zoom otomatis dari batas frasa, dan melaporkan scene yang dilewati.
5. Render still di tengah tiap scene dan di wajah dengan callout. Periksa: tidak ada teks menabrak caption, tidak ada kata yatim, ukuran terbaca di layar ponsel.
6. Tampilkan hasil ke pengguna sebelum render penuh; porsi scene dan teks mudah disesuaikan lewat file sumber.

## Ukuran teks
Lebih kecil daripada dugaan. Pemilik menilai teks 7,5% lebar (callout) dan 6% (caption) terlalu besar. Pakai 5% lebar untuk caption, callout, dan label; judul scene 5,6%.
