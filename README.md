# bagusin-skills

Kumpulan skill reusable untuk semua workflow BAGUSIN, konten, sistem, dan operasional, yang bisa dipakai ulang di Muse, ChatGPT, dan Claude, dan terus disempurnakan.

## Struktur

Skill dikelompokkan per kategori di dalam `skills/` — satu folder per skill:

```
skills/
  video/
    doodle-explainer/
      SKILL.md
      skill.yaml
      chatgpt-instructions.md
      claude-skill.md
  konten-sosial/
    carousel-feed/
      ...
  aplikasi/
  iklan-bisnis/
  infra/
```

Kategori:

- `video/` — video & animasi (Remotion, doodle, kinetic typography, AI video)
- `konten-sosial/` — konten media sosial
- `aplikasi/` — app builder (Gemini Canvas, Google AI Studio)
- `iklan-bisnis/` — iklan & penjualan (Meta Ads, Scalev)
- `infra/` — infrastruktur (email, domain)

Tiap `skill.yaml` juga mencatat kategorinya di field `category`.

## Skill yang sudah ada

### Video (10)

- **bagusin-video-studio** — Jalankan studio video Bagusin / Esok Jago AI di VM Muse: setup mesin render Remotion, VO clone via n8n tanpa kartu persetujuan, render, QA, dan serah terima MP4 siap tayang.
- **doodle-explainer** — Buat video explainer vertikal gaya buku catatan doodle (latar kertas krem, spiral, maskot, teks kata per kata, kartu dan diagram draw-on) dari satu topik dan satu angle, dengan voiceover ElevenLabs dan render Remotion 1080x1920. Dipakai pertama untuk tema kesehatan.
- **doudou-remotion-whiteboard-skill** — Build whiteboard and hand-drawn animation videos in Remotion: pencil/hand follower, hand-drawn shapes and arrows, cross-hatch sketch shading, handwritten text reveals, five paper textures. License: CC BY-NC 4.0 (non-commercial — commercial use needs the author's authorization).
- **jenis-video** — Referensi 24 gaya video: tanyakan jenisnya dulu sebelum membuat video apa pun, lengkap dengan gerak yang teramati dan cara membuatnya.
- **kinetic-typography** — Animate headlines and title cards with kinetic typography: character/word/line staggers, mask/blur/wipe reveals, variable-font weight transitions, and text on a path, in CSS, GSAP, Framer Motion, and Remotion.
- **lemo-opuscar** — Direct and produce a short film made entirely in code, in one of the 99 styles of the Lemo-Opuscar library (painting, sketch, print, 3D, documentary, data maps, and more).
- **muse-video-prompt-skill** — Prompt engineering workflow for Muse built-in video generation: six-part prompt templates, multi-segment stitching with snapshot chaining, and frame verification with a local ffprobe/ffmpeg script. Note: built-in video generation is currently blocked upstream by region (403 video_not_available, per the skill README as of 1 Dec 2026) — generation may not work until the block lifts.
- **nexabot** — Generate video (teks/gambar→video, 3–15 detik, 720p/1080p, tanpa watermark), gambar premium, suara ElevenLabs, dan clone suara lewat NexaBot REST API v1 — untuk konten lain, bukan untuk flow video kesehatan.
- **remotion-shorts-skill** — Make finished vertical short videos with Remotion: kinetic-text 1080x1920 shorts for TikTok, Instagram Reels, and YouTube Shorts, timed to reading speed and kept inside every app's safe zone, rendered locally with no paid API. Note: template fonts (TTF), SFX (WAV), and example images are binary files and are not in this repo copy — get them from the skill source if needed.
- **story-handdrawn-remotion** — Turn a story text into a hand-drawn diary-comic vertical video with Remotion: each sentence revealed three times (text, black-and-white sketch, color illustration) with a left-to-right wipe; Agnes Image or nano-banana-2 for masters, edge-tts or MiniMax for narration. License: UNKNOWN — the source repo has no LICENSE file, so do not use for client production until clarified with the author. Note: the MaShanZheng font (TTF), style reference images, and demo GIF are binary files and are not in this repo copy — get them from the skill source if needed.

### Konten sosial (1)

- **carousel-feed** — Buat carousel feed Instagram dan Threads yang hooknya membuat orang swipe sampai akhir dan membagikannya ke non-follower, lengkap dengan caption yang hook, isi, ajakan bertindak, dan hashtagnya. Maksimal 3 hashtag per caption.

### Aplikasi (2)

- **gemini-canvas-app** — Ubah alur kerja yang sudah terverifikasi menjadi aplikasi interaktif di Gemini Canvas: langkah berurutan yang bisa dikunci, rekomendasi AI di bagian penting, dropdown pilihan baku, dan mode manual yang tetap jalan tanpa ketergantungan pihak ketiga.
- **google-ai-studio-app** — DIARSIPKAN, jangan dipakai. Aplikasi Google AI Studio sudah dihapus atas perintah Boss 29 Nov 2026; digantikan oleh gemini-canvas-app.

### Iklan & bisnis (3)

- **meta-ads-direct-purchase** — Jual KreasiLayar AI lewat Meta Ads dengan optimasi langsung ke event Purchase — Sales objective, Website, checkout Scalev, LP A/B, testing Rp2,5 juta/5 hari, target CPA Rp40.000.
- **scalev-management** — Kelola Scalev Bagusin untuk jual produk digital, audit produk dan bundle, checkout dan order bump, landing page, tracking, dan QA sebelum launch, termasuk Operation 1000.
- **scalev-meta-ads-setup** — Setup dan audit Scalev untuk Meta Ads (Pixel, Conversions API, event Purchase riil) serta membangun campaign Meta Ads Bagusin di Ads Manager sebagai draft — Page, ad set, 12 iklan, media 4:5 + 9:16, UTM, enhancement off.

### Infra (1)

- **cloudflare-email-routing** — Terima email domain sendiri via Cloudflare Email Routing (gratis) dan forward ke Gmail, termasuk catch-all — tanpa VPS/server mail. Termasuk pengaturan custom domain Scalev di Cloudflare.

## Cara pakai

- **Muse:** pakai `SKILL.md` dan `skill.yaml` di folder skill.
- **ChatGPT:** tempel isi `chatgpt-instructions.md` ke Custom GPT atau Project.
- **Claude:** taruh folder skill ke `.claude/skills/` atau tempel isi `claude-skill.md` ke Project.

Skill baru tinggal ditambah sebagai folder baru di `skills/<kategori>/`, dengan pola yang sama. Kalau kategorinya belum ada, buat folder kategori baru dan catat di bagian Struktur di atas.
