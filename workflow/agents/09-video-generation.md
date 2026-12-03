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

### Hukum Keras Track B (Wajib untuk Semua Model AI — Anti-Kaku!)
1. **Muat Skill `.agents/skills/cinematography-transitions/SKILL.md`:** Gunakan kamera orbital kontinu (monotone-cubic spline), dynamic FOV rack (`camera.updateProjectionMatrix()`), staggered spring cascade berbasis massa (dilarang 1 skalar linear seragam untuk semua komponen!), fisika terhubung (*coupled optics/mechanisms*), dan animated studio strip-light sweeps.
2. **100% Frame-Driven:** Dilarang CSS animations/transitions, `Date.now()`, `setTimeout`, `setInterval`. Semua properti gerak dihitung dari `useCurrentFrame()` atau `tl.time()`.
3. **Seeded Random:** Dilarang `Math.random()` — wajib `random('seed-i')` atau `mulberry32`.
4. **3D Tanpa Flicker:** Di `<ThreeCanvas>` Remotion, animasikan kamera & mesh dari `useCurrentFrame()`, **JANGAN** pakai `useFrame()` dari React Three Fiber.
5. **Pisahkan Timing & Copy:** Baca semua frame & beat dari `keys.json`, taruh teks/warna & `safeAreaOverlay` di Zod `sceneSchema`, dan periksa `references/reference_brief.md` jika user menjatuhkan gambar referensi.
6. **Satu Aksi Utama per Shot + Ruang Bernapas:** Beri *hold* ≥ 0.5–1.0 detik setelah informasi kunci mendarat agar terbaca di layar HP.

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
