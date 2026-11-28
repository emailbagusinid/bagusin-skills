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

## Cara pakai

- **Muse:** pakai `SKILL.md` dan `skill.yaml` di folder skill.
- **ChatGPT:** tempel isi `chatgpt-instructions.md` ke Custom GPT atau Project.
- **Claude:** taruh folder skill ke `.claude/skills/` atau tempel isi `claude-skill.md` ke Project.

Skill baru tinggal ditambah sebagai folder baru di `skills/`, dengan pola yang sama.
