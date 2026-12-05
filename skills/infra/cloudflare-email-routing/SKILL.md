# Cloudflare Email Routing — domain .web.id ke Gmail

Terima email untuk domain sendiri tanpa VPS / server mail, lalu forward ke Gmail.
Dipakai dan diverifikasi 2026-12-01 untuk `bagusin.web.id`.
Diperbarui 2026-12-01: ditambah pengaturan custom domain Scalev di Cloudflare.

## Kapan pakai skill ini
- Punya domain (contoh: `.web.id`) dan mau alamat `email@domain` + catch-all `xxxx@domain`.
- Tujuannya terima email saja (mis. verifikasi pendaftaran seperti ElevenLabs), bukan kirim dari domain itu.
- Tidak punya VPS dengan IP publik statis — jadi jangan arahkan MX ke VM di balik NAT / IP berubah-ubah.

## Hasil akhir yang sudah terbukti
- Domain: `bagusin.web.id`, dibeli di Sumopod (bukan murah.co.id).
- Cloudflare: Free plan, akun `emailbagusin.id@gmail.com`, status Active.
  Nameserver: `alina.ns.cloudflare.com` dan `camilo.ns.cloudflare.com`.
- Email Routing: Enabled, tujuan `emailbagusin.id@gmail.com` Verified.
  - `email@bagusin.web.id` → Gmail, Active
  - Catch-all `*@bagusin.web.id` → Gmail, Active
- Cloudflare menambahkan otomatis: MX `route1.mx.cloudflare.net`,
  `route2.mx.cloudflare.net`, `route3.mx.cloudflare.net`, plus SPF TXT dan DKIM TXT.
  Jangan ubah MX manual.
- Tes end-to-end berhasil: email ke `email@bagusin.web.id` sampai di Gmail
  2026-12-01 07:38:44 WIB.

## Langkah
1. Beli / pastikan domain aktif di registrar. Catat registrar yang benar —
   di kasus ini Sumopod, sempat tertukar dengan murah.co.id.
2. Daftar Cloudflare (Free), Add site domain, catat 2 nameserver Cloudflare.
3. Di registrar, ganti nameserver domain ke nameserver Cloudflare, simpan.
   Tunggu status Cloudflare Pending → Active. Biasanya 1–2 jam, maks. 24 jam.
   Cek DNS publik: NS harus sudah Cloudflare sebelum lanjut.
4. Di Cloudflare: Email > Email Routing. Masukkan Gmail tujuan, verifikasi Gmail itu.
5. Buat Custom address `email@domain` → Gmail, lalu aktifkan Catch-all → Gmail.
6. Biarkan MX / SPF / DKIM otomatis dari Cloudflare.
7. Tunggu propagasi MX (di kasus ini MX belum muncul di DNS publik pukul 07:04 WIB,
   baru terlihat pukul 07:23 WIB), lalu kirim email tes dari akun lain ke
   `email@domain` dan cek Gmail, termasuk folder Spam.

## Custom domain Scalev (verifikasi 2026-12-01 16:05 WIB)
Dipakai untuk mengarahkan `bagusin.web.id` ke toko Scalev, tanpa mengganggu
Email Routing di atas. Tambahkan 3 record ini di Cloudflare > DNS > Records,
setelah memeriksa dulu daftar DNS yang sudah ada agar tidak ada duplikat:
- CNAME, Name `@`, Target `domains.scalev.id`, TTL Auto, Proxied.
  Cloudflare menerima CNAME apex ini tanpa peringatan konflik (CNAME flattening);
  record MX / SPF / DKIM yang sudah ada tetap utuh.
- TXT, Name `_acme-challenge`, Target `4fRO9flxfh9z3G-dUUxUluRjMxztGZHBIE4S3rlbM`,
  TTL Auto, DNS only.
- TXT, Name `_cf-custom-hostname`, Target `b14c8213-7c36-48e5-960d-87d2d3eaa313`,
  TTL Auto, DNS only.
Setelah ketiga record terlihat di daftar DNS (di kasus ini total jadi 8 dari 200
record), klik **Verifikasi** di Scalev. Jangan hapus atau ubah MX / SPF / DKIM
saat menambah record ini, dan jangan ubah nameserver atau Email Routing.

## Jangan lakukan ini
- Jangan arahkan MX ke VM / server dengan IP lokal atau IP publik yang berubah-ubah.
  Email dari internet akan gagal / mental.
- Jangan buat akun baru dengan password untuk alamat domain di layanan yang
  sebenarnya login pakai Google (lihat catatan ElevenLabs di bawah).

## Catatan ElevenLabs (verifikasi 2026-12-01)
- ElevenLabs login pakai akses Gmail/Google, bukan password.
- Akun yang sudah ada: "Bagusin official", `emailbagusin.id@gmail.com`,
  Free plan, 0/10.000 kredit terpakai, 2FA mati.
- Tidak ada akun baru `email@bagusin.web.id` yang dibuat; pendaftaran
  pakai password untuk alamat itu dihentikan.
- Email verifikasi / pemberitahuan login ElevenLabs akan masuk lewat
  Gmail yang ter-forward ini — baca di Gmail, bukan di server mail lokal.

## Troubleshooting
- MX belum muncul di DNS publik: tunggu propagasi, cek lagi 15–30 menit kemudian.
- Email tes tidak masuk: cek Spam Gmail, pastikan Routing Enabled dan
  alamat tujuan Verified, pastikan Catch-all Active.
- Status Cloudflare masih Pending: nameserver di registrar belum berubah /
  belum terpropagasi — cek lagi nameserver yang disalin.
