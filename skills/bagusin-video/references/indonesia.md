# Rekaman berbahasa Indonesia

## Transkripsi (faster-whisper, CPU, lokal)
- Bahasa: `--lang id` (default di vendor script). Pakai `--lang auto` hanya untuk rekaman campuran yang panjang.
- Model: `medium` default (akurasi cukup, kuat di CPU, sekitar 1,5 GB unduhan). `large-v3-turbo` lebih akurat tetapi lebih berat; coba bila `medium` sering salah. `small` hanya untuk uji cepat.
- Mesin: CPU Intel Core Ultra 7 255H, RAM 15 GB, tanpa GPU NVIDIA. Transkripsi berjalan sekitar sama dengan atau lebih lambat dari durasi video; jalankan di latar belakang untuk rekaman panjang.
- `--terms`: isi nama orang, merek, istilah teknis, dan kata bahasa Inggris yang dipakai ("branding", "campaign", "reels"). Ini yang paling berpengaruh pada akurasi.
- Whisper sering menghilangkan "eee" dan "emm". Prompt awal di `transcribe.py` sudah memuat contoh agar tidak hilang, tetapi tidak dijamin.

## Filler dan pengulangan
- Selalu dipotong: eee, ee, eeh, emm, em, hem, anu, um, uh, hmm.
- Opt-in (`extra_fillers`): "ya", "gitu", "kan", "jadi", "nah", "apa namanya", "maksudnya", "sebenarnya". Tanyakan ke pengguna kata kebiasaan mana yang aman dibuang.
- Pengulangan yang disengaja tidak dipotong: ya, yang, itu, ini, sangat, banget, sekali, oke, nah, lagi, sama, baik, jangan, tidak, bisa, dan, haha.
- Isyarat ulang take yang dikenali: "saya ulang", "aku ulang", "saya ulangi", "ulang lagi", "ulangi lagi", "coba lagi", "mulai dari awal", "take dua", "sekali lagi ya", "maaf saya ulang". Anjurkan pengguna memakai isyarat ini saat merekam; potongan jadi jauh lebih akurat.

## Caption
- Reduplikasi (anak-anak, sama-sama) adalah satu kata; jangan dipecah.
- Kata fungsi (yang, di, ke, dari, dan, untuk, dengan, ...) tidak dijadikan akhir baris caption.
- Ejaan: periksa nama dan angka. Gunakan `replace` di edit.json untuk memperbaiki salah dengar sebelum render.

## Tips rekaman (sampaikan ke pengguna)
- Mikrofon dekat, ruangan tenang, cahaya dari depan.
- Setelah salah ucap, diam 1 detik, lalu bilang "saya ulang" dan ulangi kalimatnya dari awal.
- Jeda 1 detik di antara bagian besar mempermudah pemotongan.
