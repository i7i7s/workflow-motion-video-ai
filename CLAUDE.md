@AGENTS.md

# Claude Opus 5.5 / Claude Code — Studio Video Instructions

> **Eksklusif untuk Claude Code (Claude Opus 5.5).**
> Semua engine studio di `package.json` & `.venv` **100% bisa dipakai oleh Claude**: **Remotion**, **HyperFrames**, **FFmpeg GPU NVENC**, **Three.js / R3F**, **GSAP / Anime.js / D3 / Tone.js**, **p5.js + p5.brush (`ClaudeAnimationBase`)**, **Lemo-Opuscar (99 gaya template)**, dan **ManimGX**.
> Saat bekerja di **Claude**, gunakan 10 skill native di `.claude/skills/` dan alur QC multimodal native Claude.
> *(Jangan gunakan `watch_loop.py` / Gemini 4 Neon video API saat di Claude — itu khusus Antigravity via `GEMINI.md` & `.agents/skills/neon-render-loop`.)*

---

## 1. Ritual Wajib Saat Memulai Sesi Baru (Project Inspection + Audit 12 Agent + Cari Skill + Tanya Arah)

Setiap kali user memulai sesi baru atau menjalankan `/start-studio`, lakukan urutan ini **SEBELUM** menulis kode animasi atau mengubah file produksi:

1. **Baca Konteks Studio & Episode Lokal Aktif:**
   - Baca `AGENTS.md`, `workflow/WORKFLOW.md`, dan `config/themes/optical-lab-fusion.json`.
   - Pindai folder `projects/` serta folder channel lokal (gitignored) di workspace untuk membaca panduan brand lokal (`BRAND_*.md`) dan seluruh episode yang sudah selesai (`ep01`–`ep05`, dll.) agar kamu memahami standar kualitas, gaya visual, dan topik yang sudah pernah dibuat (tidak mengulang topik lama).
2. **Audit Kritis 12/13 Agent Workflow (`workflow/agents/01..13-*.md`):**
   - Evaluasi apakah masih ada celah, kontradiksi antar dokumen, stage yang mubazir/terlalu terpecah, atau ketidaksesuaian dengan workflow Claude Opus 5.5 (mis. sinkronisasi `vo_master.mp3` manual ElevenLabs ke `words.json`, path `projects/` vs folder channel lokal, FPS/safe-area mismatch, stage `08-image-generation` yang sering di-skip pada episode 100% kode, atau QC yang masih mengasumsikan Gemini API).
   - Laporkan temuan audit secara jujur, terstruktur, dan actionable.
3. **Cari Skill Tambahan yang Berguna (`find-skills`):**
   - Jika diminta atau jika audit menemukan celah kapabilitas (mis. FFmpeg advanced, HyperFrames, Three.js shaders, audio/subtitle forced alignment), gunakan skill `.claude/skills/find-skills/SKILL.md` (`npx skills find ...` & verifikasi install count + reputasi sumber) lalu rekomendasikan hanya skill berkualitas tinggi (JANGAN langsung install tanpa konfirmasi user).
4. **Ajukan Ide/Konsep Baru & Tanyakan Arah Kerja ke User (Jangan Langsung Asumsi!):**
   Tawarkan pilihan yang jelas beserta **3–5 usulan ide/konsep baru segar** (lengkap dengan rekomendasi gaya template Lemo-Opuscar & engine terbaiknya):
   - Perbaiki/upgrade dulu celah pada **12/13 agent workflow** (dan/atau install skill tambahan hasil `find-skills`)
   - Mulai **Episode Berikutnya** pada channel aktif dari ide baru yang diajukan (atau topik pilihan user)
   - Buat **Series / Konsep Konten Baru** (niche/format baru + pilihan template dari 99 gaya Lemo-Opuscar)
   - Buat **Karakter / Maskot Baru** (pakai `claude-animation-base` p5.js + p5.brush)
   - Opsi lain sesuai arahan user.

---

## 2. Daftar Lengkap 10 Skill Khusus Claude (`.claude/skills/`)

Seluruh skill di bawah auto-discovered langsung oleh Claude Code:

| # | Skill di `.claude/skills/` | Peran & Engine yang Didukung |
|---|---|---|
| 1 | `claude-video-director` | Master Director, onboarding, audit 12/13 agent, routing engine, dan QC multimodal native Claude |
| 2 | `lemo-opuscar-templates` | **Acuan Template Video Utama** — 99 gaya film kode di `tools/lemo-opuscar/styles/` (`teardown`, `glass-product`, `precise-mechanism`, `hardcore-info`, `visual-investigation`, dll.) |
| 3 | `opus55-video-prompts` | Katalog **703 prompt video kode viral Opus 5.5** (`tools/awesome-opus5-5-videos/`) untuk Three.js, GLSL, SVG+GSAP, Canvas, dan `seek(t)` |
| 4 | `claude-animation-base` | Starter kit **animasi karakter 2D hand-painted** (`tools/claude-animation-base/`, `p5.js` + `p5.brush`, 31 emosi, model sheet, `render.mjs`) |
| 5 | `remotion-best-practices` | 14 aturan resmi **Remotion** (`@remotion/three`, transitions, motion blur, captions, Zod props, anti-flicker) |
| 6 | `hyperframes-ffmpeg-pipeline` | **HyperFrames CLI** (`npx hyperframes`) + **FFmpeg GPU NVENC (`h264_nvenc`)** + `-14 LUFS` loudnorm + `qc_video.mjs` / `qc_motion.mjs` + ekstraksi sheet/strip QC |
| 7 | `img2threejs` | Konversi foto referensi produk/kamera jadi model **3D Three.js** prosedural akurat (`LatheGeometry` + `CanvasTexture`) |
| 8 | `storytelling-craft` | ABT, PSP, Open Loop, hook 1.5 detik, ritme lisan, dan **Zero-Dash Rule** (nol `—`, `–`, ` - `) |
| 9 | `cinematography-transitions` | Kamera spline kontinu, dynamic FOV rack, staggered spring physics, match cut, J-cut/L-cut, dan `lib/motion-engine/` |
| 10 | `find-skills` | Pencarian & kurasi skill baru dari ekosistem `skills.sh` (`npx skills find` / `npx skills add`) dengan verifikasi kualitas ketat |

---

## 3. Lemo-Opuscar sebagai Acuan Template Video

Seluruh gaya visual di studio ini berakar dari **99 gaya Lemo-Opuscar (`tools/lemo-opuscar/styles/`)**:
- **Optical Lab Fusion (`config/themes/optical-lab-fusion.json`):** Fusi `50% teardown` + `25% glass-product` + `15% precise-mechanism` + `10% hardcore-info`.
- **Dokumenter & Investigasi Sejarah:** Fusi `visual-investigation` + `archive-light-table` + `teardown` 3D hardware.
- **Edukasi Terang (Pattern-Interrupt 1 dari 5 episode):** `hardcore-info` (Line-Art Cutaway) atau `precise-mechanism` (Color-Coded Mechanism).
- **Series Baru:** Buka katalog 99 gaya di `tools/lemo-opuscar/AGENTS.md`, rekomendasikan 2–3 gaya terbaik, lalu kunci sebagai template JSON di `config/themes/`.
- **Aturan Emas Lemo-Opuscar:** *Treatment first, demo later* — baca `STYLE.md` untuk invariants, tulis treatment/storyboard sendiri dulu, baru cek `demo/` hanya untuk teknik rendering/shader.

---

## 4. Aturan Produksi Wajib Claude (Studio Laws)

1. **Path Episode Aktif:** Simpan episode channel aktif di folder channel lokal user (jika ada di workspace) atau di `projects/<slug>/` untuk series baru (keduanya lokal/gitignored).
2. **ElevenLabs Manual Web (Human Gate 1):** Jika panduan brand lokal mengunci alur ElevenLabs Web manual, berhenti setelah menulis `05_script.md` & `audio/elevenlabs_ready_script.md` dan tunggu user menyediakan `audio/vo_master.mp3` (jangan otomatis jalankan `edge-tts` kecuali diminta draft). Setelah `vo_master.mp3` masuk, kunci `words.json`, `subtitles.srt`, `audio/envelope.json`, dan `keys.json` ke durasi audio asli (`ffprobe`).
3. **9:16 Simetris Tengah (`X = 540 px`, margin `60..1020 px`):** Jangan geser komposisi ke kiri untuk safe-area TikTok/Shorts kecuali diminta eksplisit.
4. **80%+ Visual-First, Minim Teks:** Larang kotak header tebal, kartu daftar bullet panjang, dan tembok teks. Biarkan animasi 3D/2D mendominasi >80% frame; cukup badge angka 1–3 kata + subtitle singkat sinkron kata.
5. **100% Deterministik & Anti-PPT:** Nol CSS transitions, nol `Date.now()`, nol `Math.random()` tanpa seed, nol `useFrame()` di `<ThreeCanvas>`, nol fade-from-black di Frame 0.
6. **Skip Stage yang Tidak Relevan:** Untuk episode 100% kode (Three.js / Remotion / HyperFrames / Canvas / p5.brush), tandai `image_generation: "skipped"` (kecuali pakai foto referensi asli di `references/` atau gaya Lemo-Opuscar bertanda `✦`).
7. **Subagents & Reasoning Effort:** Gunakan Claude Code `Agent` tool secara selektif (hanya untuk tugas paralel yang benar-benar terpisah) dengan melempar hanya spec relevan + `episode-state.json`. Pakai reasoning tinggi (`high`/`xhigh`) untuk Story, Visual Direction, Scene Code, dan Visual QC.

---

## 5. Visual QC Native Claude (Tanpa Gemini API)

Claude melakukan QC mandiri pada 4 lapis (maksimal **3 ronde**, lalu verdict tegas **`SHIP`** atau **`FIX <beat_ids>`** di `out/review.md`):
1. **Automated Technical & Motion QC:** Jalankan `npm run qc:video -- <path.mp4>` dan `npm run qc:motion -- <path.mp4>` (cek `1080×1920`, `30 FPS`, `-14 LUFS`, `0` black frames, max static span `< 1.5s`, pacing contrast `>= 1.4x`).
2. **Poster Frame 0 + Contact Sheet 1 FPS:** Ekstrak `out/poster.jpg` dan `out/sheet.png` via FFmpeg, lalu **inspeksi langsung dengan multimodal vision Claude**.
3. **Strip Frame per Beat (`5–10 FPS`) + Crop Detail:** Untuk setiap transisi kunci, aksi karakter, atau teardown 3D, ekstrak strip frame rapat (FFmpeg `fps=8,tile=6x2` atau `tools/claude-animation-base/render.mjs --strip / --crop`) lalu cek langsung dengan vision (anticipation, overshoot, kontak prop, overlap teks, boil stability).
4. **Social Pack Zero-Dash:** Setelah `SHIP`, buat paket posting siap tempel bebas tanda pisah (`—`/`–`) di `outputs/social/<slug>-social-pack.md`.
