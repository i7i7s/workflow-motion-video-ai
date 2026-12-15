# Universal AI Motion & Social Video Studio Workflow (`AGENTS.md`)

> Single source of truth for **all** AI coding agents: **Claude Code**, **OpenAI Codex / GPT**, **Gemini 4 Neon / Gemini CLI**, **Antigravity**, **Cursor**, **Windsurf**, and **OpenCode**. General-purpose architecture adaptable to any niche (education, tech, cameras, business, science, lifestyle, entertainment).

## 1. Core Pillars
1. **Storytelling-First Narrative Engineering** (`.agents/skills/storytelling-craft/SKILL.md`): ABT (And / But / Therefore), PSP (Pattern / Story / Payoff), Open Loops, 1.5s visual hooks, spoken rhythm, and **strict Zero-Dash human copywriting** (no em-dashes `—`, en-dashes `–`, or AI-slop clichés).
2. **Videographer Cinematography & Seamless Transitions** (`.agents/skills/cinematography-transitions/SKILL.md`): Continuous monotone-cubic orbital cameras, dynamic FOV racks, hierarchical staggered spring physics, speed ramping, match cuts, Z-depth push-throughs, coupled mechanical physics, and J-cut / L-cut audio bridges.
3. **Audio-First Heartbeat**: Official **ElevenLabs** (`scripts/elevenlabs_tts.mjs` / `scripts/elevenlabs_vo.py`) or free `edge-tts` generates narration + exact word-level `words.json` *before* scene beats and captions are locked.
4. **Local GPU-First 9:16 Rendering**: Zero-prompt local rendering via `scripts/local_render.mjs` with NVIDIA **NVENC (`h264_nvenc`)** hardware acceleration, `1080 × 1920` (9:16) @ `30 FPS` fast default for >45s episodes (`60 FPS` optional for short teasers), and **centered symmetric 9:16 framing (`X = 540 px`, balanced margins `60..1020 px`)** by default (optional platform safe-area overlay only when explicitly requested).
5. **Closed-Loop QC + Ready-to-Post Social Distribution**: Automated FFmpeg/FFprobe QC (`scripts/qc_video.mjs` checking resolution, FPS, `-14 LUFS`, `0` black frames) + Stills & 1 FPS Contact Sheet visual verification + ready-to-paste zero-dash captions & hashtags (`scripts/generate_social_pack.mjs`).

## 2. Canonical Directory Map
- `workflow/WORKFLOW.md` — Master orchestration DAG, hybrid engine routing, and handoff contracts.
- `workflow/agents/01..13-*.md` — General-purpose role specs, tools, and quality gates (12 production agents + Agent 13 Social Distribution Pack).
- `.agents/skills/storytelling-craft/SKILL.md` — Professional retention storytelling & zero-dash human copywriting skill.
- `.agents/skills/cinematography-transitions/SKILL.md` — Professional videographer camera motion, spring physics & seamless transitions skill.
- `.agents/skills/neon-render-loop/SKILL.md` — Self-reviewing animation render loop.
- `workflow/guides/` — ElevenLabs voice direction, 9:16 Social Safe Areas, and Optional Reference Image workflow.
- `config/themes/` — Reusable theme templates (`optical-lab-fusion.json` fused from Lemo-Opuscar + `top5-themes.json`).
- `lib/motion-engine/` — Reusable studio extreme motion graphics library (`physics.ts`, `audio-reactive.ts`, `presets.ts` [10 composable presets], `three-vfx.tsx` [volumetric lights, 7-mode particle system, animated depth grids], `kinetic-type.tsx` [masked headlines, dynamic transitions, HUD rings]).
- `scripts/` — `local_render.mjs` (GPU NVENC), `qc_video.mjs`, `qc_motion.mjs` (static-frame & motion energy QC), `extract_audio_envelope.py` (DSP audio-reactive envelope), `elevenlabs_tts.mjs`, `elevenlabs_vo.py`, `generate_social_pack.mjs`, `reference_brief.mjs`, `safe-areas.mjs`.
- `templates/agent-outputs/` — Reusable, human-readable Markdown templates for every agent stage.
- `tools/` — 6 curated open-source video, 3D & motion toolkits (`tools/README.md`): `lemo-opuscar` (99 video style templates), `awesome-opus5-5-videos` (703 Claude Opus 5.5 prompts), `claude-animation-base` (Claude p5.brush 2D character animation), `img2threejs`, `remotion-skills`, and `neon-render-loop` (Antigravity/Gemini 10fps self-review).
- `.claude/` — **Claude Opus 5.5 / Claude Code exclusive** skills (`claude-video-director`, `lemo-opuscar-templates`, `opus55-video-prompts`, `claude-animation-base`) & `/start-studio` command (loaded via `CLAUDE.md`).
- `.agents/` — **Antigravity / Gemini 4 Neon** workspace rules & 6 curated video skills (loaded via `GEMINI.md`).
- `CREDITS.md` — Complete attribution, SPDX licenses, and open-source vs. paid API guide.

## 3. The 13-Agent Pipeline (Optimal Execution Order)

| # | Agent | Spec File | Primary Output |
|---|---|---|---|
| 01 | Trend & Deep Internet Research Agent *(Wajib Web Search)* | `workflow/agents/01-trend-research.md` | `01_trend_brief.md` |
| 02 | Story Idea Agent *(loads `storytelling-craft`)* | `workflow/agents/02-story-idea.md` | `02_story_concept.md` |
| 03 | Hook Generator Agent *(loads `storytelling-craft`)* | `workflow/agents/04-hook-generator.md` | `03_hooks.md` |
| 04 | Story Structure Agent *(loads `storytelling-craft`)* | `workflow/agents/05-story-structure.md` | `04_story_structure.md` |
| 05 | Script Writer Agent *(Zero-Dash Rule)* | `workflow/agents/03-script-writer.md` | `05_script.md` |
| 06 | Voice Over Agent *(runs early!)* | `workflow/agents/10-voice-over-elevenlabs.md` | `audio/vo_master.mp3`, `audio/words.json`, `audio/subtitles.srt` |
| 07 | Character & Asset Designer *(parallel w/ VO)* | `workflow/agents/06-character-designer.md` | `06_character_bible.md` |
| 08 | Visual Prompt & Shot Engineer *(optional `references/`)* | `workflow/agents/07-visual-prompt-engineer.md` | `07_shotlist_prompts.json`, `keys.json` |
| 09 | Image Generation Agent *(optional — skipped on 100% code renders)* | `workflow/agents/08-image-generation.md` | `assets/images/`, `08_asset_manifest.json` |
| 10 | Video & 3D Motion Agent *(loads `cinematography-transitions`)* | `workflow/agents/09-video-generation.md` | `shots/`, `src/` |
| 11 | Local Video Editor & GPU Renderer | `workflow/agents/11-video-editor.md` | `out/*.mp4` (9:16 NVENC), `out/poster.jpg`, `out/sheet.png` |
| 12 | Quality Control Agent | `workflow/agents/12-quality-control.md` | `out/qc-report.md`, `out/review.md` (`SHIP` or `FIX`) |
| 13 | Social Publishing Pack Agent *(Zero-Dash Copy)* | `workflow/agents/13-social-distribution.md` | `outputs/social/<slug>-social-pack.md` (TikTok / Reels / Shorts captions + hashtags) |

## 4. Non-Negotiable Production Laws (All AI Models)
1. **Story First, Zero AI Slop:** Every video needs a clear ABT / PSP / Open-Loop narrative spine. Never use `—`, `–`, or ` - ` dashes in scripts, captions, hooks, or social titles.
2. **Fluid Videographer Motion (No Stiff Lockstep):** Never animate assemblies with one shared linear scalar or freeze the camera between beats. Use continuous monotone-cubic camera paths, dynamic FOV racks, staggered mass-weighted spring cascades, coupled physics, and J-cut / L-cut audio bridges.
3. **Audio Clock Before Animation Lock:** Lock VO + `words.json` first so visual beats and word-highlighted captions hit exact spoken milliseconds.
4. **100% Deterministic Rendering:** Zero CSS transitions, zero `Date.now()`, zero unseeded `Math.random()`, zero R3F `useFrame()` inside `<ThreeCanvas>`. Drive everything from `useCurrentFrame()` and seeded PRNG.
5. **9:16 Symmetric Centered Framing & Animation-First Visuals (Default):** Default social export is `1080 × 1920` (9:16, `30 FPS` default for fast >45s episodes, `60 FPS` optional for ≤30s pieces). Center all subjects and UI symmetrically on `X = 540 px` (`X: 60..1020 px`, width `960 px`) — do NOT shift layouts off-center for TikTok/Shorts safe-zone rails unless explicitly requested. **Show, Don't Tell (80%+ Animation, Minimal Text):** Let high-fidelity, reference-accurate 3D/2D hardware animation dominate the frame; ban bulky bullet-list cards, heavy persistent header boxes, and walls of text — use only crisp 1–3 word hero numbers/callouts (`-937 g`, `4× XD`) plus compact centered captions.
6. **Local Render Starts Immediately:** Local PC rendering (`npm run render:local`) executes immediately with no extra approval dialogs. External actions (paid API charges or publishing to live social accounts) require explicit user approval.
7. **Mandatory Automated + Visual QC:** Verify `ffprobe`, `-14 LUFS`, `0` black frames, Frame 0 thumbnail, 1 FPS contact sheet, and Safe-Area proof before declaring `SHIP`.
8. **Privacy & Repo Hygiene:** Keep `.env`, API keys, personal episodes (`projects/`, `outputs/`, local channel folders), and large media renders strictly local (enforced by `.gitignore`).
