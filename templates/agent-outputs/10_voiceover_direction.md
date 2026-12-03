# 10 — Voice Over Direction & ElevenLabs Sheet

> **Agent:** Voice Over Agent (`10-voice-over-elevenlabs.md`)  
> **Panduan Nada:** `workflow/guides/elevenlabs-voice-direction.md`

## Pengaturan Suara
- **Mode:** `ElevenLabs API` / `ElevenLabs Web Manual` / `edge-tts Draft`
- **Model:** `eleven_v3` / `eleven_v4` / `eleven_multilingual_v2`
- **Voice ID / Nama Suara:** `<voice_id>`
- **Tone Preset:** `<cheerful / curious / documentary / dramatic / warm / energetic / empathetic>`
- **Voice Settings:** `stability=0.45`, `similarity_boost=0.80`, `style=0.35`, `speed=1.02`

## Daftar Nada per Segmen
| Beat | Nada / Emosi | Tag ElevenLabs | Teks Ucapan | Durasi Aktual (`ffprobe`) |
|---|---|---|---|---|
| `b1` | Penasaran | `[curious]` | | |
| `b2` | Bahagia / Antusias | `[cheerful]` | | |
| `b3` | Dramatis | `[whispers]` / `[amazed]` | | |

## Artefak Audio Dihasilkan
- `audio/elevenlabs_ready_script.md`
- `audio/vo_master.mp3` (`<durasi>s`)
- `audio/words.json` (`<jumlah> kata`)
- `audio/subtitles.srt` (bersih dari tag `[...]`)
