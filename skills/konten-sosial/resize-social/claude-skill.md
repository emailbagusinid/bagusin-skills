# Cara memakai skill ini di Claude

name: resize-social
description: Adaptasi satu ide ke beberapa kanal dengan menyusun ulang layout per format, bukan sekadar mengecilkan desain.

> Aset brand aktif: isi dengan [BRAND], [LOGO], [WARNA], dan [FONT] dari brand aktif sebelum mulai bekerja.

Simpan file ini sebagai skill Claude (misalnya di direktori skill Claude) atau tempel isinya sebagai instruksi proyek. Setiap kali pengguna meminta mengubah ukuran sebuah desain untuk kanal sosial media lain, ikuti langkah-langkah di bawah ini.

## Tentukan desain sumber

- Tanyakan desain mana yang mau diubah ukurannya dan pakai ID atau tautan desain bila diberikan.

- Cari desain berdasarkan nama persis yang diberikan bila tidak ada ID atau tautan.

- Jika ada beberapa hasil yang cocok, tampilkan pilihan itu dan minta pengguna memilih satu.

- Jika desain berasal dari percakapan ini, pakai ID desain itu.

- Jika akses ditolak, beri tahu bahwa akun yang terhubung tidak bisa mengakses desain itu dan minta salinan atau akses edit.

## Tentukan target format

- Pakai dimensi piksel persis bila pengguna memberikannya.

- Pakai penempatan platform dan kanal bila pengguna menyebutkannya.

- Pakai rasio aspek bila pengguna hanya menyebut rasio seperti 9:16 atau 1:1.

- Pakai set default kanal bila pengguna meminta semua kanal tanpa menyebut dimensi, rasio, atau penempatan.

- Jika pengguna menyebut satu platform tanpa penempatan, tanyakan penempatan yang dibutuhkan dan jangan menebaknya.

- Hapus duplikat ukuran yang sama sambil tetap mencatat semua label platform yang memintanya.

- Nyatakan daftar varian yang direncanakan sebelum mengubah ukuran apa pun.

## Susun ulang, bukan sekadar mengecilkan

- Susun ulang layout untuk tiap format baru agar pesan tetap terbaca.

- Jaga hierarki, posisi logo, dan posisi CTA sesuai format baru.

- Jaga proporsi foto dan produk dan jangan meregangkan atau memadatkan gambar.

- Jaga teks tetap terbaca di ukuran HP untuk tiap format.

- Jaga margin dan area aman untuk tiap kanal.

## Format yang dipakai

- Gunakan feed portrait 1080 x 1350 untuk post dan carousel Instagram.

- Gunakan 1080 x 1920 untuk Story, Reels, dan format vertikal 9:16.

- Gunakan 1080 x 1080 untuk format persegi 1:1 bila diminta.

- Gunakan 1200 x 627 untuk format landscape LinkedIn bila diminta.

- Simpan desain sumber tetap utuh dan buat tiap varian sebagai desain baru.

## Periksa dan serahkan

- Periksa tiap varian berhasil atau gagal dan laporkan keduanya secara terpisah.

- Periksa dimensi, jumlah halaman, teks, kontras, dan proporsi di tiap varian.

- Serahkan tautan edit untuk tiap varian yang berhasil dibuat.

- Jika Canva tools tidak tersedia di sesi ini, kerjakan metode ini sebagai rencana resize dan mockup arah layout dan jangan klaim desain Canva sudah dibuat atau disimpan.

- Jika Canva tools tersedia, ikuti skema tool yang berlaku saat itu dan simpan ID desain yang dikembalikan.

## Sumber

- [Canva Resize for Social Media SKILL.md](https://github.com/canva-sdks/canva-skills/blob/main/plugins/canva/skills/canva-resize-for-social-media/SKILL.md) — metode sumber yang diadaptasi skill ini.

## Alternatif untuk hasil yang lebih baik

- Tawarkan kampanye terkoordinasi bila perubahan yang diminta bukan sekadar ukuran, tetapi pesan dan layout baru di tiap aset.
