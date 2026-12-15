# Curated Open-Source Video, 3D & Motion Toolkits (`tools/`)

Studio ini hanya menyimpan **6 toolkit inti terkurasi** (bebas bloat — 19 submodule yang tidak terpakai seperti `react-bits`, `openmotion`, `brag`, `transitions-dev`, `blender-skills`, `bang-motion`, `iart-packs`, dan paket Gemini web sudah dibersihkan). Lihat [`../CREDITS.md`](../CREDITS.md) untuk lisensi lengkap.

## Included Toolkits & Host Routing

| Toolkit Path | Host Utama | Peran di Studio | Upstream Repo | License |
|---|---|---|---|---|
| `tools/lemo-opuscar` | **Shared (Claude & Antigravity)** | **Acuan Template Video Utama** (99 gaya film kode: `teardown`, `glass-product`, `precise-mechanism`, `hardcore-info`, `visual-investigation`, dll.) | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Lemo-Opuscar |
| `tools/awesome-opus5-5-videos` | **Claude Opus 5.5 Exclusive** | Katalog **703 prompt video kode viral Opus 5.5** (`data/videos.json` + `prompts/`) untuk teknik Three.js, GLSL, SVG+GSAP, Canvas, dan `seek(t)` | [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | MIT |
| `tools/claude-animation-base` | **Claude Opus 5.5 Exclusive** | Starter kit **animasi karakter 2D hand-painted** (`p5.js` + `p5.brush`, 31 emosi, model sheet, `render.mjs --sheet/--strip/--crop`) | [JohnHeibel/ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) | MIT |
| `tools/img2threejs` | **Shared (Claude & Antigravity)** | Ubah 1 foto referensi produk/kamera jadi model 3D Three.js prosedural akurat | [img2threejs/img2threejs](https://github.com/img2threejs/img2threejs) | Apache-2.0 |
| `tools/remotion-skills` | **Shared (Claude & Antigravity)** | 14 best-practice skill resmi Remotion (deterministik, anti-flicker `<ThreeCanvas>`) | [remotion-dev/skills](https://github.com/remotion-dev/skills) | MIT |
| `tools/neon-render-loop` | **Antigravity / Gemini 4 Neon** | Helper `key-helper.ts` + `watch_loop.py` (self-review video 10fps/20fps via Gemini API) | Built-in (`workflow-motion-video-ai`) | MIT |

## Setup & Update
Jalankan `npm run setup:win` (Windows) atau `npm run setup:unix` (macOS/Linux) untuk menginstal dependensi dan seluruh toolkit di [`tools/manifest.json`](manifest.json).
