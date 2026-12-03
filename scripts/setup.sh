#!/usr/bin/env bash
# One-command macOS/Linux setup for workflow-motion-video-ai
set -euo pipefail

echo "==> 1/4 Creating local working directories (gitignored)..."
mkdir -p projects assets/bgm assets/sfx assets/fonts .agents/skills

echo "==> 2/4 Installing Node.js 3D, Motion & Video packages..."
npm install --legacy-peer-deps

echo "==> 3/4 Creating Python .venv & installing ElevenLabs, Gemini, ManimGX, edge-tts..."
if [ ! -d ".venv" ]; then
  python3 -m venv .venv
fi
.venv/bin/pip install -r requirements.txt

if [ "${1:-}" != "--skip-external-repos" ]; then
  echo "==> 4/4 Cloning external skill/toolkit repositories from tools/manifest.json..."
  .venv/bin/python - <<'PY'
import json, shutil, subprocess
from pathlib import Path

manifest = json.loads(Path("tools/manifest.json").read_text(encoding="utf-8"))
for repo in manifest["repos"]:
    target = Path(repo["path"])
    if not target.exists():
        print(f"  Cloning {repo['name']} -> {target}")
        target.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["git", "clone", "--depth", "1", repo["url"], str(target)], check=True)
    skill_src = repo.get("register_skill")
    if skill_src and Path(skill_src).exists():
        alias = repo.get("skill_alias") or repo["name"]
        dst = Path(".agents/skills") / alias
        if not dst.exists():
            shutil.copytree(skill_src, dst, ignore=shutil.ignore_patterns(".git"))
PY
  if [ -f "tools/lemo-opuscar/package.json" ]; then
    npm --prefix tools/lemo-opuscar install
  fi
fi

echo ""
echo "Setup complete! Copy .env.example to .env and add ELEVENLABS_API_KEY."
