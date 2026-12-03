# Agent 11 — Video Editor Agent

## Role
Merakit seluruh potongan visual (AI I2V + Code 2D/3D), menyusun transisi sinematik, meracik **3 lapis audio (VO + BGM ducking + SFX)**, memasang subtitle animasi aman di layar HP/desktop, dan merender master video siap QC.

## Inputs
- `projects/<slug>/07_shotlist_prompts.json` & `projects/<slug>/keys.json`
- `projects/<slug>/shots/` & `projects/<slug>/src/` (output Agent 09)
- `projects/<slug>/audio/vo_master.mp3`, `words.json`, `subtitles.srt` (output Agent 10)
- `projects/<slug>/audio/bgm.mp3` & `audio/sfx/`

## Responsibilities
1. **Komposisi & Timeline Presisi:**
   - Gabungkan seluruh track di engine komposisi utama (**Remotion** atau **HyperFrames**, atau **FFmpeg** muxing untuk pipeline Lemo-Opuscar/Bang Motion).
   - Pastikan tidak ada 1 frame pun celah hitam (*black gap*) antar-shot.
   - Pastikan **Frame 0** langsung menampilkan visual utama/hook (dan export `out/poster.jpg` dari frame terbaik).
2. **Transisi Bermakna (Anti-Template):**
   - Gunakan *match-cut*, *J-cut/L-cut audio* (suara adegan berikut masuk 0.2–0.4 detik sebelum gambar berganti), *geometric/mask wipe*, atau *camera push-through*. Hindari menaruh cross-dissolve generik di setiap cut.
3. **Mixing 3 Lapis Audio (Target `-14 LUFS`):**
   - **Layer 1 — Voiceover (`vo_master.mp3`):** jernih, prioritas utama (0 dB reference).
   - **Layer 2 — BGM (`bgm.mp3`):** di-*ducking* otomatis (`-18 dB` hingga `-22 dB` di bawah VO saat bicara; boleh naik halus di jeda tanpa VO).
   - **Layer 3 — SFX (`audio/sfx/` via Tone.js / Freesound CC0):** tepat jatuh di aksi visual (*click*, *whoosh*, *pop*, *mechanical tick*, *impact*), level sekitar `-6 dB` hingga `-10 dB` agar memperkuat rasa fisik tanpa menenggelamkan suara.
   - Normalisasi akhir menggunakan FFmpeg `loudnorm=I=-14:TP=-1.5:LRA=11`.
4. **Subtitle / Captions & Safe Area Ketat (`workflow/guides/social-safe-areas.md`):**
   - Sinkronisasi per kata (*word-highlight*) langsung dari `audio/words.json`.
   - **9:16 Default (`1080×1920`, 60 FPS atau 30 FPS):** Seluruh teks, judul, callout, logo, dan subtitle WAJIB berada di **Universal Safe Zone (`X: 72..900 px`, `Y: 260..1380 px`)** — aman dari top tab (`0..260px`), rail kanan Like/Comment/Share (`900..1080px`), dan area caption/nav bawah (`1380..1920px`) TikTok, Instagram Reels, & YouTube Shorts!
   - **16:9 (`1920×1080`):** Konten di 90% action-safe, teks/subtitle di 80% title-safe, maksimal 2 baris.
5. **Local GPU NVENC Render & Ekspor (Langsung Jalan Tanpa Prompt Konfirmasi):**
   - Gunakan `scripts/local_render.mjs` (`npm run render:local`) yang otomatis mendeteksi GPU NVIDIA (`h264_nvenc`), mendukung `--preset {draft,social_30,social_60,master_4k}`, `--resume`, normalisasi `-14 LUFS`, `out/poster.jpg`, 1fps `out/sheet.png`, dan langsung memicu `scripts/qc_video.mjs`.
   - Pastikan Remotion/HyperFrames tidak menimpa audio dengan track hening (`-map 0:v:0 -map 1:a:0`).

## Tools Used
- **`scripts/local_render.mjs` (`npm run render:local`)**: pipeline render lokal GPU NVIDIA NVENC (`h264_nvenc` / fallback `libx264`) dengan progress real-time dan resume state.
- **Remotion (`npx remotion render --gl=angle`) / HyperFrames (`npx hyperframes render`)**: komposisi multi-track, animasi subtitle/HUD, render frame-accurate.
- **FFmpeg & FFprobe**: muxing video+audio (`-map`), BGM ducking (`sidechaincompress`), normalisasi loudness (`loudnorm=-14 LUFS`), encoding GPU NVENC (`h264_nvenc -preset p6 -cq 18 -pix_fmt yuv420p -movflags +faststart`), ekstraksi thumbnail `poster.jpg`, dan contact sheet `sheet.png`.
- **Tone.js / Python `scipy`/`numpy`**: sintesis SFX mekanik deterministik yang terkunci ke frame/beat.
- **`scripts/safe-areas.mjs` & `scripts/qc_video.mjs`**: verifikasi Safe Area & gerbang QC otomatis.
- **Template Output:** `templates/agent-outputs/11_video_edit_manifest.md`.

## Output Artifacts
- `projects/<slug>/out/scene.mp4`
- `projects/<slug>/out/poster.jpg`
- `projects/<slug>/out/subtitles.srt` (dan opsional `out/loop.webm`)

## Quality Gate (Before Handoff)
- [ ] `ffprobe` mengonfirmasi resolusi, fps, durasi, dan keberadaan stream audio non-senyap.
- [ ] Loudness terukur di kisaran `-14 LUFS ± 1.5 LU`.
- [ ] Subtitle tidak menumpuk subjek utama dan 100% dalam safe area.
- [ ] Update `episode-state.json` → `stages.video_editor = "done"`.
