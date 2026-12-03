---
trigger: always_on
description: Workspace rules, installed video/3D engines, skill map, and production workflow for the main video studio folder.
---

# Video Studio Workspace Rules (`workflow-motion-video-ai`)

Repository ini adalah **studio utama** untuk produksi video penjelasan (explainer), animasi 2D/3D, motion graphics, dan konten media sosial berbasis **12-Agent Hybrid Pipeline** (baca `AGENTS.md` dan `workflow/WORKFLOW.md`).

## 1. Struktur Folder Utama
- `projects/<slug>/` — Tempat setiap proyek/episode video baru dibuat (jangan taruh output episode di root atau di dalam `tools/`).
- `assets/` — Aset bersama lintas episode (`assets/fonts/`, `assets/bgm/`, `assets/sfx/`).
- `tools/` — Library lengkap & repo referensi (JANGAN edit source repo di `tools/` untuk satu episode; copy/referensikan ke `projects/<slug>/`).
- `.agents/skills/` — 22 skill inti workspace yang auto-discovered oleh Antigravity (termasuk `neon-render-loop` & `remotion-best-practices`).
- `.venv/` — Python virtual environment (`google-genai`, `manimgx`, `edge-tts`, `pillow`, `numpy`, `scipy`).
- `node_modules/` — Runtime utama Node.js (`three`, `@react-three/fiber`, `@react-three/drei`, `postprocessing`, `gsap`, `animejs`, `motion`, `lottie-web`, `@remotion/lottie`, `d3`, `two.js`, `tone`, `zod`, `@remotion/zod-types`, `hyperframes`, `remotion`, `@remotion/*`, `playwright-core`, `puppeteer-core`, `@google/genai`).

## 2. Routing Engine & Skill Terbaik per Jenis Video
- **Explainer cepat berbahasa Indonesia (single HTML → MP4, 6 gaya: Kartun Kolase, Jurnalisme Visual, Katalog, Sketsa Vintage, Aksi Kontinu, Kartun Panggung)**: gunakan skill `bang-motion` (`tools/bang-motion/`).
- **Film pendek & Explainer artistik / dokumenter / data / 3D miniatur (99 gaya siap pakai)**: gunakan skill `lemo-opuscar` (`tools/lemo-opuscar/`, 99 gaya di `tools/lemo-opuscar/styles/README.md`).
- **Produksi HTML-ke-MP4 modular & bisa diedit visual di Studio + 450 blok siap pakai**: gunakan `hyperframes` (`npx hyperframes ...`), `hyperframes-registry`, `media-use`, `style-sampling`, `reverse-any-video`.
- **Explainer sains/teknologi panjang (3–8 menit, hitam + neon/ungu, chapter bar, multi-agent QC)**: gunakan `anything2explainer`.
- **Short vertikal 9:16 cerita sejarah/sains kartun 2D di dunia 3D Three.js**: gunakan `cartoon-3d-short`.
- **Visualisasi mekanisme mesin/konsep teknis isometrik bongkar-pasang (SVG + WebGL)**: gunakan `anatomy`.
- **Ubah 1 gambar referensi jadi model 3D Three.js prosedural siap animasi**: gunakan `img2threejs`.
- **Animasi matematika & 3D bergaya 3Blue1Brown (GPU-accelerated)**: gunakan `.venv\Scripts\manimgx.exe` + skill `iart-manim`.
- **Promo produk / software / app sinematik**: gunakan `video-shotcraft` (124 shot cards) atau `brag` (15–25s launch video).
- **Komponen UI animasi & micro-interactions**: referensi `tools/react-bits/`, `transitions-dev`, dan `emilkowalski-motion`.
- **Self-Reviewing Animation Render Loop (Remotion + Three.js + Gemini 4 Neon `@director/@render/@watch/@rerender`)**: gunakan skill `neon-render-loop` + `remotion-best-practices` serta template di `tools/neon-render-loop/` (`key-helper.ts`, `review_prompt.md`, `watch_loop.py`).
- **Skill tambahan lengkap di `tools/`**:
  - 14 skill resmi Remotion (`tools/remotion-skills/skills/`).
  - 22 skill iArt (`tools/iart-packs/`: explainer, tiktok/reels, webgl/3d, map, chart, kinetic-type, manim, js-animation, youtube).
  - 28 skill Blender 5.3 (`tools/blender-skills/skills/`).
  - 100+ template skill OpenMotion (`tools/openmotion/library/skills/`).

## 3. Hukum Produksi Wajib (Anti-Slop, Anti-PPT & Self-Review Loop)
1. **Deterministik 100% & Frame-Driven**: Dilarang memakai CSS transitions/animations, `Date.now()`, `Math.random()` tanpa seed, `setTimeout`/`setInterval`, atau React Three Fiber `useFrame()` di dalam `<ThreeCanvas>` (menyebabkan flicker saat render paralel). Semua gerak wajib fungsi murni dari `useCurrentFrame()` / `tl.time()`, dan semua randomness wajib ber-seed (`random('seed')` / `mulberry32`).
2. **Pisahkan Timing (`keys.json`) & Konten (`Zod Schema`) dari Kode**:
   - Tulis seluruh beat, nomor frame, `contact` frame, dan nama kurva easing di `keys.json` sebelum menulis komponen. Kode membaca `keys.json`, jangan hardcode timing agar perbaikan timing cukup edit 1 angka tanpa merusak komponen lain.
   - Simpan teks, subjudul, dan warna brand di Zod `sceneSchema` (`zod` + `@remotion/zod-types`) agar ubah teks/warna cukup lewat `--props`.
3. **Gerak Organik (Bukan Robotik)**:
   - Jangan pakai 1 easing untuk seluruh video — tentukan kurva per keyframe (`in` untuk jatuh/akselerasi, `out` untuk mendarat halus, `inOut` untuk kamera/garis, `back` untuk pop overshoot).
   - Terapkan *volume-preserving squash & stretch* di frame `contact` (`tools/neon-render-loop/key-helper.ts`).
   - **Jangan fade from black di Frame 0** — Frame 0 adalah thumbnail di feed; mulai langsung di visual utama.
4. **Bukan Slide PPT**: Dilarang membuat `<section>` yang hanya fade-in/fade-out teks. Pindah adegan harus lewat gerak kamera/dunia, transformasi objek (match-cut), atau panggung yang hidup.
5. **Hook 3 Detik Pertama & Daftar TAKE/LEAVE Referensi**: Mulai langsung dengan visual/pertanyaan tajam. Jika memakai video referensi, ambil ritme & easing ke `keys.json` (**TAKE**), tapi selalu buat bentuk/warna/desain sendiri (**LEAVE**).
6. **Audio = 50% Video**: Selalu rencanakan 3 lapis audio — Voiceover (`edge-tts` untuk bahasa Indonesia/Inggris gratis, atau rekaman asli/Gemini TTS), BGM yang di-duck di bawah VO, dan SFX tepat di aksi visual (`Tone.js` atau Freesound). Target loudness `-14 LUFS`.
7. **Self-Review Loop (Stills → Contact Sheet → Video 10 FPS → Cap 3 Ronde)**:
   - Cek layout dulu dengan stills frame kunci + contact sheet 1 fps (`watch_loop.py sheet`) sebelum review video.
   - **WAJIB set `fps: 10` saat review video di Gemini 4 Neon** (default 1 fps melewatkan overshoot/jitter!). Gunakan `media_resolution: "low"` (66 token/frame) di ronde 1–2 untuk timing, dan `"default"` (258 token/frame) di ronde final untuk polish.
   - Untuk beat yang di-retime di `keys.json`, potong hanya beat tersebut (`watch_loop.py slice`) lalu tonton pada `20 fps`.
   - Review wajib berakhir dengan verdict tegas (`SHIP` atau `FIX <beat ids>`), dan **dibatasi maksimal 3 ronde** (Ronde 1 build `thinking_level: "high"`, ronde perbaikan `thinking_level: "medium"`). Catat setiap ronde di `review.md`.
8. **Optimasi Gemini 4 Neon**: Taruh konteks statis (`SKILL.md`, aturan, schema) di awal prompt agar kena implicit cache (\$0.15/1M); set `max_output_tokens: 65536`; jangan kirim parameter usang (`temperature`, `top_p`, `top_k`, `thinking_budget`, `cached_content`).
9. **Visual-First (80%+ Animasi, Minim Teks), Simetris Tengah, & Render Cepat**:
   - **Minim Tulisan, Maksimalkan Animasi**: Dilarang memasang kotak header besar, kartu daftar poin/bullet panjang, atau panel teks yang menutupi panggung 3D/2D. Biarkan animasi visual mendominasi >80% bingkai; pakai teks hanya untuk angka/badge singkat (1–3 kata) + subtitle singkat sinkron kata.
   - **Simetris Tengah 9:16 (Default)**: Pusatkan seluruh komposisi di `X = 540 px` (`X: 60..1020 px`, margin kiri-kanan seimbang); JANGAN menggeser layout ke kiri untuk tombol TikTok/Reels/Shorts kecuali diminta eksplisit oleh user.
   - **Model 3D Akurat Mirip Asli**: Hindari silinder polos generik; bangun kontur bertingkat akurat (`img2threejs` / `LatheGeometry` dari foto referensi + `CanvasTexture` grafir nyata / saklar fisik / model `.glb` Blender).
   - **Render Cepat**: Default **`30 FPS`** untuk video >45 detik (`60 FPS` opsional untuk teaser ≤30 detik), material WebGL efisien + PMREM envMap, dan `concurrency` tinggi di GPU RTX NVENC.
