---
name: opus55-video-prompts
description: Search and synthesize production techniques from 703 curated Claude Opus 5.5 code-driven video prompts (`tools/awesome-opus5-5-videos`). Use when Claude Opus 5.5 needs proven prompt architectures, Three.js/GLSL shaders, SVG+GSAP motion graphics, Canvas 2D physics, deterministic `seek(t)` timing, or subframe motion-blur rendering patterns for explainers, 3D teardowns, or viral short-form videos.
---

# Awesome Opus 5.5 Videos — Prompt & Technique Library

> **Claude-Exclusive Skill** · Local repo: `tools/awesome-opus5-5-videos/` (upstream: `yihui-dev/awesome-opus5-5-videos`)

This library contains **703 real-world Claude Opus 5.5 code-video prompts** (`data/videos.json` and `prompts/*.md`) covering Motion Graphics, Explainers, 3D Scenes (Three.js + GLSL), Canvas 2D, SVG + GSAP, Web Audio, and Interactive Animations.

## 1. When to Use This Skill
Invoke this skill during **Agent 07 (Visual Prompt & Shot Engineering)** and **Agent 09 (Code Motion / 3D Generation)** whenever you want to:
- Upgrade a scene from generic animation to viral Opus 5.5 studio quality.
- Find proven structural blueprints for **Three.js + GLSL shaders**, **SVG + GSAP kinetic morphing**, **Canvas particle/physics explainers**, or **single-HTML deterministic video rendering**.
- Combine Opus 5.5 motion techniques with a **Lemo-Opuscar** style template (`tools/lemo-opuscar/styles/<slug>/STYLE.md`).

## 2. How to Query the Library Efficiently (Never Dump All 703 Files!)
Always query `tools/awesome-opus5-5-videos/data/videos.json` programmatically with a quick Node/PowerShell one-liner to find the top 3–5 relevant references by `category` (`motion`, `explainer`, `3d`, `interactive`) and `tech_tags` (`three.js`, `glsl`, `svg`, `gsap`, `canvas`, `particles`, `web-audio`, `physics`):

```powershell
# Example: Find top Three.js / GLSL explainer or 3D prompts with full prompts
node -e "const v=require('./tools/awesome-opus5-5-videos/data/videos.json'); console.log(v.filter(x=>!x.prompt_partial && (x.tech_tags||[]).some(t=>/three|glsl|gsap/i.test(t))).slice(0,10).map(x=>({slug:x.slug,cat:x.category,tags:x.tech_tags,preview:x.prompt.slice(0,120)})))"
```

Then read ONLY the 1–3 matching prompt files in `tools/awesome-opus5-5-videos/prompts/<slug>.md`.

## 3. Core Opus 5.5 Production Patterns Extracted From This Library
Apply these high-leverage patterns across Remotion, HyperFrames, or standalone HTML+Playwright builds:
1. **Structured Creative Spec (`<direction>`, `<structure>`, `<build>`, `<gotchas>`):** Before coding, lock the aesthetic invariants, beat-by-beat choreography, technical constraints, and known visual traps.
2. **Pure Deterministic `seek(t)` Architecture:** Every visual property (transform, shader uniform, camera matrix, SVG stroke-dashoffset, spring displacement) must be a pure closed-form function of time `t` or `frame` — zero CSS transitions, zero `requestAnimationFrame` drift, zero mutable state carried across frames.
3. **Closed-Form Step-Response Springs:** For targets that change multiple times across beats, sum independent damped spring responses per transition event so any arbitrary frame `t` evaluates identically during parallel rendering.
4. **Leading/Trailing Edge Stretch:** Drive leading and trailing edges of pills, indicators, and wipes on slightly offset spring stiffnesses for organic fluid motion.
5. **Subframe Motion Blur (Optional Polish):** When rendering high-speed motion in Playwright + FFmpeg, render 2–4 subframes per frame and blend with FFmpeg `tmix` for authentic 180-degree shutter cinema blur.
6. **Beat-Grid Pre-Flight Check:** Always render 1 keyframe per beat (contact sheet) and inspect layout, contrast, and readability BEFORE launching the full MP4 render.

## 4. Strict TAKE / LEAVE Rule
- **TAKE:** Camera math, shader techniques, spring formulas, lighting setups, transition mechanics, and rendering tricks.
- **LEAVE:** Never copy another creator's brand, topic, copywriting, or palette wholesale. Always adapt 100% into the user's active brand palette (e.g., `config/themes/optical-lab-fusion.json`) and locked Lemo-Opuscar template.
