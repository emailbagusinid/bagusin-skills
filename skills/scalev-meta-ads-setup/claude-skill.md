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
- LP A https://bagusin.myscalev.com/kreasi-ai-a, LP B https://bagusin.myscalev.com/kreasi-ai-b.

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

## Blocker sebelum publish
Set data menerima event, hak audio, P0 gate +
persetujuan Growth Lead, harga coret di LP dihapus bila belum terbukti.

Detail lengkap (helper JS, peta menu Scalev, uji terima) ada di `SKILL.md`.
