# Gaya "Hook Kuning" (referensi: reel edukasi editing, Facebook, 58 dtk, 540x960)

Dipelajari 7 Nov 2026 dari tautan yang dikirim pemilik. Yang ditiru hanya **teknik dan struktur**, bukan merek, logo, nama akun, atau materi kreatornya. **Warna bukan bagian gaya.** Kuning hanya warna video referensi. Yang ditiru adalah struktur; warna WAJIB mengikuti brand guideline pemilik lewat prop `theme` (lihat tabel). Jangan memakai `kuning` kecuali pemilik memintanya.

## Ciri utama
1. **Judul dua baris di atas, tengah.** Baris 1 kecil (putih, semibold), baris 2 besar tebal; **satu kata kunci berwarna kuning** (#F2C318). Font geometris tebal. Judul berganti tiap 3-4 dtk, 1 ide per judul, 3-6 kata.
2. **Judul = bab narasi**, bukan ulangan subtitle (Bayangin lo jadi klien -> Belum dapet -> Pov kliennya -> Jadi mirip semua -> Gak ada yang narik -> Retention-nya bagus -> Kerasa banget -> Buat nawar -> Bukan opsi kedua -> Bonus -> Join kelasnya).
3. **Latar hitam-arang + grid halus** (garis 1 px opasitas ~6%, vinyet) saat tidak ada wajah. Wajah dan latar-motion **bergantian** tiap 5-12 dtk.
4. **Mockup HP 3D miring** berisi UI yang menjelaskan konsep (lowongan, pesan masuk, tombol "Nawar harga / Langsung deal"); masuk dengan rotasi + skala lalu melayang pelan.
5. **Grid kartu/thumbnail 2x5** muncul bertahap lalu **dicoret X merah** satu per satu, kecuali satu kartu yang menyala (kontras "semua mirip, satu menonjol").
6. **Daftar peringkat**: #1 kartu kuning solid, #2 dan #3 abu dengan **coretan merah**, #4 redup.
7. **Bingkai HP di tengah layar** untuk memutar klip pihak ketiga (9:16, sudut membulat), judul tetap di atas.
8. **Kartu fitur + badge** ("BONUS" pil kuning) dan **checklist centang kuning** di atas wajah untuk CTA.
9. **CTA verbal + visual:** "Klik tombol di bawah", kata aksi dikuningkan.
10. Wajah: close-up vertikal rekaman HP, grading hangat, gestur tangan sebagai penekanan; subtitle kecil.

## Tema warna (prop `theme`, hanya heks resmi)
| theme | Dipakai untuk | Aksen | Catatan |
|---|---|---|---|
| `personal` (default) | Personal Coach Arifin, GAYA v2.0 | Soft White #F5F5F3 sebagai **plat** di belakang kata kunci, teks Ink | Tanpa warna aksen; coretan Cool Gray #C9CBD0 |
| `personalViolet` | Personal, hanya bila BAGUSIN relevan | Violet #6236FF | Aturan GAYA v2.0: violet kontekstual |
| `bagusin` | Corporate BAGUSIN (brand.md) | Lilac #C9B3FA, coretan Violet #6236FF | Tidak ada heks lain |
| `kuning` | Referensi asli | #F2C318 | Hanya atas permintaan eksplisit |
Brand baru: tambahkan objek `HookTheme` ke `hookThemes` di HookTitle.tsx, atau kirim objek langsung ke `theme`. Latar selalu Ink #1C1D21 (varian `kuning` memakai #0B0B0D).

## Ritme
- Visual berganti tiap 2-4 dtk; tidak pernah >5 dtk statis.
- Masuk 0,3-0,45 dtk (ease-out kuat), keluar 0,2 dtk; elemen satu adegan masuk berurutan 80-120 ms.
- Satu aksen (kuning) + merah hanya untuk coretan "salah".

## Komponen Remotion (`src/components/HookTitle.tsx`)
`GridBackdrop`, `HookTitle`, `StrikeGrid`, `RankList`, `CheckBadges`. Mockup HP: `PhoneScene` di `src/scenes/MediaScenes.tsx`.

## Batas etika
- UI palsu (lowongan, chat) diberi label ilustrasi bila bisa disangka nyata; jangan memalsukan testimoni, angka, atau "klien".
- Jangan menyalin teks atau nama modul kreator asli; tulis ulang dari ucapan pemilik.
- Komponen belum diuji render penuh; render still dulu sebelum dipakai di video final.
