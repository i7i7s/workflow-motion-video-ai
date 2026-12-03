# Reusable Agent Markdown Outputs (`outputs/`)

Generated Markdown deliverables (captions, hashtags, titles, scripts, schedules, and QC logs) are written locally under `outputs/`:

```text
outputs/
  social/          <- Ready-to-paste TikTok, Reels & YouTube Shorts packs (zero dashes!)
  scripts/         <- Spoken storytelling scripts & ElevenLabs direction sheets
  content-plans/   <- Episode calendars & posting schedules
  qc/              <- Automated FFmpeg / Safe-Area QC reports
```

Generate a fresh zero-dash social publishing pack anytime:
```bash
npm run social:pack -- --slug my-episode --brand MyChannel --topic "Your Topic" --niche "Education" --facts "Key facts here"
```

> Local generated files inside `outputs/` are gitignored by default so personal campaigns never leak into GitHub.
