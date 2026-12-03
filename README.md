<p align="center">
  <img src="docs/workflow-banner.png" alt="workflow-motion-video-ai — Universal Multi-Agent AI Video & 2D/3D Motion Studio" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38BDF8.svg?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Agents-13%20Modular%20Pipeline-111827?style=for-the-badge" alt="13 AI Agents" />
  <img src="https://img.shields.io/badge/Toolkits-22%20Git%20Submodules-FF6B3D?style=for-the-badge" alt="22 Integrated Toolkits" />
  <img src="https://img.shields.io/badge/Format-9%3A16%20Vertical%2060FPS-0EA5E9?style=for-the-badge" alt="9:16 Vertical 60fps" />
  <img src="https://img.shields.io/badge/Render-Local%20GPU%20NVENC-22C55E?style=for-the-badge" alt="Local GPU NVENC" />
  <img src="https://img.shields.io/badge/AI%20Agents-Gemini%20%7C%20Claude%20%7C%20GPT%20%7C%20Cursor-8B5CF6?style=for-the-badge" alt="Model Agnostic" />
</p>

# workflow-motion-video-ai

A **universal, model-agnostic multi-agent AI video & 2D/3D motion graphics production workflow** built for **Gemini 4 Neon, Claude Code, OpenAI Codex/GPT, Cursor, Windsurf, and Antigravity** — adaptable to any niche (education, tech, hardware, science, business, lifestyle, storytelling).

Combines **professional storytelling**, **videographer cinematography & seamless transitions**, **22 integrated open-source video/3D toolkits inside [`tools/`](tools/README.md)**, **deterministic 3D/2D code rendering (Remotion, Three.js, HyperFrames, ManimGX)**, **ElevenLabs script-only or SDK voiceover**, **local NVIDIA NVENC GPU rendering**, **TikTok / Instagram Reels / YouTube Shorts 9:16 Safe Areas**, **automated QC**, and **zero-dash human social media captions & hashtags**.

---

## Core Architecture (13-Agent Pipeline)

```mermaid
flowchart LR
  A["01 Trend Research"] --> B["02 Story Idea<br/>(storytelling-craft)"]
  B --> C["03 Hooks &<br/>04 Story Structure"]
  C --> D["05 Script Writer<br/>(Zero-Dash Human Copy)"]
  D --> E["06 Voice Over<br/>(ElevenLabs Script/SDK<br/>or free edge-tts)"]
  D --> F["07 Character &<br/>Optional Reference Drop"]
  E --> G["08 Shotlist & keys.json"]
  F --> G
  G --> H["09 Image Gen +<br/>10 3D/2D Motion<br/>(cinematography-transitions)"]
  H --> I["11 Local GPU NVENC<br/>9:16 Renderer + -14 LUFS"]
  I --> J["12 Automated & Visual QC<br/>(Safe Area + 0 Black Frames)"]
  J -- "FIX" --> G
  J -- "SHIP" --> K["13 Social Publishing Pack<br/>(TikTok · Reels · Shorts<br/>Captions + Hashtags)"]
```

---

## Key Capabilities

| Pillar | What's Built In | Key File(s) |
|---|---|---|
| **22 Integrated Open-Source Toolkits** | Linked directly inside [`tools/`](tools/) as **Git Submodules** with full upstream credit & SPDX licenses (`lemo-opuscar`, `bang-motion`, `openmotion`, `remotion-skills`, `img2threejs`, `blender-skills`, `brag`, `transitions-dev`, `react-bits`, `gemini-*`, `iart-packs/*`) | [`tools/README.md`](tools/README.md) · [`CREDITS.md`](CREDITS.md) |
| **Storytelling Craft Skill** | ABT (And/But/Therefore), PSP (Pattern/Story/Payoff), Open Loops, 1.5s hooks, spoken cadence, and strict **Zero-Dash (`—` / `–`) anti-AI-slop copywriting** | [`.agents/skills/storytelling-craft/SKILL.md`](.agents/skills/storytelling-craft/SKILL.md) |
| **Cinematography & Extreme Motion Graphics Engine** | Reusable `lib/motion-engine/` (`physics.ts`, `three-vfx.tsx`, `kinetic-type.tsx`, `audio-reactive.ts`) + **10 composable animation presets** (`presets.ts`): volumetric lighting, 7-mode particle physics, dynamic transitions, kinetic typography, continuous spline cameras, and audio-reactive DSP (`extract_audio_envelope.py`) | [`lib/motion-engine/`](lib/motion-engine/index.ts) · [`.agents/skills/cinematography-transitions/SKILL.md`](.agents/skills/cinematography-transitions/SKILL.md) |
| **Reusable Theme Templates** | Modular Lemo-Opuscar 4-style fusion template (`optical-lab-fusion.json`) + TOP 5 researched visual themes & 9:16 preview cards | [`config/themes/optical-lab-fusion.json`](config/themes/optical-lab-fusion.json) · [`docs/RESEARCH_TOP5_THEMES.md`](docs/RESEARCH_TOP5_THEMES.md) |
| **Local GPU NVENC Rendering** | Auto-detects CPU + NVIDIA RTX (`h264_nvenc` / `hevc_nvenc`), zero confirmation prompts, resumable state, `-14 LUFS` loudnorm, Frame 0 poster + 1fps contact sheet | [`scripts/local_render.mjs`](scripts/local_render.mjs) |
| **9:16 Safe Area System** | Research-verified pixel margins for **TikTok, Instagram Reels, and YouTube Shorts** (`1080×1920`) with toggleable platform UI overlay simulator | [`workflow/guides/social-safe-areas.md`](workflow/guides/social-safe-areas.md) · [`scripts/safe-areas.mjs`](scripts/safe-areas.mjs) |
| **ElevenLabs Voiceover (Script-Only Default + Optional SDK)** | Exports ready-to-paste ElevenLabs scripts with emotion tags (`[cheerful]`, `[curious]`, `[excited]`, `[calm]`), plus optional `@elevenlabs/elevenlabs-js` SDK & free `edge-tts` draft mode | [`workflow/agents/10-voice-over-elevenlabs.md`](workflow/agents/10-voice-over-elevenlabs.md) · [`scripts/elevenlabs_tts.mjs`](scripts/elevenlabs_tts.mjs) |
| **Optional Reference Image Drop** | Drop any PNG/JPG/WEBP into `<project>/references/` with granular `--keep composition,lighting,color,shape,perspective,style` locks | [`scripts/reference_brief.mjs`](scripts/reference_brief.mjs) · [`workflow/guides/reference-image-workflow.md`](workflow/guides/reference-image-workflow.md) |
| **Zero-Dash Social Pack Generator** | One CLI command outputs ready-to-paste TikTok title/caption, IG Reels caption, YouTube Shorts title/description/tags, hooks, CTAs, hashtags, and posting schedule | [`scripts/generate_social_pack.mjs`](scripts/generate_social_pack.mjs) · [`workflow/agents/13-social-distribution.md`](workflow/agents/13-social-distribution.md) |
| **Automated Video & Motion QC Gate** | Verifies resolution, 9:16 ratio, FPS, H.264/AAC codecs, `-14 LUFS`, `0` black frames (`qc_video.mjs`) **PLUS** frame-to-frame motion energy, zero static-frame holds (`<= 1.5s`), pacing contrast & 10-point Animation Rubric (`qc_motion.mjs`) | [`scripts/qc_video.mjs`](scripts/qc_video.mjs) · [`scripts/qc_motion.mjs`](scripts/qc_motion.mjs) |

---

## Tool-to-Agent Matrix

| Tool / Engine | Exact Role in Pipeline | Used by Agent(s) |
|---|---|---|
| **Remotion + Three.js (`@remotion/three`)** | Frame-accurate 60 FPS 3D/2D deterministic rendering, Zod props, Safe-Area overlay preview | Agent 10, 11 |
| **HyperFrames + GSAP / Motion / Anime.js** | HTML/CSS/SVG modular explainers, kinetic typography, editorial motion | Agent 10, 11 |
| **FFmpeg & FFprobe (NVENC GPU)** | Hardware `h264_nvenc` master encode, sidechain audio ducking, `-14 LUFS` loudnorm, `blackdetect`, 1fps QC contact sheets | Agent 11, 12 |
| **ElevenLabs (Web Script-Only / SDK) + `edge-tts`** | Voiceover script direction with emotion tags, word-level `words.json` & `.srt` | Agent 06 |
| **ManimGX** | GPU-accelerated mathematical & optical ray diagrams | Agent 10 |
| **Playwright Core + Pillow** | Visual QC still capture, SVG/PNG rasterization, contact sheets | Agent 12 |
| **22 Submodule Toolkits (`tools/`)** | 99 film styles (`lemo-opuscar`), explainer templates (`bang-motion`), 3D/Blender/Remotion/iArt skills | Agent 08, 10 |

Full open-source licenses, upstream credits, and free vs. paid API alternatives live in **[`CREDITS.md`](CREDITS.md)**.

---

## Quick Start

### 1. Clone With All 22 Open-Source Toolkits (`--recursive`)
```bash
git clone --recursive https://github.com/i7i7s/workflow-motion-video-ai.git
cd workflow-motion-video-ai
npm install
```
*(Already cloned without `--recursive`? Run `git submodule update --init --recursive`.)*

### 2. Optional Environment Setup (Free Local Defaults Work Out of the Box)
```bash
cp .env.example .env
# Optional: Python venv (edge-tts, ManimGX, Pillow, NumPy/SciPy)
npm run setup:win   # Windows
# npm run setup:unix  # macOS / Linux
```
> `.env`, local `projects/`, `outputs/`, and rendered `.mp4`/`.wav`/`.mp3` files are gitignored automatically.

### 3. Probe Local GPU / NVENC Hardware
```bash
npm run render:probe
```

### 4. Generate Voiceover Script (or Audio)
```bash
# Default Script-Only Mode (ready to paste into ElevenLabs Web with emotion tags):
npm run vo:elevenlabs -- --script-file script.txt --out projects/my-ep/audio/elevenlabs_ready_script.md --tone curious --export-script-only

# Free local draft mode (edge-tts + exact word timestamps):
.venv/Scripts/python scripts/elevenlabs_vo.py --script script.txt --out projects/my-ep/audio --draft
```

### 5. Render 9:16 60 FPS Video Locally on GPU + Run Automated QC
```bash
npm run render:local -- --project projects/my-ep --composition MyScene916 --preset social_60 --audio audio/mix_master.wav
```
Presets: `draft` (`720×1280 @ 30fps`), `social_30` (`1080×1920 @ 30fps`), `social_60` (`1080×1920 @ 60fps`), `master_4k` (`2160×3840 @ 60fps`). Add `--resume` to resume an interrupted render.

### 6. Generate Zero-Dash Social Captions & Hashtags Pack
```bash
npm run social:pack -- --slug my-ep --brand MyChannel --topic "Your Episode Topic" --niche "Tech Education" --facts "Key facts here"
```

### 7. Optional Reference Image Drop
Drop images into `projects/my-ep/references/`, then run:
```bash
npm run ref:brief -- --project projects/my-ep --keep composition,lighting,color,shape
```

---

## Reusable Templates & Documentation
- **Agent Prompt Entrypoints:** [`AGENTS.md`](AGENTS.md) · [`CLAUDE.md`](CLAUDE.md) · [`GEMINI.md`](GEMINI.md) · [`.cursor/rules/workflow.mdc`](.cursor/rules/workflow.mdc)
- **All Reusable Markdown Output Templates:** [`templates/agent-outputs/README.md`](templates/agent-outputs/README.md)
- **22 Integrated Toolkits Index:** [`tools/README.md`](tools/README.md)
- **Motion & System Audit Report:** [`docs/AUDIT_REPORT.md`](docs/AUDIT_REPORT.md)
- **TOP 5 Researched Visual Themes & Preview Cards:** [`docs/RESEARCH_TOP5_THEMES.md`](docs/RESEARCH_TOP5_THEMES.md)
- **Credits, Attribution & SPDX Licenses:** [`CREDITS.md`](CREDITS.md)

---

## License
Released under the **[MIT License](LICENSE)**. Third-party libraries and submodule toolkits retain their respective open-source licenses listed in [`CREDITS.md`](CREDITS.md).
