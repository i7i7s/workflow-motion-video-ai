# Gemini CLI & Antigravity Adapter Notes

Read and strictly obey [AGENTS.md](./AGENTS.md) as the single source of truth for the shared video studio rules.

> **Pemisahan Stack Antigravity vs Claude:**
> - **Antigravity (Gemini 4 Neon)** menggunakan file ini (`GEMINI.md`) + `.agents/rules/video-studio.md` + 6 skill terkurasi di `.agents/skills/` (`storytelling-craft`, `cinematography-transitions`, `lemo-opuscar`, `remotion-best-practices`, `img2threejs`, `neon-render-loop`) serta `tools/neon-render-loop/watch_loop.py` untuk self-review video `10fps`/`20fps`.
> - **Claude Code (Claude Opus 5.5)** menggunakan stack terpisah di `CLAUDE.md` + `.claude/skills/` (`claude-video-director`, `lemo-opuscar-templates`, `opus55-video-prompts`, `claude-animation-base`) dan TIDAK memakai `watch_loop.py`.

## Gemini 4 Neon & Antigravity Optimizations
- **Implicit Caching:** Place static context (`AGENTS.md`, active `workflow/agents/*.md`, `remotion-best-practices/SKILL.md`, and schemas) at the **top** of prompts so repeated calls hit the implicit cache (\$0.15/1M vs \$3/1M).
- **Thinking Levels:** Use `thinking_level: "high"` for `@director` planning (`01`–`07`), `thinking_level: "medium"` for routine edits and retime rounds (`@rerender`), and `max_output_tokens: 65536`. Never pass deprecated parameters (`temperature`, `top_p`, `top_k`, `thinking_budget`, `cached_content`).
- **Self-Review Video Sampling:** When calling Gemini 4 Neon via `tools/neon-render-loop/watch_loop.py`, ALWAYS set explicit `fps=10` (low resolution 66 tok/frame for rounds 1–2, default resolution 258 tok/frame for final round) and `fps=20` for single-beat retime slices. Never review animations at the default 1 fps!
- **Lemo-Opuscar as Video Template Reference:** Always pull visual invariants from `tools/lemo-opuscar/styles/<slug>/STYLE.md` (and `config/themes/optical-lab-fusion.json`) before writing scene code.
- **Parallel Execution:** For large multi-scene or 3D episodes in Antigravity, use `/swarm` or parallel subagents with disjoint file ownership and verify final rendered frames yourself before reporting done.
- **Workspace Rules & Skills:** Local Antigravity rules live in `.agents/rules/video-studio.md` and curated skills in `.agents/skills/`.
