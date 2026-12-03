# Cara memakai skill ini di Claude

Taruh file ini di folder skill Claude kamu, atau tempel isinya ke Project di Claude sebagai instruksi proyek. Skill ini berlaku setiap kali kamu diminta membuat video apa pun.

---

name: jenis-video
description: Pilih jenis video dulu sebelum membuat video apa pun, dari referensi 24 gaya video.

# Jenis Video

Referensi 24 gaya video dari belajarbuatvideoai.cloud/kuis — dipakai SEBELUM membuat video apa pun, supaya jenisnya dipilih dulu dan cara membuatnya sudah diketahui. Sumber riset: kuis dibaca 29 Nov 2026 (nama + thumbnail), preview gerak ditonton cara benar 29 Nov 2026 (pilih satu gaya → lanjut → tonton ±10 detik → back → ulangi), file riset lengkap di ~/workspace/remotion/riset-gerak-24-gaya-video.md.

## Aturan (keputusan Boss, 29 Nov 2026)

Sebelum membuat video apa pun, TANYAKAN DULU ke Boss jenis videonya mau seperti apa, dengan daftar 24 gaya di bawah sebagai referensi. Video kesehatan: aturan lama "selalu doodle, tidak perlu ditanya" DIREVISI 1 Des 2026 (Boss: video DBD masih statis, maskot sama semua). Aturan baru: tiap video kesehatan pakai MASKOT BARU + rotasi gaya sepupu doodle — Sketsa, Sains, Infografis, Simulasi — supaya tiap video beda. Basis doodle tetap (kertas, garis tangan), tapi karakter pembawa dan perlakuan gaya berganti tiap video. Pilihan gaya tetap ditanyakan ke Boss per video (atau Boss tunjuk langsung). Cara riset kuis yang benar: pilih SATU gaya saja (unchecklist yang sebelumnya), klik "Lanjut" kanan bawah, DIAM dan tonton video preview di langkah 2 sampai gerak/ritme kebaca, klik "Back" di atas, ulangi sampai 24 gaya. Jangan cuma klik kartu di langkah 1 — videonya baru hidup setelah klik lanjut. Sekaligus kumpulkan source relevan cara bikin tiap jenis video (alat/tutorial) supaya punya banyak variasi.

## Yang perlu diketahui soal preview-nya (jujur)

Preview di langkah 2 tampil di mockup HP + laptop dan BISU (tanpa audio). Geraknya umumnya PELAN dan didorong subtitle/teks: satu gambar per adegan + subtitle besar yang berganti + zoom/pan sangat pelan. Hanya Pixel, Iklan, Astronomi, Sejarah, dan Partikel yang jelas memotong adegan dalam 10 detik. Situs itu di halaman gratisnya TIDAK menyebut nama alat spesifik. "Cara membuat" di bawah adalah alat/tutorial PUBLIK yang dikenal — bukan klaim situs itu memakai alat tersebut. 141 pelajaran di situs itu BERBAYAR (Rp29.000) dan belum dibaca; jangan jadikan isinya sebagai sumber sebelum dibeli.

## 24 gaya (gerak + cara membuat)

1. **Stickman** — Gerak pelan, tenang-edukatif; partikel bergeser pelan. Buat: FlipaClip / Stick Nodes / RoughAnimator; atau gambar AI → image-to-video Kling/Hailuo. 2. **Pixel** — PALING BERGERAK: cut antar-adegan, angle berubah. Buat: Aseprite (aseprite.org); Piskel gratis (piskelapp.com). 3. **Mitos** — Zoom-out pelan, ritme lambat-misterius, stempel "MITOS!". Buat: gambar suasana (Midjourney/Leonardo) → image-to-video Kling/Runway/Hailuo; edit CapCut. 4. **Blok 3D** — Nyaris diam, kemungkinan slow push-in. Buat: Blockbench (blockbench.net); Blender; Mine-imator. 5. **Kota 3D** — Nyaris diam, orbit/pan sangat pelan. Buat: Blender low-poly isometric. 6. **Iklan** — CUT jelas dalam 10 detik, ritme tegas seperti iklan TV. Buat: syuting produk pakai HP + CapCut; atau Canva. 7. **Fisika** — Spiral berputar pelan, hipnotis. Buat: simulasi PhET gratis (phet.colorado.edu); Manim (manim.community); Algodoo. 8. **Horor** — Statis, gelap, tegang dari diam. Buat: gambar + image-to-video AI, gelapkan + sound design di CapCut. 9. **Dongeng** — Adegan sama, hanya subtitle berganti; seperti dibacakan. Buat: gambar storybook (Midjourney/Leonardo) → image-to-video Hailuo/Kling; narasi + subtitle di CapCut. 10. **Satelit** — Nyaris diam, zoom sangat pelan, dokumenter tenang. Buat: Google Earth Studio gratis (earth.google.com/studio); citra NASA Visible Earth. 11. **Infografis** — Teks/angka berganti cepat, ritme sedang-informatif. Buat: Canva animasi infografis atau CapCut; data: Flourish. 12. **Astronomi** — BERUBAH TOTAL dalam 10 detik (siang → malam, time-lapse). Buat: Blender; SpaceEngine / Universe Sandbox; gambar planet NASA. 13. **Kartun** — Statis, kartun datar, ritme lambat. Buat: OpenToonz gratis (opentoonz.github.io); atau CapCut. 14. **Usaha** — Statis, elemen hitungan muncul bergantian, pelan-informatif. Buat: Canva; CapCut. 15. **Koran** — Statis, headline/angka muncul bergantian, pelan-jurnalistik. Buat: template koran di Canva; animasi potongan koran di CapCut/After Effects. 16. **Diorama** — Statis, kemungkinan pan/tilt pelan, nuansa maket. Buat: Blender diorama; atau gambar AI → image-to-video. 17. **Kisah chat** — Statis; preview-nya ilustrasi kamar (bukan gelembung chat), saldo jadi fokus. Buat: template cerita chat di CapCut atau TextingStory. 18. **Kamar** — Statis, kemungkinan transformasi before/after pelan. Buat: Blender interior isometric. 19. **Sejarah** — Adegan berganti, ritme dokumenter pelan. Buat: gambar AI + arsip foto → image-to-video (Kling/Hailuo), edit CapCut. 20. **Simulasi** — Statis, bola berputar/berdenyut pelan, lambat-teknis. Buat: Blender simulasi; Manim. 21. **Sketsa** — Statis, nuansa whiteboard/sketch. Buat: VideoScribe (videoscribe.co); RoughAnimator / Procreate Dreams. 22. **Sains** — Statis, gaya sketsa kertas, ritme pelan. Buat: Manim; Blender; gambar AI + CapCut. 23. **Matematika** — Lingkaran wireframe berputar pelan dan terus menggambar. Buat: Manim (alat 3Blue1Brown); GeoGebra gratis (geogebra.org). 24. **Partikel** — Adegan berganti, angka/partikel jadi motor gerak, ritme sedang. Buat: sistem partikel Blender; After Effects (Particular); PhET.

## Formula produksi umum (pola yang terlihat di hampir semua preview)

(a) Buat gambar per adegan (AI image generator atau gambar manual). (b) Hidupkan dengan image-to-video (Kling/Hailuo/Runway) atau animasi manual di Blender/CapCut. (c) Tambah subtitle/narasi di CapCut.

## Urutan uji coba

Paling gampang dari stack kita: Stickman, Kisah chat, Infografis, Sketsa/Sains. Paling "hidup" geraknya: Pixel, Iklan, Astronomi, Sejarah, Partikel. Ditunda sampai ada kebutuhan jelas: Blok 3D, Kota 3D, Diorama, Partikel (butuh Blender, produksi berat).

## Batas skill ini

Gerak dinilai dari preview bisu ±10 detik per gaya di kuis; ritme/narasi penuh tiap gaya belum ditonton dari video aslinya di TikTok/YouTube. Cara membuat adalah alat publik yang relevan, bukan alat resmi dari situs referensi.
