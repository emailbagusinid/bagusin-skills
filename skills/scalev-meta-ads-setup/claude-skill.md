# Skill Claude — Scalev x Meta Ads Setup

Audit tracking Scalev untuk Meta (Pixel, CAPI, Purchase riil) dan bangun
campaign Meta Ads Bagusin di Ads Manager sebagai DRAFT. Strategi dan angka
target ada di skill `meta-ads-direct-purchase`; skill ini adalah buku
operasionalnya.

## Aturan
- Semua dibuat sebagai draft. Jangan klik "Terbitkan"/"Tinjau dan Terbitkan"
  tanpa persetujuan eksplisit pengguna.
- Password, token CAPI, OAuth, CAPTCHA/checkpoint, dan persetujuan Ketentuan
  Meta dikerjakan pengguna sendiri.
- Purchase hanya untuk pembayaran yang sah (Confirmed/PAID).

## Aset (cek ulang di layar)
- Portfolio PT Bagusin Kreasi Teknologi (2377644826342704).
- Akun iklan Bagusin - Produk Digital (1467416168265592).
- Set data Kreasi Layar AI (1217169717637522).
- Page Bagusin Kreasi AI Studio; Instagram @bagusin.ai (terhubung ke portfolio, identitas IG di 12 iklan).
- LP A https://bagusin.web.id/kreasi-ai-a, LP B https://bagusin.web.id/kreasi-ai-b (domain sama dengan checkout).

## Build campaign (UI Indonesia)
1. Campaign Penjualan, ABO, matikan berbagi 20% anggaran.
2. Ad set: Situs web, set data Kreasi Layar AI, peristiwa "Pembelian",
   Rp250.000/hari, Indonesia 18+, Advantage+ Audience & Placements.
3. Iklan: nama → Page → URL → Materi iklan → wizard (Media 4:5 →
   "Lewati dan lanjutkan" → Pangkas: kartu Vertikal → Ganti → 9:16 →
   Teks → AI gambar 0 dipilih → Penyempurnaan semua off → Selesai).
4. Teks: isi Deskripsi, Judul, lalu Teks utama; verifikasi via JS.
5. CTA "Belanja sekarang"; UTM di Parameter URL.
6. Duplikat ke ad set lain → ganti URL di tampilan konsolidasi → edit tiap salinan.
7. Tanggal selesai: Tanggal berakhir → Atur tanggal akhir → Kustom → kalender.
8. Terbitkan (hanya atas perintah pengguna): Tinjau dan Terbitkan → kolom
   Kesalahan kosong → Terbitkan (klik via find) → tawaran duplikat Meta AI: Lewati.

## Status (3 Des 2026)
Campaign + 12 iklan diterbitkan, selesai 8 Des 2026. Purchase pertama masuk:
2 uji order via "Conversions API via Scalev" (IDR 99.000 & 149.000, EMQ 8,0,
dedup bekerja walau order LP A terkirim 3x). Scalev hanya memakai pixel
1217169717637522; pixel 4696131443996809 tidak ada di portfolio dan tidak dipakai.
Tersisa: hak audio, harga coret di LP A.

## Cek pixel
Events Manager set data 1217169717637522 → baris Pembelian → Lihat Detail →
Ringkasan peristiwa (per sumber) → Sampel aktivitas (hover "6 parameter" untuk
value/currency/URL). Diagnosis harus kosong.

## Kepatuhan materi
Harga hanya Rp99.000/Rp149.000; tanpa harga coret, bonus, klaim penghasilan;
disclaimer biaya AI pihak ketiga; jangan tampilkan nama layanan video pihak
ketiga (Veo dsb.) tanpa label; visual non-aktual diberi label "Ilustrasi".
Di awal sesi: cocokkan NAMA + ID akun iklan, bukan hanya ID.

## Monitoring
Spreadsheet "Monitoring Iklan KreasiLayar AI" (Dashboard, Harian, Per Iklan,
Cek Harian, Asumsi). Batas anggaran Rp5 juta, CPA target Rp40.000, CPA impas
LP A Rp98.500 / LP B Rp148.500, matikan iklan Rp80.000 tanpa pembelian.
Aturan stop/lanjut pemilik, wajib dicek setiap cek dashboard iklan: biaya
>= Rp500.000 tanpa penjualan → jeda campaign; >= 6 order dan >= Rp600.000 →
lanjut; di antaranya → peringatan, pemilik memutuskan. Angka di Asumsi
B36:B38, keputusan di Dashboard D26. Pemantauan terjadwal tiap 2 jam mengisi
spreadsheet dan hanya boleh MENJEDA campaign saat STOP atau anggaran habis.
Aturan otomatis Meta STOP_KL_500K_TANPA_PEMBELIAN (1916012522893499) menjeda
campaign bila pengeluaran > Rp499.999 dan Pembelian (Meta Pixel) < 1, dicek
±30 menit; memakai Purchase pixel, jadi cocokkan dengan order Scalev.
Order terjual = Scalev Confirmed/Paid/Completed (order uji pemilik dikecualikan).
Tab "Proyeksi 1000": proyeksi 1.000 penjualan (Rp134 juta, laba Rp53–93 juta
pada CPA Rp80rb–40rb) dan bagian realisasi vs proyeksi (A43:E56, ringkasan di
Dashboard B28) yang menandai "Tidak sesuai"; tugas 2 jam wajib melaporkannya
dengan awalan PERINGATAN. Deck Google Slides proyeksi:
1WuwSeSGHOBrWzkZBtdRJ0xrsUQTzKlA13uioilDWCEQ.

## Pembaruan otomatis
Setiap aktivitas berhasil: perbarui SKILL.md (status, trik, changelog),
sinkronkan file ini, naikkan versi skill.yaml, commit dan push.

Detail lengkap (helper JS, peta menu Scalev, uji terima) ada di `SKILL.md`.

## Baca hasil
Ads Manager via Chrome (MCP tanpa insights). Cocokkan Purchase dengan Scalev Orders, pisahkan order uji. Evaluasi ad set setelah spend ≥ Rp300rb; jangan edit selama pembelajaran.

Update 4 Des 2026 (v3.7.6): kampanye lama dimatikan; kampanye R2 CBO Rp200rb/hari, 2 ad set ke LP A, 4 video baru + 2 gambar CTR tertinggi, disiapkan sebagai draf. Aturan: Keputusan "Matikan" di sheet Monitoring = matikan iklan di Ads Manager.

Update 4 Des 2026 (v3.7.7): sheet Monitoring memakai kampanye R2 (CBO Rp200rb/hari, 12 iklan); belanja kampanye lama tetap dihitung dalam modal Rp5 juta, target tidak berubah.

Update 4 Des 2026 (v3.7.8): kampanye R2 kini ke LP C bagusin.web.id/kreasi-ai-c (checkout A, Basic Rp99.000); nama kampanye/ad set berakhiran LPC; pixel LP C dan checkout A sudah dicek.

Update 4 Des 2026 (v3.7.9): Kode Testing di Scalev dikosongkan; LP D diaudit untuk A/B test LP C vs LP D.

Update 4 Des 2026 (v3.7.10): A/B LP C vs LP D sebagai 2 kampanye CBO Rp100rb (draf); setelah duplikat kampanye, cek ulang 'Iklan multi-pengiklan' per iklan.

Update 4 Des 2026 (v3.7.11): CTA semua iklan 'Pelajari selengkapnya'; judul huruf besar bervariasi per iklan dan ad set, relevan dengan copy; kampanye R2 LPC & LPD diterbitkan.

Update 4 Des 2026 (v3.7.12): uji A/B Meta LP C vs LP D aktif s.d. 12 Des, metrik biaya per pembelian.

Update 5 Des 2026 (v3.7.13): bila penjualan Scalev belum tampil di Ads Manager, cek order > Purchase Event Triggered > See Payload (fbc/fbp, value); biasanya hanya jeda pelaporan.
