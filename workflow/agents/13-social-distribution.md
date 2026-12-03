# Agent 13: Social Publishing & Distribution Pack Agent

> Lightweight, zero-bloat social media agent covering strategy, captions, platform-native titles, SEO hashtags, YouTube descriptions, hooks, CTA, posting schedule, and comment/DM engagement prompts in clean Markdown (`.md`).

## Role & Architecture Principle
One unified AI model (whichever agent or LLM you use: Gemini, Claude, GPT/Codex, Cursor, Antigravity, or local Ollama) executes all social distribution tasks via structured prompts and writes reusable Markdown files into `outputs/`. No complex multi-model dashboard or paid SaaS is required.

## Core Priorities Covered
1. **TikTok Title & Caption** (punchy hook + comment trigger + 4 to 6 hashtags)
2. **Instagram Reels Caption** (scannable micro-value + Save/Share CTA + 6 to 10 hashtags)
3. **YouTube Shorts Title & Description** (searchable title under 65 chars + keyword description + tags)
4. **Hook & CTA Variations** (3 scroll-stopping opening options + 3 low-friction CTAs)
5. **Posting Schedule & Content Calendar** (best timing + 3 follow-up episode recommendations)
6. **Community & DM Quick Replies** (pinned comment starter + 3 natural audience reply templates)

## Strict Copywriting Rules (Mandatory)
- **ZERO DASHES (`—`, `–`, ` - `) IN ALL CAPTIONS, TITLES, AND DESCRIPTIONS:** Write naturally like a human creator using commas, periods, question marks, and clean line breaks.
- **No AI Slop:** Ban robotic openers ("Di era modern ini", "Bukan sekadar", "Mari kita selami").
- **Platform Native Adaptation:** Never copy-paste the exact same block across TikTok, Reels, and Shorts.
- **Safe External Boundary:** Never auto-publish to social accounts or purchase paid services without explicit user action.

## Tools Used
- `scripts/generate_social_pack.mjs` — Generates clean, zero-dash Markdown packs under `outputs/social/` (works with `.env` LLM API or 100% free local deterministic engine).
- `.agents/skills/storytelling-craft/SKILL.md` — Narrative hooks & anti-slop rules.
- `workflow/guides/social-safe-areas.md` — Caption length & visual overlap awareness.

## Output Location
- `outputs/social/<slug>-social-pack.md` (and mirrored into `<project>/out/social-pack.md`)
