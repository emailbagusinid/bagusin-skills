# Remotion Markup dan Captions

> Aset brand aktif: isi dengan [BRAND], [LOGO], [WARNA], dan [FONT] dari brand aktif sebelum mulai bekerja.

## Pahami ruang lingkup skill ini

- Gunakan skill ini hanya untuk Markup dan Captions bila mulai pegang B-roll atau motion.

- Jangan masuk ke rendering, pembuatan proyek baru, peta, lisensi, atau arsitektur aplikasi di skill ini.

- Jika tugas butuh rendering atau pembuatan proyek, beri tahu batas itu dan arahkan ke skill Remotion yang sesuai.

- Remotion adalah video sebagai kode dengan React dan skill ini berisi praktik terbaik untuk proyek Remotion.

## Pasang skill Remotion bila diperlukan

- Pasang di dalam proyek Remotion dengan perintah `npx remotion skills add`.

- Pasang di luar proyek Remotion dengan perintah `npx skills add remotion-dev/skills`.

- Pasang dengan GitHub CLI bila tersedia dengan perintah `gh skill install remotion-dev/skills`.

- Periksa dokumentasi Remotion yang berlaku saat itu sebelum menerapkan detail API.

## Rancang markup video

- Tentukan komposisi, durasi, ukuran frame, dan ritme video sebelum menulis markup.

- Tulis markup React untuk komposisi, animasi, layout, tipografi, elemen media, efek, audio, font, dan timing.

- Jangan menganimasikan dengan CSS biasa bila praktik Remotion meminta pendekatan animasi Remotion.

- Jaga teks tetap terbaca di ukuran HP dan jaga subjek tetap berada di area aman.

- Jaga hierarki visual yang sama dengan arah desain brand aktif, yaitu satu hook yang jelas, lalu isi, lalu CTA.

- Periksa hasil di Studio sebelum mengklaim video sudah siap.

- Gunakan format vertikal 9:16 untuk Reels dan format yang diminta brief untuk kanal lain.

## Buat captions

- Tentukan dulu sumber caption, yaitu transkrip ucapan atau file subtitle .srt.

- Buat caption dari ucapan dengan transkripsi lokal atau impor file .srt yang sudah ada.

- Simpan caption dalam format Caption JSON milik Remotion.

- Tampilkan caption di layar dengan gaya yang terbaca di HP dan konsisten dengan brand.

- Animasikan caption secukupnya agar kata yang sedang diucapkan mudah diikuti.

- Periksa ejaan, waktu tampil, dan potongan kata di tiap caption sebelum menyerahkan.

- Jangan mengarang kata yang tidak diucapkan di audio.

## Adaptasi untuk brand aktif

- Gunakan Markup untuk B-roll, title card, dan potongan motion pendek dari brand aktif.

- Gunakan Captions untuk Reels dan video pendek agar pesan tetap terbaca tanpa suara.

- Jaga gaya caption tetap sederhana, kontras, dan tidak menutupi wajah atau produk.

- Bedakan mockup dan arahan motion dari video final dan jangan bilang video selesai kalau belum dirender dan diperiksa.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [Remotion Agent Skills](https://www.remotion.dev/docs/agents/skills) for the official list of Remotion skills, including Markup and Captions.

- [Remotion skills on GitHub](https://github.com/remotion-dev/skills) for the source repository.

## Alternatives for better results

- Tawarkan preview di Studio sebelum rendering bila tersedia, agar timing dan caption bisa diperiksa lebih dulu.
