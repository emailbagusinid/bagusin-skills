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

- **carousel-feed** — Buat carousel feed Instagram dan Threads yang hooknya membuat orang swipe sampai akhir dan membagikannya ke non-follower, lengkap dengan caption yang hook, isi, ajakan bertindak, dan hashtagnya. Maksimal 3 hashtag per caption.
- **gemini-canvas-app** — Ubah alur kerja yang sudah terverifikasi menjadi aplikasi interaktif di Gemini Canvas: langkah berurutan yang bisa dikunci, rekomendasi AI di bagian penting, dropdown pilihan baku, dan mode manual yang tetap jalan tanpa ketergantungan pihak ketiga.
- **bagusin-video-studio** — Jalankan studio video Bagusin / Esok Jago AI di VM Muse: setup mesin render Remotion, VO clone via n8n tanpa kartu persetujuan, render, QA, dan serah terima MP4 siap tayang.
- **doodle-explainer** — Buat video explainer vertikal gaya buku catatan doodle (latar kertas krem, spiral, maskot, teks kata per kata, kartu dan diagram draw-on) dari satu topik dan satu angle, dengan voiceover ElevenLabs dan render Remotion 1080x1920. Dipakai pertama untuk tema kesehatan.
- **jenis-video** — Referensi 24 gaya video: tanyakan jenisnya dulu sebelum membuat video apa pun, lengkap dengan gerak yang teramati dan cara membuatnya.
- **kinetic-typography** — Animate headlines and title cards with kinetic typography: character/word/line staggers, mask/blur/wipe reveals, variable-font weight transitions, and text on a path, in CSS, GSAP, Framer Motion, and Remotion.
- **lemo-opuscar** — Direct and produce a short film made entirely in code, in one of the 99 styles of the Lemo-Opuscar library (painting, sketch, print, 3D, documentary, data maps, and more).
- **doudou-remotion-whiteboard-skill** — Build whiteboard and hand-drawn animation videos in Remotion: pencil/hand follower, hand-drawn shapes and arrows, cross-hatch sketch shading, handwritten text reveals, five paper textures. License: CC BY-NC 4.0 (non-commercial — commercial use needs the author's authorization).
- **remotion-shorts-skill** — Make finished vertical short videos with Remotion: kinetic-text 1080x1920 shorts for TikTok, Instagram Reels, and YouTube Shorts, timed to reading speed and kept inside every app's safe zone, rendered locally with no paid API. Note: template fonts (TTF), SFX (WAV), and example images are binary files and are not in this repo copy — get them from the skill source if needed.
- **story-handdrawn-remotion** — Turn a story text into a hand-drawn diary-comic vertical video with Remotion: each sentence revealed three times (text, black-and-white sketch, color illustration) with a left-to-right wipe; Agnes Image or nano-banana-2 for masters, edge-tts or MiniMax for narration. License: UNKNOWN — the source repo has no LICENSE file, so do not use for client production until clarified with the author. Note: the MaShanZheng font (TTF), style reference images, and demo GIF are binary files and are not in this repo copy — get them from the skill source if needed.
- **muse-video-prompt-skill** — Prompt engineering workflow for Muse built-in video generation: six-part prompt templates, multi-segment stitching with snapshot chaining, and frame verification with a local ffprobe/ffmpeg script. Note: built-in video generation is currently blocked upstream by region (403 video_not_available, per the skill README as of 1 Dec 2026) — generation may not work until the block lifts.
- **google-ai-studio-app** — DIARSIPKAN, jangan dipakai. Aplikasi Google AI Studio sudah dihapus atas perintah Boss 29 Nov 2026; digantikan oleh gemini-canvas-app.

- **bagusin-video** — Editor video profesional BAGUSIN dan Coach Arifin: edit talking head, subtitle Indonesia dari audio asli, B-roll, musik/SFX, motion graphics Remotion, reels/Shorts, dan draf CapCut. Berisi `brand.md` dan `lessons.md` (semua pelajaran kerja studio video).

- **health-explainer-video** — Video pendek 9:16 edukasi kesehatan/sains populer dari brief: naskah, narasi, caption sinkron, adegan animasi Remotion (notebook doodle / cinematic cutaway), SFX, render MP4 + cover.

- **health-reels-daily** — Workflow harian stok reels kesehatan: jaga stok 3 hari, produksi yang kurang, tunggu persetujuan, lalu jadwalkan ke akun bertag kesehatan.

## Skill pihak ketiga (vendor/)

Disalin apa adanya dari sumber aslinya; jangan diedit di sini. Sumber dan lisensi di `SOURCE.md` masing-masing.

- **vendor/remotion-skills/** — 13 skill resmi Remotion (`remotion-best-practices`, `remotion-captions`, `remotion-render`, dst.) dari `remotion-dev/skills`.
- **vendor/ig-skills/** — 13 skill Instagram (`ig-reel`, `ig-caption`, `ig-carousel`, dst.) dari `Jakeschincariol/instagram-agent-skill`, lisensi MIT.

## Cara pakai

- **Muse:** pakai `SKILL.md` dan `skill.yaml` di folder skill.
- **ChatGPT:** tempel isi `chatgpt-instructions.md` ke Custom GPT atau Project.
- **Claude:** taruh folder skill ke `.claude/skills/` atau tempel isi `claude-skill.md` ke Project.

Skill baru tinggal ditambah sebagai folder baru di `skills/`, dengan pola yang sama.
