# 07 — Visual Shotlist, Prompts & Timing Plan

> **Agent:** Visual Prompt Engineer Agent (`07-visual-prompt-engineer.md`)  
> **Companion Machine Files:** `07_shotlist_prompts.json` + `keys.json`  
> **Gate:** **HUMAN GATE 2** — Approve shotlist & `keys.json` sebelum Agent 08 & 09 men-generate aset!

## Ringkasan Teknis
- **Resolusi & FPS:** `<1920x1080 / 1080x1920>` @ `<30 / 60>` fps
- **Total Durasi:** `<detik>` (`<durationInFrames>` frame)

## Tabel Shot & Routing Engine Hybrid
| Shot | Beat | Waktu | Engine Track | Visual & Gerak Kamera | Teks Layar | Transisi & SFX |
|---|---|---|---|---|---|---|
| `s01` | `b1` | `0.0–2.5s` | `code-threejs` | | | |
| `s02` | `b2` | `2.5–6.0s` | `ai-i2v` / `code-*` | | | |

## Prompt Gambar & Video (Khusus Track `ai-i2v` / `hybrid`)
### Shot `sXX`
- **Image Prompt:** `<Anchor dari 06_character_bible.md> + ...`
- **Video Motion Prompt:** `...`
- **Negative Constraints:** `no warped text, no watermark, no extra limbs`
