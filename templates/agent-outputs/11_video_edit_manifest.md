# 11 — Video Edit, Audio Mix & Render Manifest

> **Agent:** Video Editor Agent (`11-video-editor.md`)

## 1. Spesifikasi Output Master
- **Master Video:** `out/scene.mp4` (`H.264`, `yuv420p`, `crf 16`, `+faststart`)
- **Thumbnail (Frame 0):** `out/poster.jpg`
- **Subtitles:** `out/subtitles.srt` (Safe Area: `900×1400` untuk 9:16 / `80%` untuk 16:9)
- **Web Embed *(opsional)*:** `out/loop.webm`

## 2. Peta 3 Lapis Audio (`FFmpeg` Loudnorm Target `-14 LUFS`)
| Layer | File | Level / Ducking | Lisensi / Sumber |
|---|---|---|---|
| Voiceover | `audio/vo_master.mp3` | `0 dB` (utama) | ElevenLabs / Rekam Sendiri |
| BGM | `audio/bgm.mp3` | `-18 dB` saat VO bicara | |
| SFX | `audio/sfx/*.wav` | `-6` s/d `-10 dB` tepat di beat | Tone.js / Freesound CC0 |

## 3. Hasil Probe Teknis (`ffprobe`)
- **Resolusi & FPS:** 
- **Durasi Video vs Audio:** 
- **Integrated Loudness:** `<hasil LUFS>` · **True Peak:** `<hasil dBTP>`
