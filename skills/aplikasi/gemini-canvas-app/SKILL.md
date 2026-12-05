# ⚠️ SKILL INI SUDAH TIDAK DIPAKAI LAGI

**Per 28 November 2026 (keputusan Boss, voice call 17.34 WIB), skill gemini-canvas-app digantikan oleh skill `google-ai-studio-app` (folder `skills/aplikasi/google-ai-studio-app/`).** Pembuatan aplikasi pindah dari Gemini Canvas ke Google AI Studio (https://aistudio.google.com/apps). Alasannya: Gemini Canvas hanya pratinjau HTML statis tanpa akses API, jadi gambar harus disematkan dulu sebagai base64 dan tidak bisa generate live — penyematan base64 raksasa bahkan merusak aplikasi total 3 kali. Google AI Studio mode Build membuat aplikasi sungguhan yang memakai Gemini API key dan bisa memanggil model gambar Nano Banana secara live. Tautan Canvas versi 10 poin https://share.gemini.google/NX2UDct5j9QH tetap sebagai arsip. **Update terakhir pada skill arsip ini: 28 November 2026 pukul 19.09 WIB** — template prompt "Salin Prompt" Langkah 6 memakai format adegan konkret per slide (lihat "Format prompt siap salin per slide" di bawah); tautan Canvas terbaru https://share.gemini.google/swoM600UzHsK (XEBrg8jdPWl6 kini arsip). Folder skill ini dipertahankan sebagai arsip dan JANGAN dipakai untuk membangun aplikasi baru.

---

# Skill: Gemini Canvas App Builder

## Apa ini

Skill ini mengubah sebuah alur kerja yang sudah terverifikasi (misalnya skill carousel-feed) menjadi aplikasi interaktif di **Gemini Canvas** (Google Canvas): satu aplikasi web yang memandu pengguna langkah demi langkah dari ide sampai hasil, dengan rekomendasi AI di bagian-bagian penting, penguncian tiap langkah, dan mode manual yang tetap jalan tanpa ketergantungan pihak ketiga.

Skill ini **terpisah** dari skill carousel-feed. Skill carousel-feed berisi alur kerja kontennya; skill ini berisi cara mengubah alur kerja apa pun menjadi aplikasi Gemini Canvas. Contoh pertama yang dibangun dengan skill ini: **Bagusin Kreator Studio** (28 November 2026).

## Kapan dipakai

- Pengguna meminta alur kerja yang sudah ada dijadikan aplikasi / sistem / tool di Gemini Canvas atau Google Canvas.
- Pengguna meminta aplikasi baru yang memandu langkah demi langkah dengan rekomendasi AI dan penguncian tiap langkah.
- Jangan dipakai untuk sekadar membuat satu konten (pakai skill alur kerjanya langsung), dan jangan dipakai untuk membangun prototipe web di Muse (itu pekerjaan artifact, bukan Canvas).

## Prasyarat

1. **Goal dan ide besar pengguna sudah diketahui.** Sebelum blueprint ditulis dan sebelum aplikasi dibangun, tanyakan dulu dan catat: ide besar aplikasi ini bagi penggunanya seperti apa yang diharapkan, siapa penggunanya, masalah apa yang diselesaikan aplikasi ini, dan hasil apa yang diharapkan dari pemakaian aplikasi. Jangan membangun aplikasi sebelum keempat hal ini jelas. Lihat "Langkah 0" di bawah.
2. **Alur kerja yang sudah terverifikasi.** Aplikasi Canvas dibangun dari blueprint, bukan dari nol. Blueprint ditulis dulu dari skill alur kerja yang sudah terbukti lewat hasil nyata (contoh: carousel 1 yang sudah tayang dan terverifikasi terbit). Jangan membangun aplikasi dari alur yang belum teruji.
2. **Blueprint v1.0.** Satu dokumen berisi: nama sistem, prinsip yang tidak boleh dilanggar, daftar menu/langkah berurutan, model data satu record, integrasi, kebutuhan otomatisasi latar belakang, prompt sistem untuk Google Canvas, dan batas. Simpan di folder file goal/proyek.
3. **Akun Google pemilik aplikasi.** Tentukan akun mana yang menjadi pemilik percakapan pembuatan di Gemini, dan minta izin memakai browser dengan akun itu. Login Google dilakukan lewat Secure Vault, tidak pernah lewat chat.
4. **Nama sistem diputuskan pengguna.** Tawarkan 2–3 opsi nama, pengguna memilih satu. Nama yang dipilih dipakai konsisten di aplikasi, blueprint, dan skill.

## Langkah kerja

### 0. Kenali dulu goal dan ide besar pengguna (WAJIB, sebelum blueprint)
Skill ini tidak boleh langsung membangun aplikasi. Tanyakan dulu dan catat jawaban pengguna:
1. **Ide besar aplikasi ini bagi penggunanya seperti apa yang diharapkan?** Minta pengguna menjelaskan dalam satu-dua kalimat: aplikasi ini membawa pengguna dari mana ke mana. Contoh jawaban yang benar: "satu sistem kerja kreator yang membawa satu konten dari ide sampai terbit dan terukur, tanpa menyusun ulang cara kerja untuk setiap konten dan setiap brand."
2. **Siapa penggunanya?** Satu peran yang jelas (misalnya operator/kreator, bukan "semua orang"). Catat juga tingkat keahliannya dan apa yang sudah mereka kuasai.
3. **Masalah apa yang diselesaikan aplikasi ini?** Daftar masalah nyata yang dialami pengguna hari ini (misalnya: bingung mulai dari mana, kualitas tidak konsisten, alat terpencar, caption ditempel sama di semua platform, konten dikira sudah tayang padahal belum, ketergantungan pada orang tertentu, terlalu banyak yang harus diingat, tidak bisa jalan tanpa langganan pihak ketiga). Setiap masalah harus punya jawaban berupa fitur atau langkah di aplikasi; masalah tanpa jawaban berarti aplikasinya belum lengkap.
4. **Hasil apa yang diharapkan dari pemakaian aplikasi?** Bukan sekadar "bisa posting", tapi hasil yang bisa diperiksa (misalnya: operator bisa menjalankan alur sendiri berulang-ulang dengan kualitas konsisten, tanpa menunggu arahan tiap konten). Tetapkan ukuran keberhasilannya (misalnya menit kerja aktif operator, beban revisi, jumlah aset lolos QA, ketepatan jadwal) dan pisahkan antara target yang sudah tercapai dan hipotesis yang masih harus diuji (misalnya "satu operator menangani sepuluh brand" adalah hipotesis, bukan hasil).
5. **Batasnya apa?** Apa yang aplikasi ini TIDAK lakukan (misalnya tidak memposting tanpa izin tayang, tidak menggantikan penilaian manusia untuk QA akhir dan balasan DM).

Tulis keempat jawaban ini sebagai bagian pembuka blueprint ("Ide Besar dan Masalah yang Diselesaikan") sebelum langkah 1. Kalau pengguna belum bisa menjawab, jangan lanjut ke blueprint — bantu mereka merumuskannya dulu dengan pertanyaan di atas.

### 1. Tulis blueprint dulu
- Satu konten/record memakai satu format, satu niche utama, satu tujuan, satu pesan, satu CTA (sesuaikan dengan alur kerja yang dipakai).
- Urutan langkah dikunci dan tidak boleh loncat. Isi dikunci dulu sebelum arah visual.
- Tulis prompt sistem untuk Google Canvas di dalam blueprint (bagian 7 blueprint Bagusin Kreator Studio adalah contohnya).
- Catat keputusan yang hanya bisa dibuat manusia: siapa memberi ACC strategi, siapa memberi izin tayang, dan bahwa izin tayang mengikat versi, kanal, dan waktu.

### 2. Bangun aplikasi baru di Gemini Canvas lewat browser
- Buka percakapan pembuatan di Gemini dengan akun pemilik. Minta Gemini membuat aplikasi **BARU** dengan nama yang sudah dipilih.
- **Jangan pernah** mengedit aplikasi Canvas lain yang sudah ada (misalnya "Tools Kreator") kecuali pengguna secara eksplisit memintanya.
- Tempel prompt sistem dari blueprint beserta daftar menu/langkahnya.
- Tema visual mengikuti brand (contoh Bagusin: ungu gelap #221C35, ungu #7C3AED, ungu muda #F5F3FF).
- Perbaikan dan perubahan berikutnya **selalu** dilakukan di percakapan pembuatan yang sama, bukan dengan membuat aplikasi baru.

### 3. Verifikasi di tautan berbagi, bukan hanya di preview
- Setelah dibuat, buka **tautan berbagi (share link)** di tab baru dan klik tiap menu satu per satu.
- Preview di percakapan pembuatan bukan bukti: ada fitur yang tampil di preview tapi hilang di tautan berbagi (pernah terjadi pada sidebar).
- Verifikasi di viewport desktop **dan** mobile (atau minimal viewport HP sempit).

### 4. Aturan tautan berbagi — PENTING
- **Setiap pembaruan menghasilkan tautan berbagi BARU.** Tautan lama adalah snapshot versi lama dan tidak ikut berubah.
- Setiap kali selesai memperbarui, ambil tautan berbagi terbaru, buka dan verifikasi isinya, lalu berikan tautan terbaru itu ke pengguna dan catat di memory. Jangan pernah memberikan tautan lama setelah ada pembaruan.
- Simpan riwayat tautan dengan tanggal dan isi perubahannya di memory.

### 5. Iterasi perbaikan
- Kumpulkan masukan pengguna per langkah, lalu sampaikan ke Gemini dalam satu pesan perbaikan yang sama di percakapan pembuatan.
- Jika dua perbaikan menyentuh aplikasi yang sama, kirimkan sebagai kelanjutan tugas browser yang sama supaya tidak ada dua agen yang mengedit bersamaan.
- Setelah perbaikan, ulangi langkah 3 dan 4 (verifikasi di tautan berbagi terbaru).

## Aturan desain aplikasi (pelajaran dari Bagusin Kreator Studio)

### Navigasi
- Desktop: sidebar kiri menempel setinggi layar (`height: 100vh`, sticky, bisa di-scroll sendiri), menampilkan semua menu sampai tombol bawah. Sidebar harus tampil juga di tautan berbagi, bukan hanya di preview.
- Mobile: navigasi bawah tetap (bottom bar) dengan menu utama berikon, target sentuh minimal 44px, kolom isian huruf 16px supaya browser tidak auto-zoom saat mengetik.

### Penguncian langkah
- Langkah tidak langsung terkunci. Pengguna bebas memilih dulu, kunci hanya saat menekan tombol kunci.
- Tombol kunci langkah tampil di bagian akhir setiap section. Begitu sampai di akhir suatu langkah, munculkan ajakan lanjut ke tab langkah berikutnya.
- Langkah berikutnya baru terbuka penuh setelah langkah sebelumnya dikunci (sesuai aturan urutan kerja).

### Rekomendasi AI
- Setiap kolom yang harus diisi wajib punya rekomendasi AI, **kecuali** bagian yang memang harus manual sebagai ide besar pengguna (misalnya Topik / Ide Besar Konten). Untuk bagian manual itu, rekomendasi AI tetap dimunculkan sebagai saran saja, tidak mengisi otomatis.
- **Jangan terlalu banyak tombol AI.** Rekomendasi AI cukup di bagian-bagian penting saja, supaya tampilan tetap simpel dan user friendly, tapi semua bagian tetap terisi.
- Rekomendasi AI harus relevan dengan langkah-langkah sebelumnya (judul, niche, audiens, masalah, tujuan, pesan, CTA). Tampilkan konteks langkah sebelumnya di panel rekomendasi.
- Aturan jumlah: rekomendasi pesan menampilkan **5 pesan** sekali klik; kalau pengguna menambah kolom sampai 7 kolom, sistem mengisi sesuai jumlah kolom yang tersedia (5 adalah jumlah awal, bukan batas kaku).
- Untuk pesan: 3 pesan adalah jumlah minimal, pengguna boleh menambah dan menentukan sendiri inti pesannya. Rekomendasi AI maksimal 7 pesan penting.
- Panel "Rekomendasi pengisian oleh AI" muncul di card utama langkah yang bersangkutan, bukan tersembunyi di sub-menu.

### Pilihan (dropdown, bukan isian manual)
- Pilihan yang daftarnya sudah baku harus berupa **dropdown**, bukan isian teks manual. Contoh: Niche Utama memakai dropdown 13 niche standar (AI dan teknologi, bisnis, content creation, design, edukasi, entertainment, mindset, personal finance, health and fitness atau wellness, productivity, relationship, food and cooking, fashion and beauty).
- Kalau yang dicari tidak ada di dropdown, sediakan tombol "Minta referensi AI": pengguna menulis bidang/topiknya, AI memberi 5 referensi beserta alasannya, dan mengklik satu referensi langsung memakai nilai itu (nilai di luar daftar ikut masuk opsi dropdown).
- Nilai contoh yang sudah terisi harus tetap bisa dipilih atau tetap tampil sebagai opsi.

### Script Builder dan hook (Langkah 4 pada contoh Kreator Studio)
- Tampilan Script Builder dibuat simpel: satu kartu per slide, kolom yang jelas (judul/tema, teks kata per kata, catatan visual), tidak berbelit.
- Khusus Slide 1 (Hook / Pembuka), variasi rekomendasi AI dibangun dari kerangka hook kelas dunia, dan nama sumbernya ditampilkan di panel:
  1. Brendan Kane — *Hook Point: How to Stand Out in a 3-Second World* (2020): Hook Point = Pattern Interrupt + Value Promise + Connection, aturan 3 detik, 5 jenis hook (Contrarian Insight, Shock Statistic, Relatable Pain, Curiosity Gap, Trend Tie-in), 3 pemicu (Tension, Specificity, Identity Signal).
  2. Chip & Dan Heath — *Made to Stick* (2007): SUCCESs (Simple, Unexpected, Concrete, Credible, Emotional, Stories) dan Curiosity Gap.
  3. Eugene Schwartz — *Breakthrough Advertising* (1966): 5 Stages of Awareness, hook dipilih sesuai tahap kesadaran audiens.
  4. Joseph Sugarman — *The Adweek Copywriting Handbook*: Slippery Slide, First Sentence Rule, 30 psychological triggers.
  5. John Caples — *Tested Advertising Methods* (1932): formula headline teruji (How-to, daftar angka, pertanyaan).
  6. Robert Bly — *The Copywriter's Handbook*: tes 4 U's (Useful, Urgent, Unique, Ultra-specific).
- Tiap variasi hook diberi label kerangka asalnya (misalnya "Hook Point — Curiosity Gap", "Schwartz — Problem-Aware").
- Isi slide lainnya wajib relevan dan mengacu pada langkah-langkah sebelumnya.

### Visual Direction dan generate gambar
- Langkah Visual Direction menjadi sumber referensi bagaimana sistem melakukan generate visual di langkah berikutnya.
- Sediakan kemampuan upload contoh (misalnya contoh carousel dari pengguna): sistem membaca referensinya lalu mengisi otomatis isian arah visual. Kalau upload dan pembacaan gambar tidak memungkinkan di Canvas, buat alur alternatif yang jelas (tempel tautan/deskripsi contoh) dan laporkan mana yang berhasil dibuat.
- Langkah generate gambar bekerja sekaligus dari rancangan langkah-langkah sebelumnya: format dari langkah 1 (single feed atau carousel), detail dari langkah isi, referensi visual dari langkah arah visual.
- Sertakan **prompt siap salin yang netral** (tanpa label Gemini Canvas) untuk tiap gambar/slide, supaya pengguna bisa generate di AI lain seperti ChatGPT atau Higgsfield. **Format prompt WAJIB mengikuti "Format prompt siap salin per slide" di bawah** (adegan konkret per slide, sepertiga atas kosong untuk judul, full-bleed, larangan teks) — format lama yang hanya menyebut "prop visual bersih tanpa teks" TERBUKTI gagal.
- Gambar memakai sistem pembuatan gambar Gemini sendiri sebisa mungkin di dalam Canvas. Batas jujur: aplikasi Canvas pada dasarnya adalah antarmuka panduan, bukan aplikasi yang bisa memanggil API gambar secara langsung. Sampaikan batas ini ke pengguna sebelum berjanji.

### Generate gambar dan download
- Tombol generate di langkah generate HANYA muncul setelah langkah itu dikunci. Sebelum dikunci, tampilkan pesan "Kunci langkah ini dulu untuk membuka tombol Generate."
- Generate bekerja sampai berhasil dan menampilkan sejumlah gambar yang diminta (single feed 1 gambar, carousel sejumlah slide), dengan status bertahap dan log ber-timestamp per slide, seperti alur aplikasi referensi "Kreasi Layar AI".
- Setelah gambar tampil, sediakan tombol download per gambar, download semua gambar, dan tombol generate ulang per gambar dan semua gambar.
- Langkah terakhir adalah **Ceklis Akhir** seluruh tahapan (bukan scheduler/kalender), bila ruang lingkup aplikasi diputuskan berakhir di generate gambar dan caption yang siap posting. Perbarui penomoran, progres, dan teks panduan agar konsisten (tidak lagi menyebut scheduler/kalender sebagai langkah wajib).
- Variasi visual harus banyak: wajibkan upload referensi, atau tampilkan visual-visual default yang bisa dipilih (contoh Kreator Studio: 12 arah visual default dengan nama, deskripsi, palet, dan contoh tampilan mini). Pilihan visual dipakai sebagai latar kartu di langkah generate. **Sejak 28 November 2026 pukul 19.00 WIB, tiap arah visual default memakai 1 foto nyata berlisensi gratis (Unsplash) yang dimuat lewat URL — bukan lagi gradien abstrak prosedural** (lihat "Metode foto nyata lewat URL" di bawah). Latar cadangan gradien ungu brand tetap ada bila foto gagal dimuat.

### Gambar bitmap di Canvas — cara referensi dan batasnya
- Metode aplikasi referensi "Kreasi Layar AI": gambar bitmap AI sungguhan yang sudah di-generate dan disematkan sebagai data URI base64 per gaya visual, dengan alur bertahap, log, download per item, download semua, dan generate ulang. Gambarnya adalah set gambar per gaya yang sudah disematkan saat aplikasi dibuat, BUKAN panggilan API live dari dalam Canvas — ia tidak bisa generate gambar bitmap baru untuk sembarang teks pengguna secara live.
- **Peringatan keras (terverifikasi 28 November 2026): menyematkan data URI base64 raksasa membuat aplikasi rusak total** — sidebar tampil tapi konten utama kosong, preview "Something went wrong", tiga tautan berbagi berturut-turut rusak meski Gemini tiga kali mengklaim sudah memperbaiki. Karena itu: jangan sematkan base64 raksasa. Jalan keluar yang aman dan terverifikasi: kartu rancangan visual (gradien CSS + teks + tata letak sesuai arah visual) plus prompt siap salin per slide, dan unduhan berupa file kartu/prompt — dengan kotak "Batas Canvas" yang jujur di UI ("gambar bitmap AI tidak bisa di-render langsung di dalam Canvas... Untuk gambar bitmap sungguhan, salin prompt tiap slide lalu generate di Gemini.").
- **Metode foto nyata lewat URL — cara yang TERBUKTI membuat poster terlihat profesional (terverifikasi 28 November 2026 pukul 19.00 WIB, tautan https://share.gemini.google/XEBrg8jdPWl6).** Ini jawaban atas keluhan pengguna bahwa poster hasil render canvas prosedural (gradien abstrak + teks) terlihat "menggelikan" dibanding hasil kreator profesional (Photoshop/Adobe Illustrator). Langkah 6 kini memakai **foto nyata berlisensi gratis yang dimuat lewat URL langsung, BUKAN base64 dan BUKAN gradien abstrak prosedural**:
  - Sumber foto: **Unsplash** (Unsplash License, gratis komersial, tanpa atribusi), format URL `https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=1080&q=80`. Sumber lain yang lisensinya juga gratis dan boleh dipakai dengan cara yang sama: Pexels, Pixabay, Icons8 Ouch (ilustrasi 3D, gratis dengan kredit tautan). Lisensi berlaku per file — cek tiap file, jangan pakai gambar ber-watermark atau lisensi tidak jelas.
  - Cara muat: `crossOrigin='anonymous'`, Promise + **timeout 8 detik**, gambar di-cover penuh 1080×1350 dengan crop tengah; bila foto gagal dimuat, pakai **latar cadangan (gradien ungu brand)** agar ekspor JPG tetap jalan; teks tetap di atas foto dengan **scrim terang/gelap per arah visual** supaya keterbacaan terjaga. Fungsi `fitPosterTitle` (font 64px→36px, margin 76px, maks 3 baris) dan `wrapCanvasLines` dipertahankan.
  - UI harus jujur: tulis bahwa latar adalah foto berlisensi gratis dari Unsplash yang dimuat lewat URL, **bukan generate live dan bukan gambar AI Gemini**; tampilkan daftar sumber foto di Langkah 6 beserta tombol "Salin Prompt" per slide.
  - **12 arah visual Langkah 5 masing-masing punya 1 foto Unsplash** (ID tercatat di UI aplikasi): 1 Minimal Putih Bersih `photo-1497366216548-37526070297c`; 2 Bold Typografi Besar `photo-1561070791-2526d30994b5`; 3 Editorial Majalah `photo-1495020689067-958852a7765e`; 4 Pastel Lembut `photo-1557672172-298e090bd0f1`; 5 Dark Premium `photo-1519681393784-d120267933ba`; 6 Gradien Neon Ceria `photo-1550745165-9bc0b252726f`; 7 Foto Lifestyle Hangat `photo-1522202176988-66273c2fd55f`; 8 Ilustrasi Flat Warna-warni `photo-1618005182384-a83a8bd57fbe` (render 3D); 9 Retro Vintage `photo-1504711434969-e33886168f5c`; 10 Corporate Biru Profesional `photo-1486406146926-c627a92ad1ab`; 11 Earthy Hangat Alami `photo-1441974231531-c6227db76b6e`; 12 Monokrom Kontras Tinggi `photo-1493397212122-2b85dda8106b`.
  - Verifikasi: 7 poster ter-generate dan diperiksa satu per satu di pratinjau desktop (arah Minimal Putih Bersih); download JPG Slide 01 terverifikasi 1080×1350 JPEG 115 KB. **Catatan jujur: hanya arah 1 yang diuji generate langsung; 11 arah lain tercantum di daftar sumber dan dilindungi latar cadangan — jangan klaim semua arah sudah diuji satu per satu.** Pada arah Minimal Putih Bersih fotonya cukup samar tertutup scrim terang, keterbacaan teks tetap terjaga.
  - Pelajaran proses: **berikan URL foto yang sudah ditentukan persis, jangan minta Gemini memilih dan memverifikasi sendiri ID foto lewat pencarian web** — perintah seperti itu DITOLAK Gemini ("Saya tidak diprogram untuk melakukan hal itu"). Setelah penerapan sempat muncul "Something went wrong" (SyntaxError karena fungsi terpotong) — perbaiki lewat tombol "Fix error" dan verifikasi pratinjau pulih sebelum lanjut.
- **Format prompt siap salin per slide — format lama TERBUKTI gagal, format baru terverifikasi 28 November 2026 pukul 19.09 WIB (tautan terbaru https://share.gemini.google/swoM600UzHsK, XEBrg8jdPWl6 kini arsip).** Prompt lama berbunyi "Prop visual bersih tanpa teks untuk Slide 1/7, tema ..., gaya 1. Minimal Putih Bersih, catatan visual: Judul besar kontras tinggi + 1 ikon prop minimal, rasio 1080x1350" — hasil generate di ChatGPT adalah kartu gelap kosong mengambang di atas latar putih dengan 1 ikon palet kecil. Penyebabnya: (1) "tanpa teks" + "judul besar" saling bertentangan, AI menggambar kotak judul kosong; (2) tidak ada adegan yang dideskripsikan; (3) tidak ada perintah full-bleed. **FORMAT BARU yang wajib dipakai untuk prompt tiap slide** (tetap netral, tanpa label Gemini Canvas, supaya bisa dipakai di ChatGPT, Higgsfield, dan AI lain): deskripsikan SATU adegan konkret yang sesuai isi slide itu (subjek spesifik, latar/setting, benda-benda, suasana, cahaya) — adegan tiap slide HARUS berbeda dan mengikuti isi/judul slide itu sendiri; sertakan gaya visual dan palet warna dari arah visual yang dipilih di Langkah 5; sepertiga bagian atas dibiarkan kosong dan bersih untuk judul ("judul ditambahkan terpisah, jangan gambar kotak judul, jangan gambar teks apa pun"); gambar harus memenuhi seluruh frame 1080×1350 sampai ke tepi (full-bleed), "bukan kartu mengambang di atas latar putih"; akhiri dengan larangan tegas "Tanpa huruf, tanpa kata, tanpa angka, tanpa logo." Implementasi di aplikasi: fungsi `buildConcreteSceneForSlide` (memetakan adegan dari kata kunci judul/isi tiap slide, dengan fallback dari kata-kata judul slide itu sendiri) + `buildNeutralSlidePrompt` yang diperbarui; frasa lama dihapus dari prompt yang dihasilkan.
  - Contoh prompt baru Slide 1 (lengkap, terverifikasi identik di pratinjau dan tautan berbagi): "Ilustrasi 3D vertikal 1080x1350, gaya Minimal Putih Bersih (#FFFFFF, #F1F5F9, aksen #7C3AED). Adegan: robot asisten kreator berwarna ungu modern duduk di meja studio bersih, di depannya laptop terbuka dengan kanvas antarmuka visual abstrak (bentuk geometris rapi tanpa tulisan), secangkir kopi hangat dan tanaman meja kecil di samping, cahaya siang lembut dari jendela samping, bayangan halus. Sepertiga bagian atas dibiarkan kosong dan bersih untuk judul (judul ditambahkan terpisah, jangan gambar kotak judul, jangan gambar teks apa pun). Gambar harus memenuhi seluruh frame sampai ke tepi (full-bleed), bukan kartu mengambang di atas latar putih. Tanpa huruf, tanpa kata, tanpa angka, tanpa logo." Catatan: palet diambil dari arah visual Langkah 5 yang aktif, bukan dari contoh tugas.
  - Bukti tiap slide berbeda adegan: Slide 2 "[CONTOH] AKAR MASALAH REVISI" — jam pasir kaca besar di tengah meja, blok kubus abstrak berantakan berubah menjadi tangga rapi; Slide 3 "[CONTOH] KUNCI FONDASI AWAL" — meja strategi kreatif dengan figur miniatur kreator menata papan diorama visual, lensa fokus dan kompas abstrak warna #7C3AED.
  - Verifikasi: tombol "Salin Prompt" Slide 1 ditekan dan menampilkan "Prompt Slide 1 disalin."; Langkah 6 di-generate ulang di tautan berbagi dan prompt identik; tidak ada "Something went wrong"; unduhan JPG Slide 01 115 KB terverifikasi di pratinjau dan tautan berbagi. **Catatan jujur: isi prompt di unduhan JSON belum dibaca terpisah (dinyatakan memakai fungsi penyusun prompt yang sama) — jangan klaim sudah dicek di JSON.**
- Alur bertahap + log + download per item + download semua + generate ulang dari referensi tetap ditiru, hanya medianya kartu rancangan, bukan bitmap.

### Panduan sistem kerja
- Bagian panduan ("Klik untuk baca aturan lengkap") dibuat rapi: kartu terpisah per langkah dalam kolom, masing-masing berjudul tebal + isi singkat 1–2 kalimat, mudah dibuka-tutup, bukan teks panjang yang menumpuk.
- Langkah caption menampilkan isian otomatis karena sistem sudah membaca langkah-langkah sebelumnya yang sudah disubmit dan dikunci; pengguna tinggal cek hasilnya.
- Setiap platform punya tombol **salin sekali klik** untuk caption-nya. Struktur caption mengikuti skill alur kerja (per platform berbeda, pesan tetap satu, kata kunci tetap sama).

### Koneksi pihak ketiga dan mode manual
- Buat bagian **pengaturan koneksi tersendiri** untuk tiap layanan pihak ketiga (contoh: Repliz untuk penjadwalan, Google Calendar untuk event), dengan penjelasan cara menghubungkannya untuk pengguna umum.
- Jika pengguna tidak punya akses ke layanan itu, sistem tetap bisa dipakai **manual dan berdiri sendiri** tanpa ketergantungan pihak ketiga: pengguna bisa download seluruh paket gambar yang sudah di-generate sekaligus, dan setiap caption siap salin untuk masing-masing platform, lalu posting mandiri. Pastikan alur manual ini mudah dilakukan.

### Data contoh dan penyimpanan
- Aplikasi boleh memuat data contoh supaya pengguna langsung melihat cara kerjanya, tapi tandai jelas sebagai contoh dan sediakan tombol "Muat Ulang Data Contoh" dan "Kosongkan Workspace".
- Progres tersimpan di localStorage browser, jadi progres tersimpan per browser/perangkat. Sampaikan ini ke pengguna.
- Jangan simpan kredensial, data pelanggan mentah, atau angka rahasia di dalam aplikasi atau di memory bersama.

### Izin tayang
- Keputusan tayang tetap dari pengguna. Brief per akun berasal dari pengguna.
- Aplikasi tidak boleh memposting atau menjadwalkan tanpa izin tayang yang mengikat versi, kanal, dan waktu.

## Analisis kelayakan jual sebagai produk digital (tujuan akhir skill ini)

Tujuan skill ini bukan sekadar membuat aplikasi, tapi menjadi **alat pencetak aplikasi secara massive**: pengguna bisa menciptakan banyak aplikasi yang memecahkan banyak persoalan, dan aplikasi-aplikasi itu layak dijual sebagai produk digital. Karena itu, sebelum sebuah aplikasi dinyatakan layak jual, skill ini mewajibkan analisis berikut. Target ambisinya: aplikasi yang dibuat membuat hampir semua orang di segmennya tertarik — tapi angka itu adalah ambisi, bukan janji; yang diukur adalah bukti, bukan klaim.

### Aturan utama
- **Jangan jual sebelum terbukti dipakai internal.** Seperti aturan Bagusin: mulai untuk internal, baru pertimbangkan menjual sistem setelah terbukti (dipakai berulang, kualitas terjaga, hasil terukur). Aplikasi yang belum pernah menyelesaikan masalah nyata penggunanya sendiri belum layak dijual.
- **Validasi tanpa wawancara wajib.** Utamakan respons sukarela terhadap konten atau penawaran (misalnya orang mendaftar waitlist, meminta akses, atau membayar pre-order) dibanding mewajibkan wawancara.

### Checklist analisis (isi satu per satu, dengan bukti)
1. **Masalahnya nyata dan sering.** Masalah apa yang diselesaikan? Seberapa sering dialami (harian/mingguan)? Seberapa sakit (waktu terbuang, uang hilang, peluang lepas)? Masalah yang jarang atau tidak sakit tidak layak dijual, betapa pun bagusnya aplikasinya.
2. **Siapa pembelinya, spesifik.** Satu segmen yang jelas (bukan "semua orang"): siapa mereka, apa pekerjaannya, berapa daya belinya, di mana mereka berkumpul. Kalau segmennya "semua orang", aplikasinya belum tajam.
3. **Bukti permintaan, bukan dugaan.** Minimal satu dari: waitlist yang terisi sukarela, pre-order berbayar, orang yang meminta akses setelah melihat demo, atau pemakaian berulang oleh pengguna internal selama minimal 2 minggu. Tanpa satu pun bukti ini, statusnya "belum teruji", bukan "layak jual".
4. **Nilai yang dijanjikan vs harga.** Tulis satu kalimat nilai ("aplikasi ini membuat pengguna bisa X dalam Y menit, tanpa Z") dan bandingkan dengan harga yang diminta. Pembeli harus merasa nilai yang didapat minimal 10 kali lipat dari harga yang dibayar. Tentukan model harga: sekali bayar, langganan, atau per aplikasi.
5. **Beda dari alternatif gratis.** Apa yang membuat aplikasi ini lebih baik dari cara manual, spreadsheet, atau AI chat biasa? Kalau jawabannya hanya "lebih rapi", belum cukup — harus ada yang tidak bisa didapat dari alternatif gratis (misalnya alur terkunci yang memaksa kualitas, rekomendasi yang relevan dengan langkah sebelumnya, mode manual tanpa pihak ketiga).
6. **Mudah dipakai dalam 5 menit pertama.** Pengguna baru harus bisa menghasilkan sesuatu yang berguna dalam 5 menit pertama tanpa panduan panjang: data contoh yang jelas, langkah 1 yang tidak terkunci, rekomendasi AI di bagian penting. Kalau butuh penjelasan panjang, aplikasinya belum sederhana.
7. **Bukti sosial dan hasil nyata.** Kumpulkan hasil nyata dari pemakaian internal (misalnya "operator menyelesaikan 1 konten dalam X menit", "Y konten terbit dan terverifikasi"). Jangan memakai testimoni yang dibuat-buat atau angka yang belum terverifikasi.
8. **Skor kelayakan jual.** Beri nilai 1–5 untuk tiap poin 1–7. Aplikasi layak dijual hanya jika totalnya minimal 28 dari 35 DAN poin 3 (bukti permintaan) minimal 4. Di bawah itu, kembali perbaiki masalah, segmen, atau buktinya — jangan memaksakan penjualan.

### Setelah dinyatakan layak jual
- Siapkan halaman penawaran: ide besar, masalah yang diselesaikan, demo atau tangkapan layar, harga, dan cara pakai.
- Mulai dari satu segmen kecil, ukur respons sukarela, lalu perluas hanya jika hasilnya terbukti.
- Setiap aplikasi yang dicetak dengan skill ini dicatat: ide besar, masalah, segmen, bukti permintaan, harga, dan skor kelayakan — supaya pola aplikasi yang laku bisa diulang.

## Batas dan kegagalan yang pernah terjadi (28 November 2026)

- **Limit Gemini.** Pernah muncul "Limit reached. Resets 6:12 PM" saat memperbarui aplikasi. Kadang permintaan tetap terkirim dan Gemini tetap merespons; kadang tidak. Kalau limit memblokir, laporkan apa adanya dan tawarkan menunggu reset atau upgrade (Boss meng-upgrade lewat voucher Play Store yang ditukar jadi saldo, lalu upgrade lewat aplikasi Gemini di HP supaya saldo Play bisa dipakai).
- **Preview rusak setelah pembaruan.** Pernah terjadi: jawaban Gemini kosong, preview menampilkan kode sumber sebagai teks, atau error `SyntaxError` / `ReferenceError` dan "Something went wrong". Penanganannya: pakai tombol "Fix error" Gemini; kalau gagal, kembalikan Canvas ke versi terakhir yang tampil benar, lalu lanjutkan perbaikan dari sana. Jangan membuat aplikasi baru untuk menutupi error.
- **Penolakan aneh dari Gemini.** Tombol "Fix error" pernah menjawab tidak bisa membantu, dan satu permintaan penulisan ulang pernah ditolak. Kalau terjadi, ulangi permintaan dengan kata yang lebih spesifik atau kembalikan ke versi terakhir yang benar.
- **Pulihkan ke versi 10 poin setelah pemulihan darurat (terverifikasi 28 November 2026, tautan https://share.gemini.google/NX2UDct5j9QH).** Pemulihan darurat 8 langkah (file HTML statis) memang menyelamatkan aplikasi, tapi menghilangkan fungsi awal — pengguna menilai aplikasi rusak dan tidak sesuai fungsi awal. Pemulihan yang benar: kembalikan SEMUA fitur versi 10 poin (9 langkah lengkap: Langkah 1 tidak auto-lock, Langkah 2 dropdown 14 niche + 3 tombol rekomendasi AI, Langkah 3 panel rekomendasi AI, Script Builder dengan 6 sumber hook, Langkah 5 upload referensi + 12 kartu visual, Langkah 6 generate, Langkah 7 caption otomatis, Langkah 8 Repliz, Langkah 9 Google Calendar, sidebar penuh bisa di-scroll, progres tersimpan di localStorage), lalu verifikasi tiap langkah satu per satu di tautan berbagi terbaru. **Langkah 6 pada versi yang dipulihkan:** poster JPG bitmap nyata 1080×1350 yang di-render lewat canvas (download per gambar, download semua, download JSON, generate ulang per slide yang mengganti varian) — latarnya latar gaya abstrak pastel yang disematkan ringan, BUKAN foto bitmap AI per gaya visual; batas ini ditulis jujur di UI Langkah 6 dan prompt netral siap salin per slide tetap tersedia untuk ChatGPT/Higgsfield. Jangan memaksakan penyematan base64 fotografis bila preview sudah berfungsi.
- **Perbaikan gambar Langkah 6 — foto nyata lewat URL (terverifikasi 28 November 2026 pukul 19.00 WIB, tautan saat itu https://share.gemini.google/XEBrg8jdPWl6, menggantikan uX5BkxM5wANd; tautan terbaru kini https://share.gemini.google/swoM600UzHsK setelah pembaruan template prompt 19.09 WIB).** Catatan pada butir "Pulihkan ke versi 10 poin" di atas tentang latar abstrak pastel kini **sudah tidak berlaku**: Langkah 6 memakai foto nyata Unsplash lewat URL langsung (cara muat, daftar 12 ID foto, dan batas verifikasinya ada di "Metode foto nyata lewat URL" di atas). Tautan uX5BkxM5wANd kini arsip versi sebelum perbaikan gambar. Pelajaran proses dari perbaikan ini: (1) jangan minta Gemini memilih dan memverifikasi sendiri ID foto lewat pencarian web — perintah itu ditolak, berikan URL foto yang sudah ditentukan persis; (2) penerapan sempat memunculkan "Something went wrong" (SyntaxError karena fungsi terpotong) — perbaiki lewat tombol "Fix error", lalu verifikasi pratinjau pulih sebelum lanjut; (3) jangan klaim semua arah visual sudah diuji satu per satu bila yang diuji langsung hanya satu arah.
- **Aplikasi Canvas tidak bisa memanggil API eksternal** (Repliz, Canva, dan sejenisnya) dan tidak bisa benar-benar me-render gambar seperti aplikasi penuh. Penjadwalan dan publikasi tetap berjalan lewat layanan aslinya dan lewat Muse. Sampaikan batas ini di awal, jangan menjanjikan otomatisasi penuh.
- **Dua agen tidak boleh mengedit aplikasi yang sama bersamaan.** Selalu lanjutkan perbaikan lewat tugas browser yang sama.

## Penyimpanan skill

- Skill ini disimpan di repo privat bagusin-skills (`https://github.com/emailbagusinid/bagusin-skills`), folder `skills/aplikasi/gemini-canvas-app/`, terpisah dari `skills/konten-sosial/carousel-feed/`.
- File: `SKILL.md` (ini), `skill.yaml`, `chatgpt-instructions.md`, `claude-skill.md`.
- Aturan Boss (28 November 2026): apa pun yang diperintahkan Boss dan sudah terverifikasi hasilnya, langsung masukkan ke skill, tanpa menunggu diminta lagi.
