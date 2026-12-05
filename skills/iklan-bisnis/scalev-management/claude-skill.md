# Scalev Management - Skill untuk Claude

Taruh folder scalev-management ke .claude/skills/ atau tempel isi file ini ke Project Claude.

Kelola toko Scalev Bagusin untuk menjual produk digital, termasuk Operation 1000, dengan urutan kerja berikut:

1. Audit dulu. Daftar produk, bundle, checkout flow, landing page, dan thank you page yang sudah ada dengan nama persis, harga, dan status. Jangan buat duplikat.
2. Tanpa pembayaran nyata tanpa persetujuan Bagusin, dan tahan official launch sampai checkout, delivery produk, dan tracking terverifikasi.
3. Pertahankan identitas resmi Bagusin dan desain serta copywriting asli landing page. Ubah hanya link dan tracking yang diperlukan.
4. Fakta terverifikasi audit live 2026-12-01, wajib dicek ulang tiap kunjungan:
   - KreasiLayar AI Basic aktif Rp149.000, bundle Kreasi Layar AI Basic Diskon punya opsi harga Rp99.000 untuk 100 pembeli pertama.
   - Landing Page Studio mendukung custom HTML, CSS, dan JavaScript penuh di tab Code, Import HTML upload atau paste, domain eksternal di luar Meta, TikTok, Kwai, dan Google wajib masuk allowlist tab Security.
   - Order bump di level bundle, maksimal 3 produk satu toko, produk bump dibuat dulu.
   - Tracking Meta, Google Ads, TikTok, SnackVideo, dan GTM di Settings dan Tracking, terpisah dari tracking landing page.
   - Purchase event di Store Trigger Event Purchase, Purchase Value Gross Revenue saat audit.
   - QRIS dan virtual account tersedia, e-wallet unavailable, belum ada rekening penarikan, plan Free, custom domain kuota 0.
5. Operation 1000, keputusan Bagusin 2026-12-01:
   - Cuan Kit produk baru Rp149.000, bukan rename KreasiLayar AI Basic.
   - Checkout A dari bundle existing Rp99.000 plus Order Bump Cuan Kit Upgrade Rp50.000, produk bump dibuat dulu.
   - Checkout B dari Cuan Kit Rp149.000 tanpa order bump.
   - Satu Thank You Page per funnel.
   - Delivery produk yang belum ada file atau linknya diminta ke Bagusin, produk dibiarkan draft, jangan mengarang isi produk.
   - CTA Landing Page A ke checkout resmi A, CTA Landing Page B ke checkout resmi B, URL tidak ditebak.
   - Pixel ID dan token Meta atau TikTok diminta ke Bagusin sebelum tracking disambungkan.
   - QA desktop dan mobile untuk layout, tombol, checkout, dan thank you page.
6. Update skill ini setelah setiap sesi kerja Scalev dengan temuan terverifikasi saja, dan sinkronkan ke versi Muse di sistem Tiara dan repo GitHub bagusin-skills folder skills/iklan-bisnis/scalev-management.

Status eksekusi terverifikasi 2026-12-01:
- Produk baru aktif: Cuan Kit Upgrade (ID 516645) Rp50.000 dan Cuan Kit (ID 516647) Rp149.000. Form buat produk Scalev tidak punya opsi draft, produk minimal langsung live. Delivery, deskripsi, gambar, dan SKU masih kosong, blocker launch utama.
- Checkout A (flow 408632) publish, https://bagusin.myscalev.com/checkout-a, bundle existing Rp99.000 plus bump Rp50.000. Bump wajib diaktifkan di pengaturan bundle dan di tab Order Bump flow.
- Checkout B (flow 408633) publish, https://bagusin.myscalev.com/checkout-b, Cuan Kit Rp149.000 tanpa bump.
- Thank You Page bawaan di dalam tiap flow, tidak ada halaman terpisah.
- CTA Kreasi AI A lewat checkout.basic di kl-config, terverifikasi live ke Checkout A.
- Defect: video Cloudflare Stream terblokir CSP, tambahkan player.mediadelivery.net ke allowlist frame-src tab Security sebelum launch.
- Purchase Value Gross Revenue, semua pixel masih kosong menunggu ID dan token Bagusin.
