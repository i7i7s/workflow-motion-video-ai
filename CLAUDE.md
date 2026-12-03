@AGENTS.md

# Claude Code Adapter Notes
- Follow `AGENTS.md` as the single source of truth for the 12-agent workflow.
- For multi-stage production, spawn specialized subagents using Claude Code's `Agent` / `Task` tool, passing each subagent ONLY its matching spec from `workflow/agents/<NN>-*.md` plus the current `projects/<slug>/episode-state.json`.
- For visual QC (`workflow/agents/12-quality-control.md`), always inspect extracted stills and `out/sheet.png` directly with multimodal vision before approving `SHIP`.
- Keep high-reasoning turns for Strategy (`01`–`05`), Visual Prompt Engineering (`07`), and QC (`12`); use faster models for routine asset manifest or timing patches.
