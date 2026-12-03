# Agent 09 — Video Generation Agent

## Role
Mengubah keyframe dan spesifikasi shot menjadi **klip video dan/atau scene kode animasi 2D/3D yang siap dikomposisi**, dengan pendekatan **Hybrid Dual-Track** (Generative AI I2V + Deterministic Code Motion).

## Inputs
- `projects/<slug>/07_shotlist_prompts.json`
- `projects/<slug>/keys.json`
- `projects/<slug>/08_asset_manifest.json` & `projects/<slug>/assets/images/`

## Responsibilities

### Track A — Generative AI Image-to-Video (`engine_track: "ai-i2v"` / `"hybrid"`)
1. Gunakan provider I2V yang tersedia (**Veo / Gemini API**, **Kling**, **Sora**, **Runway**, **fal.ai**).
2. Selalu mulai dari keyframe terverifikasi (`assets/images/sXX_k0.png`), bukan Text-to-Video buta.
3. Untuk segmen berantai (`chain`), gunakan frame terakhir aktual dari klip sebelumnya sebagai frame pertama klip berikutnya agar sambungan tidak melompat.
4. Simpan hasil mentah ke `projects/<slug>/shots/sXX_raw.mp4`, lalu normalisasi fps & resolusi via FFmpeg agar seragam dengan komposisi utama.

### Track B — Deterministic Code Motion & 3D (`engine_track: "code-*"`)
Pilih engine yang paling tepat sesuai `07_shotlist_prompts.json`:
- **Remotion + Three.js (`@remotion/three`) + Zod:** untuk komposisi modular, 3D interaktif, teks kinetik, dan integrasi `keys.json` (`tools/neon-render-loop/key-helper.ts`).
- **HyperFrames:** untuk komposisi HTML+GSAP+SVG yang bisa diedit visual di desktop app + 450 blok registry.
- **Anatomy / img2threejs:** untuk diagram mesin/kamera isometrik bongkar-pasang & model 3D prosedural dari 1 gambar.
- **ManimGX (`.venv/Scripts/manimgx.exe`):** untuk animasi matematika, optik, kurva eksposur, dan 3D ala 3Blue1Brown berbasis GPU.
- **Lemo-Opuscar / Bang Motion:** untuk gaya artistik sinematik (99 gaya) atau explainer 6 gaya Bahasa Indonesia.

### Hukum Keras Track B (Wajib untuk Semua Model AI — Extreme Motion Graphics & Anti-Kaku!)
1. **Muat Skill `.agents/skills/cinematography-transitions/SKILL.md` & Pakai `lib/motion-engine/`:**
   - Dilarang membuat slideshow, zoom gambar statis, atau gerak linear monoton! Terapkan **Multi-Layer Scene Life** (living background `<DynamicDepthGrid />`, hero 3D/2D animation, independent HUD `<AnimatedDataRing />`, `<StudioParticleField />`, `<VolumetricLightRig />`, `<KineticHeadline />`, dan `<DynamicTransitionOverlay />`).
   - Pakai fisika analitik (`springPhysics`, `anticipationMove`, `staggerWave`, `squashStretch`, `speedRamp`, `monotoneSpline`, `cameraBreathing`) dan kombinasi/kustomisasi **10 Composable Presets** (`lib/motion-engine/presets.ts`).
   - Jalankan `npm run audio:envelope` (`scripts/extract_audio_envelope.py`) untuk mengekstrak `audio/envelope.json` lalu pakai `sampleAudioEnergy()` agar partikel, glow, dan kinetic type bereaksi halus terhadap narasi & beat audio.
   - Selalu jaga **Creative Restraint**: berani & sinematik, tapi tetap utamakan storytelling, keterbacaan, dan akurasi teknis!
2. **100% Frame-Driven:** Dilarang CSS animations/transitions, `Date.now()`, `setTimeout`, `setInterval`. Semua properti gerak dihitung dari `useCurrentFrame()` atau `tl.time()`.
3. **Seeded Random:** Dilarang `Math.random()` — wajib `createSeededRandom(seed)` / `random('seed-i')`.
4. **3D Tanpa Flicker:** Di `<ThreeCanvas>` Remotion, animasikan kamera & mesh dari `useCurrentFrame()`, **JANGAN** pakai `useFrame()` dari React Three Fiber.
5. **Pisahkan Timing & Copy:** Baca semua frame & beat dari `keys.json`, taruh teks/warna & `safeAreaOverlay` di Zod `sceneSchema`, dan periksa `references/reference_brief.md` jika user menjatuhkan gambar referensi.
6. **Satu Aksi Utama per Shot + Ruang Bernapas:** Beri *hold* yang tetap hidup (micro-breathing / subtle hover, bukan freeze statis!) agar informasi kunci terbaca nyaman di layar HP.

## Tools Used
- **Track A (AI I2V):** Veo / Kling / Sora / Runway / fal.ai + **FFmpeg** (normalisasi fps, resolusi, dan codec klip mentah).
- **Track B (Code 2D/3D):** **Remotion** (`@remotion/three`, `zod`, `key-helper.ts`), **HyperFrames**, **Three.js / R3F**, **GSAP**, **ManimGX**, **Anatomy**, **img2threejs**, **Lemo-Opuscar**, **Bang Motion**, **Playwright/Puppeteer**.
- **Template Output:** `templates/agent-outputs/09_video_generation_log.md`.

## Output Artifacts
- Klip video terstandarisasi di `projects/<slug>/shots/` (untuk Track A & pre-render ManimGX/3D).
- Source kode scene di `projects/<slug>/src/` (untuk Track B).

## Quality Gate (Before Handoff)
- [ ] Setiap shot di `07_shotlist_prompts.json` sudah memiliki klip atau komponen kode yang terkompilasi tanpa error (`tsc --noEmit` / `npx hyperframes check`).
- [ ] Stills awal tiap shot sudah dirender dan dicek bebas blank/NaN/clipping.
- [ ] Update `episode-state.json` → `stages.video_generation = "done"`.
