# Reusable Markdown Output Templates (`Agent 01 – Agent 12`)

Setiap AI Agent dalam workflow ini menulis output dalam format **Markdown (`.md`) yang bersih, terstruktur, mudah dibaca manusia, dan mudah dipindahkan antar model AI** (Claude, GPT/Codex, Gemini, Cursor, Antigravity).

| # | Agent | Template Markdown | Companion Machine File |
|---|---|---|---|
| 01 | Trend Research Agent | [`01_trend_brief.md`](01_trend_brief.md) | — |
| 02 | Story Idea Agent | [`02_story_concept.md`](02_story_concept.md) | — |
| 03 | Script Writer Agent | [`05_script.md`](05_script.md) | — |
| 04 | Hook Generator Agent | [`03_hooks.md`](03_hooks.md) | — |
| 05 | Story Structure Agent | [`04_story_structure.md`](04_story_structure.md) | — |
| 06 | Character Designer Agent | [`06_character_bible.md`](06_character_bible.md) | — |
| 07 | Visual Prompt Engineer Agent | [`07_shotlist_prompts.md`](07_shotlist_prompts.md) | `07_shotlist_prompts.json`, `keys.json` |
| 08 | Image Generation Agent | [`08_asset_manifest.md`](08_asset_manifest.md) | `08_asset_manifest.json` |
| 09 | Video Generation Agent | [`09_video_generation_log.md`](09_video_generation_log.md) | `shots/`, `src/` |
| 10 | Voice Over Agent (ElevenLabs) | [`10_voiceover_direction.md`](10_voiceover_direction.md) | `audio/vo_master.mp3`, `words.json`, `subtitles.srt` |
| 11 | Video Editor Agent | [`11_video_edit_manifest.md`](11_video_edit_manifest.md) | `out/scene.mp4`, `poster.jpg`, `loop.webm` |
| 12 | Quality Control Agent | [`12_quality_control_report.md`](12_quality_control_report.md) | `out/sheet.png`, `out/review.md` |
