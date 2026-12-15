---
name: lemo-opuscar-templates
description: Use the Lemo-Opuscar 99-style code-rendered film library (`tools/lemo-opuscar`) as the primary visual template & style-grammar reference for video production. Use when choosing a video template for a new episode or series, applying Optical Lab Fusion or Visual Investigation templates, or designing a custom hybrid style blueprint.
---

# Lemo-Opuscar — Video Style & Template Reference

> **Primary Template Library** · Local repo: `tools/lemo-opuscar/` (99 code-rendered film styles)

This skill makes **Lemo-Opuscar** the canonical **template and visual-grammar reference** for every video produced by Claude in this studio — whether rendered inside **Remotion + Three.js**, **standalone HTML + Playwright/FFmpeg**, **ClaudeAnimationBase (`p5.brush`)**, or Lemo-Opuscar's own `core/` tools.

## 1. Studio Default Templates Built From Lemo-Opuscar

### Template A — Signature Optical Lab Fusion (`config/themes/optical-lab-fusion.json`)
Best for hardware/product teardowns, optics/tech physics, and spec comparisons:
- **50% `teardown`** (`tools/lemo-opuscar/styles/teardown/STYLE.md`) — Dark obsidian studio, hierarchical 3D exploded assembly, world-anchored leader lines.
- **25% `glass-product`** (`tools/lemo-opuscar/styles/glass-product/STYLE.md`) — Studio strip-light specular sweeps, high-clarity optical glass, ease-out float into magnetic snap.
- **15% `precise-mechanism`** (`tools/lemo-opuscar/styles/precise-mechanism/STYLE.md`) — Functional color-coding per subsystem (Orange `#FF6B1A` = hero/active, Cyan `#38BDF8` = light/signal, Emerald `#34D399` = secondary mechanics), 1 focal label per beat.
- **10% `hardcore-info`** (`tools/lemo-opuscar/styles/hardcore-info/STYLE.md`) — Monospace technical telemetry (`mm`, `f/2.8`, `g`, `kg`), clean plotter lines.

### Template B — Documentary & History Investigation
Best for historical tech stories, archive deep-dives, brand dramas, and iconic engineering documentaries:
- Primary: **`visual-investigation`** (`tools/lemo-opuscar/styles/visual-investigation/STYLE.md`) + **`archive-light-table`** (`tools/lemo-opuscar/styles/archive-light-table/STYLE.md`)
- Hybrid 3D Hardware Insert: **`teardown`** for detailed 3D mechanical cutaways and object separation.

### Template C — Bright Educational Pattern-Interrupt (1 in 5 Episodes)
- **`hardcore-info`** (Line-Art Cutaway on warm paper `#F6F5F0`) OR **`precise-mechanism`** (Color-Coded Mechanism on matte cream `#F3F0EA`).

### Template D — New Series / Any Other Niche (All 99 Styles)
When the user starts a **new series**, inspect the full 99-style catalog in `tools/lemo-opuscar/AGENTS.md` (15 categories: Edit & Documentary, Painting & Illustration, Sketch & Board, Traditional Crafts, Printmaking, Graphic & Type, Line Diagrams, Cartoons, Games, Film & Tape, Screens & Interfaces, Light & Lines, 3D & Miniature, Instruments & Evidence, Data & Maps), recommend the top 2–3 styles fitting their topic, and let the user pick or fuse them into a new `config/themes/<series-slug>.json`.

## 2. How to Use Any Lemo-Opuscar Style as a Template
1. **Read `STYLE.md` First:** Open `tools/lemo-opuscar/styles/<slug>/STYLE.md` and extract its **invariants**:
   - Canvas & color palette
   - Lighting & surface/material feel
   - Typography & label discipline (1 focal label at a time, minimal text!)
   - Camera grammar & native transitions
   - Sound palette & rhythmic pacing
   - Known pitfalls to avoid
2. **Treatment First, Demo Later:** Always write the episode's `04_story_structure.md` / `07_shotlist_prompts.json` / `TREATMENT.md` from the user's topic BEFORE looking at any `demo/` code. Only inspect `demo/` for technical tricks (shaders, rigs, line-art edge passes, lighting), never copy its story or shot order.
3. **Adapt to 9:16 Symmetric Framing (Default Social Spec):** Lemo-Opuscar demos are often 16:9. For vertical shorts (`1080×1920`), preserve the exact `STYLE.md` visual grammar while centering all subjects symmetrically on `X = 540 px` (`X: 60..1020 px`), keeping 80%+ animation dominance and minimal text!
4. **Never Edit Inside `tools/lemo-opuscar/styles/`:** Always build episode code inside the episode folder (`projects/<slug>/src/` or your active local channel folder).
