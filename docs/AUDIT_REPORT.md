# Phase 1 — Complete System, Hardware & Animation Audit Report

> Audit date: 2026-12-03 | Scope: Full repository (`workflow-motion-video-ai`), local hardware stack (`Intel Core Ultra 9 + RTX 5060`), and 10-second pilot render (`sony-70-200-gm2-teardown`).

---

## 1. Local Hardware & Encoder Capabilities (Verified Live)

| Component | Detected Spec | Production Implication |
|---|---|---|
| **CPU** | **Intel Core Ultra 9 285H** (16 logical threads) | High Remotion multi-tab headless Chromium concurrency (`concurrency=6..8`) without starving GPU. |
| **System RAM** | **31.4 GB** | Safe for concurrent WebGL Chromium tabs (`~450–650 MB` each) + Three.js geometry buffers. |
| **GPU** | **NVIDIA GeForce RTX 5060 Laptop GPU** (`8,151 MiB` VRAM, Driver `617.14`) | Supports ANGLE WebGL hardware rasterization + Blackwell-gen **NVENC** hardware video encoding. |
| **FFmpeg Encoders** | `h264_nvenc`, `hevc_nvenc`, `av1_nvenc`, `libx264`, `aac` | Local H.264 NVENC encoding runs 4–8× faster than software `libx264` at negligible CPU cost, with automatic `libx264` fallback on non-NVIDIA machines. |
| **Browser Engine** | Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) | Eliminates downloading Remotion's Chromium Headless Shell; works cleanly via `--browser-executable` + `--gl=angle`. |

---

## 2. Repository & Architecture Audit

### What Already Works Well
- **12-Agent Hybrid Video Production Pipeline** (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/workflow.mdc`, `workflow/agents/01..12-*.md`) is clean, general-purpose, and model-agnostic.
- **Readable Markdown Output Templates** (`templates/agent-outputs/01..12-*.md`) & JSON Schemas (`workflow/schemas/`).
- **Deterministic Rendering Stack Installed**: `remotion@4.0.548`, `@remotion/three`, `three@0.187.0`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `animejs`, `motion`, `lottie-web`, `d3`, `tone`, `hyperframes`, `zod`, `ffmpeg 9.0.2`, Python `.venv` (`elevenlabs`, `edge-tts`, `manimgx`, `google-genai`).

### Gaps Identified (Must Fix in Phases 3–6)
1. **No Unified Social Media Agents (10 Agents) or Interactive Local Studio UI:** Pipeline stopped at video rendering (`12-quality-control.md`); no copywriting/caption/hashtag/SEO/calendar/community/DM/analytics/growth agents or local web dashboard to generate, edit, copy, save, and export Markdown outputs into `/outputs/`.
2. **No Reference Image Upload / Preservation Pipeline:** Users couldn't drag-and-drop visual references with granular preservation toggles (composition, lighting, palette, perspective, shape, style).
3. **No Local Hardware-Accelerated Render Manager:** Rendering required manual Remotion CLI commands, didn't auto-detect RTX 5060 NVENC, lacked chunked/resumable rendering, and had no live progress UI.
4. **Wrong Default Aspect Ratio & Zero Platform Safe Areas:** Pilot rendered at `1920×1080` (16:9) instead of vertical `1080×1920` (9:16) for TikTok / IG Reels / YT Shorts, with zero visual guardrails against platform UI overlays (Like, Comment, Share, Username, Caption, Audio bar).
5. **ElevenLabs JS SDK & Official CLI Onboarding Missing:** Only Python script existed; Node.js studio backend lacked `@elevenlabs/elevenlabs-js` + `.env` autoloader + official CLI onboarding verification.
6. **Incomplete Tool Attribution (`CREDITS.md`):** Third-party libraries and open-source toolkits in `tools/manifest.json` lacked a central SPDX license & attribution register.
7. **Incomplete BUKAAN Brand Asset Suite:** Only placeholder repo SVG existed; the user's real aperture-blade "B" emblem hadn't been vectorized into full SVG/PNG (color/light/dark/mono, icon/wordmark, favicons, app icons, profile pictures, YouTube & social banners).

---

## 3. Code-Level Motion Audit: Why the 70–200mm Pilot Felt Stiff ("Kaku")

Direct inspection of `PER KAMERAAN/ep01-sony-70-200-gm2-teardown/src/{camera.ts,Lens3D.tsx,Scene.tsx,HudOverlay.tsx}` and `keys.json` identified **7 exact root causes**:

| # | Root Cause (Exact File & Line) | Visual Symptom | Fix in Phase 3 (9:16 v2) |
|---|---|---|---|
| **1** | **Single Global `explode` Scalar** (`camera.ts:194`, `Lens3D.tsx:464-470`) | All 17 glass elements, hood, bezel, iris, motors, and mount slid simultaneously in robotic lockstep. | **Hierarchical staggered cascade** with per-part mass & underdamped spring physics: hood twists & unlocks first → barrel halves counter-pulse then peel open → outer-to-inner elements cascade with individual spring overshoot & settle. |
| **2** | **Piecewise `smoothstep` Camera + Frozen `33°` FOV** (`camera.ts:72-86,118`, `Scene.tsx:69-72`) | Camera eased to dead stops between beats; `camera.fov` never updated (`updateProjectionMatrix` never called on FOV changes). | **Continuous C1-smooth Catmull-Rom orbital camera** with constant velocity continuity, subtle handheld breathing micro-motion, and live dynamic FOV rack (`38° → 29° → 35°`). |
| **3** | **Disconnected Optics & Iris Physics** (`Lens3D.tsx:186-203,356-367`) | Light cone radius (`rMid = 0.44`) stayed hardcoded even when iris closed; iris blades were flat boxes without true overlapping pivot kinematics. | **Coupled optics**: curved tapered iris leaves pivot around an eccentric cam ring; light beam radius & brightness physically constrict/expand with `irisOpen` (`f/2.8 ↔ f/11`) and visibly refract/converge onto the CMOS sensor! |
| **4** | **Minimal XD Motor Travel & Zero Secondary Motion** (`Lens3D.tsx:219`, `keys.json:30-32`) | Focus group moved gently once (`0.38`); barrel split had no anticipation twist or mechanical rebound. | Crisp **multi-step electromagnetic AF snaps** with glowing traveling coil pulses along all 4 titanium rails + micro-recoil vibration on lens lock. |
| **5** | **Static Flat Lighting & No Specular Environment** (`Lens3D.tsx:475-497`) | White magnesium barrel & glass elements looked matte/flat with frozen highlights. | **Animated key & rim light sweeps** + multi-coated optical iridescence sheen + specular glint passes + subtle depth-layered floating dust/bokeh particles. |
| **6** | **Landscape `16:9` at 30 FPS + No Safe Area** (`keys.json:2-4`, `HudOverlay.tsx:110-120`) | Horizontal framing wastes screen on mobile Reels/TikTok/Shorts; UI elements weren't protected from Like/Comment/Share/Caption overlays; 30 FPS made fast mechanical snaps feel choppy. | **Native `1080×1920` (9:16) @ 60 FPS** vertical lens choreography designed strictly inside the **Universal TikTok/Reels/Shorts Safe Zone** (`X: 80–900px`, `Y: 260–1280px`) with toggleable platform UI simulator! |
| **7** | **No Human Narration Sync** (`scripts/make_audio.py`) | Mechanical SFX alone lacked narrative hook and retention cadence. | Real **ElevenLabs Indonesian Voiceover** (with word-level timestamps) + safe-area word-synced captions + layered mechanical SFX normalized to `-14 LUFS`. |
