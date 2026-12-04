# Brand untuk video bagusin

Sumber: `docs/standards/design-tokens.md` di repo BOS (v1.0, 1 Nov 2026). Kode: `src/brand.ts`. Jika ada beda, repo BOS yang benar; perbarui `src/brand.ts` dan file ini bersamaan.

## Warna (jangan diubah, tidak ada hex lain)
| Token | HEX | Peran di video |
|---|---|---|
| ink | `#1C1D21` | Latar utama, panel caption |
| violet | `#6236FF` | CTA, tombol, aksen aksi |
| lilac | `#C9B3FA` | Kata aktif di caption, sorotan |
| mist | `#F7F6FB` | Latar lembut |
| paper | `#FFFFFF` | Teks utama di atas Ink |

Kontras:
- Teks di atas Violet = Paper. Teks di atas Lilac = Ink.
- **Violet di atas Ink dilarang untuk teks.** Teks aksen di latar gelap memakai Lilac.
- Hijau dan merah hanya untuk badge status, bukan dekorasi video.

## Font
- **Bagusin Bold:** hanya untuk wordmark "bagusin" (huruf kecil), `letter-spacing: -0.05em`. Bukan untuk heading, caption, atau domain.
- **Poppins** (400/500/600/700): semua teks lain. Berstatus draf menunggu persetujuan Brand Owner.
- **Instrument Serif Italic** (SIL OFL): hanya untuk **kata aksen** pada judul kinetik video, warna Lilac, dipasangkan dengan Poppins Bold Paper. Disetujui pemilik 5 Nov 2026 untuk video; belum tercatat di `docs/standards/design-tokens.md` repo BOS (catat di sana bila dipakai di luar video).
- Domain "bagusinbisnis.id" selalu Poppins.

## Tata letak video
- Margin aman 9:16 (1080x1920): 80 px kiri-kanan, 100 px atas. **Bawah 22% layar kosong** (UI Reels/TikTok/Shorts menutupinya).
- Ukuran di 1080 px lebar: headline 84 px (end card/intro), teks pendukung minimal 44 px. Di video talking head: caption 5% lebar (sekitar 52 px), callout 5% lebar, judul scene B-roll 5,6%, label baris 5%. Pemilik menilai teks 6 sampai 7,5% lebar terlalu besar (5 Nov 2026).
- Satu hal utama per scene, satu CTA primer per layar.
- Radius: kartu 16, CTA pill. Tombol 48 px tinggi ke atas.

## Gerak
- 150 sampai 300 ms untuk elemen kecil, hingga 1,1 detik untuk masuknya logo. Easing `Easing.bezier(0.16, 1, 0.3, 1)`. Animasi skala memakai `output: "perceptual-scale"`.
- Hanya `interpolate()` dan CSS `scale`/`translate`/`rotate`. Tidak ada CSS transition atau animation.
- Tanpa dekorasi berlebih; improvement marks tidak dipakai di BOS.

## Judul kinetik (gaya film)
- Dua baris: baris pertama Poppins Bold Paper, baris kedua (kata kunci) Instrument Serif Italic Lilac, ukuran lebih besar. Posisi setinggi dada (64% tinggi layar), di bawah wajah.
- Selama judul tampil, caption disembunyikan (judul menggantikan caption).
- Di atas klip terang, scrim Ink di bagian bawah menjaga keterbacaan Lilac.

## Caption (talking head)
- Poppins SemiBold, Paper di atas panel Ink 72%, radius 16.
- Kata yang sedang diucapkan Lilac.
- Satu halaman: maksimal 5 kata dan 32 karakter, pecah di akhir kalimat atau jeda lebih dari 0,45 detik.
- Di rekaman 16:9, caption lebih kecil dan lebih rendah (diatur di `BrandCaptions`).
- Jangan bakar caption ke video YouTube yang juga memakai file SRT.

## Format per platform
| Platform | Rasio | Catatan |
|---|---|---|
| Reels, TikTok, Shorts | 9:16, 1080x1920 | bawah 22% kosong, gaya `tight` |
| YouTube | 16:9, 1920x1080 | gaya `youtube`, SRT terpisah |
| Feed | 4:5 atau 1:1 | caption dibakar |

## Audio
Target -14 LUFS (sudah diurus mesin potong). Musik latar (jika ada) turun saat orang bicara. Musik dan efek suara harus berlisensi bebas.

## Teks resmi yang sudah diputuskan pemilik
- Tagline: **"Selalu Bisa Lebih Bagus"** (5 Nov 2026).
- Teks pendukung: **"Bagusin lagi bisnis kamu bersama bagusin"** (5 Nov 2026).
- Domain CTA: **bagusinbisnis.id**.

Teks lain yang belum tercantum di sini: tanyakan, jangan mengarang.

## Belum tersedia
- Logo versi latar gelap resmi. Sementara: simbol "b" + wordmark teks.
- File simbol "b" yang benar-benar transparan. `icon-512.png` punya piksel hampir transparan; `Intro.tsx` membuangnya dengan filter alpha.
- Mode gelap untuk badge status belum dikunci; tidak dipakai di video.
