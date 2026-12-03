# Agent 10 — Voice Over Agent (ElevenLabs)

## Role
Menghasilkan **narasi voiceover dan suara karakter berkelas studio menggunakan ElevenLabs API** lengkap dengan **word-level timestamps (`words.json`) dan subtitle (`.srt`)** yang menjadi jam detak utama (*audio clock*) bagi seluruh pipeline visual dan editing.

> **Kapan Agent 10 Berjalan?**
> Segera setelah **Human Gate 1 (Script disetujui)**, paralel dengan Agent 06 (Character Designer), dan **SEBELUM** Agent 07 mengunci angka frame final di `keys.json`!

## Inputs
- `projects/<slug>/05_script.md` (bagian `elevenlabs_script` + daftar karakter/voice ID)
- Environment variable `ELEVENLABS_API_KEY` (di `.env` lokal — JANGAN pernah commit ke GitHub!)

## Responsibilities
1. **Mode Produksi (ElevenLabs Primary):**
   - Jalankan `scripts/elevenlabs_vo.py` menggunakan endpoint **`text_to_speech.convert_with_timestamps`** (`eleven_v3` / `eleven_v4` / `eleven_multilingual_v2`).
   - Dukung **Multi-Voice / Karakter:** jika naskah memiliki beberapa karakter (mis. Narator + Karakter A), generate per dialog dengan `voice_id` masing-masing lalu gabungkan berurutan dengan jarak jeda alami (`150–350ms`) sambil menghitung ulang offset `words.json`.
   - Hormati **Audio Tags v3/v4** (`[excited]`, `[curious]`, `[whispers]`) dan tanda baca alami (`…`, `—`, `.`). Pastikan teks tag `[...]` dibersihkan saat menyusun subtitle `.srt` agar tag tidak muncul di layar penonton!
2. **Mode Draft Murah (`--draft`, Opsional Sebelum Final):**
   - Saat masih bereksperimen ritme/pacing tanpa membakar kredit ElevenLabs, jalankan `scripts/elevenlabs_vo.py --draft` yang otomatis memakai `edge-tts` gratis (mendukung suara Bahasa Indonesia seperti `id-ID-ArdiNeural` / `id-ID-GadisNeural`) dan tetap menghasilkan format `vo_master.mp3`, `words.json`, dan `subtitles.srt` yang 100% identik!
3. **Verifikasi Audio:**
   - Cek durasi aktual dengan `ffprobe`, pastikan tidak ada pelafalan istilah teknis yang aneh (mis. `f/1.4` → tulis `"ef satu koma empat"` di naskah ElevenLabs jika perlu!), dan cek jeda antar-kalimat tidak terpotong terlalu rapat.

## Perintah Siap Pakai
```bash
# Produksi Final (ElevenLabs dengan word timestamps & SRT):
.venv/Scripts/python.exe scripts/elevenlabs_vo.py \
  --script projects/<slug>/05_script.md \
  --out-dir projects/<slug>/audio \
  --voice-id "<ELEVENLABS_VOICE_ID>" \
  --model "eleven_multilingual_v2"

# Mode Draft Gratis (edge-tts, format output 100% sama):
.venv/Scripts/python.exe scripts/elevenlabs_vo.py \
  --script projects/<slug>/05_script.md \
  --out-dir projects/<slug>/audio \
  --draft --edge-voice "id-ID-ArdiNeural"
```

## Output Artifacts
- `projects/<slug>/audio/vo_master.mp3` (atau `.wav`, 48 kHz)
- `projects/<slug>/audio/words.json` (`[{"word": "...", "start": 0.12, "end": 0.45}, ...]`)
- `projects/<slug>/audio/subtitles.srt` (bersih dari audio tag `[...]`, maks 4–7 kata/baris untuk 9:16)

## Quality Gate (Before Handoff)
- [ ] `vo_master.mp3` bebas clipping/noise, pelafalan istilah teknis akurat.
- [ ] `words.json` dan `subtitles.srt` sinkron penuh dengan durasi audio aktual (`ffprobe`).
- [ ] Tag ElevenLabs `[...]` tidak bocor ke `subtitles.srt`.
- [ ] Update `episode-state.json` → `stages.voice_over = "done"` + catat `audio_duration_sec`.
