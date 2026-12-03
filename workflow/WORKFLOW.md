# Master Multi-Agent AI Video Workflow (`WORKFLOW.md`)

Arsitektur produksi video AI **model-agnostic** (berjalan di **Claude, GPT/Codex, Gemini 4 Neon, Cursor, Antigravity, maupun orkestrator custom seperti LangGraph/CrewAI**) yang memadukan kekuatan **12 AI Agent spesialis**, **Audio-First Heartbeat (ElevenLabs Timestamps)**, **Hybrid Code + Generative Video Engine**, dan **Self-Reviewing QC Loop**.

---

## 1. Mengapa Arsitektur Ini Menjadi Standar Terbaik?

Sebagian besar pipeline video AI gagal karena 4 penyakit klasik:
1. **Prompt-and-Pray (tanpa kontrak konsistensi):** karakter, palet warna, dan tone berubah tiap adegan.
2. **Audio ditempel belakangan:** potongan visual dan subtitle selalu meleset dari irama suara.
3. **Semua adegan dipaksa pakai Generative Video (T2V/I2V):** teks meleleh, angka salah, diagram rusak, fisika tidak konsisten.
4. **Tidak ada Self-Review Loop:** hasil sekali render langsung di-upload, atau direview pada 1 fps sehingga *spring overshoot* & *jitter* tak terlihat.

Pipeline 12-Agent ini memecahkan keempatnya secara struktural:
- **Stateless Disk Handoff (`episode-state.json`):** setiap agent menulis artefak terstruktur ke disk. Kamu bebas menjalankan Agent 01–05 di Claude/GPT, Agent 08–09 di fal.ai/Imagen/Remotion, Agent 10 di ElevenLabs, dan Agent 12 di Gemini 4 Neon!
- **Audio-First Clock:** Agent 10 (ElevenLabs) dijalankan **segera setelah naskah dikunci** untuk menghasilkan `vo_master.mp3` + `words.json` (timestamp per kata dalam milidetik). Semua timing visual (`keys.json`) dan subtitle menempel presisi pada detak suara asli.
- **Hybrid Visual Engine (Best Tool per Shot):**
  - *Fotorealis / emosi manusia / B-roll organik sinematik* → **Generative Track** (Agent 08 Image Gen + Agent 09 I2V: Kling / Veo / Sora / Runway).
  - *Teks kinetik, diagram mekanisme, 3D teardown, peta, grafik data, UI, kartun 2D/3D deterministik* → **Code Motion Track** (Remotion, HyperFrames, Three.js, Anatomy, img2threejs, Lemo-Opuscar, Bang Motion, ManimGX).
- **Closed-Loop QC (Cap 3 Ronde):** Stills → Contact Sheet 1 fps → Video Review 10 fps → Retime di `keys.json` → Slice Beat 20 fps → `SHIP`.

---

## 2. Peta Eksekusi 12 AI Agent (Optimal DAG)

> Catatan penting: Secara peran bisnis ada 12 agent berurutan, namun dalam **eksekusi produksi optimal**, **Hook & Structure** mengunci tulang punggung sebelum **Script**, dan **Voice Over (ElevenLabs)** berjalan paralel dengan **Character Designer** tepat sebelum **Visual Prompt Engineer** agar seluruh durasi shot & `keys.json` akurat hingga milidetik!

```mermaid
flowchart TD
    A01["01. Trend Research Agent\n(01_trend_brief.md)"] --> A02["02. Story Idea Agent\n(02_story_concept.md)"]
    A02 --> A04["04. Hook Generator Agent\n(03_hooks.md)"]
    A02 --> A05["05. Story Structure Agent\n(04_story_structure.md)"]
    A04 --> A03["03. Script Writer Agent\n(05_script.md + ElevenLabs tags)"]
    A05 --> A03

    A03 -->|"HUMAN GATE 1: Approve Script"| A10["10. Voice Over Agent (ElevenLabs)\n(vo_master.mp3 + words.json + .srt)"]
    A03 --> A06["06. Character Designer Agent\n(06_character_bible.md)"]

    A10 --> A07["07. Visual Prompt Engineer Agent\n(07_shotlist_prompts.json + keys.json)"]
    A06 --> A07

    A07 -->|"HUMAN GATE 2: Approve Storyboard"| A08["08. Image Generation Agent\n(assets/images/ + manifest)"]
    A08 --> A09["09. Video Generation Agent\n(Track A: AI I2V | Track B: Code 2D/3D)"]
    A07 -->|"Direct Code Shots"| A09

    A09 --> A11["11. Video Editor Agent\n(Compose + BGM Duck + SFX + Subtitles)"]
    A10 --> A11

    A11 --> A12["12. Quality Control Agent\n(Automated QC + Safe Area + Contact Sheet)"]
    A12 -->|"FIX (max 3 rounds)"| A07
    A12 -->|"FIX Audio/Edit"| A11
    A12 -->|"SHIP"| A13["13. Social Distribution Pack\n(TikTok · Reels · Shorts Captions + Hashtags)"]
    A13 --> OUT["FINAL DELIVERY\n9:16 60fps MP4 + poster.jpg + .srt + social-pack.md"]
```

### Skill Inti Wajib (Storytelling & Cinematography)
- **Storytelling & Copywriting (Agents 02–05 & 13):** Muat [`.agents/skills/storytelling-craft/SKILL.md`](../.agents/skills/storytelling-craft/SKILL.md) (ABT, PSP, Open Loop, ritme lisan, Zero-Dash Rule tanpa `—`/`–`).
- **Cinematography & Videographer Transitions (Agents 07, 09, 11):** Muat [`.agents/skills/cinematography-transitions/SKILL.md`](../.agents/skills/cinematography-transitions/SKILL.md) (kamera spline kontinu, dynamic FOV rack, staggered spring physics, match cut, J-cut/L-cut).
- **Optional Reference Image Drop:** Taruh gambar referensi di `projects/<slug>/references/` lalu jalankan `npm run ref:brief -- --project projects/<slug>`.
- **Local GPU Rendering (Zero Prompt):** Jalankan `npm run render:local` (`scripts/local_render.mjs`) untuk NVENC `h264_nvenc` + `-14 LUFS` + `qc_video.mjs` otomatis.

---

## 3. Matriks Routing Visual Hybrid (Agent 07 → Agent 08 & 09)

Setiap shot di `07_shotlist_prompts.json` wajib diberi label `engine_track` agar biaya murah dan kualitas maksimal:

| Tipe Shot | Track | Engine Rekomendasi | Alasan |
|---|---|---|---|
| Diagram cara kerja / mekanisme mesin / bedah produk 3D | `code-anatomy` | `Anatomy` (SVG+WebGL) / `Three.js` / `img2threejs` | Presisi 100%, bisa di-*explode* dan diputar tanpa artefak |
| Teks kinetik, angka, tabel perbandingan, UI/HUD | `code-remotion` / `code-hyperframes` | `Remotion` + `Zod` + `GSAP` / `HyperFrames` | Teks tajam anti-meleleh, sinkron ke `words.json` |
| Peta, grafik data, kurva sains/matematika/finansial | `code-data` / `code-manim` | `D3.js` / `ManimGX` (GPU) / `Lemo-Opuscar` | Data akurat 100%, animasi halus 60 fps |
| Explainer cepat bergaya kolase/jurnalisme/kartun panggung | `code-explainer` | `Bang Motion` / `Lemo-Opuscar` (99 gaya) | 1 file deterministik, anti-PPT, cepat dirender |
| Visual fotorealis, ekspresi manusia, close-up makro dramatis, suasana film | `ai-i2v` | Agent 08 (Imagen / Flux / GPT Image) → Agent 09 (Kling / Veo / Sora) | Tekstur sinematik organik yang sulit dibuat manual |
| Hybrid Overlay (Footage AI + Anotasi/HUD/Subtitle Kode) | `hybrid` | Klip `ai-i2v` sebagai layer bawah + HUD/caption `Remotion`/`HyperFrames` | Terbaik dari kedua dunia: sinematik + informatif |

---

## 4. Kontrak Handoff Antar-Agent (Folder Episode)

Setiap episode baru dibuat dari `templates/episode-starter/` ke `projects/<slug>/` (gitignored):

```text
projects/<slug>/
├── episode-state.json          # Status real-time 12 agent + approval gates + round counter
├── 01_trend_brief.md           # Output Agent 01
├── 02_story_concept.md         # Output Agent 02
├── 03_hooks.md                 # Output Agent 04
├── 04_story_structure.md       # Output Agent 05
├── 05_script.md                # Output Agent 03
├── 06_character_bible.md       # Output Agent 06
├── 07_shotlist_prompts.json    # Output Agent 07
├── keys.json                   # Frame-accurate beat & easing map (Output Agent 07, patched by QC)
├── 08_asset_manifest.json      # Output Agent 08 (provenance & lisensi setiap aset)
├── audio/
│   ├── vo_master.mp3           # Output Agent 10 (ElevenLabs final / edge-tts draft)
│   ├── words.json              # Word-level millisecond alignment
│   ├── subtitles.srt           # Auto-generated subtitle file
│   ├── bgm.mp3                 # Musik latar
│   └── sfx/                    # Efek suara per aksi visual
├── assets/images/              # Keyframes, character sheets, cutouts
├── shots/                      # Klip hasil Agent 09 (I2V & pre-rendered 3D/Manim)
├── src/                        # Kode komposisi Remotion / HyperFrames / Bang Motion
└── out/
    ├── stills/                 # Frame kunci per beat
    ├── sheet.png               # Contact sheet 1 fps
    ├── review.md               # Audit log Agent 12 (Ronde 1–3)
    ├── poster.jpg              # Frame 0 thumbnail (anti fade-from-black)
    ├── scene.mp4               # Master final (-14 LUFS)
    └── loop.webm               # Optional web embed
```

---

## 5. Kompatibilitas Multi-Model (Cara Pakai di Semua AI Agent)

| Platform AI | Cara Menjalankan Pipeline Ini |
|---|---|
| **Antigravity (Gemini 4 Neon / Claude)** | Baca otomatis `AGENTS.md` + `GEMINI.md` + `.agents/rules/`. Bisa jalankan per tahap atau paralel via subagent / `/swarm`. |
| **Claude Code (Opus / Sonnet)** | Baca otomatis `CLAUDE.md` → `@AGENTS.md`. Gunakan `Task`/`Agent` subagents dengan prompt dari `workflow/agents/*.md`. |
| **OpenAI Codex / GPT** | Baca otomatis `AGENTS.md`. Jalankan perintah: *"Run Agent 01–05 on topic X into `projects/<slug>/`"*. |
| **Cursor / Windsurf** | Baca otomatis `.cursor/rules/workflow.mdc` → `AGENTS.md`. Tag `@workflow/agents/07-visual-prompt-engineer.md` saat bekerja di tahap tertentu. |
| **Otomasi Headless (Python / CI / LangGraph)** | Setiap file `workflow/agents/*.md` adalah system prompt siap muat + validasi output memakai JSON Schema di `workflow/schemas/`. |

---

## 6. Dua Gerbang Keputusan Manusia (Human-in-the-Loop Gates)

Agar tidak memboroskan kredit ElevenLabs, Image/Video Gen, atau waktu render:
1. **Gate 1 (Setelah Agent 03 Script Writer):** User menyetujui naskah + hook + gaya bahasa sebelum Agent 10 memanggil ElevenLabs API.
2. **Gate 2 (Setelah Agent 07 Visual Prompt Engineer):** User menyetujui shotlist, gaya visual, dan `keys.json` sebelum Agent 08 & 09 men-generate aset gambar/video berbayar.

Setelah Gate 2 disetujui, Agent 08 → 09 → 11 → 12 dapat berjalan otomatis penuh hingga verdict **`SHIP`** (maksimal 3 ronde perbaikan).
