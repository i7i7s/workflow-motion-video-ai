<p align="center">
  <img src="docs/banner.svg" alt="BUKAAN — Universal Multi-Agent AI Video & Social Content Studio" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-FF6B1A.svg?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Agents-13%20Modular%20Pipeline-111827?style=for-the-badge" alt="13 AI Agents" />
  <img src="https://img.shields.io/badge/Format-9%3A16%20Vertical%2060FPS-0EA5E9?style=for-the-badge" alt="9:16 Vertical 60fps" />
  <img src="https://img.shields.io/badge/Render-Local%20GPU%20NVENC-22C55E?style=for-the-badge" alt="Local GPU NVENC" />
  <img src="https://img.shields.io/badge/AI%20Agents-Gemini%20%7C%20Claude%20%7C%20GPT%20%7C%20Cursor-8B5CF6?style=for-the-badge" alt="Model Agnostic" />
</p>

# BUKAAN — Universal Multi-Agent AI Video & Social Content Studio

A **model-agnostic, general-purpose AI video production & social publishing workflow** built for **Gemini 4 Neon, Claude Code, OpenAI Codex/GPT, Cursor, Windsurf, and Antigravity**.

Combines **professional storytelling**, **videographer cinematography & seamless transitions**, **deterministic 3D/2D code rendering (Remotion, Three.js, HyperFrames, ManimGX)**, **ElevenLabs word-synced voiceover**, **local NVIDIA NVENC GPU rendering**, **TikTok / Instagram Reels / YouTube Shorts 9:16 Safe Areas**, **automated QC**, and **zero-dash human social media captions & hashtags** — without bloated dashboards or cloud lock-in.

---

## Core Architecture (13-Agent Pipeline)

```mermaid
flowchart LR
  A["01 Trend Research"] --> B["02 Story Idea<br/>(storytelling-craft)"]
  B --> C["03 Hooks &<br/>04 Story Structure"]
  C --> D["05 Script Writer<br/>(Zero-Dash Human Copy)"]
  D --> E["06 Voice Over<br/>(ElevenLabs / edge-tts<br/>words.json + SRT)"]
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

## What Makes This Workflow Different

| Pillar | What's Built In | Key File(s) |
|---|---|---|
| **Storytelling Craft Skill** | ABT (And/But/Therefore), PSP (Pattern/Story/Payoff), Open Loops, 1.5s hooks, spoken cadence, and strict **Zero-Dash (`—` / `–`) anti-AI-slop copywriting** | [`.agents/skills/storytelling-craft/SKILL.md`](.agents/skills/storytelling-craft/SKILL.md) |
| **Cinematography & Videographer Transitions Skill** | Continuous monotone-cubic orbital cameras, dynamic FOV racks, staggered mass-weighted spring cascades, match cuts, Z-depth push-throughs, coupled physics, J-cut / L-cut audio bridges | [`.agents/skills/cinematography-transitions/SKILL.md`](.agents/skills/cinematography-transitions/SKILL.md) |
| **Lemo-Opuscar 4-Style Fusion Theme** | Modular signature theme combining Lemo-Opuscar `teardown` + `glass-product` + `precise-mechanism` + `hardcore-info` (plus TOP 5 visual theme research & preview cards) | [`config/themes/bukaan-signature-fusion.json`](config/themes/bukaan-signature-fusion.json) · [`docs/RESEARCH_TOP5_THEMES.md`](docs/RESEARCH_TOP5_THEMES.md) |
| **Local GPU NVENC Rendering** | Auto-detects Intel/AMD CPU + NVIDIA RTX (`h264_nvenc` / `hevc_nvenc`), zero confirmation prompts, staged/resumable state, `-14 LUFS` loudnorm, Frame 0 poster + 1fps contact sheet | [`scripts/local_render.mjs`](scripts/local_render.mjs) |
| **9:16 Safe Area System** | Research-verified pixel margins for **TikTok, Instagram Reels, and YouTube Shorts** (`1080×1920`) with toggleable platform UI overlay simulator | [`workflow/guides/social-safe-areas.md`](workflow/guides/social-safe-areas.md) · [`scripts/safe-areas.mjs`](scripts/safe-areas.mjs) |
| **Official ElevenLabs Integration** | Official `@elevenlabs/elevenlabs-js` SDK + Python word-timestamp CLI + multi-tone presets + `--export-script-only` + free `edge-tts` draft fallback | [`scripts/elevenlabs_tts.mjs`](scripts/elevenlabs_tts.mjs) · [`scripts/elevenlabs_vo.py`](scripts/elevenlabs_vo.py) · [`workflow/guides/elevenlabs-voice-direction.md`](workflow/guides/elevenlabs-voice-direction.md) |
| **Optional Reference Image Drop** | Drop any PNG/JPG/WEBP into `<project>/references/` with granular `--keep composition,lighting,color,shape,perspective,style` locks | [`scripts/reference_brief.mjs`](scripts/reference_brief.mjs) · [`workflow/guides/reference-image-workflow.md`](workflow/guides/reference-image-workflow.md) |
| **Zero-Dash Social Pack Generator** | One CLI command outputs ready-to-paste TikTok title/caption, IG Reels caption, YouTube Shorts title/description/tags, hooks, CTAs, hashtags, and posting schedule | [`scripts/generate_social_pack.mjs`](scripts/generate_social_pack.mjs) · [`workflow/agents/13-social-distribution.md`](workflow/agents/13-social-distribution.md) |
| **Automated Video QC Gate** | Verifies resolution, 9:16 ratio, FPS, H.264/AAC codecs, `-14 LUFS` loudness, and `0` black frames (`blackdetect`) with Markdown pass/fail report | [`scripts/qc_video.mjs`](scripts/qc_video.mjs) |
| **Complete Brand Identity Kit** | Production vector SVGs, 2048px transparent PNGs (color/light/dark/mono, icon/wordmark), favicons (`.ico`/`.svg`/`.png`), app icons, profile pictures, YouTube & social banners | [`brand/bukaan/BRAND_GUIDELINES.md`](brand/bukaan/BRAND_GUIDELINES.md) |

---

## Tool-to-Agent Matrix

| Tool / Engine | Exact Role in Pipeline | Used by Agent(s) |
|---|---|---|
| **Remotion + Three.js (`@remotion/three`)** | Frame-accurate 60 FPS 3D/2D deterministic rendering, Zod props, Safe-Area overlay preview | Agent 10, 11 |
| **HyperFrames + GSAP / Motion / Anime.js** | HTML/CSS/SVG modular explainers, kinetic typography, editorial motion | Agent 10, 11 |
| **FFmpeg & FFprobe (NVENC GPU)** | Hardware `h264_nvenc` master encode, sidechain audio ducking, `-14 LUFS` loudnorm, `blackdetect`, 1fps QC contact sheets | Agent 11, 12 |
| **ElevenLabs SDK (`@elevenlabs/elevenlabs-js`)** | Production voiceover + exact word-level `words.json` & `.srt` (free fallback: `edge-tts`) | Agent 06 |
| **ManimGX** | GPU-accelerated mathematical & optical ray diagrams | Agent 10 |
| **Playwright Core + Pillow** | Vector-to-PNG brand asset export, visual QC still capture | Agent 12, Brand Kit |
| **Lemo-Opuscar / Bang Motion / OpenMotion** | Optional open-source film styles installed via `tools/manifest.json` | Agent 08, 10 |

Full open-source licenses, attribution links, and free vs. paid API alternatives are documented in **[`CREDITS.md`](CREDITS.md)**.

---

## Quick Start

### 1. Install Dependencies & Optional Open-Source Toolkits
```bash
npm install
# Windows (installs Python venv + 20 open-source video/3D skill packs from tools/manifest.json)
npm run setup:win
# macOS / Linux
npm run setup:unix
```

### 2. Configure API Keys (Optional — Free Alternatives Work Out of the Box)
```bash
cp .env.example .env
# Or run official ElevenLabs CLI onboarding:
npx -y @elevenlabs/cli@latest onboard init
```
> Never commit `.env`. `.gitignore` protects `.env`, local projects, and rendered media automatically.

### 3. Probe Local GPU / NVENC Hardware
```bash
npm run render:probe
```

### 4. Generate Voiceover (ElevenLabs or Free Draft)
```bash
# ElevenLabs official JS SDK (reads ELEVENLABS_API_KEY from .env)
npm run vo:elevenlabs -- --script-file script.txt --out projects/my-ep/audio/vo_master.mp3 --tone curious

# 100% Free draft mode (edge-tts + word timestamps)
.venv/Scripts/python scripts/elevenlabs_vo.py --script script.txt --out projects/my-ep/audio --draft
```

### 5. Render 9:16 60 FPS Video Locally on GPU + Run Automated QC
```bash
npm run render:local -- --project projects/my-ep --composition MyScene916 --preset social_60 --audio audio/mix_master.wav
```
Presets: `draft` (`720×1280 @ 30fps`), `social_30` (`1080×1920 @ 30fps`), `social_60` (`1080×1920 @ 60fps`), `master_4k` (`2160×3840 @ 60fps`). Add `--resume` to continue an interrupted render.

### 6. Generate Zero-Dash Social Captions & Hashtags Pack
```bash
npm run social:pack -- --slug my-ep --brand MyBrand --topic "Your Episode Topic" --niche "Tech Education" --facts "Key facts here"
```

### 7. Optional Reference Image Lock
Drop images into `projects/my-ep/references/`, then run:
```bash
npm run ref:brief -- --project projects/my-ep --keep composition,lighting,color,shape
```

---

## Reusable Templates & Documentation
- **Agent Prompt Entrypoints:** [`AGENTS.md`](AGENTS.md) · [`CLAUDE.md`](CLAUDE.md) · [`GEMINI.md`](GEMINI.md) · [`.cursor/rules/workflow.mdc`](.cursor/rules/workflow.mdc)
- **All 12+1 Reusable Markdown Output Templates:** [`templates/agent-outputs/README.md`](templates/agent-outputs/README.md)
- **Audit Report & Motion Diagnostics:** [`docs/AUDIT_REPORT.md`](docs/AUDIT_REPORT.md)
- **TOP 5 Researched Visual Themes & Preview Cards:** [`docs/RESEARCH_TOP5_THEMES.md`](docs/RESEARCH_TOP5_THEMES.md)
- **Credits, Attribution & SPDX Licenses:** [`CREDITS.md`](CREDITS.md)

---

## License
Released under the **[MIT License](LICENSE)**. Third-party libraries and toolkits retain their respective open-source licenses listed in [`CREDITS.md`](CREDITS.md).
