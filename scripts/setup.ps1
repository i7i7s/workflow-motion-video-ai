# One-command Windows setup for workflow-motion-video-ai
# Installs Node dependencies, Python .venv, and external skill/tool repos from tools/manifest.json.
param(
  [switch]$SkipExternalRepos
)

$ErrorActionPreference = "Stop"

Write-Host "==> 1/4 Creating local working directories (gitignored)..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path "projects", "assets/bgm", "assets/sfx", "assets/fonts", ".agents/skills" | Out-Null

Write-Host "==> 2/4 Installing Node.js 3D, Motion & Video packages..." -ForegroundColor Cyan
npm install --legacy-peer-deps

Write-Host "==> 3/4 Creating Python .venv & installing ElevenLabs, Gemini, ManimGX, edge-tts..." -ForegroundColor Cyan
if (-not (Test-Path ".venv")) {
  python -m venv .venv
}
.\.venv\Scripts\pip.exe install -r requirements.txt

if (-not $SkipExternalRepos) {
  Write-Host "==> 4/4 Cloning external skill/toolkit repositories from tools/manifest.json..." -ForegroundColor Cyan
  $manifest = Get-Content "tools/manifest.json" -Raw | ConvertFrom-Json
  foreach ($repo in $manifest.repos) {
    if (-not (Test-Path $repo.path)) {
      Write-Host "  Cloning $($repo.name) -> $($repo.path)"
      git clone --depth 1 $repo.url $repo.path
    } else {
      Write-Host "  Already present: $($repo.path)"
    }
    if ($repo.register_skill) {
      $alias = if ($repo.skill_alias) { $repo.skill_alias } else { $repo.name }
      $dst = ".agents/skills/$alias"
      if ((Test-Path $repo.register_skill) -and (-not (Test-Path $dst))) {
        New-Item -ItemType Directory -Force -Path $dst | Out-Null
        Get-ChildItem -Path $repo.register_skill -Force | Where-Object { $_.Name -ne ".git" } | Copy-Item -Destination $dst -Recurse -Force
      }
      if ($alias -in @("img2threejs", "remotion-best-practices")) {
        $claudeDst = ".claude/skills/$alias"
        if ((Test-Path $repo.register_skill) -and (-not (Test-Path $claudeDst))) {
          New-Item -ItemType Directory -Force -Path $claudeDst | Out-Null
          Get-ChildItem -Path $repo.register_skill -Force | Where-Object { $_.Name -ne ".git" } | Copy-Item -Destination $claudeDst -Recurse -Force
        }
      }
    }
  }
  if (Test-Path "tools/lemo-opuscar/package.json") {
    npm --prefix tools/lemo-opuscar install
  }
  if (Test-Path "tools/claude-animation-base/package.json") {
    npm --prefix tools/claude-animation-base install
  }
}

Write-Host "`nSetup complete! Copy .env.example to .env and add ELEVENLABS_API_KEY." -ForegroundColor Green
