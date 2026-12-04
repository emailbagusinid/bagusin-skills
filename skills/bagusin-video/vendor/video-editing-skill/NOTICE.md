# Asal dan perubahan

Mesin potong ini disalin dari <https://github.com/social-media-skills/video-editing-skill>
(commit `8b6fcf6a73103a794bd4693af20f7a0c789b3aa4`, 30 Okt 2026), lisensi MIT (lihat `LICENSE`).
Font Poppins berlisensi SIL OFL (`fonts/OFL-Poppins.txt`).

## File yang disalin
`scripts/check_setup.py`, `scripts/edit_video.py`, `scripts/transcribe.py`, `references/editing-rules.md`, `fonts/`.

## Tidak disalin (sengaja)
- `scripts/upload_parts.py` dan `references/woopsocial.md`: unggah ke layanan pihak ketiga. Tidak dipakai.
- `examples/`, `evals/`, `.github/`: tidak perlu.

## Perubahan oleh bagusin (cari tanda `[bagusin]` di kode)
- `transcribe.py`: opsi `--lang` (default `id`), prompt filler bahasa Indonesia, `language` diteruskan ke faster-whisper, model default `medium`.
- `edit_video.py`: filler Indonesia (eee, ee, eeh, emm, em, hem, anu), kata ulang yang disengaja, isyarat ulang take, dan kata fungsi untuk pemecahan baris caption.

## Memperbarui dari sumber
Bandingkan commit sumber terbaru dengan commit di atas, baca perubahan, terapkan ulang tanda `[bagusin]`, dan jalankan uji (lihat `lessons.md`). Jangan menimpa tanpa membaca diff.

## Catatan keamanan
Script hanya memakai pustaka standar Python, ffmpeg, Pillow, dan (opsional) faster-whisper. Akses jaringan di sumber asli: unggah font Poppins bila file font hilang (`edit_video.py`), API Groq/OpenAI hanya bila `--engine groq|openai` dipilih. Keduanya tidak dipakai di alur ini.
