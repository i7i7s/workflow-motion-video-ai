# Video Studio Workspace Rules — Antigravity / Gemini 4 Neon (`workflow-motion-video-ai`)

Repository ini adalah **studio utama** untuk produksi video penjelasan (explainer), animasi 2D/3D, motion graphics, dan konten media sosial berbasis **Multi-Agent Hybrid Pipeline** (baca `AGENTS.md` dan `workflow/WORKFLOW.md`).

> **Pemisahan Host:** Aturan di `.agents/` ini berlaku untuk **Antigravity (Gemini 4 Neon)**. Saat user memakai **Claude Code (Claude Opus 5.5)**, Claude otomatis menggunakan `CLAUDE.md` + `.claude/skills/` (`lemo-opuscar-templates`, `opus55-video-prompts`, `claude-animation-base`, `claude-video-director`).

## 1. Struktur Folder Utama
- `projects/<slug>/` — Tempat proyek/series video dibuat (plus folder channel lokal gitignored jika ada di workspace).
- `assets/` — Aset bersama lintas episode (`assets/fonts/`, `assets/bgm/`, `assets/sfx/`).
- `tools/` — 6 toolkit inti terkurasi (`lemo-opuscar`, `img2threejs`, `remotion-skills`, `neon-render-loop`, ditambah `awesome-opus5-5-videos` & `claude-animation-base` khusus Claude). Jangan edit source repo di `tools/` untuk satu episode.
- `.agents/skills/` — 6 skill inti Antigravity yang auto-discovered (`storytelling-craft`, `cinematography-transitions`, `lemo-opuscar`, `remotion-best-practices`, `img2threejs`, `neon-render-loop`).
- `.venv/` — Python virtual environment (`google-genai`, `manimgx`, `edge-tts`, `pillow`, `numpy`, `scipy`).
- `node_modules/` — Runtime utama Node.js (`three`, `@react-three/fiber`, `@react-three/drei`, `postprocessing`, `gsap`, `animejs`, `motion`, `lottie-web`, `@remotion/lottie`, `d3`, `two.js`, `tone`, `zod`, `@remotion/zod-types`, `hyperframes`, `remotion`, `@remotion/*`, `playwright-core`, `puppeteer-core`, `@google/genai`).

## 2. Routing Engine & Skill Antigravity per Jenis Video
- **Acuan Template Visual Utama (99 gaya film kode: `teardown`, `glass-product`, `precise-mechanism`, `hardcore-info`, `visual-investigation`, dll.):** gunakan skill `lemo-opuscar` (`tools/lemo-opuscar/styles/<slug>/STYLE.md`) + template fusi di `config/themes/optical-lab-fusion.json`.
- **Produksi 3D Hardware & Explainer Modular (`Remotion + Three.js`):** gunakan `remotion-best-practices` + `cinematography-transitions` + `lib/motion-engine/`.
- **Ubah 1 gambar referensi jadi model 3D Three.js prosedural siap animasi:** gunakan `img2threejs`.
- **Storytelling, Hook, Struktur & Copywriting Bebas Tanda Pisah:** gunakan `storytelling-craft`.
- **Self-Reviewing Animation Render Loop (Gemini 4 Neon `@director/@render/@watch/@rerender`):** gunakan `neon-render-loop` (`tools/neon-render-loop/watch_loop.py`, `key-helper.ts`, `review_prompt.md`).
- **Animasi matematika & 3D bergaya 3Blue1Brown (GPU-accelerated):** gunakan `.venv\Scripts\manimgx.exe`.

## 3. Hukum Produksi Wajib (Anti-Slop, Anti-PPT & Self-Review Loop)
1. **Deterministik 100% & Frame-Driven:** Dilarang memakai CSS transitions/animations, `Date.now()`, `Math.random()` tanpa seed, `setTimeout`/`setInterval`, atau React Three Fiber `useFrame()` di dalam `<ThreeCanvas>` (menyebabkan flicker saat render paralel). Semua gerak wajib fungsi murni dari `useCurrentFrame()` / `tl.time()`, dan semua randomness wajib ber-seed (`random('seed')` / `mulberry32`).
2. **Pisahkan Timing (`keys.json`) & Konten (`Zod Schema`) dari Kode:**
   - Tulis seluruh beat, nomor frame, `contact` frame, dan nama kurva easing di `keys.json` sebelum menulis komponen.
   - Simpan teks, subjudul, dan warna brand di Zod `sceneSchema` (`zod` + `@remotion/zod-types`).
3. **Gerak Organik (Bukan Robotik):**
   - Tentukan kurva per keyframe (`in` akselerasi, `out` mendarat halus, `inOut` kamera/garis, `back` pop overshoot).
   - Terapkan *volume-preserving squash & stretch* di frame `contact` (`tools/neon-render-loop/key-helper.ts`).
   - **Jangan fade from black di Frame 0** — Frame 0 adalah thumbnail di feed; mulai langsung di visual utama.
4. **Bukan Slide PPT:** Dilarang membuat `<section>` yang hanya fade-in/fade-out teks. Pindah adegan harus lewat gerak kamera/dunia, transformasi objek (match-cut), atau panggung yang hidup.
5. **Audio = 50% Video:** Rencanakan 3 lapis audio — Voiceover (`vo_master.mp3` ElevenLabs Web manual atau API, dan `edge-tts` untuk draft), BGM ducking, dan SFX tepat di aksi visual. Target loudness `-14 LUFS`.
6. **Self-Review Loop Antigravity (Stills → Contact Sheet → Video 10 FPS → Cap 3 Ronde):**
   - Cek layout dulu dengan stills frame kunci + contact sheet 1 fps (`watch_loop.py sheet`) sebelum review video.
   - **WAJIB set `fps: 10` saat review video di Gemini 4 Neon** (`media_resolution: "low"` ronde 1–2, `"default"` ronde final; `20 fps` untuk beat slice).
   - Review wajib berakhir dengan verdict tegas (`SHIP` atau `FIX <beat ids>`), dibatasi maksimal 3 ronde, dan dicatat di `review.md`.
7. **Visual-First (80%+ Animasi, Minim Teks), Simetris Tengah, & Render Cepat:**
   - **Minim Tulisan, Maksimalkan Animasi:** Dilarang memasang kotak header besar, kartu daftar poin/bullet panjang, atau panel teks yang menutupi panggung 3D/2D. Biarkan animasi visual mendominasi >80% bingkai; pakai teks hanya untuk angka/badge singkat (1–3 kata) + subtitle singkat sinkron kata.
   - **Simetris Tengah 9:16 (Default):** Pusatkan seluruh komposisi di `X = 540 px` (`X: 60..1020 px`, margin kiri-kanan seimbang); JANGAN menggeser layout ke kiri untuk tombol TikTok/Reels/Shorts kecuali diminta eksplisit oleh user.
   - **Model 3D Akurat Mirip Asli:** Hindari silinder polos generik; bangun kontur bertingkat akurat (`img2threejs` / `LatheGeometry` + `CanvasTexture`).
   - **Render Cepat:** Default **`30 FPS`** untuk video >45 detik (`60 FPS` opsional untuk teaser ≤30 detik), material WebGL efisien + PMREM envMap, dan `concurrency` tinggi di GPU RTX NVENC.
