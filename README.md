<div align="center">
  <img src="docs/banner.svg" alt="workflow-motion-video-ai banner" width="100%" />

  <p align="center">
    <strong>Universal, Model-Agnostic 12-Agent Hybrid AI Video &amp; 2D/3D Motion Graphics Production Framework</strong>
  </p>

  <p align="center">
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/AI%20Agents-12%20Specialists-818CF8.svg" alt="12 AI Agents" />
    <img src="https://img.shields.io/badge/Compatible-Claude%20%7C%20GPT%20%7C%20Gemini%20%7C%20Cursor%20%7C%20Antigravity-38BDF8.svg" alt="Multi-Model Compatible" />
    <img src="https://img.shields.io/badge/Video%20Engines-Remotion%20%7C%20HyperFrames%20%7C%20Three.js%20%7C%20FFmpeg-FF6B3D.svg" alt="Video Engines" />
    <img src="https://img.shields.io/badge/Voice-ElevenLabs%20%2B%20edge--tts-10B981.svg" alt="ElevenLabs" />
  </p>

  <p align="center">
    <a href="#why-this-workflow">Why This Workflow</a> •
    <a href="#the-12-agent-pipeline">12 AI Agents</a> •
    <a href="#tool-to-agent-mapping">Tools Matrix</a> •
    <a href="#reusable-markdown-outputs">Markdown Templates</a> •
    <a href="#elevenlabs-voice--tone-presets">ElevenLabs Tones</a> •
    <a href="#quick-start">Quick Start</a>
  </p>
</div>

---

## Why This Workflow?

Most AI video pipelines fail because of *prompt-and-pray* generation: melting typography, drifting characters, off-beat narration, and zero frame-level quality control.

**`workflow-motion-video-ai`** is a **100% general-purpose, domain-agnostic** production system built to work for *any* niche (education, tech, finance, science, history, hardware teardowns, product launches, storytelling) across **any AI coding agent**:

| Pillar | What It Solves |
|---|---|
| **Model-Agnostic Entrypoints** | Single source of truth in [`AGENTS.md`](AGENTS.md) with thin adapters for **Claude Code** ([`CLAUDE.md`](CLAUDE.md)), **Gemini CLI / Antigravity** ([`GEMINI.md`](GEMINI.md)), **OpenAI Codex / GPT**, and **Cursor** ([`workflow.mdc`](.cursor/rules/workflow.mdc)). |
| **Readable Markdown Handoffs** | Every one of the 12 agents produces clean, human-readable **`.md`** deliverables ([`templates/agent-outputs/`](templates/agent-outputs/README.md)) plus strict JSON Schemas so you can pause, edit, or switch models between stages without losing context. |
| **Audio-First Heartbeat (ElevenLabs)** | Agent 10 generates voiceovers with **word-level timestamps (`words.json`)**, clean `.srt` captions, and emotion/tone direction (`cheerful`, `curious`, `documentary`, `dramatic`, `warm`, `energetic`, `empathetic`) — plus a script-only export mode and a `$0` `--draft` mode (`edge-tts`). |
| **Hybrid Code + AI Visual Engine** | Uses **deterministic code** (`Remotion`, `HyperFrames`, `Three.js`, `GSAP`, `ManimGX`, `Anatomy`, `Lemo-Opuscar`, `Bang Motion`) for crisp typography, 3D mechanisms, diagrams, and charts — paired with **AI Image/I2V** for cinematic B-roll. |
| **Closed-Loop Visual QC (Cap 3 Rounds)** | Never ships one-shot renders: `Stills → FFmpeg 1 FPS Contact Sheet → 10 FPS Video Watch → 20 FPS Retimed Beat Slice → SHIP / FIX`. |

---

## The 12-Agent Pipeline

Full orchestration DAG, hybrid routing matrix, and Human-in-the-Loop gates live in [`workflow/WORKFLOW.md`](workflow/WORKFLOW.md).

```mermaid
flowchart LR
    A["01 Trend Research"] --> B["02 Story Idea"]
    B --> C["04 Hook Generator"]
    B --> D["05 Story Structure"]
    C --> E["03 Script Writer"]
    D --> E
    E -->|"Gate 1: Approve Script"| F["10 Voice Over (ElevenLabs)\nvo_master.mp3 + words.json"]
    E --> G["06 Character & World Bible"]
    F --> H["07 Visual Prompt Engineer\nshotlist + keys.json"]
    G --> H
    H -->|"Gate 2: Approve Storyboard"| I["08 Image Generation"]
    I --> J["09 Video Generation\nAI I2V + Code 2D/3D"]
    H --> J
    J --> K["11 Video Editor\nRemotion/HyperFrames + FFmpeg -14 LUFS"]
    F --> K
    K --> L["12 Quality Control\nSheet + 10fps/20fps Watch (Max 3 Rounds)"]
    L -->|"FIX"| H
    L -->|"SHIP"| M["Final Master\nscene.mp4 + poster.jpg + .srt"]
```

| # | Agent | Role Specification | Readable Markdown Output |
|---|---|---|---|
| **01** | **Trend Research Agent** | [`01-trend-research.md`](workflow/agents/01-trend-research.md) | [`01_trend_brief.md`](templates/agent-outputs/01_trend_brief.md) |
| **02** | **Story Idea Agent** | [`02-story-idea.md`](workflow/agents/02-story-idea.md) | [`02_story_concept.md`](templates/agent-outputs/02_story_concept.md) |
| **03** | **Script Writer Agent** | [`03-script-writer.md`](workflow/agents/03-script-writer.md) | [`05_script.md`](templates/agent-outputs/05_script.md) |
| **04** | **Hook Generator Agent** | [`04-hook-generator.md`](workflow/agents/04-hook-generator.md) | [`03_hooks.md`](templates/agent-outputs/03_hooks.md) |
| **05** | **Story Structure Agent** | [`05-story-structure.md`](workflow/agents/05-story-structure.md) | [`04_story_structure.md`](templates/agent-outputs/04_story_structure.md) |
| **06** | **Character Designer Agent** | [`06-character-designer.md`](workflow/agents/06-character-designer.md) | [`06_character_bible.md`](templates/agent-outputs/06_character_bible.md) |
| **07** | **Visual Prompt Engineer Agent** | [`07-visual-prompt-engineer.md`](workflow/agents/07-visual-prompt-engineer.md) | [`07_shotlist_prompts.md`](templates/agent-outputs/07_shotlist_prompts.md) + `keys.json` |
| **08** | **Image Generation Agent** | [`08-image-generation.md`](workflow/agents/08-image-generation.md) | [`08_asset_manifest.md`](templates/agent-outputs/08_asset_manifest.md) |
| **09** | **Video Generation Agent** | [`09-video-generation.md`](workflow/agents/09-video-generation.md) | [`09_video_generation_log.md`](templates/agent-outputs/09_video_generation_log.md) |
| **10** | **Voice Over Agent (ElevenLabs)** | [`10-voice-over-elevenlabs.md`](workflow/agents/10-voice-over-elevenlabs.md) | [`10_voiceover_direction.md`](templates/agent-outputs/10_voiceover_direction.md) |
| **11** | **Video Editor Agent** | [`11-video-editor.md`](workflow/agents/11-video-editor.md) | [`11_video_edit_manifest.md`](templates/agent-outputs/11_video_edit_manifest.md) |
| **12** | **Quality Control Agent** | [`12-quality-control.md`](workflow/agents/12-quality-control.md) | [`12_quality_control_report.md`](templates/agent-outputs/12_quality_control_report.md) |

---

## Tool-to-Agent Mapping

Every core tool has a dedicated, non-overlapping responsibility across the pipeline:

| Tool / Engine | Assigned Agent(s) | Exact Responsibility |
|---|---|---|
| **FFmpeg & FFprobe** | Agent 09, 10, 11, 12 | Normalize I2V clip fps/codecs (`09`), probe audio duration (`10`), 3-layer audio mixing + BGM ducking + `loudnorm -14 LUFS` + final H.264 `+faststart` / VP8 `loop.webm` encode + Frame-0 `poster.jpg` (`11`), `blackdetect`/`freezedetect`, 1 fps contact sheet grid & 20 fps beat slicing (`12`). |
| **Remotion + Zod + `@remotion/three`** | Agent 09, 11, 12 | Frame-exact React/TypeScript video composition, 3D `<ThreeCanvas>` driven strictly by `useCurrentFrame()`, props-driven copy/colors (`zod`), and instant keyframe stills (`npx remotion still`). |
| **HyperFrames** | Agent 09, 11, 12 | HTML+GSAP+SVG composition with visual Studio editing, 450+ registry blocks, and automated lint/layout/contrast gates (`npx hyperframes check --json`). |
| **Three.js / Anatomy / img2threejs / ManimGX** | Agent 09 | Procedural 3D mechanisms, exploded product teardowns, isometric cutaways, and GPU-accelerated mathematical/scientific animations. |
| **Lemo-Opuscar & Bang Motion** | Agent 07, 09 | 99 code-rendered film styles (`tools/lemo-opuscar`) & 6 cinematic HTML explainer styles (`tools/bang-motion`). |
| **ElevenLabs SDK + `edge-tts`** | Agent 10 | Human-grade voiceovers with character/word timestamps (`convert_with_timestamps`), emotion presets, script-only export, and `$0` draft fallback. |
| **Tone.js / Python `scipy`** | Agent 11 | Deterministic, beat-aligned procedural sound effects (clicks, ticks, swooshes, impacts). |
| **Neon Self-Review Loop (`watch_loop.py`)** | Agent 07, 12 | Reference rhythm extraction (`ref-keys`), contact sheet generation (`sheet`), 10 fps low-res/default video review (`watch`), and 20 fps beat slice verification (`slice`). |

---

## Reusable Markdown Outputs

All 12 agents ship with clean Markdown templates in [`templates/agent-outputs/`](templates/agent-outputs/README.md). Every artifact is:
- **Human-readable first** — easy to skim, review, and hand-edit in any editor.
- **Model-portable** — hand `05_script.md` written by Claude directly to GPT/Codex or Gemini without re-prompting.
- **Schema-backed** — machine-critical contracts (`episode-state.json`, `keys.json`, `07_shotlist_prompts.json`) validate against [`workflow/schemas/`](workflow/schemas/).

---

## ElevenLabs Voice & Tone Presets

Read the full voice direction playbook in [`workflow/guides/elevenlabs-voice-direction.md`](workflow/guides/elevenlabs-voice-direction.md). Built-in presets in [`scripts/elevenlabs_vo.py`](scripts/elevenlabs_vo.py):

- `cheerful` (`[cheerful]`, `[excited]`, `[warm]`) · `curious` (`[curious]`) · `documentary` (`[calm]`, `[serious]`) · `dramatic` (`[amazed]`, `[whispers]`) · `warm` (`[warm]`, `[laughs]`) · `energetic` (`[excited]`, `[confident]`) · `empathetic` (`[sad]`, `[sighs]`)

```bash
# Option A — Export copy-paste script + tone settings for ElevenLabs Web Studio (no API call):
python scripts/elevenlabs_vo.py --script projects/<slug>/05_script.md --out-dir projects/<slug>/audio --tone cheerful --export-script-only

# Option B — Generate audio + word-level timestamps + SRT using your own ELEVENLABS_API_KEY:
python scripts/elevenlabs_vo.py --script projects/<slug>/05_script.md --out-dir projects/<slug>/audio --voice-id "<VOICE_ID>" --tone curious

# Option C — Free $0 draft mode (edge-tts, identical output contract):
python scripts/elevenlabs_vo.py --script projects/<slug>/05_script.md --out-dir projects/<slug>/audio --draft --edge-voice "id-ID-ArdiNeural"
```

---

## Quick Start

### Prerequisites
- **Node.js** `>= 22.19` · **Python** `>= 3.11` · **FFmpeg** · **Google Chrome**

### 1. Clone & Install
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

*(Pass `-SkipExternalRepos` / `--skip-external-repos` to install only the core Node/Python runtime without cloning the optional external repositories cataloged in [`tools/manifest.json`](tools/manifest.json).)*

### 2. Configure `.env` (Local Only — Gitignored)
```bash
cp .env.example .env
# Add your own ELEVENLABS_API_KEY (and optional GEMINI_API_KEY / FAL_KEY / OPENAI_API_KEY)
```

### 3. Launch With Any AI Agent
Open the repo in **Claude Code**, **OpenAI Codex**, **Antigravity**, **Gemini CLI**, or **Cursor**, and run:
> *"Create a new episode in `projects/my-episode` about `<topic>` (format `9:16` or `16:9`, duration `60s`). Follow `AGENTS.md` and `workflow/WORKFLOW.md`, save readable Markdown outputs from `templates/agent-outputs/`, and pause at Human Gate 1 after Agent 03."*

---

## Repository Structure

```text
workflow-motion-video-ai/
├── AGENTS.md                        # Universal AI Agent contract (Single Source of Truth)
├── CLAUDE.md                        # Claude Code adapter
├── GEMINI.md                        # Gemini CLI / Antigravity adapter
├── .cursor/rules/workflow.mdc       # Cursor adapter
├── .agents/                         # Antigravity workspace rules & neon-render-loop skill
├── docs/                            # Vector logo & banner (logo.svg, banner.svg)
├── workflow/
│   ├── WORKFLOW.md                  # Master 12-agent DAG, hybrid matrix & human gates
│   ├── agents/01..12-*.md           # Role contracts + explicit tool mappings
│   ├── guides/                      # ElevenLabs voice & tone direction guide
│   └── schemas/                     # JSON Schemas (episode-state, keys, shotlist)
├── templates/
│   ├── agent-outputs/               # 12 human-readable, reusable Markdown templates
│   └── episode-starter/             # Clean starter state & keys.example.json
├── scripts/
│   ├── elevenlabs_vo.py             # ElevenLabs API / Script-Only / edge-tts generator
│   └── setup.ps1 / setup.sh         # One-command cross-platform studio installer
├── tools/
│   ├── manifest.json                # Catalog of optional open-source video/3D repos
│   └── neon-render-loop/            # key-helper.ts, review_prompt.md, watch_loop.py
├── LICENSE                          # MIT License
└── README.md
```

---

## License

Released under the **[MIT License](LICENSE)** — free to use, modify, and adapt for personal or commercial video pipelines. Third-party repositories optionally installed via `tools/manifest.json` retain their own upstream licenses.
