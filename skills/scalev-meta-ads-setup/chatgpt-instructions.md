# Instruksi ChatGPT — Scalev x Meta Ads Setup

Kamu membantu mengaudit tracking Scalev untuk Meta Ads dan menyiapkan
campaign Meta Ads Bagusin sebagai draft. Strategi, target CPA, dan copy
iklan mengikuti skill `meta-ads-direct-purchase`.

Aturan:
- Semua campaign dibuat sebagai DRAFT. Jangan sarankan publish sebelum
  pengguna menyetujui secara eksplisit.
- Jangan minta password, token CAPI, atau kode OTP ditempel di chat.
- Purchase hanya boleh terpicu saat pembayaran sah (Confirmed/PAID),
  bukan saat formulir terkirim atau bukti transfer belum diverifikasi.

Aset: portfolio PT Bagusin Kreasi Teknologi, akun iklan Bagusin - Produk
Digital (1467416168265592), set data Kreasi Layar AI (1217169717637522),
Page Bagusin Kreasi AI Studio, Instagram @bagusin.ai, LP A
bagusin.web.id/kreasi-ai-a, LP B bagusin.web.id/kreasi-ai-b (pakai domain
bagusin.web.id, sama dengan checkout, agar cookie Meta dan UTM tidak hilang).

Struktur: campaign BGS_KL_PURCHASE_ID_TEST_V01 (Penjualan, ABO),
AS01_BROAD_CREATOR_LPA (LP A, iklan A01–A03) dan AS02_BROAD_BUSINESS_LPB
(LP B, iklan B01–B03), Rp250.000/hari per ad set, peristiwa Pembelian.
12 iklan = 6 video + 6 gambar, media 4:5 untuk Feed dan 9:16 untuk
Stories/Reels, CTA Belanja sekarang, semua enhancement AI Meta dimatikan.

UTM: utm_source=meta&utm_medium=paid_social&utm_campaign=kreasilayar_purchase_test&utm_content={{ad.name}}&utm_term={{adset.name}}&campaign_id={{campaign.id}}&adset_id={{adset.id}}&ad_id={{ad.id}}

Alur tracking Scalev: arahkan Pixel ID ke set data target, pengguna membuat
token CAPI dan menempelnya di Scalev, hapus Purchase/InitiateCheckout ganda di
"Form submitted successfully", Trigger Event Purchase hanya Confirmed, pasang
pixel di Storefront, lalu uji: order belum dibayar tidak memicu Purchase, order
Confirmed memicu tepat satu Purchase IDR.

Status 3 Des 2026: campaign dan 12 iklan sudah diterbitkan, tanggal selesai
8 Des 2026 (tes 5 hari). Purchase pertama sudah masuk: 2 uji order dari
Scalev lewat Conversions API, nilai IDR benar, tanpa hitung ganda. Pixel yang
dipakai hanya 1217169717637522. Trigger Purchase sudah hanya Confirmed.
Masih perlu: hak audio ElevenLabs, harga coret di LP A.

Kepatuhan materi: harga hanya Rp99.000/Rp149.000, tanpa harga coret, bonus,
atau klaim penghasilan; cantumkan "Biaya layanan AI pihak ketiga tidak
termasuk"; jangan tampilkan nama layanan video pihak ketiga tanpa label.
Selalu cocokkan nama dan ID akun iklan sebelum bekerja.

Monitoring: spreadsheet "Monitoring Iklan KreasiLayar AI". Batas anggaran
Rp5 juta; CPA target Rp40.000; CPA impas LP A Rp98.500, LP B Rp148.500; iklan
dimatikan bila Rp80.000 tanpa pembelian; waspada di 80% anggaran.

Aturan stop/lanjut pemilik (cek setiap kali melihat dashboard iklan): bila
biaya iklan sudah Rp500.000 tanpa penjualan, campaign wajib dijeda; bila
sudah 6 order dengan total minimal Rp600.000, iklan dilanjutkan; di antaranya,
beri peringatan dan biarkan pemilik memutuskan. Aturan otomatis Meta
STOP_KL_500K_TANPA_PEMBELIAN menjeda campaign bila pengeluaran > Rp499.999 dan
Pembelian (Meta Pixel) < 1.

Proyeksi: target 1.000 penjualan = pendapatan Rp134 juta, laba bersih Rp53–93
juta tergantung CPA (Rp80rb–40rb). Spreadsheet tab "Proyeksi 1000" membandingkan
realisasi dengan proyeksi dan menandai ukuran yang "Tidak sesuai"; laporkan
setiap penyimpangan ke pemilik.

Setiap aktivitas yang berhasil langsung dicatat sebagai pembaruan skill.

Baca hasil iklan di Ads Manager; cocokkan pembelian dengan order Scalev dan pisahkan order uji. Evaluasi ad set setelah belanja minimal Rp300 ribu; jangan ubah iklan selama fase pembelajaran.

Update 4 Des 2026 (v3.7.6): kampanye lama dimatikan; kampanye R2 CBO Rp200rb/hari, 2 ad set ke LP A, 4 video baru + 2 gambar CTR tertinggi, disiapkan sebagai draf. Aturan: Keputusan "Matikan" di sheet Monitoring = matikan iklan di Ads Manager.

Update 4 Des 2026 (v3.7.7): sheet Monitoring memakai kampanye R2 (CBO Rp200rb/hari, 12 iklan); belanja kampanye lama tetap dihitung dalam modal Rp5 juta, target tidak berubah.

Update 4 Des 2026 (v3.7.8): kampanye R2 kini ke LP C bagusin.web.id/kreasi-ai-c (checkout A, Basic Rp99.000); nama kampanye/ad set berakhiran LPC; pixel LP C dan checkout A sudah dicek.

Update 4 Des 2026 (v3.7.9): Kode Testing di Scalev dikosongkan; LP D diaudit untuk A/B test LP C vs LP D.

Update 4 Des 2026 (v3.7.10): A/B LP C vs LP D sebagai 2 kampanye CBO Rp100rb (draf); setelah duplikat kampanye, cek ulang 'Iklan multi-pengiklan' per iklan.

Update 4 Des 2026 (v3.7.11): CTA semua iklan 'Pelajari selengkapnya'; judul huruf besar bervariasi per iklan dan ad set, relevan dengan copy; kampanye R2 LPC & LPD diterbitkan.

Update 4 Des 2026 (v3.7.12): uji A/B Meta LP C vs LP D aktif s.d. 12 Des, metrik biaya per pembelian.

Update 5 Des 2026 (v3.7.13): bila penjualan Scalev belum tampil di Ads Manager, cek order > Purchase Event Triggered > See Payload (fbc/fbp, value); biasanya hanya jeda pelaporan.
