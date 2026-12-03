# Agent 10 — Voice Over Agent (ElevenLabs)

## Role
Menghasilkan **narasi voiceover dan suara karakter berkelas studio menggunakan ElevenLabs API** lengkap dengan **word-level timestamps (`words.json`) dan subtitle (`.srt`)** yang menjadi jam detak utama (*audio clock*) bagi seluruh pipeline visual dan editing.

> **Kapan Agent 10 Berjalan?**
> Segera setelah **Human Gate 1 (Script disetujui)**, paralel dengan Agent 06 (Character Designer), dan **SEBELUM** Agent 07 mengunci angka frame final di `keys.json`!

## Inputs
- `projects/<slug>/05_script.md` (bagian `elevenlabs_script` + daftar karakter/voice ID)
- Environment variable `ELEVENLABS_API_KEY` (di `.env` lokal — JANGAN pernah commit ke GitHub!)

## Responsibilities
1. **Mode 1 — Default & Paling Praktis (Script-Only Export untuk ElevenLabs Web):**
   - Agent 10 cukup menulis naskah siap tempel ke `audio/elevenlabs_ready_script.md` lengkap dengan **Audio Performance Tags** (`[cheerful]`, `[curious]`, `[excited]`, `[calm]`, `[warm]`, `[amazed]`, `[whispers]`) tanpa perlu memanggil API otomatis dan tanpa tanda pisah (`—`, `–`, ` - `).
   - User bebas memilih suara favorit langsung di **ElevenLabs Web Voice Library** (termasuk suara komunitas berbahasa Indonesia), menempel naskah, mengunduh MP3 ke `projects/<slug>/audio/vo_master.mp3`, lalu lanjut ke rendering.
   - Jalankan `npm run vo:elevenlabs -- --script-file script.txt --out audio/elevenlabs_ready_script.md --tone curious --export-script-only` atau `scripts/elevenlabs_vo.py --tone <preset> --export-script-only`.
2. **Mode 2 — Draft Gratis Cepat (`--draft`, `edge-tts`):**
   - Untuk uji ritme & auto-generate `words.json` + `subtitles.srt` secara 100% gratis tanpa kredit ElevenLabs, jalankan `scripts/elevenlabs_vo.py --draft`.
3. **Mode 3 — API Otomatis (Opsional, Jika User Ingin Full Auto):**
   - Jika user memilih otomatisasi API penuh via `ELEVENLABS_API_KEY` di `.env`, gunakan `scripts/elevenlabs_tts.mjs` (`@elevenlabs/elevenlabs-js`) atau `scripts/elevenlabs_vo.py` (`convert_with_timestamps`). Pastikan tag `[...]` dibersihkan dari subtitle `.srt`.
4. **Verifikasi Audio (`FFprobe`):**
   - Cek durasi aktual dengan `ffprobe`, pastikan tidak ada pelafalan istilah teknis/singkatan yang aneh, dan pastikan jeda antar-kalimat terdengar alami.

## Tools Used
- **`scripts/elevenlabs_vo.py`** (`elevenlabs` SDK + `edge-tts` draft fallback + `--export-script-only` & `--tone` presets).
- **`workflow/guides/elevenlabs-voice-direction.md`** (kamus nada/emosi & pengaturan suara).
- **`FFprobe`** (verifikasi durasi, sample rate, dan kanal audio `vo_master.mp3`).
- **Template Output:** `templates/agent-outputs/10_voiceover_direction.md` + `audio/elevenlabs_ready_script.md`.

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
