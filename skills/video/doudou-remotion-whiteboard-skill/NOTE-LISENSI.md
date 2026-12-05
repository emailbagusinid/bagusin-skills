# NOTE-LISENSI: doudou-remotion-whiteboard-skill — CC BY-NC 4.0

## Lisensi

Skill ini berlisensi **Creative Commons Attribution-NonCommercial 4.0 International
(CC BY-NC 4.0)** — lihat file `LICENSE` di folder ini.

- Boleh: dipakai untuk keperluan pribadi, belajar, riset, dan proyek non-komersial.
- Wajib: karya turunan yang dipublikasikan harus mencantumkan atribusi ke penulis
  (undsky — https://github.com/undsky/doudou-remotion-whiteboard-skill).
- **Tidak boleh: penggunaan komersial tanpa izin terpisah dari penulis.**

## Konsekuensi untuk Bagusin

PT Bagusin Kreasi Teknologi adalah perusahaan komersial. Maka:

- Skill ini **SAAT INI hanya untuk evaluasi dan pembelajaran internal** — pola
  dan komponennya boleh dipelajari dan diuji.
- **JANGAN dipakai untuk produksi komersial / pekerjaan klien** sampai ada izin
  tertulis dari penulis, atau Boss memutuskan lain.
- Bila suatu saat dibutuhkan untuk produksi, minta izin ke penulis dulu
  (kontak via repo GitHub di atas).

## Status uji (3 Des 2026)

- Teruji render di VM: resep `01-pencil-sketch` (175 frame, 1080x1920, 30fps)
  → `~/workspace/skill-tests/doudou-test/out/doudou-test.mp4` (229.578 byte).
  QA 5 frame: lingkaran jangka, 10 kelopak +排线 (cross-hatch), judul tulisan
  tangan — semua benar.
- Komponen inti murni kode (React + Remotion), tanpa dependensi eksternal
  dan tanpa API berbayar: `PencilFollower`, `HandDrawnShapes`, `CrossHatchFill`,
  `HandwrittenText`, `WhiteboardCanvas` (5 tekstur kertas).
- Render memakai headless shell Chromium 158 yang sudah ada
  (`--browser-executable`); tidak perlu unduh browser (runtime memblokirnya).
- Catatan: font judul resep memakai Caveat (tidak terpasang di VM) sehingga
  jatuh ke fallback cursive; layout resep condong ke lanskap sehingga di
  1080x1920 gambar duduk di pita tengah dengan ruang kosong atas-bawah.
