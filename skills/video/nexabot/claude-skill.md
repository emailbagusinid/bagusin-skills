# Cara memakai skill ini di Claude

Taruh file ini di folder skill Claude kamu, atau tempel isinya ke Project di Claude sebagai instruksi proyek. Skill ini berlaku setiap kali kamu diminta membuat video, gambar, atau suara memakai NexaBot API.

---

name: nexabot
description: Generate video, gambar, dan suara lewat NexaBot API.

# NexaBot API

## Apa ini

Skill ini memakai **NexaBot REST API v1** (`https://nexabot.id`) untuk generate video, gambar, suara (ElevenLabs), dan clone suara — satu API, tanpa SDK, cukup HTTP + JSON. Ini jalan keluar dari blokir regional generate video bawaan Muse (403 `video_not_available`, terbukti 3 Des 2026 dengan prompt dracin — pembatasan regional yang menetap, jangan coba lagi).

**Status: v1.0, 4 Desember 2026 — didokumentasikan dari https://nexabot.id/developers (dibaca 4 Des 2026). Uji live BELUM dilakukan — menunggu API key Boss. Harga 1 kredit dalam rupiah belum diketahui — cek dashboard sebelum top up.**

## Kapan dipakai

Pengguna meminta generate video dari teks/gambar (mis. klip dracin untuk KreasiLayar, faceless shorts, konten Esok Jago AI), generate gambar premium, suara ElevenLabs, atau clone suara — untuk **konten lain**. Satu video, satu prompt/mode, satu hasil. Video hasil generate dipakai sebagai bahan (klip 3–15 detik) yang kemudian dijahit/diedit, bukan sebagai video final panjang.

## ATURAN BATASAN — keputusan Boss, 4 Des 2026

**NexaBot HANYA untuk konten lain. JANGAN dipakai untuk flow video kesehatan yang sudah jadi.** Flow kesehatan tetap: naskah terkunci → VO via n8n → Scribe via n8n → render Remotion doodle → jadwal via n8n/Repliz. Jangan campur — jangan generate klip NexaBot untuk video kesehatan, jangan ganti VO/Scribe kesehatan dengan NexaBot. Jangan daftar, jangan beli kredit, jangan aktifkan paket Unlimited tanpa kata Boss. API key dibuat Boss di dashboard NexaBot.

## Autentikasi

Satu header untuk semua endpoint: `x-api-key: <key>`. Key dibuat di dashboard NexaBot → API Keys; key hanya ditampilkan sekali saat dibuat. **Kredensial disimpan di Secure Vault Muse lewat konektor `custom.nexabot` — JANGAN PERNAH menulis API key di skill, file, chat, repo, atau kode.** Di contoh bawah, key selalu dibaca dari environment (`$NEXABOT_API_KEY`), tidak pernah ditulis literal. Endpoint tanpa autentikasi: `GET /api/v1/public/members` (jumlah member, publik). Bila key bocor: hapus key di dashboard — key lama langsung berhenti bekerja.

## Alur video (async — submit → poll → download)

Video, musik, dan TTS lewat `/api/v1/api` TIDAK langsung jadi: request mengembalikan `job_id`, lalu pantau statusnya.

1. **Submit job** — `POST /api/v1/api` dengan `model=omni_flash`, `mode`, `prompt` → respons 202 berisi `job_id`. 2. **Poll status** — `GET /api/v1/jobs/:id` tiap **2–5 detik** sampai `status: done`. Video selesai ±60 detik; mode `r2v` bisa sampai 6 menit. Jangan polling lebih sering — membebani server tanpa manfaat. 3. **Download** — `GET /api/v1/jobs/:id/download`. Simpan SEBELUM TTL 30 menit habis — file dihapus otomatis 30 menit setelah selesai. Kalau sudah kedaluwarsa (410), job harus dibuat ulang.

```bash
# 1. Submit (t2v)
curl -s -X POST https://nexabot.id/api/v1/api \
  -H "x-api-key: $NEXABOT_API_KEY" -H "Content-Type: application/json" \
  -d '{"model":"omni_flash","mode":"t2v","prompt":"A young woman in a red hanfu stands on a bamboo bridge at dusk, lanterns glowing, cinematic, vertical 9:16"}'

# 2. Poll sampai done
curl -s https://nexabot.id/api/v1/jobs/<job_id> -H "x-api-key: $NEXABOT_API_KEY"

# 3. Download
curl -s https://nexabot.id/api/v1/jobs/<job_id>/download \
  -H "x-api-key: $NEXABOT_API_KEY" -o klip-dracin-01.mp4
```

## Model video — Omni Flash 1.2 (`model=omni_flash`)

Model video saat ini (update 11 Nov 2026). Parameter lama `model=omni` / `mode=omni` TIDAK berlaku lagi.

| Mode | Arti | Input | Durasi |
|---|---|---|---|
| `t2v` | teks → video | prompt | 3–15 dtk |
| `sfv` | start frame → video | 1 gambar | 3–15 dtk |
| `i2v` | gambar → video | 1 gambar | 3–15 dtk |
| `r2v` | referensi video → video | 1 video | 3–15 dtk |
| `extend` | perpanjang klip | video | 3–15 dtk |

Resolusi 720p/1080p, tanpa watermark. Biaya **0,3 kredit/generasi**. Idempotency: request media-less (t2v/img/music/tts) yang identik saat job lama masih jalan mengembalikan `job_id` yang sama dengan `credit_cost: 0` — kredit tidak ditagih dua kali.

## Daftar endpoint (14 endpoint, 13 butuh `x-api-key`)

| Endpoint | Fungsi | Biaya |
|---|---|---|
| `POST /api/v1/api` | Submit generasi (video/musik/TTS) | 0,3 kredit video · 0,15 non-video |
| `POST /api/v1/auto-content` | Video dari template | 0,3 kredit/video (gratis bila API Unlimited) |
| `POST /api/v1/auto-content/plan` | Rencana multi-scene | gratis (scene ditagih sebagai video) |
| `GET /api/v1/auto-content` | Daftar template + field + slot gambar | gratis |
| `POST /api/v1/voice` | Voice Generator (ElevenLabs) | 0,02 kredit/request |
| `GET /api/v1/voices` | Daftar suara | gratis |
| `POST /api/v1/voice/clone` | Clone suara | gratis (5/menit) |
| `POST /api/v1/image` | Image Generator (model premium) | 0,1 kredit/gambar |
| `GET /api/v1/image` | Daftar model gambar | gratis |
| `GET /api/v1/jobs/:id` | Status job | — |
| `GET /api/v1/jobs/:id/download` | Download hasil | — |
| `GET /api/v1/api/credit` | Saldo kredit | — |
| `GET /api/v1/modes` | Mode & suara | — |
| `GET /api/v1/public/members` | Jumlah member (publik) | — |

Base URL: `https://nexabot.id`. Semua endpoint memakai JSON.

## Auto Content (video dari template)

`GET /api/v1/auto-content` — lihat semua template beserta field dan slot gambarnya. `POST /api/v1/auto-content` dengan template ID + jawaban field + gambar opsional → `job_id` seperti generate video (0,3 kredit/video, refund bila gagal, gratis saat API Unlimited aktif). Prompt dibangun di server dan dipoles AI Director (`ai=false` untuk melewati pemolesan). Multi-scene: `POST /api/v1/auto-content/plan` dengan scenes (2–10), lalu render tiap scene dengan `plan_id` + `scene` — gaya sama di semua scene, angle kamera baru tiap scene.

## Voice, Clone Voice & Image

**Voice Generator** (`POST /api/v1/voice`, 0,02 kredit): ElevenLabs TTS, 725 suara, 95 bahasa, 5 model (v4/v3/turbo/multilingual), pengaturan ekspresi, manajemen suara clone. Sinkron — respons langsung berisi URL hasil, tanpa `job_id`/polling. **Clone Voice** (`POST /api/v1/voice/clone`, gratis): clone suara dari sampel 15–60 detik, lalu pakai di Voice Generator. **Image Generator** (`POST /api/v1/image`, 0,1 kredit): 11 model premium — Nano Banana 2 / 2 Lite / Pro, Nano Banana, GPT Image 2, GPT Image 2.5 Flare / Sunburst, MAI Image 2.5 / 2.5 Pro / 2.6 / 2.6 Flash. Sinkron, timeout HTTP minimal 5 menit. Nano Banana 2 mendukung aspect 9:16 dan resolusi sampai 4K (default 1K). Voice & image SELALU memakai kredit (tidak ditanggung API Unlimited). Kredit auto-refund bila gagal.

## Biaya & paket

Pay as you go: video 0,3 kredit · request non-video 0,15 · voice 0,02 · image 0,1 · clone gratis. **API Unlimited** (hanya API, bukan web): mulai **Rp70.000/24 jam** — 3 paralel Rp70.000 · 7 paralel Rp125.000 · 14 paralel Rp250.000. Job berlebih antre otomatis. Paket web Unlimited TIDAK berlaku untuk API, dan sebaliknya. Bila paket habis, request kembali memakai kredit — atau ditolak 402 bila saldo tidak cukup.

## Error codes

Semua error mengembalikan JSON `{ ok: false, error: string }` dengan status HTTP yang sesuai.

| Kode | Arti | Tindakan |
|---|---|---|
| 400 | Model/mode salah, body bukan JSON, media salah format | Pakai `model=omni_flash`; cek body |
| 401 | `x-api-key` hilang / tidak dikenal | Pakai key dari halaman API Keys |
| 402 | Saldo kredit tidak cukup | Top up, atau aktifkan API Unlimited |
| 403 | Job milik akun lain / endpoint internal | Pakai key pemilik job |
| 404 | Job ID tidak ditemukan / record terhapus setelah TTL | Simpan `job_id`, unduh sebelum 30 menit |
| 409 | Hasil belum siap (masih antre/diproses) | Poll `GET /api/v1/jobs/:id` sampai done |
| 410 | File hasil kedaluwarsa (dihapus 30 menit setelah selesai) | Unduh segera setelah done; buat ulang bila perlu |
| 429 | Terlalu banyak request berurutan | Beri jeda antar request (endpoint `/api/v1/api` sendiri tidak ada rate limit) |
| 500 | Server error | Coba lagi; bila menetap, hubungi via Telegram sertakan `job_id` |
| 502 | Engine AI tidak tersedia / menolak request | Coba lagi nanti; kredit auto-refund bila job gagal |
| 503 | Engine suara/gambar sementara tidak tersedia | Coba lagi beberapa menit kemudian; tidak ada kredit yang ditagih |

## Rencana uji pertama (belum dijalankan — menunggu API key)

1. **1 klip pendek `t2v`** — satu adegan dracin (mis. perempuan hanfu merah di jembatan bambu saat senja, vertikal 9:16, 5 detik). Nilai: apakah gerak dan wajah konsisten, apakah ada artefak/distorsi, apakah resolusi benar 1080p. 2. **1 klip `i2v`** — dari still dracin yang sudah ada (`~/workspace/kreasilayar-landing/`). Nilai: apakah gambar awal dipertahankan, geraknya natural atau kaku. 3. **Cek hasil seperti QA video biasa**: ekstrak frame (awal, tengah, akhir) dan lihat sendiri; cek durasi/resolusi dengan ffprobe; cek loudness bila klip bersuara. Baru setelah lolos, pakai untuk produksi. 4. Catat hasil uji (kualitas, biaya kredit aktual, waktu tunggu) ke skill ini sebagai v1.1.

## Catatan jujur / yang belum diketahui

Uji live belum pernah dilakukan — semua isi skill ini dari dokumentasi resmi, bukan dari hasil generate nyata. Harga 1 kredit dalam rupiah belum ketemu di halaman developers (hanya harga paket Unlimited) — cek dashboard/halaman pricing sebelum top up. Ketentuan konten AI (mis. label AI, hak pakai hasil generate) tidak tertulis di halaman developers — cek syarat layanan NexaBot sebelum memakai hasil untuk konten komersial/klien.

## Penyimpanan skill

Skill ini disimpan lokal di `~/workspace/custom-skills/nexabot/` (`SKILL.md`, `skill.yaml`). Salinan siap-push ada di `~/workspace/github-push/bagusin-skills/skills/video/nexabot/` (ditambah `chatgpt-instructions.md` + `claude-skill.md` dari converter). Riset sumber: `~/workspace/nexabot/riset-nexabot-api.md`. Dokumentasi resmi: https://nexabot.id/developers.
