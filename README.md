# bagusin-skills

Kumpulan skill reusable untuk semua workflow BAGUSIN, konten, sistem, dan operasional, yang bisa dipakai ulang di Muse, ChatGPT, dan Claude, dan terus disempurnakan.

## Struktur

Satu folder per skill di dalam `skills/`:

```
skills/
  carousel-feed/
    SKILL.md
    skill.yaml
    chatgpt-instructions.md
    claude-skill.md
```

## Skill yang sudah ada

- **bagusin-video-studio** — Jalankan studio video Bagusin / Esok Jago AI di VM Muse — setup mesin render Remotion, VO clone via n8n tanpa kartu persetujuan, render, QA, dan serah terima MP4 siap tayang.

- **carousel-feed** — Buat carousel feed Instagram dan Threads yang hooknya membuat orang swipe sampai akhir dan membagikannya ke non-follower, lengkap dengan caption yang hook, isi, ajakan bertindak, dan hashtagnya. Maksimal 3 hashtag per caption.

- **cloudflare-email-routing** — Terima email domain sendiri via Cloudflare Email Routing (gratis) dan forward ke Gmail, termasuk catch-all — tanpa VPS/server mail. Termasuk pengaturan custom domain Scalev di Cloudflare.

- **gemini-canvas-app** — Ubah alur kerja yang sudah terverifikasi menjadi aplikasi interaktif di Gemini Canvas: langkah berurutan yang bisa dikunci, rekomendasi AI di bagian penting, dropdown pilihan baku, dan mode manual yang tetap jalan tanpa ketergantungan pihak ketiga.

- **google-ai-studio-app** — Ubah alur kerja yang sudah terverifikasi menjadi aplikasi interaktif di Google AI Studio mode Build: langkah berurutan yang bisa dikunci, rekomendasi AI di bagian penting, dropdown pilihan baku, generate gambar live lewat Nano Banana, dan mode manual yang tetap jalan tanpa ketergantungan pihak ketiga.

- **meta-ads-direct-purchase** — Jual KreasiLayar AI lewat Meta Ads dengan optimasi langsung ke event Purchase — Sales objective, Website, checkout Scalev, LP A/B, testing Rp2,5 juta/5 hari, target CPA Rp40.000.

- **scalev-meta-ads-setup** — Audit tracking Scalev untuk Meta (Pixel, Conversions API, Purchase riil) dan bangun campaign Meta Ads Bagusin di Ads Manager sebagai draft: Page, ad set, 12 iklan, media 4:5 + 9:16, UTM, enhancement off, plus trik UI yang sudah teruji.

- **scalev-management** — Kelola Scalev Bagusin untuk jual produk digital, audit produk dan bundle, checkout dan order bump, landing page, tracking, dan QA sebelum launch, termasuk Operation 1000. Setiap pembaruan kerja Scalev wajib memperbarui skill ini.

## Cara pakai

- **Muse:** pakai `SKILL.md` dan `skill.yaml` di folder skill.
- **ChatGPT:** tempel isi `chatgpt-instructions.md` ke Custom GPT atau Project.
- **Claude:** taruh folder skill ke `.claude/skills/` atau tempel isi `claude-skill.md` ke Project.

Skill baru tinggal ditambah sebagai folder baru di `skills/`, dengan pola yang sama.
