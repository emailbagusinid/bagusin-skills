# Skill Claude — Cloudflare Email Routing

Terima email untuk domain sendiri tanpa server mail: Cloudflare Email
Routing (gratis) → forward ke Gmail, lengkap dengan catch-all.

## Alur
1. Domain + registrar + Gmail tujuan.
2. Cloudflare (Free): Add site, catat nameserver, ganti nameserver di registrar.
3. Tunggu Cloudflare Active (1–2 jam, maks. 24 jam).
4. Email > Email Routing: verifikasi Gmail tujuan.
5. `email@domain` → Gmail; Catch-all `*@domain` → Gmail.
6. MX/SPF/DKIM otomatis — jangan diubah manual.
7. Tes kirim email dari akun lain, cek Gmail + Spam.

## Bukti
- `bagusin.web.id`, Sumopod, Cloudflare Free, NS
  `alina.ns.cloudflare.com` / `camilo.ns.cloudflare.com`.
- MX `route1/route2/route3.mx.cloudflare.net`; tes berhasil 2026-12-01 07:38:44 WIB.
- Scalev (2026-12-01 16:05 WIB): CNAME `@` → `domains.scalev.id` (Proxied),
  TXT `_acme-challenge` dan `_cf-custom-hostname` seperti di SKILL.md;
  MX / SPF / DKIM tetap utuh, lalu Verifikasi di Scalev.
- ElevenLabs: login via Google dengan akun Gmail yang sudah ada
  ("Bagusin official", Free, 0/10.000 kredit); tidak ada akun password baru
  untuk `email@bagusin.web.id`.
