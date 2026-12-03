# Universal AI Motion & Video Production Workflow (`AGENTS.md`)

> Single source of truth for **all** AI coding agents: **Claude Code**, **OpenAI Codex / GPT**, **Gemini CLI / Gemini 4 Neon**, **Antigravity**, **Cursor**, **Windsurf**, and **OpenCode**.

## 1. Mission & Core Philosophy
This repository is a **model-agnostic, 12-agent hybrid AI video production framework**. It combines:
1. **Narrative & Retention Engineering** (Trend Research → Story Idea → Hook → Structure → Script).
2. **Audio-First Heartbeat** (**ElevenLabs** `convert_with_timestamps` produces exact word-level timings `words.json` *before* animation timing is locked).
3. **Hybrid Visual Production**:
   - **Code-Driven Motion & 3D** (`Remotion`, `HyperFrames`, `Three.js`, `GSAP`, `ManimGX`, `Anatomy`, `Lemo-Opuscar`, `Bang Motion`) for crisp typography, diagrams, UI, charts, maps, 3D mechanisms, and frame-exact motion.
   - **Generative AI Media** (Image Gen + Image-to-Video) for photorealistic B-roll, characters, and organic textures.
4. **Closed-Loop Self-Review QC** (`Stills → Contact Sheet → 10 FPS Video Watch → Retime in keys.json → Cap 3 Rounds → SHIP`).

## 2. Canonical Directory Map
- `workflow/WORKFLOW.md` — Master orchestration DAG, hybrid routing matrix, and handoff contracts.
- `workflow/agents/01..12-*.md` — Role specifications, inputs, outputs, and quality gates for all 12 AI agents.
- `workflow/schemas/` — JSON Schemas (`episode-state.schema.json`, `keys.schema.json`, `shotlist.schema.json`).
- `scripts/elevenlabs_vo.py` — ElevenLabs TTS with word-level timestamps & `.srt` export (`--draft` falls back to free `edge-tts`).
- `tools/neon-render-loop/` — Frame-accurate `key-helper.ts` (easing + volume-preserving squash), `review_prompt.md`, and `watch_loop.py` (FFmpeg contact sheet, 10fps/20fps review).
- `tools/manifest.json` + `scripts/setup.ps1` / `scripts/setup.sh` — Reproducible installer for all optional open-source video/3D skills and libraries.
- `templates/episode-starter/` — Clean scaffold copied into `projects/<slug>/` for every new episode (gitignored).

## 3. The 12-Agent Pipeline (Optimal Execution Order)
Read `workflow/WORKFLOW.md` and load ONLY the active agent file(s) from `workflow/agents/` to keep context tight:

| # | Agent | File | Primary Output Artifact |
|---|---|---|---|
| 01 | Trend Research Agent | `workflow/agents/01-trend-research.md` | `01_trend_brief.md` |
| 02 | Story Idea Agent | `workflow/agents/02-story-idea.md` | `02_story_concept.md` |
| 03 | Hook Generator Agent | `workflow/agents/04-hook-generator.md` | `03_hooks.md` |
| 04 | Story Structure Agent | `workflow/agents/05-story-structure.md` | `04_story_structure.md` |
| 05 | Script Writer Agent | `workflow/agents/03-script-writer.md` | `05_script.md` |
| 06 | Voice Over Agent *(runs early!)* | `workflow/agents/10-voice-over-elevenlabs.md` | `audio/vo_master.mp3`, `audio/words.json`, `audio/subtitles.srt` |
| 07 | Character Designer Agent *(parallel w/ VO)* | `workflow/agents/06-character-designer.md` | `06_character_bible.md` |
| 08 | Visual Prompt Engineer Agent | `workflow/agents/07-visual-prompt-engineer.md` | `07_shotlist_prompts.json`, `keys.json` |
| 09 | Image Generation Agent | `workflow/agents/08-image-generation.md` | `assets/images/`, `08_asset_manifest.json` |
| 10 | Video Generation Agent *(AI I2V + Code 2D/3D)* | `workflow/agents/09-video-generation.md` | `shots/`, `src/` |
| 11 | Video Editor Agent | `workflow/agents/11-video-editor.md` | `out/scene.mp4`, `out/poster.jpg`, `out/subtitles.srt` |
| 12 | Quality Control Agent | `workflow/agents/12-quality-control.md` | `out/review.md` (`SHIP` or `FIX`), `out/sheet.png` |

## 4. Non-Negotiable Production Laws (All Models)
1. **Stateless Disk Handoffs:** Every agent reads its upstream file(s) from `projects/<slug>/` and updates `episode-state.json`. Never rely on chat memory across stages.
2. **Audio Clock Before Final Animation:** Lock `vo_master.mp3` + `words.json` before finalizing scene timing so every cut, subtitle, and beat hits exact spoken milliseconds.
3. **100% Deterministic Rendering:** No CSS transitions/animations, no `Date.now()`, no unseeded `Math.random()`, no `setTimeout`/`setInterval`, and no React Three Fiber `useFrame()` inside `<ThreeCanvas>`. Drive everything from `useCurrentFrame()` / `tl.time()` and seeded PRNG (`random('seed')`).
4. **Separate Timing (`keys.json`) & Copy (`Zod Schema`) from Code:** Fix timing by editing frame numbers in `keys.json` — never rewrite component logic for a 4-frame shift.
5. **Anti-PPT & Frame-0 Rule:** Never fade-from-black on Frame 0 (Frame 0 is your social thumbnail). Never stack static `<section>` text fades; move the camera, morph objects, or animate real mechanisms.
6. **Organic Physics:** Assign an easing curve per keyframe (`in`, `out`, `inOut`, `back`) and use volume-preserving squash & stretch on contact frames (`tools/neon-render-loop/key-helper.ts`).
7. **Three-Layer Audio Mix:** Voiceover + BGM (ducked under speech) + beat-aligned SFX, normalized to `-14 LUFS`.
8. **Mandatory Visual QC (Capped at 3 Rounds):** Always inspect stills + 1 fps contact sheet before full video review; review rendered MP4 at **10 fps** (never 1 fps!) and retimed single-beat slices at **20 fps**; end strictly in `SHIP` or `FIX <beat_ids>`.

## 5. Repo Hygiene & Privacy Boundary
- Keep personal brand kits, raw footage, API keys (`.env`), and active episode folders (`projects/`, `assets/`) **strictly local** (enforced by `.gitignore`).
- Commit only reusable workflow definitions, schemas, scripts, skills, and documentation to GitHub.
