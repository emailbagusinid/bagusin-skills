---
name: scalev-meta-ads-setup
description: Setup dan audit Scalev untuk Meta Ads (Pixel, Conversions API, event Purchase riil) serta membangun campaign Meta Ads bagusin di Ads Manager. Pakai setiap kali membahas tracking, pixel, CAPI, Page, atau iklan Meta di Scalev/Ads Manager.
---

# Scalev x Meta Ads (bagusin)

## Prinsip
- Purchase hanya boleh mewakili pembayaran yang sah, bukan formulir terkirim atau bukti transfer yang belum diverifikasi.
- Audit dulu (read-only), sampaikan rencana perubahan, tunggu persetujuan, baru simpan atau terbitkan.
- Semua campaign dibuat sebagai DRAFT. Jangan klik "Terbitkan"/"Tinjau dan Terbitkan" tanpa persetujuan eksplisit pengguna (perintah langsung seperti "Terbitkan seluruh iklan" = persetujuan).
- Token CAPI, password, login OAuth, CAPTCHA/checkpoint "confirm you're human", dan centang persetujuan Ketentuan Meta dikerjakan pengguna sendiri. Jangan meminta token ditempel di chat.
- Data berikut adalah potret 3 Des 2026. Selalu cek ulang di layar sebelum bertindak.
- Jangan memasang pixel bagusin ke portfolio bisnis lain (mis. EPI atau Arva).
- Di awal setiap sesi Ads Manager: cocokkan NAMA dan ID akun iklan (selector + `act=` di URL) serta set data yang dipilih di ad set. Pelajaran 1 Des 2026: akun 1138024242475366 dipakai tanpa cek nama dan pixel baru dibuat di sana.

## Aset
| Aset | Nilai |
|---|---|
| Bisnis Scalev | Bagusin (app.scalev.com), toko Bagusin's Store |
| Domain | bagusin.web.id, bagusin.myscalev.com |
| LP KreasiLayar | A: https://bagusin.web.id/kreasi-ai-a (creator), B: https://bagusin.web.id/kreasi-ai-b (business). Pakai domain bagusin.web.id: checkout ada di bagusin.web.id/checkout-a, jadi LP di bagusin.myscalev.com membuat pengunjung pindah domain (cookie _fbp/_fbc dan UTM bisa hilang). Domain bagusin.myscalev.com masih aktif di Scalev > Settings > Domain. |
| Portfolio Meta | PT Bagusin Kreasi Teknologi (2377644826342704) |
| Akun iklan aktif | Bagusin - Produk Digital (1467416168265592) |
| Set data target | Kreasi Layar AI (1217169717637522), terhubung ke akun iklan di atas, belum menerima aktivitas |
| Page | Bagusin Kreasi AI Studio, dibuat di portfolio 3 Des 2026 (cek status; awalnya portfolio tidak punya Page) |
| Instagram | @bagusin.ai (ID 17841426926317651), dimiliki portfolio PT Bagusin Kreasi Teknologi sejak 3 Des 2026, jadi identitas Instagram di 12 iklan |
| Pixel lama di Scalev | Bagusin (1761228928901598), akun Facebook yang sedang login tidak punya akses |
| Bukan pixel web | Bagusin Kreasi AI (1199154075886102), sumber data aplikasi |
| Pixel 4696131443996809 | Disebut pemilik 3 Des 2026. Tidak ada di portfolio PT Bagusin (hanya 2 sumber data di atas), akun Echy tidak punya akses, dan tidak terpasang di Scalev. Jangan dipakai sebelum pemilik memastikan ulang asal-usulnya. |
| Akun lama (jangan dipakai) | 01 bagusin produk digital (1138024242475366), diakses lewat akun FB yang kena checkpoint |

## Akses browser (Claude in Chrome)
- Ada beberapa Chrome terhubung. Pakai `list_connected_browsers` lalu `select_browser`; cek siapa yang login sebelum bekerja.
- Profil yang punya akses ke portfolio PT Bagusin Kreasi Teknologi: akun Facebook "Echy Caeumz" (UI Bahasa Indonesia).
- URL Ads Manager: `https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=1467416168265592&business_id=2377644826342704`. Tanpa akses, Meta diam-diam mengalihkan ke akun pribadi; cek `act=` di URL akhir.

## Struktur campaign KreasiLayar (BGS_KL_PURCHASE_ID_TEST_V01)
- Sumber: `D:\AI WORKSPACE\MetaAds\CAMPAIGN_BUILD_SHEET_BGS_KL_PURCHASE_ID_TEST_V01.md` (copy semua iklan).
- Campaign: Penjualan (Sales), Lelang, Anggaran set iklan (ABO). Matikan "Bagikan hingga 20% anggaran Anda dengan set iklan lainnya" agar uji LP A vs B adil.
- Ad set: Situs web, set data Kreasi Layar AI, peristiwa **Pembelian** (cari "Pembelian", bukan "Purchase", di UI Indonesia), Volume tertinggi, Rp250.000/hari, Indonesia 18+, Advantage+ Audience & Placements.
  - AS01_BROAD_CREATOR_LPA → LP A, iklan A01/A02/A03.
  - AS02_BROAD_BUSINESS_LPB → LP B, iklan B01/B02/B03.
- Iklan: 12 = 6 video + 6 gambar (`<kode>_VID`, `<kode>_IMG`), CTA Shop now / Beli Sekarang.
- UTM: `utm_source=meta&utm_medium=paid_social&utm_campaign=kreasilayar_purchase_test&utm_content={{ad.name}}&utm_term={{adset.name}}&campaign_id={{campaign.id}}&adset_id={{adset.id}}&ad_id={{ad.id}}`
- Media: video `D:\AI WORKSPACE\MetaAds\_upload_meta_video\` (salinan <10MB), gambar `D:\AI WORKSPACE\MetaAds\Ad Creatives\`. 4:5 untuk grup Feeds dan Right column, 9:16 untuk grup Stories/Reels. Video tidak tayang di Desktop right column; gambar bisa.
- Media tidak ikut pindah antar akun iklan; upload ulang di akun baru.

## Status build (3 Des 2026)
- Akun 1467416168265592: campaign 120256207426300161, AS01 120256207426290161, AS02 120256207433250161 (Purchase, Rp250rb/hari). DITERBITKAN 3 Des 2026; tanggal selesai 8 Des 2026 (AS01 07.17, AS02 07.19 WIB) = tes 5 hari ±Rp2,5 juta. Jika publish mundur, geser tanggal selesai.
- 12 iklan draft lengkap (nama, Page Bagusin Kreasi AI Studio, LP, UTM, media 4:5 + 9:16, teks, CTA Belanja sekarang, enhancement off): AS01 = A01_WowEffect / A02_ProductDemo / A03_BeginnerFriendly `_VID`/`_IMG`; AS02 = B01_BusinessOpportunity / B02_FacelessMedia / B03_ValueStack `_VID`/`_IMG`.
- Iklan kosong "Iklan Penjualan Baru" (120256207426310161) sudah dihapus.
- 12 iklan diterbitkan 3 Des 2026 (status awal Memproses/Sedang Ditinjau); URL Situs Web semua iklan sudah diganti ke bagusin.web.id.
- Page Bagusin Kreasi AI Studio (profil 61597241037003): foto profil, sampul, dan website sudah dipasang; email & WhatsApp belum.
- @bagusin.ai terhubung (3 Des 2026); 12 iklan lengkap tanpa tanda "tidak lengkap". Akun baru bagusinkreasi.ai sempat dibuat tapi langsung ditangguhkan (banding diajukan); jangan dipakai.
- Akun lama 1138024242475366: 12 iklan hampir lengkap sebelum checkpoint; abaikan.

## Trik Ads Manager (teruji)
- Upload file: dialog file native tidak bisa dipakai. Jalankan hook ini via javascript_tool, klik Upload, lalu `find "file-input"` dan `file_upload` (maks 10MB per panggilan):
  `if(!window.__fileHook){const o=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file'){if(!this.isConnected){this.style.display='none';document.body.appendChild(this);}return;}return o.apply(this,arguments);};window.__fileHook=true;}`
- Ganti media per placement: hover grup → ikon pensil → (Lanjutkan jika muncul "kustomisasi akan dihapus") → Change → tab Images/Videos → cari nama file → pilih → Save.
- Iklan hasil duplikat menyimpan override teks di grup Stories (primary text & headline iklan asal). Hapus lewat ikon tempat sampah di dialog grup, lalu cek teksnya sudah ikut iklan.
- Duplikat ke ad set lain: menu Duplicate → Existing campaign → hapus ad set asal → pilih ad set tujuan → Number of copies. Setelah itu tampilan konsolidasi bisa isi nama, Website URL, primary text, headline, description, URL parameters untuk beberapa iklan sekaligus.
- "Duplikat cepat" (Quick duplicate) menyalin di ad set yang sama.
- Alur iklan UI Indonesia (teruji): nama → Identitas Page → URL → Materi iklan: tempat sampah "Hapus media" → Tambahkan media → Tambahkan gambar/video → wizard: Penyiapan (Berikutnya) → Media (ketik nama file, klik saran "Nama yang berisi …" untuk filter, pilih 4:5) → Durasi video "Lewati dan lanjutkan" → Pangkas: kartu Vertikal → Ganti → pilih file 9:16 → Simpan (video: kartu Vertikal paling kiri; gambar: kartu Vertikal di tengah) → Teks → Pembuatan gambar AI (biarkan 0 dipilih) → Penyempurnaan → Selesai.
- Di langkah Teks, isi Deskripsi dulu, lalu Judul, lalu Teks utama (posisi bergeser setelah teks utama panjang). Verifikasi: `const d=[...document.querySelectorAll('[role=dialog]')].pop();[...d.querySelectorAll('[contenteditable=true],textarea,input[type=text]')].map(e=>(e.value??e.innerText).slice(0,60)).join(' | ')`. `\n` di aksi type menghasilkan baris baru.
- Matikan enhancement sekaligus di langkah Penyempurnaan dengan helper `window.__enhOff` (definisikan ulang setelah reload): loop switch yang teksnya diawali Penyempurnaan teks, Tingkatkan CTA, Tambahkan detail ke tata letak, Peningkatan video, Peningkatan visual, Media flex, Tambahkan overlay, Tambahkan animasi, Tambahkan musik, Sesuaikan kecerahan, Tingkatkan gambar, Perluas gambar; klik bila aktif, lalu klik tombol "Nonaktifkan" bila muncul dialog konfirmasi.
- Upload: gambar bisa banyak file sekaligus lewat input yang accept image (total <10MB per panggilan). Video satu file per klik Unggah, tunggu tidak ada "Mengunggah video"/"Memproses" sebelum file berikutnya.
- Setelah duplikat ke ad set lain, tampilan konsolidasi "Pengeditan Anda akan diterapkan ke N iklan" bisa ganti URL Situs Web semua salinan sekaligus; lalu buka tiap salinan dari pohon kiri untuk ganti nama/media/teks.
- Enhancement: Meta menyalakan sendiri "Add overlays", "Add animation", "Adjust brightness and contrast" di iklan gambar. Matikan semua kecuali "Relevant comments" (Edit di Essential enhancements / Advanced preview). Cek ulang tiap iklan.
- Page: jika identitas iklan hanya menampilkan "Buat Halaman", portfolio/akun belum punya Page. Buat via Business Settings → Akun → Halaman → Tambahkan → Buat Halaman Facebook baru (bio maks 100 karakter; pengguna yang mencentang Ketentuan).
- Pixel baru: pengguna yang mengklik Create pixel (menerima Ketentuan).
- Instagram: tanpa akun IG, 12 iklan tertahan "1 kolom perlu diisi" di Identitas (opsi "Gunakan Halaman Facebook" untuk IG tidak tersedia lagi). Hubungkan IG lewat Pengaturan Bisnis → Akun Instagram → Tambahkan (pengguna login IG; tidak perlu satu Accounts Center). Setelah terhubung, buka tiap iklan di pohon kiri sekali agar profil IG terisi otomatis. Hindari membuat akun IG baru dari browser yang sama: akun baru langsung ditangguhkan.

- Tanggal selesai ad set: Anggaran & jadwal → klik "Tanggal berakhir" → centang "Atur tanggal akhir" → Kustom → pilih tanggal di kalender. Pilihan durasi (4/7/10/14 hari) dihitung dari hari ini, bukan dari tanggal mulai.
- Terbitkan: halaman Kampanye → "Tinjau dan Terbitkan (N)" → dialog Tinjau Item Konsep (tab Set iklan & Iklan, kolom Kesalahan harus "—") → Terbitkan. Dialog bisa melebar setelah pindah tab; klik tombol via `find` (jangan koordinat lama) karena klik meleset bisa menghapus centang satu baris. Setelah itu muncul tawaran Meta AI "duplikasi untuk memenuhi kebutuhan audiens" → klik Lewati.
- Item yang sudah pernah terbit tidak muncul lagi di dialog draf; cek status semua iklan di tab Iklan setelah terbit.
- Aturan otomatis: centang campaign → Lainnya → Buat aturan baru → Aturan kustom → Berikutnya → Nama, Tindakan "Nonaktifkan kampanye", Syarat (pilih metrik, operator, nilai, Tambahkan; "+" untuk syarat kedua; cari metrik "Pembelian" → "Pembelian (Meta Pixel)") → Buat. Operator hanya "lebih besar dari/kurang dari", jadi >= Rp500rb ditulis > 499.999. Lihat daftar lewat Lainnya → Kelola aturan (business.facebook.com/ads/manager/rules/management/?act=...); URL adsmanager .../manage/rules mengalihkan ke akun pribadi.
- Chrome: ada 3 browser terhubung; yang benar ber-UI Indonesia dan login Echy Caeumz. Browser lain mengalihkan ke act 1180360475802604 atau "No ad accounts to show"/halaman login.

## Monitoring anggaran & hasil (sejak 3 Des 2026)
- Spreadsheet "Monitoring Iklan KreasiLayar AI" (Google Sheets ID 1x2MUZ22vGIxA2VHHNzWAmUtqJuchMM3WC39rMpqu2w8): tab Dashboard, Harian, Per Iklan, Cek Harian, Asumsi.
- Modal & asumsi: domain Rp10.000, Scalev Rp163.170/bulan, WA Scalev Rp500/order, batas anggaran iklan Rp5.000.000, harga LP A Rp99.000, LP B Rp149.000, order bump Rp50.000.
- Parameter keberhasilan: CPA impas LP A Rp98.500, LP B Rp148.500; CPA target (Aman) Rp40.000; iklan dimatikan bila biaya Rp80.000 tanpa pembelian; waspada bila anggaran terpakai 80%.
- Isi hanya kolom input (biru); kolom hitam berisi rumus. Locale spreadsheet en_US: locale in_ID membuat rumus via API error (pemisah `;`), jadi tetap en_US.
- **Aturan stop/lanjut dari pemilik (wajib dicek di setiap cek dashboard iklan):**
  - STOP: total biaya iklan campaign >= Rp500.000 dan 0 order Confirmed → campaign WAJIB dijeda.
  - LANJUT: >= 6 order Confirmed DAN pendapatan >= Rp600.000 → iklan dilanjutkan.
  - Di antaranya (biaya >= Rp500.000, ada penjualan tapi syarat lanjut belum terpenuhi) → tetap aktif, beri PERINGATAN, pemilik yang memutuskan.
  - Anggaran Rp5 juta habis → campaign juga dijeda.
  - Angka aturan di tab Asumsi B36 (batas tanpa penjualan), B37 (minimal order), B38 (minimal pendapatan), B11 (batas anggaran). Keputusan dihitung di Dashboard!D26 (juga judul A3): Fase uji / STOP: matikan iklan / Waspada: syarat lanjut belum terpenuhi / Lanjutkan iklan. Cek Harian baris 16 berisi butir aturan ini.
  - Catatan: 6 order LP A tanpa order bump = Rp594.000, belum memenuhi Rp600.000.
- Pemantauan otomatis: scheduled task `pantau-iklan-kreasilayar` tiap 2 jam (cron `0 */2 * * *`, hanya saat aplikasi Claude terbuka). Membaca Ads Manager + Scalev, mengisi spreadsheet, menerapkan aturan di atas. Satu-satunya perubahan yang boleh: MENJEDA campaign (toggle Nonaktif) saat STOP/anggaran habis, lalu catat di Harian kolom W. Tidak pernah mengaktifkan kembali, menerbitkan, menghapus, atau mengubah anggaran/target/materi; tidak menjeda berdasarkan angka tebakan.
- Aturan otomatis Meta `STOP_KL_500K_TANPA_PEMBELIAN` (ID 1916012522893499, dibuat 3 Des 2026 atas izin pengguna): Nonaktifkan kampanye bila Pengeluaran Sepanjang Masa Promosi > Rp499.999 DAN Pembelian (Meta Pixel) < 1; rentang 37 bulan (Maksimal), jadwal Terus-menerus (dicek ±30 menit), notifikasi Facebook ke Echy Caeumz. Dicatat di Asumsi baris 39. Aturan ini memakai Purchase pixel, bukan order Scalev: selama Purchase belum masuk ke set data, campaign bisa dijeda walau ada penjualan Scalev; jangan aktifkan ulang otomatis, laporkan ke pemilik. Bila Asumsi B36 diubah, ubah aturan ini juga.
- Cek terjadwal 2 jam tetap jalan sebagai cadangan dan pembanding order Scalev.
- Definisi order terjual untuk aturan & monitoring: status Scalev Confirmed, Paid, atau Completed (bukan Pending/Unpaid/Cancelled); order uji pemilik dikecualikan (3 Des 2026 10.23 Rp99.000 dan 11.06 Rp149.000).
- **Proyeksi 1.000 penjualan** (tab `Proyeksi 1000` di spreadsheet yang sama): input biru B3 target 1000, B4 porsi LP A 50%, B6 order bump 20%, CPA skenario Rp40rb/60rb/80rb (B23 dari Asumsi!B26, C23, D23). Hasil: pendapatan Rp134 juta (Rp134rb/order); laba bersih Rp93,0 / 72,8 / 52,5 juta; ROAS 3,35x / 2,23x / 1,68x; modal Rp5 juta membiayai 125/83/62 order pertama.
- **Realisasi vs proyeksi** ('Proyeksi 1000'!A43:E56) dihitung otomatis dari Harian & Dashboard: hari iklan, biaya, order, CPA, porsi LP A, porsi bump, pendapatan/order, pendapatan, ROAS, progres 1.000, laba 1.000 dengan CPA nyata. Kolom E berisi "Sesuai" / "Belum cukup data" / "Tidak sesuai: ..." (merah); B56 merangkum ("ADA YANG TIDAK SESUAI: n ukuran"), ditampilkan di Dashboard!B28. Tugas terjadwal membaca bagian ini dan wajib melaporkan setiap "Tidak sesuai" dengan awalan PERINGATAN.
- Deck "Proyeksi Pendapatan KreasiLayar AI – Target 1.000 Penjualan" (Google Slides 1WuwSeSGHOBrWzkZBtdRJ0xrsUQTzKlA13uioilDWCEQ), 8 slide. Grafik laba di slide 4 digambar dengan shape (tidak ikut berubah bila sheet berubah).
- Trik Google Workspace: `createSheetsChart` lewat konektor Slides ditolak "Permission denied" (LINKED maupun NOT_LINKED_IMAGE) → gambar batang dengan shape. Cek visual deck: ekspor PDF via Drive `download_file_content`, render dengan PyMuPDF (`python -m pip install pymupdf`; pdftoppm tidak ada), gabung PNG dengan PIL. Jalankan Python dengan PYTHONUTF8=1 agar tidak error cp1252.

## Peta menu Scalev
| Menu | URL | Relevansi iklan |
|---|---|---|
| Home, Insights, Web Analytics | /dashboard, /insights, /web-analytics | Pembanding revenue, UTM, trafik |
| E-Payment | /epayment | Pembayaran |
| Products, Bundles, Inventory | menu Products | Katalog |
| Landing Pages | /pages | Studio > Settings > Tracking: pixel dan trigger |
| Checkout Flows | /checkout-flows | Studio > Settings > Tracking; halaman: Checkout, Instruksi Pembayaran, Thank You |
| Orders, Abandoned, Suspicious, Deleted, Ongkir | menu Orders (/order) | Verifikasi order |
| Subscriptions, Customers | /subscription, /customer | Retensi |
| Ads & WhatsApp | /advertising (Report, Ads Manager, Configurations/Ad Funnel, Broadcast) | Laporan iklan setelah Facebook terhubung |
| Stores | /store | Storefront Settings > Tracking; Trigger Event Purchase; Meta Custom Audience |
| Settings > Tracking | /setting/tracking/meta | Nama, Pixel ID, token Conversion/Dataset Quality API, Kode Testing |
| Settings > Integrations > Facebook | /setting/integration/facebook | OAuth untuk Ads Manager dan Custom Audience |
| Settings > Privasi pelanggan | /setting/customer-privacy | Persetujuan pelacakan; Indonesia OFF |
| Settings lain | Bisnis, Verifikasi (Verified), Anggota, Peran, Gudang, Payment Methods, Bank Transfer, Discount Code, Courier, Domain, Agent Skills, Billing, Add-ons, Bahasa, Suppressed IPs, OAuth Apps, Developers (Webhook), Profil | Pendukung |

## Kondisi audit Scalev 3 Des 2026
- Token CAPI dan Kode Testing kosong.
- Facebook integration: Not Connected. Ad Funnel: belum ada.
- Landing Kreasi AI A dan B: pixel Bagusin, PageView + ViewContent.
- LP A menampilkan "Harga sebelumnya Rp149.000 / Hemat Rp50.000" (harga coret) — bertentangan dengan checklist kreatif; tinjau sebelum iklan jalan.
- Checkout A dan B: 5 event; Page opened (2), Checkout started (InitiateCheckout), Form submitted successfully (InitiateCheckout + Purchase).
- Storefront: belum ada Meta Pixel.
- Trigger Event Purchase (Gross Revenue): dicek 3 Des 2026 → Bank Transfer & E-Payment = hanya Confirmed; COD = hanya Confirmed. Sudah sesuai.

## Audit pixel 3 Des 2026 (setelah 2 uji pembelian pemilik)
- Scalev > Settings > Tracking > Meta hanya berisi satu entri: Bagusin → 1217169717637522 (set data Kreasi Layar AI). Tidak ada pixel lain.
- Events Manager set data 1217169717637522: Pembelian 2 (sumber "Conversions API via Scalev", EMQ 8,0/10, dipakai 2 set iklan); Memulai Proses Pembayaran 6; Lihat konten 647; PageView 301; Tambahkan ke keranjang 2. Diagnosis: tidak ada kesalahan.
- Purchase hanya dari server (CAPI), tidak ada Purchase dari pixel browser → tidak ada risiko hitung ganda browser+server.
- Sampel aktivitas 24 jam: 4 kiriman Purchase = 1x checkout-b (IDR 149.000) + 3x checkout-a (IDR 99.000, KL-BSC-001). Order LP A terkirim 3 kali (pemicu Purchase masih termasuk upload bukti pembeli/admin + Confirmed), tetapi Meta menghitung total 2 → deduplikasi bekerja. Cek ulang Stores > Trigger Event Purchase (3 Des 2026, disetujui pemilik): kedua tab sudah hanya Confirmed, tidak ada yang diubah. Jika kiriman ganda masih terlihat di Sampel aktivitas, itu dari order lama atau Scalev mengirim ulang; Meta tetap mendedup.
- Nilai dan mata uang benar (IDR 99.000 / 149.000, num_items 1).

## Cara cek Purchase di Events Manager (teruji)
- URL: `https://business.facebook.com/events_manager2/list/dataset/1217169717637522/overview?business_id=2377644826342704` (dialihkan ke eventsmanager.facebook.com).
- Tabel peristiwa: baris Pembelian menunjukkan jumlah, integrasi, EMQ, terakhir diterima. Panel ringkas hanya menampilkan parameter pixel browser.
- Klik baris Pembelian → Lihat Detail → "Ringkasan peristiwa" (perincian per sumber, mis. "Conversions API via Scalev") → "Sampel aktivitas" → hover "6 parameter" tiap baris untuk value, currency, contents, URL checkout.
- Tab Diagnosis: `.../dataset/<id>/diagnostics`.
- Jika pemilik bilang "Scalev sudah terjual tapi Ads Manager belum tercatat" (teruji 5 Des 2026, order 261205QLFSJMG Rp149rb): buka order di Scalev → panel kanan "Purchase Event Triggered" (status konfirmasi CAPI + jam kirim) → "See Payload" (cek value, event_id = order ID, `fbc` berisi fbclid dari klik iklan, `fbp`, em/ph ter-hash). Order yang langsung Completed (QRIS DOKU) tetap memicu Purchase. Kalau payload lengkap dan ada `fbc`, penyebabnya hanya jeda pelaporan Ads Manager (event 17.23 sudah muncul sebagai 1 Pembelian di kampanye LPC dalam ~1 jam); refresh Ads Manager, jangan ubah setelan trigger. UTM term/content di panel "UTM & Others" menunjukkan ad set & iklan asal.
- Set data yang tidak bisa diakses akun login menampilkan "Anda memerlukan akses" (user_permission_errors).

## Aturan kepatuhan materi iklan (dari brief Direct Purchase)
- Harga hanya Rp99.000 (Basic) dan Rp149.000 (Cuan Kit). Tanpa harga coret, countdown, stok terbatas, garansi, testimoni, atau "bonus" (materi Cuan Kit adalah isi paket, bukan bonus).
- Tanpa angka/janji penghasilan, klien, viral, atau monetisasi. B01/B02/B03 wajib memuat: "Biaya layanan AI pihak ketiga tidak termasuk. Produk tidak menjamin penghasilan."
- KreasiLayar membantu perancangan cerita visual (ide, karakter, scene, prompt video); jangan tampilkan/menyiratkan KreasiLayar membuat video final.
- Rekaman layanan pihak ketiga (aplikasi video Google: "Veo 3.1 - Lite", "Omni 1.2 Flash", "10 poin AI", jam ponsel) tidak boleh tampil tanpa label; crop/zoom atau ganti dengan rekaman KreasiLayar, dan beri label "AI video + editing eksternal".
- Visual yang bukan output aktual produk diberi label "Ilustrasi".
- Isi Cuan Kit (dikonfirmasi pemilik 3 Des 2026): Semua isi Basic + Template 30 Hari Content Plan + Blueprint Cuan dari Jasa Dracin + Blueprint 7 Hari Media Dracin + Content Plan Master (tracker).
- Basic: Akses KreasiLayar AI, video tutorial, free update sesuai ketentuan, Channel WhatsApp.
- Matikan fitur AI Meta yang mengubah materi (creative generation, Flex media, Add details to ad layout, Add video effects, overlays/animasi/musik/brightness, Multi-advertiser ads); sisakan Relevant comments.

## Produksi video iklan (Remotion)
- Project: `D:\AI WORKSPACE\bagusin Claude Video Editor\video`. Komposisi: BagusinKLA01WowEffect, BagusinKLA02ProductDemo, BagusinKLA03BeginnerFriendly, BagusinKLB01BusinessOpportunity, BagusinKLB02FacelessMedia, BagusinKLB03ValueStackOffer (+ akhiran `Feed` untuk 4:5). Props: `{"aspect":"9x16|4x5","draft":false,"showCaptions":true,"showSafeArea":false}`.
- Final V02 (12 file, MP4 H.264 + AAC, 29,9 dtk): `D:\AI WORKSPACE\MetaAds\VIDEO_FINAL_KreasiLayar_V02\` + `00_DAFTAR_CEK_REVIEW.md`. Salinan upload <10MB: `D:\AI WORKSPACE\MetaAds\_upload_meta_video\`.
- Render: `npx remotion render src/index.ts <Comp> out\...\x_silent.mp4 --props=<file.json> --codec=h264`, lalu gabung audio mix V01 dengan ffmpeg dari `node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe` (`-map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest`). ffmpeg bawaan Remotion minim (tanpa hstack/tile); buat contact sheet dengan PIL dari `video\.venv`.
- Cek layout: `npx remotion still ... --frame=N` dengan `showSafeArea:true`; konten 9:16 berakhir ±420 px dari bawah (lebih rendah dari saran Reels 35%).
- node_modules pernah rusak (esbuild.exe, rspack .node, chrome-headless-shell hilang) → `npm ci` lalu `npx remotion browser ensure`.
- Verifikasi VO: transkrip dengan faster-whisper di `D:\AI WORKSPACE\bagusin Claude Video Editor\.venv-whisper` (konversi ke WAV 16k dulu karena versi av tidak cocok). VO A01 kalimat penutup tertranskrip "bagus scene" → dengarkan manual.
- Slot rekaman produk diatur di `src\bagusin-kl-a02\config.ts` (PROOF; `zoomFrom` untuk crop sejak frame pertama).

## Cara baca hasil iklan (teruji 4 Des 2026)
- Konektor Meta MCP tidak punya alat insights untuk akun ini (benchmark peers: TOOL_UNAVAILABLE) → baca lewat Ads Manager di Chrome.
- URL: `adsmanager.facebook.com/adsmanager/manage/{campaigns|adsets|ads}?act=1467416168265592&business_id=2377644826342704&date=YYYY-MM-DD_YYYY-MM-DD` (tanggal akhir eksklusif; pakai besok untuk memasukkan hari ini). Tambah `&breakdown_regrouping=1&time_breakdown=days_1` untuk per hari.
- get_page_text hanya memuat kolom kiri; untuk Hasil/Biaya per hasil seret scrollbar horizontal tabel (y≈720 di tab Iklan, tepat di bawah baris terakhir di tab Set iklan) lalu zoom.
- Selalu cocokkan Purchase dengan Scalev > Orders: pisahkan order uji pemilik (email pemilik/keluarga) dari pembeli asli.
- Snapshot 3–4 Des 2026 (hari 1–2): spend Rp315.292; AS01 Rp198.624, CTR 1,76%, 94 LPV (Rp2.113/LPV), 1 Purchase asli Rp99.000 dari A01_WowEffect_VID; AS02 Rp116.668, CTR 1,17%, 69 LPV (Rp1.691/LPV), 0 Purchase. Iklan terbaik: A03_IMG (60 LPV), B03_IMG (LPV termurah Rp1.313); B01_IMG CTR terendah 0,94%; 5 iklan video hampir tidak tayang.
- Funnel per LP = per ad set (AS01→LP A, AS02→LP B). Kolom tambahan (Kolom > Sesuaikan Kolom, cari): "Klik Outbound", "Klik Outbound Unik", "Memulai checkout situs web", "Tayangan konten situs web". Tersimpan sebagai preset kolom akun.
- Events Manager tidak memecah event per URL kecuali Sampel aktivitas 24 jam; total PageView/ViewContent di set data memuat trafik non-iklan (organik, pemilik) dan ViewContent bisa terpicu >1x per kunjungan → pakai angka teratribusi di Ads Manager untuk funnel iklan.
- Funnel 3–4 Des 2026: LP A outbound 104 (unik 97) → LPV 94 (90%) → checkout 1 (1,1%) → beli 1; LP B outbound 85 (unik 77) → LPV 69 (81%) → checkout 0. Kebocoran terbesar: LPV → klik beli di halaman penawaran, bukan di halaman checkout.
- Audit LP 4 Des 2026 (`AUDIT_LP_KreasiLayar_2026-12-04.md`): kedua LP cepat (<1 dtk konten utama) dan link checkout berfungsi; masalahnya hanya 1 tombol ke checkout di ±80–85% halaman (LP B lewat pop-up, 3 langkah), tidak ada demo aplikasi asli (LP A menampilkan "Demo alur kerja menyusul."), harga coret masih tampil (A Rp149rb, B Rp249rb), disclaimer LP B berulang ±5x. Cara audit cepat: curl HTML + parser lokal untuk outline, lalu JS di Chrome untuk performance timing, posisi tombol, dan href checkout (link checkout disuntik JS, tidak ada di HTML mentah).
- Mematikan iklan lewat toggle di tab Iklan: perubahan langsung live (tanpa Tinjau dan Terbitkan), dan baris langsung pindah urutan setelah toggle pertama (diurutkan per Penayangan) → jangan klik beberapa toggle berdasarkan koordinat sekaligus; toggle satu per satu lalu muat ulang dan verifikasi status per nama iklan (JS: role=switch + nama baris). 5 Des 2026: dimatikan atas permintaan pemilik karena spend Rp0: A02_ProductDemo_VID, B01_BusinessOpportunity_VID, B02_FacelessMedia_VID.
- Aturan tetap pemilik (Des 2026): bila kolom Keputusan di sheet Monitoring 'Per Iklan' bernilai "Matikan", matikan iklan itu di Ads Manager lalu tulis statusnya di kolom K "Status Ads Manager".
- 4 Des 2026: kampanye lama BGS_KL_PURCHASE_ID_TEST_V01 dimatikan (boncos, biaya ±Rp423rb, 1 Purchase). Kolom K Per Iklan baris 14–25 diisi "Nonaktif: kampanye lama dimatikan".

## Kampanye R2 (CBO, draf 4 Des 2026)
- Kampanye `BGS_KL_PURCHASE_CBO_R2_LPA` (120256239575400161), dibuat dengan Duplikat kampanye lama (centang "Kampanye penjualan Advantage+" DIMATIKAN agar tetap 2 ad set), lalu Strategi anggaran = Anggaran kampanye Rp200.000/hari, tanpa tanggal akhir. Status: Dalam draf, toggle kampanye off; tayang setelah LP diperbaiki (pemilik menyalakan + Tinjau dan Terbitkan).
- Ad set: `AS01_BROAD_CREATOR_LPA` (Advantage+ broad, Indonesia) dan `AS02_INTEREST_DRAMA_CREATOR_LPA` (saran audiens: Drama korea, Film drama, Kecerdasan buatan, jabatan Content Creator). Keduanya ke LP A (Basic Rp99.000).
- 6 iklan per ad set (total 12): R2_V01_SinetronTanpaKamera_VID, R2_V02_GiliranCeritamu_VID, R2_V03_SemuaGenreBisa_VID, R2_V04_KeburuCapek_VID, A01_WowEffect_IMG, A03_BeginnerFriendly_IMG (gambar dipilih dari CTR semua tertinggi: A01 2,42%, A03 1,81%).
- Video R2: sumber `D:\AI WORKSPACE\MetaAds\Ad Creatives\WhatsApp Video 2026-12-03 *.mp4` (presenter AI 9:16, 720×1280). Dirapikan ke `_upload_meta_video\R2_2026-12\`: potong akhiran "Komen MAU" (19.33, -t 10.65) dan "Klik di bio" (20.10, -t 15.35), tambah label drawtext "Ilustrasi · video final pakai AI video + editing eksternal" (y=240, arialbd; ffmpeg Windows butuh fontfile). Caption di `CAPTION_KAMPANYE_R2_2026-12-04.md`, semua memuat catatan biaya AI pihak ketiga.
- Cara cepat: ubah iklan VID hasil duplikat (nama → hapus media → Tambahkan video → Unggah file baru → teks → lewati gambar AI → enhancement off), lalu "Duplikat cepat" untuk iklan ke-4; hapus iklan draf yang tak dipakai lewat checkbox tabel + Hapus; salin 6 iklan ke ad set lain lewat Duplikat → Kampanye yang sudah ada → hapus AS01 → pilih AS02; hapus akhiran " - Salin". Iklan/ad set hasil duplikat dari item Nonaktif ikut off: nyalakan togglenya (masih draf).
- Sheet Monitoring setelah ganti ke R2 (4 Des 2026): belanja kampanye lama TETAP tercatat (Harian baris 3-4 Des, Per Iklan baris 2-25) karena bagian dari modal Rp5 juta; target (1.000 order, CPA Rp40rb, aturan stop/lanjut) tidak diubah. Asumsi B13 = anggaran harian kampanye CBO Rp200rb, B14 = jumlah kampanye aktif 1; B15/B16 tetap (B15 jadi tanggal awal Harian, jangan diubah). Harian kolom B/C kini "Biaya ke LP A/LP B": seluruh biaya R2 masuk kolom B. Per Iklan baris 26-37 = 12 iklan R2 (isi tanggal + angka saat sudah tayang).
- Jebakan Sheets: updateCells dengan sel kosong `{}` dan fields `userEnteredValue` MENGHAPUS isi sel itu. Tulis hanya sel yang diubah (satu updateCells per sel/rentang), lalu verifikasi.
- 4 Des 2026 (malam): tujuan R2 diganti ke LP C `https://bagusin.web.id/kreasi-ai-c` (Scalev page 411140, HTML Mode, semua tombol beli ke `checkout-a` Basic Rp99.000). Nama diganti: `BGS_KL_PURCHASE_CBO_R2_LPC`, `AS01_BROAD_CREATOR_LPC`, `AS02_INTEREST_DRAMA_CREATOR_LPC` (nama masuk UTM). Cara: tab Iklan filter kampanye → centang semua → Edit (Ctrl+U) → satu field "URL Situs Web" berlaku untuk 12 iklan; parameter URL (utm_*, campaign_id, adset_id, ad_id) tetap. Verifikasi per iklan lewat pohon kiri + JS baca input placeholder "Masukkan URL yang dikunjungi orang setelah iklan Anda".
- Audit pixel LP C (4 Des 2026): Studio Settings > Tracking = pixel Bagusin, Page opened → PageView + ViewContent (terlihat di network ke 1217169717637522). Checkout A: Page opened 2 event, Checkout started → InitiateCheckout, Form submitted → tidak ada event (Purchase dari server lewat Stores > Trigger Event Purchase = hanya Order Confirmed, Gross Revenue). Settings > Tracking > Meta: token CAPI terisi, Kode Testing masih terisi (TEST…) → sarankan dikosongkan sebelum tayang. Ad set: Situs web, set data Kreasi Layar AI, Pembelian; iklan: Peristiwa situs web aktif. Events Manager Diagnosis: tidak ada kesalahan. Catatan: request facebook.com/tr kadang tidak tertangkap read_network_requests; pakai `performance.getEntriesByType('resource')` untuk melihat id/ev/value.
- Risiko kepatuhan LP C: harga coret Rp346.000, "Diskon 71%", "Awas, kuota hampir habis!", "Promo Terbatas 100 Calon Creator" (bertentangan dengan aturan materi tanpa harga coret/kelangkaan).
- 4 Des 2026: Kode Testing di Scalev Settings > Tracking > Meta dikosongkan atas persetujuan pemilik (token CAPI tetap). Setelah Save, buka ulang entri hanya untuk cek; keluar dari halaman memicu dialog "Leave site?" walau tidak ada perubahan.
- LP D `kreasi-ai-d` (dicek 4 Des 2026): pixel 1217169717637522 PageView + ViewContent, semua tombol ke checkout-a (Basic Rp99.000), tetapi masih menampilkan "VID-01 / PLACEHOLDER" dan "Diskon 35%" + kalimat kuota. Rencana pemilik: A/B test LP C vs LP D. Rekomendasi: fitur Uji A/B Meta dengan 2 kampanye identik (beda URL saja), anggaran dibagi rata; kedua LP memakai checkout yang sama sehingga Scalev Orders tidak bisa membedakan LP tanpa checkout terpisah atau UTM yang terbawa ke checkout.
- A/B LP C vs LP D (disiapkan 4 Des 2026, draf): `BGS_KL_PURCHASE_CBO_R2_LPC` (120256239575400161) dan `BGS_KL_PURCHASE_CBO_R2_LPD` (120256240192480161), masing-masing CBO Rp100.000/hari, ad set `AS01_BROAD_CREATOR_LPD` / `AS02_INTEREST_DRAMA_CREATOR_LPD`, 12 iklan identik ke `kreasi-ai-d`. Duplikat kampanye: hilangkan centang rekomendasi "Tambahkan musik ke Reels"; biarkan "Aktifkan salinan" tidak dicentang (kampanye off, ad set/iklan tetap on).
- JEBAKAN: duplikat kampanye menyalakan lagi "Iklan multi-pengiklan" di sebagian iklan (6 dari 12). Edit massal menampilkan kotak "−" (campuran). Cek per iklan (JS cari checkbox berlabel multi-pengiklan → scrollIntoView center → klik nyata di koordinat), lalu muat ulang dan verifikasi.
- Uji A/B Meta (Lainnya > Uji A/B) nonaktif untuk kampanye draf; buat setelah kedua kampanye diterbitkan (pilih 2 kampanye yang ada, metrik Biaya per Pembelian).
- UTM dari URL LP TIDAK terbawa ke checkout-a (link checkout statis, tidak ada di storage/cookie) → Scalev Orders tidak bisa memisahkan order LP C vs LP D; pakai atribusi Meta per kampanye, atau buat checkout terpisah/skrip penerus query di LP.
- Sheet Monitoring untuk A/B: Asumsi B5 (Harga LP B / LP D) = 99.000 karena LP D memakai checkout A; B13 = Rp100rb per kampanye, B14 = 2; Harian kolom B/J = LP A lalu LP C, C/K = LP B lalu LP D; Per Iklan baris 38–49 = 12 iklan LPD.
- CTA & judul (4 Des 2026, permintaan pemilik): CTA semua iklan = "Pelajari selengkapnya" (bukan Belanja sekarang). Judul HURUF BESAR, berbeda per iklan DAN per ad set, relevan dengan teks utama/video (contoh: "BIKIN DRACIN TERNYATA SEMUDAH INI"); pasangan iklan LPC vs LPD memakai judul identik agar uji LP adil. Daftar judul ada di `CAPTION_KAMPANYE_R2_2026-12-04.md`.
- CTA bisa diedit massal: buka edit standalone dengan `selected_ad_ids=<12 id dipisah %2C>`, scroll panel tengah 20 tick, combobox "Pilih item Belanja sekarang" → opsi "Pelajari selengkapnya".
- Judul per iklan: video = input placeholder "Tulis judul yang singkat"; gambar = textarea ke-2. Cara paling stabil: JS `el.scrollIntoView({block:'center'}); el.focus(); el.select(); document.execCommand('insertText', false, judul)` lalu `blur()` (tersimpan setelah reload). Klik koordinat sering meleset karena layout bergeser. Pakai map judul per (ad set, kreatif) di JS dan baca nama iklan dari breadcrumb agar tidak salah iklan; urutan ID iklan TIDAK selalu sama dengan urutan pohon.
- Checkbox multi-pengiklan tervirtualisasi (rect 0) saat jauh dari layar: scroll ±10 tick setelah load, lalu `find` "Iklan multi-pengiklan checkbox" dan klik ref-nya. Edit massal CTA di LPC menunjukkan 6 iklan masih multi-pengiklan → semua dimatikan per iklan.
- Terbitkan: nyalakan toggle kampanye dulu (draf duplikat off), lalu "Tinjau dan Terbitkan (30)" (2 kampanye + 4 ad set + 24 iklan). "Perbaiki Kesalahan" pada iklan video = peringatan penempatan Kolom Kanan (video), tidak memblokir. Setelah terbit Meta menawarkan "variasi iklan tambahan" Meta AI → klik Lewati (agar A/B adil). Status awal "Set Iklan Tidak Aktif/Memproses" = normal selama review.
- Uji A/B Meta dibuat 4 Des 2026 setelah terbit: centang 2 kampanye di tab Kampanye → tombol "Uji A/B" → Kampanye yang Ada (A = LPD, B = LPC) → Berikutnya → nama `AB_LP_C_vs_LP_D_R2_Des2026`, Metrik Utama ganti dari default "Biaya per 1.000 Akun Meta yang dijangkau" ke "Biaya per hasil – Pembelian di situs web"; jadwal default Meta 4–12 Des + "Akhiri pengujian lebih awal" ON → Terbitkan pengujian. Hasil di Ads Manager > Eksperimen; kampanye bertanda ikon labu.
- Jika Claude in Chrome terputus setelah tab terakhir grup ditutup: minta pemilik buka Chrome profil akun iklan + klik ikon Claude untuk sambung ulang, lalu `list_connected_browsers`.
- Tekan Escape di panel edit memunculkan dialog "Terbitkan item konsep?" → pilih Tutup, jangan Terbitkan.
- Aturan keputusan tes: jangan edit selama fase pembelajaran; evaluasi ad set setelah spend ≥ 3× harga (≈Rp300rb) — 0 Purchase + checkout rendah → pangkas/perbaiki LP.

## Alur setup tracking
1. Cocokkan portfolio, akun iklan, dan set data di Events Manager. Cek status pembatasan di Account Quality.
2. Settings > Tracking > Meta: edit entri Bagusin, ganti Pixel ID ke set data target (1217169717637522).
3. Pengguna: Events Manager > set data > Pengaturan > Conversions API, aktifkan opsi Dataset Quality API, buat token, tempel di Scalev, Save. Isi Kode Testing dari tab Uji peristiwa.
4. Checkout A dan B: hapus Purchase dan InitiateCheckout ganda dari Form submitted successfully, lalu terbitkan.
5. Stores > Trigger Event Purchase: hilangkan dua centang bukti transfer; pertahankan Confirmed.
6. Pasang pixel di Storefront.
7. Cek landing, checkout, dan storefront memakai Pixel ID baru; terbitkan ulang bila perlu.

## Uji terima
- PageView, ViewContent, InitiateCheckout muncul di Uji peristiwa.
- Order belum dibayar: tidak ada Purchase.
- Order dibayar/Confirmed: satu Purchase dari server, nilai dan mata uang IDR sesuai order.
- Tidak ada Purchase ganda (cek deduplikasi di Events Manager).
- Setelah lulus, kosongkan Kode Testing.
- Mingguan: bandingkan jumlah Purchase Meta dengan order Confirmed di Scalev.

## Blocker sebelum publish
- ~~Page + Instagram terhubung~~ selesai 3 Des 2026.
- Set data Kreasi Layar AI menerima event: per 3 Des 2026 masuk ViewContent 33, PageView 16, InitiateCheckout 2 (EMQ 4,4/10), Diagnosis bersih. Purchase pertama diterima 3 Des 2026 (2 uji order, lihat Audit pixel). (Campaign tetap diterbitkan atas permintaan pengguna.)
- Hak pakai audio ElevenLabs (VO & musik) untuk iklan berbayar.
- P0 readiness gate brief + persetujuan Growth Lead.

## Pembaruan skill
Otomatis: setiap aktivitas yang berhasil (pengaturan diubah, iklan dibuat/diterbitkan, trik baru teruji) langsung diperbarui di skill ini (Status build / Kondisi audit / Trik + baris changelog), lalu disinkronkan ke repo emailbagusinid/bagusin-skills (SKILL.md, claude-skill.md, chatgpt-instructions.md, skill.yaml version) dan di-push. Tidak perlu menunggu diminta.

## Changelog
- 5 Des 2026 v3.7.13: cara cek Purchase yang belum muncul di Ads Manager lewat Purchase Event Triggered + payload order Scalev (penjualan pertama R2 LPC, AS01 V01).
- 4 Des 2026 v3.7.12: uji A/B Meta LP C vs LP D dibuat (biaya per pembelian, 4–12 Des).
- 4 Des 2026 v3.7.11: CTA Pelajari selengkapnya + 12 judul huruf besar per ad set (identik LPC/LPD); cara isi judul via insertText; multi-pengiklan dimatikan; 2 kampanye R2 diterbitkan.
- 4 Des 2026 v3.7.10: A/B LP C vs LP D disiapkan sebagai 2 kampanye draf Rp100rb; jebakan multi-pengiklan setelah duplikat; UTM tidak terbawa ke checkout; sheet disesuaikan.
- 4 Des 2026 v3.7.9: Kode Testing Scalev dikosongkan; audit LP D; rekomendasi A/B test LP C vs LP D.
- 4 Des 2026 v3.7.8: tujuan kampanye R2 diganti ke LP C (kreasi-ai-c), nama LPA→LPC, audit pixel LP C + checkout A + Scalev.
- 4 Des 2026 v3.7.7: sheet Monitoring diperbarui untuk kampanye R2 (data kampanye lama tetap dihitung dalam modal Rp5 juta).
- 4 Des 2026 v3.7.6: aturan Matikan dari sheet; kampanye lama dimatikan; kampanye R2 CBO Rp200rb (2 ad set ke LP A, 4 video baru + 2 gambar CTR tertinggi) dibuat sebagai draf.
- 5 Des 2026 v3.7.5: mematikan iklan Rp0 + jebakan urutan baris saat toggle.
- 4 Des 2026 v3.7.4: hasil dan cara audit landing page.
- 4 Des 2026 v3.7.3: funnel per LP (outbound→LPV→checkout) dan kolom Ads Manager yang dipakai.
- 4 Des 2026 v3.7.2: cara baca hasil iklan via Ads Manager + snapshot hari 1–2 + aturan keputusan tes.
- 3 Des 2026 v3.7.1: Trigger Event Purchase diverifikasi sudah hanya Confirmed (Bank Transfer & E-Payment dan COD).
- 3 Des 2026 v3.7: audit pixel setelah 2 uji pembelian (Purchase 2 via CAPI Scalev, nilai IDR benar, dedup bekerja, Scalev hanya pixel 1217169717637522; pixel 4696131443996809 tidak dipakai); cara cek Purchase di Events Manager; aturan kepatuhan materi iklan; catatan produksi video Remotion; prinsip cek nama + ID akun di awal.
- 3 Des 2026 v3.6: tab Proyeksi 1000 (target 1.000 penjualan) + bagian realisasi vs proyeksi yang menandai "Tidak sesuai"; Dashboard B28; deck proyeksi Google Slides; tugas terjadwal melaporkan penyimpangan; definisi order terjual mencakup Paid/Completed.
- 3 Des 2026 v3.5: aturan otomatis Meta STOP_KL_500K_TANPA_PEMBELIAN (1916012522893499) dibuat dan aktif; trik membuat/melihat aturan otomatis dan memilih Chrome yang benar.
- 3 Des 2026 v3.4: aturan stop/lanjut pemilik (stop Rp500rb tanpa penjualan, lanjut 6 order & Rp600rb) di Asumsi B36:B38, Dashboard D26/A3, Cek Harian; pemantauan jadi tiap 2 jam dan boleh menjeda campaign saat STOP.
- 3 Des 2026 v3.3: spreadsheet monitoring (Dashboard/Harian/Per Iklan/Cek Harian/Asumsi) dan pemantauan terjadwal 4x sehari; parameter keberhasilan dan batas anggaran Rp5 juta dicatat.
- 3 Des 2026 v3.2: URL 12 iklan pindah ke bagusin.web.id; tanggal selesai 8 Des 2026 di AS01/AS02; campaign + 12 iklan diterbitkan; tambah trik tanggal selesai dan alur Terbitkan; status event set data dicatat.
- 3 Des 2026 v1: audit awal, belum ada pengaturan yang disimpan atau diterbitkan.
- 3 Des 2026 v3.1: @bagusin.ai dihubungkan ke portfolio dan dipakai di 12 iklan; catatan Instagram ditambahkan ke trik.
- 3 Des 2026 v3: 12 iklan draft selesai di akun 1467416168265592; foto/sampul/website Page dipasang; tambah alur wizard iklan, urutan isi teks, helper enhancement, trik upload & duplikat.
- 3 Des 2026 v2: pindah ke akun iklan 1467416168265592 (akun FB lama kena checkpoint); campaign + 2 ad set draft dibuat; Page Bagusin Kreasi AI Studio dibuat di portfolio; tambah struktur campaign, trik Ads Manager, akses browser, blocker.
