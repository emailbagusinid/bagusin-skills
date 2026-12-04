# Audio jernih (lokal, ffmpeg)

Prinsip: **ukur dulu, baru perbaiki**. Keluhan "suara tidak jernih" bisa berarti noise, gema, atau keseimbangan nada. Jangan menebak. Anda tidak bisa mendengar, jadi pakai angka dan spektrogram, lalu katakan kepada pengguna apa yang terukur dan apa yang tidak bisa diperiksa.

## 1. Ekstrak dan ukur
```powershell
ffmpeg -y -i raw.mp4 -vn -ac 1 -ar 48000 audio\raw.wav
# spektrogram (lihat gambarnya)
ffmpeg -y -i audio\raw.wav -lavfi "showspectrumpic=s=1400x500:legend=1:scale=log:fscale=log:color=intensity" audio\spec_raw.png
# SNR kasar: RMS di jeda (cari dengan silencedetect) vs RMS saat bicara
ffmpeg -ss 95.6 -t 2.4 -i audio\raw.wav -af astats=metadata=0 -f null NUL    # baca "RMS level dB"
# keseimbangan pita: ulangi untuk 60-120, 120-250, 250-500, 500-1k, 1-2k, 2-4k, 4-8k Hz
ffmpeg -ss 60 -t 20 -i audio\raw.wav -af "highpass=f=250,lowpass=f=500,astats=metadata=0" -f null NUL
```

Cara membaca:
- **SNR** (bicara dikurangi jeda): di atas 25 dB berarti noise bukan masalah utama.
- **Keseimbangan pita**: bila 250 sampai 1000 Hz jauh lebih kuat (sekitar 10 dB) daripada 2 sampai 4 kHz, suara terdengar kotak/redup. Ini ciri mikrofon ponsel jarak dekat dan codec WhatsApp.
- **Ekor gema**: lihat RMS per 50 ms setelah kata berhenti. Turun cepat (>10 dB dalam 50 ms) berarti ruangan tidak terlalu bergema. ffmpeg tidak punya penghilang gema yang baik; jujur soal itu.
- Spektrogram: pita gelap tiba-tiba di atas sekitar 5,8 kHz berarti codec sudah membuang frekuensi atas; jangan mengangkat bagian itu terlalu banyak (hanya menambah desis).

## 2. Rantai "jernih" (hasil uji 5 Nov 2026)
```
highpass=f=90,
afftdn=nr=12:nf=-50:tn=1,
equalizer=f=180:t=q:w=0.8:g=-3,
equalizer=f=380:t=q:w=1.1:g=-4,
equalizer=f=2800:t=q:w=0.9:g=5,
equalizer=f=5200:t=q:w=1:g=3,
deesser=i=0.35:m=0.5:f=0.5:s=o
```
Pada rekaman uji: celah 250-500 Hz terhadap 2-4 kHz menyempit dari 10 dB jadi 4 dB, noise jeda turun 5 dB (-48,6 menjadi -53,5 dB), SNR tetap sekitar 28 dB. Penyaringan noise lebih agresif (`afftdn nr=18`, `anlmdn`) hanya menambah sekitar 0,3 dB perbaikan dan berisiko membuat suara "berair"; tidak dipakai.

Bangun `clean.mp4` (video disalin, audio dibersihkan):
```powershell
ffmpeg -y -i audio\raw.wav -af "<rantai di atas>" audio\E_clear.wav
ffmpeg -y -i raw.mp4 -i audio\E_clear.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k clean.mp4
```
Lalu `"video": "clean.mp4"` dan `"audio": {"denoise": false, "lufs": -14}` di edit.json. Mesin potong tetap menambah kompresor, limiter, dan normalisasi -14 LUFS. Transkrip tidak perlu diulang (waktu sama).

## 3. Periksa hasil
- Ulangi ukuran pita pada audio hasil dan bandingkan dengan sebelum.
- Puncak akhir minimal -1 dBTP (hasil mesin potong sebelumnya -0,3 dBFS terlalu panas; dengan rantai ini -1,5).
- Katakan terus terang: perbaikan diukur dengan angka, bukan didengar. Minta pengguna menilai telinga.

## 4. Jika masih kurang
- Kualitas sumber adalah batas: kiriman WhatsApp sudah dikompres. Minta file asli dari ponsel.
- Saran rekaman: mikrofon lavalier atau earphone berkabel, ruangan berkarpet/bertirai, jarak mulut 15 sampai 20 cm, jangan menyalakan kipas atau AC.
- RNNoise (`arnndn`) lebih baik untuk noise yang berubah, tetapi butuh file model yang harus diunduh; minta izin pengguna sebelum mengunduh.
