# Skill Claude — Meta Ads Direct Purchase KreasiLayar AI

Jual KreasiLayar AI lewat Meta Ads, optimasi langsung ke Purchase.
Sumber: brief v1.0, 1 Desember 2026, Operation 1000.

## Setup
- Sales objective → Website → Purchase. Jangan ganti ke Traffic/Leads/WhatsApp.
- Campaign `BGS_KL_PURCHASE_ID_TEST_V01`: AS01 LP A Rp250.000/hari,
  AS02 LP B Rp250.000/hari. Total Rp500.000/hari, testing Rp2.500.000/5 hari.
- Broad/Advantage+ Audience, Advantage+ Placements, CTA Shop Now.
- 6 creative: A01 Wow Effect, A02 Product Demonstration, A03 Beginner Friendly,
  B01 Business Opportunity, B02 Faceless Media, B03 Value Stack Offer.

## Produk & harga
- KreasiLayar AI: merancang cerita visual (ide, alur, karakter, scene, prompt video).
  Bukan klaim video final otomatis.
- Basic Rp99.000; Cuan Kit Rp149.000 (Basic + 3 materi Dracin).
- LP A "Bikin Dracin AI Sendiri, Mulai dari Satu Ide Cerita" (Basic-first).
- LP B "Ubah Skill Bikin Drama AI Menjadi Peluang Jasa Kreatif" (Cuan Kit-first).

## Tracking
- Purchase hanya saat PAID. Pending/gagal: tidak ada Purchase.
- Dedup Pixel + CAPI dengan event_id yang sama; satu order tidak terhitung dua kali.
- Source of truth: ledger/order Scalev yang paid.

## Target & keputusan
- 625 sales Meta Ads, budget Rp25.000.000, CPA target Rp40.000,
  batas evaluasi Rp50.000, AOV Rp129.000, Cuan Kit take rate 60%.
- CPA ≤Rp30.000: scale candidate. Rp30.000–Rp40.000: hold/controlled scale.
  Rp40.000–Rp50.000: optimize. >Rp50.000: hold scaling, audit.
  Purchase tidak cocok dengan paid order, atau checkout/delivery bermasalah: BLOCK.

## Readiness
- Campaign BLOCKED sampai P0 lulus: Pixel/CAPI, Purchase hanya saat PAID,
  LP A/B live, checkout Scalev benar, payment/delivery diuji, creative lolos cek.
