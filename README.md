# Workflow Motion Video AI — Universal 12-Agent Hybrid Video Studio

A **model-agnostic, reusable multi-agent workflow** for producing high-retention AI explainer videos, 2D/3D motion graphics, and cinematic shorts — engineered to work seamlessly across **Claude Code (Opus/Sonnet)**, **OpenAI Codex / GPT**, **Gemini CLI / Gemini 4 Neon**, **Antigravity**, **Cursor**, **Windsurf**, and **OpenCode**.

---

## Why This Workflow?

Most AI video pipelines rely on *prompt-and-pray* video generation, causing melting text, broken physics, inconsistent characters, and off-beat audio. This repository enforces a **4-pillar studio architecture**:

1. **Universal Cross-Agent Entrypoints:** Single source of truth in [`AGENTS.md`](AGENTS.md), wrapped cleanly by [`CLAUDE.md`](CLAUDE.md), [`GEMINI.md`](GEMINI.md), and [`.cursor/rules/workflow.mdc`](.cursor/rules/workflow.mdc).
2. **Audio-First Heartbeat (ElevenLabs Timestamps):** Agent 10 runs right after script approval via `convert_with_timestamps`, locking exact word-level timestamps (`words.json`) and `.srt` captions *before* animation frames are coded. Includes a `$0` `--draft` mode (`edge-tts`) with an identical output contract.
3. **Hybrid Visual Engine (Best Tool per Shot):**
   - **Code-Driven Motion & 3D** (`Remotion`, `HyperFrames`, `Three.js`, `GSAP`, `ManimGX`, `Anatomy`, `img2threejs`, `Lemo-Opuscar`, `Bang Motion`) for sharp typography, diagrams, UI, maps, charts, and explodable 3D machines.
   - **Generative AI Media** (Image Gen + Image-to-Video) for photorealistic B-roll, characters, and cinematic atmosphere.
4. **Closed-Loop Self-Review QC (Cap 3 Rounds):** Never ship one-shot renders. Inspect `Stills → 1 FPS Contact Sheet → 10 FPS Video Watch → 20 FPS Retimed Beat Slice → SHIP / FIX`.

---

## The 12-Agent Architecture

Full orchestration rules, execution DAG, and hybrid routing live in [`workflow/WORKFLOW.md`](workflow/WORKFLOW.md).

| # | Agent | Spec File | Core Deliverable |
|---|---|---|---|
| 01 | **Trend Research Agent** | [`workflow/agents/01-trend-research.md`](workflow/agents/01-trend-research.md) | `01_trend_brief.md` (viral angles + verified facts) |
| 02 | **Story Idea Agent** | [`workflow/agents/02-story-idea.md`](workflow/agents/02-story-idea.md) | `02_story_concept.md` (1 core thesis + 1 analogy) |
| 03 | **Script Writer Agent** | [`workflow/agents/03-script-writer.md`](workflow/agents/03-script-writer.md) | `05_script.md` (spoken script + ElevenLabs audio tags) |
| 04 | **Hook Generator Agent** | [`workflow/agents/04-hook-generator.md`](workflow/agents/04-hook-generator.md) | `03_hooks.md` (0–3s hooks + Frame 0 scroll-stopper) |
| 05 | **Story Structure Agent** | [`workflow/agents/05-story-structure.md`](workflow/agents/05-story-structure.md) | `04_story_structure.md` (retention arc + beat IDs) |
| 06 | **Character Designer Agent** | [`workflow/agents/06-character-designer.md`](workflow/agents/06-character-designer.md) | `06_character_bible.md` (Identity Bible + prompt anchors) |
| 07 | **Visual Prompt Engineer Agent** | [`workflow/agents/07-visual-prompt-engineer.md`](workflow/agents/07-visual-prompt-engineer.md) | `07_shotlist_prompts.json` + `keys.json` (frame timing) |
| 08 | **Image Generation Agent** | [`workflow/agents/08-image-generation.md`](workflow/agents/08-image-generation.md) | `assets/images/` + `08_asset_manifest.json` |
| 09 | **Video Generation Agent** | [`workflow/agents/09-video-generation.md`](workflow/agents/09-video-generation.md) | `shots/` (AI I2V) + `src/` (deterministic 2D/3D code) |
| 10 | **Voice Over Agent (ElevenLabs)** | [`workflow/agents/10-voice-over-elevenlabs.md`](workflow/agents/10-voice-over-elevenlabs.md) | `audio/vo_master.mp3`, `words.json`, `subtitles.srt` |
| 11 | **Video Editor Agent** | [`workflow/agents/11-video-editor.md`](workflow/agents/11-video-editor.md) | `out/scene.mp4` (`-14 LUFS`), `poster.jpg`, captions |
| 12 | **Quality Control Agent** | [`workflow/agents/12-quality-control.md`](workflow/agents/12-quality-control.md) | `out/sheet.png` + `out/review.md` (`SHIP` / `FIX`) |

---

## Quick Start

### Prerequisites
- **Node.js** `>= 22.19`
- **Python** `>= 3.11`
- **FFmpeg** & **Google Chrome** (for headless frame rendering)

### 1. Clone & Bootstrap Studio
**Windows (PowerShell):**
```powershell
git clone https://github.com/i7i7s/workflow-motion-video-ai.git
cd workflow-motion-video-ai
.\scripts\setup.ps1
```

**macOS / Linux:**
```bash
git clone https://github.com/i7i7s/workflow-motion-video-ai.git
cd workflow-motion-video-ai
bash scripts/setup.sh
```

*(Pass `-SkipExternalRepos` / `--skip-external-repos` if you only want the core Node/Python runtime without cloning third-party skill repositories listed in `tools/manifest.json`.)*

### 2. Configure API Keys
Copy `.env.example` to `.env` (gitignored) and add your keys:
```env
ELEVENLABS_API_KEY=your_elevenlabs_key
ELEVENLABS_VOICE_ID=your_preferred_voice_id
GEMINI_API_KEY=your_paid_ai_studio_key   # optional, for 10fps self-review watch_loop.py
```

### 3. Run With Any AI Coding Agent
Open the repository in **Antigravity**, **Claude Code**, **OpenAI Codex**, **Gemini CLI**, or **Cursor**, then prompt:
> *"Start a new 60-second 9:16 episode in `projects/my-first-episode` about `<your topic>` following `AGENTS.md` and `workflow/WORKFLOW.md`. Run Agents 01–05 and stop at Human Gate 1 for script approval."*

---

## Included Utilities

- **`scripts/elevenlabs_vo.py`** — Calls ElevenLabs `convert_with_timestamps` to produce `vo_master.mp3`, exact word-level `words.json`, and clean `subtitles.srt` (auto-stripping `[audio tags]`). Use `--draft` for free `edge-tts` prototyping with the exact same output contract.
- **`tools/neon-render-loop/key-helper.ts`** — Per-keyframe easing (`in`, `out`, `inOut`, `back`) and volume-preserving `useSquash()` driven directly from `keys.json`.
- **`tools/neon-render-loop/watch_loop.py`** — FFmpeg 1 fps contact sheet generator, explicit 10 fps low-res/default video reviewer, 20 fps single-beat slicer, and reference rhythm extractor.
- **`workflow/schemas/`** — Strict JSON Schemas for `episode-state.json`, `keys.json`, and `07_shotlist_prompts.json`.

---

## Repository Structure

```text
workflow-motion-video-ai/
├── AGENTS.md                       # Universal AI Agent entrypoint (Single Source of Truth)
├── CLAUDE.md                       # Claude Code adapter
├── GEMINI.md                       # Gemini CLI / Antigravity adapter
├── .cursor/rules/workflow.mdc      # Cursor adapter
├── .agents/                        # Antigravity workspace rules & neon-render-loop skill
├── workflow/
│   ├── WORKFLOW.md                 # Master 12-agent DAG, hybrid matrix & gates
│   ├── agents/01..12-*.md          # Individual agent role contracts
│   └── schemas/                    # JSON Schemas for stateless disk handoffs
├── scripts/
│   ├── elevenlabs_vo.py            # ElevenLabs TTS + word timestamps + SRT (+ --draft mode)
│   ├── setup.ps1 / setup.sh        # One-command cross-platform installer
├── tools/
│   ├── manifest.json               # Catalog of open-source 3D/motion/video toolkits
│   └── neon-render-loop/           # key-helper.ts, review_prompt.md, watch_loop.py
└── templates/episode-starter/      # Clean episode state & keys.json templates
```

> **Note:** Active episode folders (`projects/`), personal brand folders, generated media (`*.mp4`, `*.mp3`), `.env`, `node_modules/`, and `.venv/` are excluded via `.gitignore` so the repository stays clean and reusable.
