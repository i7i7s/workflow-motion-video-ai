# Studio Produksi Video AI (`workflow-motion-video-ai`)

Dokumentasi referensi engine lokal & ringkasan flow untuk seluruh alat yang diinstall oleh `scripts/setup.ps1` / `scripts/setup.sh`. Untuk kontrak 12 AI Agent lintas-model, baca [`AGENTS.md`](AGENTS.md) dan [`workflow/WORKFLOW.md`](workflow/WORKFLOW.md).

---

## 1. Status Instalasi Semua Tool & Skill

### A. Runtime & Engine Terpasang di Folder Utama
- **Node.js (v22.20.0)** — 504 paket terpasang di `node_modules/`:
  - **3D & WebGL**: `three` (r187), `@react-three/fiber`, `@react-three/drei`, `postprocessing`
  - **Animasi 2D, Vector & Data**: `gsap` (3.15.1), `animejs`, `motion` (Motion/Framer), `lottie-web`, `@remotion/lottie`, `d3`, `two.js`
  - **Schema & Audio Kode**: `zod`, `@remotion/zod-types`, `tone` (Tone.js)
  - **Video Renderer**: `hyperframes` (0.10.10), `remotion` (4.0.548) + `@remotion/cli`, `@remotion/player`, `@remotion/three`, `@remotion/transitions`, `@remotion/motion-blur`
  - **Browser Capture & SDK**: `playwright-core`, `puppeteer-core`, `@google/genai`
- **Python 3.14 (`.venv/`)**:
  - `google-genai` (3.7.0 — Python SDK resmi untuk Gemini 4 Neon `@director` / `@watch` / `@rerender` loop)
  - `manimgx` (0.1.1 — GPU-accelerated Manim 3D & Math animation!)
  - `edge-tts` (7.4.2 — Voiceover neural gratis Bahasa Indonesia & Inggris)
  - `pillow`, `numpy`, `scipy`
- **Sistem**: Google Chrome (`chrome.exe`) + `ffmpeg` & `ffprobe` (v9.0.2) terdeteksi & siap render!

### B. Peta 21 Referensi + Skill Global
| # | Tool / Skill | Status | Lokasi / Cara Pakai |
|---|---|---|---|
| 0 | **Lemo-Opuscar** (99 gaya film kode) | Terpasang + deps siap | `.agents/skills/lemo-opuscar` & `tools/lemo-opuscar/` |
| 1 | **Gemini DemoLab** | Terpasang | `.agents/skills/gemini-frontend-design` & `tools/gemini-demolab/` |
| 2 | **Gemini Skills** | Terpasang | `.agents/skills/gemini-api-dev` & `tools/gemini-skills/` |
| 3 | **Gemini API CLI** | Repo & skill terpasang | `.agents/skills/gemini-api-cli` & `tools/gemini-api-cli/` (+ Plugin resmi Gemini API di Marketplace) |
| 4 | **OpenMotion** | Terpasang | `.agents/skills/openmotion*` & `tools/openmotion/` (100+ library skills) |
| 5 | **Video ShotCraft** (124 shot cards) | Sudah ada global | Skill global `video-shotcraft` |
| 6 | **iArt Motion Skills** (Explainer, TikTok, 3D, Map, Chart, Manim, dll) | Terpasang (9 pack, 22 skill) | `.agents/skills/iart-*` & `tools/iart-packs/` |
| 7 | **Bang Motion** (6 gaya explainer ID, single HTML) | Terpasang | `.agents/skills/bang-motion` & `tools/bang-motion/` |
| 8 | **React Bits** (komponen animasi UI) | Terpasang | `tools/react-bits/` |
| 9 | **Emil Kowalski Skills** | Sudah ada global | Skill global `emil-design-eng` & `emilkowalski-motion` |
| 10 | **Transitions.dev** (36 transisi UI) | Terpasang | `.agents/skills/transitions-dev` & `tools/transitions-dev/` |
| 11 | **Brag** (launch video 15–25 dtk) | Terpasang | `.agents/skills/brag` & `tools/brag/` |
| 12 | **img2threejs** (1 gambar → model 3D Three.js) | Terpasang | `.agents/skills/img2threejs` & `tools/img2threejs/` |
| 13 | **Blender MCP** | Opsional (butuh app Blender) | Install Blender dulu jika nanti ingin kendali scene Blender via MCP |
| 14 | **Blender Skills** (28 workflow Blender 5.3) | Terpasang | `.agents/skills/blender-core` & `tools/blender-skills/` |
| 15 | **Anatomy** (mesin isometrik bongkar-pasang) | Sudah ada global | Skill global `anatomy` |
| 16 | **ManimGX** (3D/Math GPU engine) | Terpasang di `.venv` | `.venv\Scripts\manimgx.exe` + `.agents/skills/iart-manim` |
| 17 | **EffectCraft** (app Rust) | Opsional (app desktop) | Unduh binary release bila butuh editor compositing lokal |
| 18 | **Tone.js** (musik/SFX kode) | Terpasang | `node_modules/tone` |
| 19 | **HyperFrames** (HTML → MP4 + 450 blok) | Terpasang (CLI + skill) | `npx hyperframes` + skill global `hyperframes*` |
| 20 | **RAEA** (GPU React/Bevy engine) | Opsional (app desktop) | Unduh installer bila butuh render Bevy native |
| + | **Remotion Official Skills** (`remotion-dev/skills`) | Terpasang (14 skill) | `.agents/skills/remotion-best-practices` & `tools/remotion-skills/` |
| + | **Neon Self-Review Render Loop** (15 trik `@kaijucode`) | Terpasang + script siap | `.agents/skills/neon-render-loop` & `tools/neon-render-loop/` |
| + | **Zod + Motion + Lottie + Python `google-genai`** | Terpasang | `node_modules/` & `.venv/` |
| + | **Alternatif Opsional** (`Motion Canvas`, `Revideo`, `Theatre.js`) | Dokumentasi | Opsional jika suatu saat ingin visual keyframe editor di luar Remotion/HyperFrames |
| + | **Bonus Skill Global Siap Pakai** | Sudah ada global | `anything2explainer`, `cartoon-3d-short`, `huashu-art-motion`, `motion-studio`, `threejs*`, `gsap*`, `d3-visualization`, `shader-dev` |

---

## 2. Flow Produksi Terbaik (End-to-End Pipeline)

Gabungan praktik terbaik dari `HyperFrames`, `Lemo-Opuscar`, `Bang Motion`, `Anything2Explainer`, `Cartoon 3D Short`, dan `iArt Short-Form`:

```text
[1. Ide & Riset Fakta]
      ↓  (1 ide inti, fakta terverifikasi + 1 analogi sederhana)
[2. Naskah VO & Kunci Audio]
      ↓  (Hook 3 dtk pertama → Problem/Misteri → Mekanisme → Payoff/Loop)
      ↓  (Generate VO: edge-tts / rekaman sendiri → kunci durasi & timestamp per kalimat!)
[3. Style Brief & Storyboard]
      ↓  (Pilih 1 bahasa visual konsisten + beat map per detik; review murah sebelum coding!)
[4. Produksi Visual (Code-Driven 2D / 3D)]
      ↓  (Bang Motion / Lemo-Opuscar / HyperFrames / Three.js + Remotion / ManimGX / Anatomy)
      ↓  (WAJIB deterministik: fungsi murni waktu timeline, nol Math.random/Date.now)
[5. Sound Design & Mixing]
      ↓  (3 lapis: VO + BGM ducked + SFX di aksi visual via Tone.js/Freesound, target -14 LUFS)
[6. Visual QC (Contact Sheet & Stills)]
      ↓  (Potret frame kunci → cek teks, safe area 9:16/16:9, transisi, nol frame kosong)
[7. Render Final MP4 + Thumbnail + Subtitle (.srt)]
```

### Aturan Kunci Agar Kualitas "Studio", Bukan "AI Slop"
1. **VO dulu, baru animasi**: Kunci durasi audio dan waktu kata/kalimat sebelum coding scene supaya ritme animasi menempel ketat ke ucapan.
2. **Anti-PPT**: Dilarang bikin layar teks fade-in/fade-out. Gunakan kamera bergerak, transformasi objek (match-cut), diagram hidup, atau panggung 3D.
3. **Satu Metafora Utama per Video**: Jangan gonta-ganti gaya atau analogi di tengah video.
4. **Safe Area Ketat**:
   - **Short 9:16 (1080×1920)**: Konten penting di kotak tengah `900×1400` (sisakan bawah `320px`, atas `120px`, kanan `120px` untuk UI TikTok/Reels/Shorts).
   - **YouTube 16:9 (1920×1080)**: Konten di area aman 90%, teks/subtitle di 80%.
5. **Optimasi Gemini 4 Neon**:
   - Gunakan mode berpikir tinggi (`high`) saat merancang naskah, arsitektur scene, dan visual QC; turunkan ke `medium` pada ronde perbaikan.
   - Berikan definisi "selesai" yang jelas + selalu cek hasil render/stills sendiri sebelum final.

---

## 3. Arsitektur Self-Review Render Loop (15 Trik Gemini 4 Neon)

Detail lengkap & kode siap pakai ada di `.agents/skills/neon-render-loop/SKILL.md` dan `tools/neon-render-loop/`.

```text
[You] → [@director (Neon HIGH)] → tulis keys.json + Zod schema + komponen
                 ↓
    ┌─── Render Loop (Maksimal 3 Ronde) ──────────────────────────┐
    │  1. @render   : Render frame 100% dari useCurrentFrame()    │
    │                 (seeded random, ThreeCanvas tanpa useFrame) │
    │  2. @watch    : Stills + Contact Sheet 1fps → cek layout    │
    │                 Video MP4 ditonton pada 10 FPS (bukan 1fps!)│
    │                 (Ronde 1-2: low res 66 tok/f; Final: default)│
    │  3. @timing   : Verdict SHIP / FIX <beat>. Retime di        │
    │                 keys.json, cek ulang slice beat pada 20 FPS │
    │  4. @easing   : Kurva per keyframe (in / out / inOut / back)│
    │     @squash   : Squash & stretch jaga volume di contact     │
    │  5. @rerender : Patch pada Neon MEDIUM, ulang maks 3 ronde  │
    └─────────────────────────────────────────────────────────────┘
                 ↓ (Verdict: SHIP)
[Exports]: scene.mp4 (1080p 60fps) + loop.webm + keys.json + review.md
```

### Mengapa 10 FPS + Low Res Sangat Penting?
- Default Gemini Video API hanya menyampling **1 FPS** — pada 1 FPS, *spring overshoot*, *jitter*, dan kilatan 2 frame jatuh di antara sampel sehingga model meleset menganggap video "mulus".
- Dengan **10 FPS + `media_resolution: low`** (66 token/frame), klip 15 detik hanya memakan **9.900 token (~$0.03 per ronde)** → 3 ronde penuh tidak sampai $0.09!
- Saat satu beat saja yang meleset (mis. `b2` telat 4 frame), ubah 1 angka di `keys.json`, potong hanya beat tersebut lewat `watch_loop.py slice`, lalu cek pada **20 FPS** (2× presisi, token seperlima!).
- Untuk proyek 3D berskala besar, bisa jalankan `/swarm` di Antigravity (membagi tugas terrain, objek, kamera, dan verifikasi frame secara paralel).

