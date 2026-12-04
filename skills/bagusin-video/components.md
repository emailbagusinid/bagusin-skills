# Komponen dan komposisi

Pakai ulang, jangan tulis ulang. Semua membaca token dari `src/brand.ts`.

## Komponen (`src/components/`)
| Komponen | Props | Fungsi |
|---|---|---|
| `BrandBackground` | tidak ada | Latar Ink + cahaya Lilac lembut yang bergerak pelan |
| `Wordmark` | `size` (232), `delaySeconds` (0) | Wordmark "bagusin" (Bagusin Bold), masuk dari bawah |
| `CtaPill` | `text`, `delaySeconds` | Tombol pill Violet, teks Paper, muncul dengan skala |
| `BrandCaptions` | `captions: Caption[]` | Caption per kata; kata aktif Lilac; panel Ink 72%; menyesuaikan portrait dan landscape |
| `Callout` | `item: CalloutItem` | Kutipan kunci di atas kepala (teks 5% lebar); kata sorot Lilac |

## Komposisi (`src/Root.tsx`)
| Id | Ukuran | Fungsi | Props |
|---|---|---|---|
| `Intro` | 1080x1920, 8 detik | Intro merek: simbol, wordmark, tagline, teks pendukung, CTA | `tagline`, `subline`, `cta` |
| `TalkingHead` | mengikuti video, durasi dihitung | Rekaman hasil potong + zoom + B-roll + caption + callout + end card | `videoSrc`, `captionsSrc`, `directionSrc`, `look` (`brand`/`film`), `ctaText`, `endCardSeconds`, `outputWidth`, `outputHeight` |

## Gaya film (`look: "film"`)
| Komponen | Fungsi |
|---|---|
| `FilmOverlay`, `FILM_FILTER` (`components/FilmLook.tsx`) | Grade hangat (kontras, sepia, hue), vignette Ink, grain film yang berganti tiap 3 frame |
| `KineticTitle` (`components/KineticTitle.tsx`) | Judul dua baris: sans tebal + serif miring Lilac, masuk dengan mask, blur ke tajam, keluar naik |
| `ClipScene` (`scenes/ClipScene.tsx`) | B-roll nyata layar penuh dari `public/stock/`: whip zoom-blur masuk, push-in pelan, grade sama, scrim bawah |
`BrandCaptions` punya varian `clean` (tanpa panel, teks kecil 4% lebar) yang dipakai gaya film.

## Scene B-roll (`src/scenes/`)
Cutaway layar penuh bergaya motion graphics, terikat ke waktu kata yang diucapkan. Tanpa aset eksternal: ikon Lucide (`icons.ts`, tambah di sana bila perlu) dan bentuk SVG/CSS.
| Scene | `kind` | Fungsi |
|---|---|---|
| `ListScene` | `list` | Baris muncul saat kata diucapkan; `mark`: `cross` (dicoret), `check`, `question` |
| `PauseScene` | `pause` | Lingkaran napas + ikon jeda; teks kabur menajam di `items[0].atSec` |
| `ArahScene` | `arah` | Dua kartu: rutinitas (ikon berputar) dan pertumbuhan (jalur menanjak tergambar) |
| `ClipScene` | `clip` | Klip stok nyata (`clip.src`, `clip.from`, `clip.rate`) |
| `Cutaway` | pembungkus | Latar brand, wipe masuk, fade keluar; zona konten 8% sampai 74% tinggi (bawah untuk caption/UI) |
Data dari `direction.json` (hasil `build_direction.py`): `scenes`, `callouts`, `zooms`. `CameraZoom` di `TalkingHead` menerapkan zoom (bingkai lebar dengan push-in pelan bergantian dengan bingkai rapat).

`TalkingHead` memakai `calculateMetadata`: durasi dan ukuran diambil dari `videoSrc` (mediabunny), lalu ditambah `endCardSeconds` bila `ctaText` terisi. Kosongkan `ctaText` untuk tanpa end card, kosongkan `captionsSrc` untuk tanpa caption.

## Pustaka
- `src/brand.ts`: token warna, nama font, pemuatan font (Bagusin Bold, Poppins) dengan `delayRender`.
- `src/lib/media.ts`: `getVideoDuration`, `getVideoDimensions`.

## Script (`.claude/skills/bagusin-video/scripts/`)
- `words_to_captions.py`: transkrip + `kept_spans` dari manifest menjadi `captions.json` (format `Caption`).
- `build_direction.py`: `direction-source.json` (waktu asli) menjadi `direction.json` (waktu hasil edit): scene, callout, dan zoom otomatis dari batas frasa.

## Aturan menambah komponen
1. Muncul di dua komposisi atau lebih, baru dipindah ke `src/components/`.
2. Warna dan font dari `brand.ts`, tanpa hex baru.
3. `useCurrentFrame()` hanya di komponen terkecil yang butuh.
4. Catat di tabel ini.

## Kandidat berikutnya (belum dibuat)
- `LowerThird` (nama dan jabatan pembicara)
- Scene baru: angka/statistik (hitung naik), perbandingan sebelum-sesudah, diagram alur
- Transisi antar-scene (`@remotion/transitions`)
- Musik latar dengan ducking
- Punch-in dan zoom yang dikendalikan dari Remotion, bukan hanya dari mesin potong

## StickerKit (src/components/StickerKit.tsx)
- HeadSticker (bulb/question, mengikuti wajah), FactBadge (pita hijau), ChecklistChips (chip bertahap). Data di direction.stickers.
## Teks di belakang badan
- KineticTitle dengan behind: true + scale; TalkingHead menyisipkan siluet (OffthreadVideo transparent) di atasnya. Butuh subjectSrc dan facesSrc.


## Transitions (src/components/Transitions.tsx)
- TransitionOverlay: flash, leak, burn, wipe, dip. Data di direction.transitions.
- components/Fx.tsx (TransitionFx): wipe, flash, bars, pulse untuk tema hook, serif, dan editorial (bukan TalkingHead). Satu jenis baru dipilih Sutradara bergantian dengan dip, leak, push.
## KineticTitle anim
- rise, pop, typewriter, stamp, marker lewat titles[].anim.


## DataCards (src/components/DataCards.tsx)
- DataCard stat/ring. Data di direction.cards.
## Doodles (src/components/Doodles.tsx)
- Doodle underline/circle/arrow/sparkle/burst/exclaim. Data di direction.doodles.


## MediaScenes (src/scenes/MediaScenes.tsx)
- PhoneScene (mockup HP) dan PipScene (B-roll + wajah di lingkaran). Data di direction.media; PipScene butuh facesSrc.


## Backdrops (src/components/Backdrops.tsx)
- AuroraBackdrop, PaperBackdrop untuk media.bg.
## LowerThird (src/components/LowerThird.tsx)
- Kartu profil. Data di direction.lowerThirds.
## Grade
- props.grade memilih filter dari GRADES di FilmLook.tsx.


## HookTitle.tsx (gaya Hook Kuning)
`GridBackdrop`, `HookTitle {small,big,accentWord,accent}`, `StrikeGrid {cols,rows,lit}`, `RankList {items}`, `CheckBadges {items}`. Semua menerima `theme` (`personal` default | `personalViolet` | `bagusin` | `kuning` | objek HookTheme) agar warna mengikuti brand guideline; lihat references/gaya-hook-kuning.md. Belum diuji render.

## SerifHighlight.tsx (gaya Serif Highlight)
`SerifTitle {words:[{w,at,hl}], font:'sans'|'serif'}`, `Scribble`, `InvertFlash`, `IconRow`. Tema dari `hookThemes`. Serif hanya BAGUSIN (Instrument Serif) atau atas arahan pemilik. Belum diuji render.
- components/SubStyles.tsx + subPlan.ts + subfonts.ts: 12 gaya subtitle (5 hook, 7 badan) dengan perencana acak berseed; aktif lewat cues.subStyle.mode="auto" di tema editorial, hook, serif. Detail di references/studio-app.md.
