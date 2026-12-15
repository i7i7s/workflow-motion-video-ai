---
name: hyperframes-ffmpeg-pipeline
description: Production playbook for HyperFrames CLI (`npx hyperframes`), FFmpeg GPU NVENC (`h264_nvenc`), loudnorm `-14 LUFS` audio mixing, automated QC (`scripts/qc_video.mjs` & `scripts/qc_motion.mjs`), audio envelope extraction, and Claude-native FFmpeg contact-sheet / beat-strip extraction. Use whenever rendering, mixing audio, running HyperFrames, or performing technical/visual QC.
---

# HyperFrames & FFmpeg GPU Studio Pipeline

> **Claude Studio Pipeline Skill** · Uses the workspace's installed `hyperframes`, `ffmpeg`/`ffprobe`, NVIDIA NVENC, and `scripts/` utilities.

Every local engine installed in `package.json` and `.venv/` is 100% available to Claude:
- **Remotion (`remotion`, `@remotion/three`, `@remotion/transitions`, `@remotion/motion-blur`, `zod`)**
- **HyperFrames (`npx hyperframes`)** — HTML + CSS + GSAP + SVG timeline-to-MP4 engine
- **Three.js + React Three Fiber + Drei + Postprocessing**
- **GSAP, Anime.js, Motion, D3.js, Two.js, Lottie, Tone.js**
- **p5.js + p5.brush** (inside `tools/claude-animation-base/`)
- **FFmpeg & FFprobe** (local GPU NVIDIA NVENC `h264_nvenc`, audio ducking, `-14 LUFS` loudnorm, `blackdetect`, contact sheets, beat strips)
- **Python `.venv`** (`manimgx`, `edge-tts`, `pillow`, `numpy`, `scipy`, `elevenlabs`)

---

## 1. HyperFrames Workflow (`npx hyperframes`)
Use HyperFrames when building **HTML + GSAP + SVG / editorial collage / kinetic typography** episodes (such as Lemo-Opuscar `visual-investigation` or `hardcore-info` explainers) where fast browser-native rendering + visual Studio scrubbing shine:

```bash
# Check environment & browser availability
npm run hf:doctor

# Validate project structure, timeline & contrast before rendering
npx hyperframes check --json

# Render keyframe snapshots for Claude vision QC
npx hyperframes snapshot --out out/stills

# Render full MP4
npx hyperframes render --out out/scene.mp4
```

---

## 2. Local GPU NVENC Rendering (`scripts/local_render.mjs`)
Always probe and render locally with zero approval prompts:

```bash
# Probe GPU NVENC & CPU thread capabilities
npm run render:probe

# Fast 9:16 30 FPS NVENC default (episodes > 45s)
npm run render:local -- --entry <episode>/src/index.ts --composition <CompId> --out <episode>/out/<slug>-916-30fps.mp4 --preset social_30

# Optional 60 FPS for short teasers (<= 30s)
npm run render:local -- --entry <episode>/src/index.ts --composition <CompId> --out <episode>/out/<slug>-916-60fps.mp4 --preset social_60
```

---

## 3. Audio Clock, Envelope & `-14 LUFS` Mastering (FFmpeg + Python)
1. **Measure exact duration of user's `audio/vo_master.mp3`:**
   ```bash
   ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 <episode>/audio/vo_master.mp3
   ```
2. **Extract 30 FPS audio-reactive envelope (`audio/envelope.json`):**
   ```bash
   npm run audio:envelope -- --audio <episode>/audio/vo_master.mp3 --fps 30 --out <episode>/audio/envelope.json
   ```
3. **Master 3-layer audio (VO + ducked BGM + procedural SFX) to `-14 LUFS` / `-1.0 dBTP`:**
   Use FFmpeg `sidechaincompress` (duck BGM ~12–16 dB under VO) + `loudnorm=I=-14:TP=-1.0:LRA=9`, then mux with `-c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart`.

---

## 4. Automated QC + Claude-Native FFmpeg Visual Inspection
Run BOTH automated scripts first:
```bash
npm run qc:video -- <episode>/out/<video>.mp4
npm run qc:motion -- <episode>/out/<video>.mp4
```

Then extract visual proof for Claude's native multimodal vision (no Gemini API needed!):
```bash
# Frame 0 thumbnail (must be strong visual hook, never black!)
ffmpeg -y -i <episode>/out/<video>.mp4 -vf "select=eq(n\,0)" -vframes 1 <episode>/out/poster.jpg

# Whole-episode 1 FPS contact sheet (5 columns)
ffmpeg -y -i <episode>/out/<video>.mp4 -vf "fps=1,scale=270:480,tile=5x18" -frames:v 1 <episode>/out/sheet.png

# High-density 8 FPS motion strip for any critical beat (e.g. 12.0s to 13.5s)
ffmpeg -y -ss 12.0 -to 13.5 -i <episode>/out/<video>.mp4 -vf "fps=8,scale=320:-1,tile=6x2" -frames:v 1 <episode>/out/strip_beat.png
```

Inspect `poster.jpg`, `sheet.png`, and each `strip_beat.png` directly with vision before writing `out/review.md` and issuing `SHIP` or `FIX <beat_ids>`.
