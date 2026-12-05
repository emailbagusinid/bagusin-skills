# Skill: Google AI Studio App Builder

## Apa ini

Skill ini mengubah sebuah alur kerja yang sudah terverifikasi (misalnya skill carousel-feed) menjadi aplikasi interaktif di **Google AI Studio** (https://aistudio.google.com/apps, mode **Build**): satu aplikasi web sungguhan yang memandu pengguna langkah demi langkah dari ide sampai hasil, dengan rekomendasi AI di bagian-bagian penting, penguncian tiap langkah, dan mode manual yang tetap jalan tanpa ketergantungan pihak ketiga.

Perbedaan yang paling penting dibanding pendahulunya (skill gemini-canvas-app): aplikasi AI Studio **bisa memanggil model Gemini secara live lewat Gemini API key** — termasuk model gambar **Nano Banana** — sehingga aplikasi bisa men-generate gambar bitmap sungguhan mengikuti teks pengguna secara live, di dalam aplikasi itu sendiri. Ini yang tidak bisa dilakukan Gemini Canvas.

Skill ini **terpisah** dari skill carousel-feed. Skill carousel-feed berisi alur kerja kontennya; skill ini berisi cara mengubah alur kerja apa pun menjadi aplikasi Google AI Studio. Contoh pertama yang dibangun dengan skill ini: **Bagusin Kreator Studio** (mulai dibangun di AI Studio 28 November 2026, setelah versi Gemini Canvas-nya dihentikan).

## Kenapa Google AI Studio, bukan Gemini Canvas

Keputusan Boss, 28 November 2026 (voice call): **BERHENTI untuk Gemini Canvas, pembuatan aplikasi pindah ke Google AI Studio.**

Alasan yang terverifikasi lewat pengalaman membangun Bagusin Kreator Studio di Canvas sepanjang 28 November 2026:

- **Gemini Canvas hanya pratinjau HTML statis tanpa akses API.** Aplikasi Canvas tidak bisa memanggil API eksternal dan tidak bisa men-generate gambar secara live dari dalam aplikasi. Satu-satunya cara menampilkan gambar bitmap di Canvas adalah gambar yang sudah di-generate sebelumnya lalu disematkan di dalam kode sebagai data URI base64 per gaya visual (cara aplikasi referensi "Kreasi Layar AI").
- **Menyematkan base64 raksasa merusak aplikasi total — 3 kali.** Sidebar tampil tapi konten utama kosong, preview "Something went wrong", tiga tautan berbagi berturut-turut rusak meski Gemini tiga kali mengklaim sudah memperbaiki. Jalan keluar amannya (kartu rancangan visual + prompt siap salin) memang menyelamatkan aplikasi, tapi hasilnya bukan gambar sungguhan — dan pengguna menilai aplikasi itu rusak dan tidak sesuai fungsi awal.
- **Google AI Studio mode Build membuat aplikasi sungguhan** yang memakai Gemini API key dan bisa memanggil model gambar Nano Banana secara live. Gambar di-generate mengikuti teks pengguna saat itu juga, bukan disematkan dulu.
- Tautan Canvas versi final (https://share.gemini.google/uX5BkxM5wANd) tetap disimpan sebagai arsip produk yang akan dijual. Jangan membangun aplikasi baru di Canvas lagi untuk kebutuhan yang butuh generate gambar live.

## Kapan dipakai

- Pengguna meminta alur kerja yang sudah ada dijadikan aplikasi / sistem / tool di Google AI Studio.
- Pengguna meminta aplikasi baru yang memandu langkah demi langkah dengan rekomendasi AI, penguncian tiap langkah, dan generate gambar live di dalam aplikasi.
- Jangan dipakai untuk sekadar membuat satu konten (pakai skill alur kerjanya langsung), dan jangan dipakai untuk membangun prototipe web di Muse (itu pekerjaan artifact, bukan AI Studio).

## Prasyarat

1. **Goal dan ide besar pengguna sudah diketahui.** Sebelum blueprint ditulis dan sebelum aplikasi dibangun, tanyakan dulu dan catat: ide besar aplikasi ini bagi penggunanya seperti apa yang diharapkan, siapa penggunanya, masalah apa yang diselesaikan aplikasi ini, dan hasil apa yang diharapkan dari pemakaian aplikasi. Jangan membangun aplikasi sebelum keempat hal ini jelas. Lihat "Langkah 0" di bawah.
2. **Alur kerja yang sudah terverifikasi.** Aplikasi AI Studio dibangun dari blueprint, bukan dari nol. Blueprint ditulis dulu dari skill alur kerja yang sudah terbukti lewat hasil nyata (contoh: carousel 1 yang sudah tayang dan terverifikasi terbit). Jangan membangun aplikasi dari alur yang belum teruji.
3. **Blueprint v1.0.** Satu dokumen berisi: nama sistem, prinsip yang tidak boleh dilanggar, daftar menu/langkah berurutan, model data satu record, integrasi, kebutuhan otomatisasi latar belakang, prompt sistem untuk AI Studio, dan batas. Simpan di folder file goal/proyek.
4. **Akun Google pemilik aplikasi.** Tentukan akun mana yang menjadi pemilik aplikasi di AI Studio, dan minta izin memakai browser dengan akun itu. Login Google dilakukan lewat Secure Vault, tidak pernah lewat chat.
5. **Gemini API key.** Aplikasi AI Studio memanggil model Gemini lewat API key. Key dibuat di AI Studio (tombol "Get API key" / "Create API key", sekali klik, akun Google biasa sudah cukup, tanpa kartu kredit untuk memulai). **Jangan pernah meminta API key lewat chat, jangan menyimpan API key di file biasa, dan jangan menempelkannya di kode aplikasi yang dibagikan.** Untuk aplikasi yang dipakai umum/produksi, gunakan ephemeral token (token sementara) sesuai anjuran Google, bukan API key yang ditanam di aplikasi. Simpan key hanya lewat Secure Vault.
6. **Nama sistem diputuskan pengguna.** Tawarkan 2–3 opsi nama, pengguna memilih satu. Nama yang dipilih dipakai konsisten di aplikasi, blueprint, dan skill.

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
- Tulis prompt sistem untuk AI Studio di dalam blueprint (bagian 7 blueprint Bagusin Kreator Studio adalah contohnya — ganti sebutan "Google Canvas" menjadi "Google AI Studio").
- Catat keputusan yang hanya bisa dibuat manusia: siapa memberi ACC strategi, siapa memberi izin tayang, dan bahwa izin tayang mengikat versi, kanal, dan waktu.
- Catat kebutuhan API-nya: model teks Gemini untuk rekomendasi, model gambar Nano Banana untuk generate gambar live, dan bagaimana API key dikelola (Secure Vault; ephemeral token untuk pemakaian umum).

### 2. Bangun aplikasi baru di Google AI Studio mode Build lewat browser
- Buka https://aistudio.google.com/apps dengan akun pemilik. Periksa dulu daftar aplikasi yang sudah ada — jangan menimpa aplikasi lain.
- Buat aplikasi **BARU** di mode **Build** dengan nama yang sudah dipilih: deskripsikan aplikasi dalam bahasa sehari-hari, AI Studio menulis kodenya dan menampilkan preview yang bisa diklik.
- Tempel prompt sistem dari blueprint beserta daftar menu/langkahnya.
- Tema visual mengikuti brand (contoh Bagusin: ungu gelap #221C35, ungu #7C3AED, ungu muda #F5F3FF).
- Pastikan aplikasi memakai Gemini API key untuk dua hal: (a) rekomendasi teks di langkah-langkah penting, (b) generate gambar live lewat Nano Banana di langkah generate.
- Perbaikan dan perubahan berikutnya **selalu** dilakukan di aplikasi yang sama, bukan dengan membuat aplikasi baru.

### 3. Verifikasi di preview DAN tautan berbagi
- Setelah dibuat, uji aplikasi di preview AI Studio: klik tiap menu satu per satu, kunci tiap langkah, jalankan generate gambar live dan pastikan gambar bitmap sungguhan muncul mengikuti teks pengguna.
- Lalu buka **tautan berbagi (share link)** aplikasi di tab baru dan ulangi pemeriksaan yang sama. Preview bukan bukti: ada fitur yang tampil di preview tapi hilang di tautan berbagi (pernah terjadi pada sidebar di Canvas).
- Verifikasi di viewport desktop **dan** mobile (atau minimal viewport HP sempit).
- Kriteria "generate gambar sempurna" yang harus lolos sebelum aplikasi dinyatakan tuntas: gambar bitmap nyata (bukan kartu gradien CSS + teks), mengikuti isi slide dan arah visual yang dipilih, teks terbaca rapi, ukuran ekspor 1080×1350 (rasio 4:5), download per gambar dan download semua berfungsi, generate ulang menghasilkan varian yang berbeda.

### 4. Aturan tautan berbagi — PENTING
- Setiap kali selesai memperbarui, ambil tautan berbagi terbaru, buka dan verifikasi isinya, lalu berikan tautan terbaru itu ke pengguna dan catat di memory. Jangan pernah memberikan tautan lama setelah ada pembaruan.
- Simpan riwayat tautan dengan tanggal dan isi perubahannya di memory.

### 5. Iterasi perbaikan
- Kumpulkan masukan pengguna per langkah, lalu sampaikan ke AI Studio dalam satu pesan perbaikan yang sama di percakapan/aplikasi yang sama.
- Jika dua perbaikan menyentuh aplikasi yang sama, kirimkan sebagai kelanjutan tugas browser yang sama supaya tidak ada dua agen yang mengedit bersamaan.
- Setelah perbaikan, ulangi langkah 3 dan 4 (verifikasi di preview dan tautan berbagi terbaru).
- Kerjakan sampai tuntas: aplikasi dinyatakan selesai hanya kalau semua langkah terverifikasi berfungsi DAN generate gambar live lolos kriteria di langkah 3. Jangan berhenti di "sudah dibuat" kalau gambarnya belum keluar sempurna.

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

### Visual Direction dan generate gambar LIVE
- Langkah Visual Direction menjadi sumber referensi bagaimana sistem melakukan generate visual di langkah berikutnya.
- Sediakan kemampuan upload contoh (misalnya contoh carousel dari pengguna): sistem membaca referensinya lalu mengisi otomatis isian arah visual. AI Studio mendukung upload gambar sebagai referensi — pakai kemampuan itu; kalau satu referensi tidak terbaca, sediakan alur alternatif yang jelas (tempel tautan/deskripsi contoh) dan laporkan mana yang berhasil dibuat.
- Langkah generate gambar bekerja sekaligus dari rancangan langkah-langkah sebelumnya: format dari langkah 1 (single feed atau carousel), detail dari langkah isi, referensi visual dari langkah arah visual.
- **Generate gambar LIVE lewat Nano Banana (ini inti skill ini).** Aplikasi memanggil model gambar Gemini (Nano Banana) lewat Gemini API key, di dalam aplikasi, saat pengguna menekan Generate. Gambar yang keluar adalah bitmap sungguhan yang mengikuti teks slide dan arah visual yang dipilih — bukan gambar yang disematkan dulu, bukan kartu gradien, bukan latar abstrak.
  - Nano Banana bisa membuat gambar dari teks, mengeditnya lewat beberapa putaran, dan menggabungkan sampai 14 gambar referensi (misalnya produk + latar). Resolusi 1K, 2K, dan 4K. Setiap gambar membawa SynthID, watermark tak terlihat Google yang menandai gambar itu buatan AI — sampaikan ini ke pengguna.
  - Prompt tiap slide disusun otomatis dari isi slide yang dikunci + arah visual yang dipilih. Sertakan juga **prompt siap salin yang netral** untuk tiap gambar/slide, supaya pengguna bisa generate di AI lain seperti ChatGPT atau Higgsfield bila perlu.
  - Variasi visual harus banyak: wajibkan upload referensi, atau tampilkan visual-visual default yang bisa dipilih (contoh Kreator Studio: 12 arah visual default dengan nama, deskripsi, palet, dan contoh tampilan mini). Pilihan visual dipakai sebagai arah prompt di langkah generate.

### Generate gambar dan download
- Tombol generate di langkah generate HANYA muncul setelah langkah itu dikunci. Sebelum dikunci, tampilkan pesan "Kunci langkah ini dulu untuk membuka tombol Generate."
- Generate bekerja sampai berhasil dan menampilkan sejumlah gambar yang diminta (single feed 1 gambar, carousel sejumlah slide), dengan status bertahap dan log ber-timestamp per slide, seperti alur aplikasi referensi "Kreasi Layar AI".
- Setelah gambar tampil, sediakan tombol download per gambar, download semua gambar, dan tombol generate ulang per gambar dan semua gambar. Generate ulang harus menghasilkan varian yang benar-benar berbeda.
- Langkah terakhir adalah **Ceklis Akhir** seluruh tahapan (bukan scheduler/kalender), bila ruang lingkup aplikasi diputuskan berakhir di generate gambar dan caption yang siap posting. Perbarui penomoran, progres, dan teks panduan agar konsisten (tidak lagi menyebut scheduler/kalender sebagai langkah wajib).
- **Jangan pernah menyematkan gambar sebagai base64 raksasa di dalam kode aplikasi.** Itu cara Canvas dan sudah terbukti merusak aplikasi total 3 kali. Di AI Studio, gambar di-generate live lewat API — tidak ada yang perlu disematkan.

### Panduan sistem kerja
- Bagian panduan ("Klik untuk baca aturan lengkap") dibuat rapi: kartu terpisah per langkah dalam kolom, masing-masing berjudul tebal + isi singkat 1–2 kalimat, mudah dibuka-tutup, bukan teks panjang yang menumpuk.
- Langkah caption menampilkan isian otomatis karena sistem sudah membaca langkah-langkah sebelumnya yang sudah disubmit dan dikunci; pengguna tinggal cek hasilnya.
- Setiap platform punya tombol **salin sekali klik** untuk caption-nya. Struktur caption mengikuti skill alur kerja (per platform berbeda, pesan tetap satu, kata kunci tetap sama).

### Koneksi pihak ketiga dan mode manual
- Buat bagian **pengaturan koneksi tersendiri** untuk tiap layanan pihak ketiga (contoh: Repliz untuk penjadwalan, Google Calendar untuk event), dengan penjelasan cara menghubungkannya untuk pengguna umum.
- Jika pengguna tidak punya akses ke layanan itu, sistem tetap bisa dipakai **manual dan berdiri sendiri** tanpa ketergantungan pihak ketiga: pengguna bisa download seluruh paket gambar yang sudah di-generate sekaligus, dan setiap caption siap salin untuk masing-masing platform, lalu posting mandiri. Pastikan alur manual ini mudah dilakukan.

### Data contoh dan penyimpanan
- Aplikasi boleh memuat data contoh supaya pengguna langsung melihat cara kerjanya, tapi tandai jelas sebagai contoh dan sediakan tombol "Muat Ulang Data Contoh" dan "Kosongkan Workspace".
- Progres tersimpan per browser/perangkat. Sampaikan ini ke pengguna.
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
5. **Beda dari alternatif gratis.** Apa yang membuat aplikasi ini lebih baik dari cara manual, spreadsheet, atau AI chat biasa? Kalau jawabannya hanya "lebih rapi", belum cukup — harus ada yang tidak bisa didapat dari alternatif gratis (misalnya alur terkunci yang memaksa kualitas, rekomendasi yang relevan dengan langkah sebelumnya, generate gambar live mengikuti teks, mode manual tanpa pihak ketiga).
6. **Mudah dipakai dalam 5 menit pertama.** Pengguna baru harus bisa menghasilkan sesuatu yang berguna dalam 5 menit pertama tanpa panduan panjang: data contoh yang jelas, langkah 1 yang tidak terkunci, rekomendasi AI di bagian penting. Kalau butuh penjelasan panjang, aplikasinya belum sederhana.
7. **Bukti sosial dan hasil nyata.** Kumpulkan hasil nyata dari pemakaian internal (misalnya "operator menyelesaikan 1 konten dalam X menit", "Y konten terbit dan terverifikasi"). Jangan memakai testimoni yang dibuat-buat atau angka yang belum terverifikasi.
8. **Skor kelayakan jual.** Beri nilai 1–5 untuk tiap poin 1–7. Aplikasi layak dijual hanya jika totalnya minimal 28 dari 35 DAN poin 3 (bukti permintaan) minimal 4. Di bawah itu, kembali perbaiki masalah, segmen, atau buktinya — jangan memaksakan penjualan.

### Setelah dinyatakan layak jual
- Siapkan halaman penawaran: ide besar, masalah yang diselesaikan, demo atau tangkapan layar, harga, dan cara pakai.
- Mulai dari satu segmen kecil, ukur respons sukarela, lalu perluas hanya jika hasilnya terbukti.
- Setiap aplikasi yang dicetak dengan skill ini dicatat: ide besar, masalah, segmen, bukti permintaan, harga, dan skor kelayakan — supaya pola aplikasi yang laku bisa diulang.

## Batas dan kegagalan yang pernah terjadi

- **Jangan membangun aplikasi yang butuh generate gambar live di Gemini Canvas.** Canvas tidak bisa memanggil API; gambar harus disematkan sebagai base64, dan penyematan base64 raksasa merusak aplikasi total 3 kali (28 November 2026). Keputusan Boss 28 Nov 2026: pembuatan aplikasi pindah ke Google AI Studio. Arsip Canvas terakhir: https://share.gemini.google/NX2UDct5j9QH.
- **Kuota Free Tier Nano Banana 2.1 bisa 0 — generate langsung gagal total (terverifikasi 28 November 2026).** Saat menguji aplikasi Bagusin Kreator Studio di AI Studio (https://aistudio.google.com/apps/7737a9e5-3328-49b1-b701-fa21d75e1572), generate langsung Slide 1 dengan Nano Banana 2.1 kena HTTP 429 dan ketiga retry (30/60/120 detik) juga gagal. Pesan API: "Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, model: gemini-nano-banana-2.1... Please retry in 20h31m10.232s" — limit Free Tier 0 untuk model ini, tercatat ~18.27 WIB. Tidak ada satu pun poster yang berhasil di-generate langsung hari itu; generate langsung baru bisa dicoba lagi setelah kuota pulih (sekitar 15.00 WIB keesokan hari) atau dengan API key berbayar. **Jalur gratis yang TERBUKTI berfungsi penuh saat ini: generate gambar dulu di aplikasi Gemini (gemini.google.com) atau Google Flow (flow.google) secara gratis, lalu upload hasilnya ke aplikasi** — 7 gambar berhasil di-upload (satu per slide), tersimpan di IndexedDB, "Poster jadi: 7/7 slide", dan download JPG-nya terverifikasi (322 KB). Karena itu aplikasi WAJIB punya jalur upload gratis ini, dan UI harus menulis jujur: generate langsung memakai API key dan berbayar sekitar $0,034 per gambar 1K, sedangkan jalur gratisnya adalah generate di Gemini app/Flow lalu upload. Jangan pernah mengklaim poster tampil sebagai hasil generate langsung kalau sebenarnya itu gambar referensi yang di-upload sebagai pengganti uji.
- **Atasi 429 dengan generate berurutan + retry backoff (terverifikasi 28 November 2026).** Model diganti dari gemini-2.5-flash-image (deprecated) ke Nano Banana 2.1 (gemini-nano-banana-2.1); pastikan lewat grep tidak ada lagi string model lama di proyek. Generate berurutan dengan jeda 12 detik antar panggilan (bukan paralel), retry 429 otomatis maksimal 3 kali dengan backoff 30, lalu 60, lalu 120 detik, lengkap dengan hitung mundur dan tombol "Coba Lagi" per slide. Tombol "Generate Semua Gambar Sekaligus" HANYA muncul setelah langkah generate dikunci. Tambahkan tombol "Generate Slide" per slide dan "Generate Ulang" (ganti varian).
- **Tangani gagal generate caption supaya aplikasi tidak layar putih (terverifikasi 28 November 2026).** Saat generate caption gagal (HTTP 503 model overload), aplikasi sempat layar putih (TypeError .length dari hasil undefined). Perbaikannya: null-safe, banner error, tombol "Coba Lagi", dan caption cadangan otomatis dari script yang dikunci. Audit langkah 2, 3, 4 terhadap pola yang sama.
- **Harga model bisa berubah.** Google mengumumkan kenaikan harga model per 1 Desember 2026 dan 1 Januari 2027; cek halaman harga sebelum merencanakan pemakaian yang bergantung pada biaya tertentu.
- **Model yang tersedia bisa berubah.** Daftar model gambar/video di AI Studio berubah dari waktu ke waktu (misalnya Veo 3.1 preview ditarik Oktober 2026); cek daftar model sebelum merencanakan fitur yang bergantung pada satu model tertentu.
- **Preview rusak setelah pembaruan.** Kalau pembaruan membuat preview error (jawaban kosong, kode sumber tampil sebagai teks, `SyntaxError` / `ReferenceError`), pakai tombol perbaikan AI Studio; kalau gagal, kembalikan aplikasi ke versi terakhir yang tampil benar, lalu lanjutkan perbaikan dari sana. Jangan membuat aplikasi baru untuk menutupi error.
- **Aplikasi AI Studio tidak bisa memposting atau menjadwalkan sendiri** ke Repliz, Canva, dan sejenisnya tanpa integrasi yang memang disediakan. Penjadwalan dan publikasi tetap berjalan lewat layanan aslinya dan lewat Muse. Sampaikan batas ini di awal, jangan menjanjikan otomatisasi penuh.
- **Dua agen tidak boleh mengedit aplikasi yang sama bersamaan.** Selalu lanjutkan perbaikan lewat tugas browser yang sama.

## Penyimpanan skill

- Skill ini disimpan di repo privat bagusin-skills (`https://github.com/emailbagusinid/bagusin-skills`), folder `skills/aplikasi/google-ai-studio-app/`, terpisah dari `skills/konten-sosial/carousel-feed/` dan dari `skills/aplikasi/gemini-canvas-app/` (skill lama yang sudah tidak dipakai).
- File: `SKILL.md` (ini), `skill.yaml`, `chatgpt-instructions.md`, `claude-skill.md`.
- Aturan Boss (28 November 2026): apa pun yang diperintahkan Boss dan sudah terverifikasi hasilnya, langsung masukkan ke skill, tanpa menunggu diminta lagi.
