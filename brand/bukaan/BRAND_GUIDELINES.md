# BUKAAN — Brand Identity & Asset Guidelines

## Brand Mark Concept
The **BUKAAN** emblem is a bold, geometric capital **"B"** constructed from **6 interlocking camera aperture blades** framing a hexagonal optical opening. It scales seamlessly from a `16×16` browser favicon to a `2560×1440` YouTube banner and works cleanly across photography, tech, education, business, and general AI content niches.

---

## Core Brand Palette

| Token | Hex | Usage |
|---|---|---|
| **BUKAAN Orange (Primary)** | `#FF6B1A` | Emblem core, CTA pills, active indicators |
| **Aperture Amber (Highlight)** | `#FFA52B` | Emblem top-left gradient sheen |
| **Shutter Ember (Depth)** | `#E34308` | Emblem lower-right bevel & shadow |
| **Studio Obsidian (Dark BG)** | `#0B0D12` | Primary dark studio surfaces |
| **Graphite Surface** | `#151923` | Cards, panels, HUD backing |
| **Warm Paper (Light BG)** | `#F6F4EE` | Light editorial themes & documents |
| **Ink Primary** | `#F8FAFC` / `#0F1117` | High-contrast body & display typography |

---

## Asset Directory Index (`brand/bukaan/`)

### 1. Logos (`brand/bukaan/logo/`)
- **Icon Only (SVG + 2048×2048 Transparent PNG):**
  - `bukaan-icon-color.{svg,png}` — Master full-color gradient mark
  - `bukaan-icon-light.{svg,png}` — Brightened orange optimized for pitch-dark backgrounds
  - `bukaan-icon-dark.{svg,png}` — Deepened orange optimized for white/light backgrounds
  - `bukaan-icon-mono-white.{svg,png}` — Pure white single-color watermark
  - `bukaan-icon-mono-black.{svg,png}` — Pure black single-color print/stamp
- **Wordmark (`Icon + BUKAAN`, SVG + 2400×640 Transparent PNG):**
  - `bukaan-wordmark-dark-bg.{svg,png}` — For dark backgrounds
  - `bukaan-wordmark-light-bg.{svg,png}` — For light backgrounds
  - `bukaan-wordmark-mono-white.{svg,png}` — Monochrome white
  - `bukaan-wordmark-mono-black.{svg,png}` — Monochrome black

### 2. Favicons & App Icons (`brand/bukaan/icons/`)
- `favicon.svg`, `favicon.ico` (16/32/48px multi-size), `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`
- `apple-touch-icon.png` (180×180)
- `app-icon-512.png` (512×512), `app-icon-1024.png` (1024×1024)

### 3. Social Media Assets (`brand/bukaan/social/`)
- `profile-picture-dark.{svg,png}` (1080×1080 — TikTok, Instagram, YouTube avatar)
- `profile-picture-light.{svg,png}` (1080×1080 — Light variant)
- `youtube-banner.{svg,png}` (2560×1440 — Centered strictly inside YouTube `1546×423` mobile/desktop safe zone)
- `social-banner-twitter-x.{svg,png}` (1500×500 — X / LinkedIn / GitHub banner)
- `social-banner-og-card.{svg,png}` (1200×630 — Website Open Graph / Link preview)

---

## Regenerating Assets
To regenerate all SVGs and PNGs deterministically after any brand tweak:
```bash
node scripts/build_brand_and_previews.mjs
```
