---
name: neon-render-loop
description: Self-reviewing animation render loop for Gemini 4 Neon (Remotion, Three.js, HyperFrames, FFmpeg). Use when building frame-accurate animations with keys.json timing, Zod schemas, per-keyframe easing, volume-preserving squash-and-stretch, contact-sheet inspection, and multi-round 10fps/20fps video self-review capped at 3 rounds.
---

# Neon Render Loop — Self-Reviewing Frame-Perfect Animation Pipeline

Pipeline 4 tahap (`@director → @render → @watch/@timing + @easing/@squash → @rerender`) agar animasi kode tidak hanya sekali jadi ("one-shot slop"), tetapi ditonton ulang per frame, dikoreksi timing/easing-nya, dan dirender ulang hingga lulus review (`SHIP`).

Semua template siap pakai tersimpan di `tools/neon-render-loop/`:
- `tools/neon-render-loop/key-helper.ts` — helper `EASE`, `key()`, dan `useSquash()` untuk Remotion/React.
- `tools/neon-render-loop/review_prompt.md` — prompt penilaian terstruktur berujung `SHIP` atau `FIX <beat ids>`.
- `tools/neon-render-loop/watch_loop.py` — skrip Python (`google-genai`) untuk `@watch` (10 fps / 20 fps beat slice), contact sheet FFmpeg, dan loop `@rerender` maks 3 ronde.

---

## 1. `@director` — Rencanakan Sebelum Piksel Pertama (Trik #1–#4)

1. **Trik #1 — Skill Statis di Awal Prompt**:
   - Gunakan skill resmi Remotion (`remotion-best-practices/SKILL.md` yang sudah terpasang di `.agents/skills/`).
   - Saat memanggil Gemini 4 Neon via API (`google-genai`), selalu taruh konten statis (`SKILL.md`, rules, `keys.json` schema) di bagian PALING ATAS prompt agar kena *implicit cache* (\$0.15/1M vs \$3/1M).
2. **Trik #2 — `keys.json` Sebelum Menulis Kode**:
   - Semua timing beat, nomor frame (60 fps / 30 fps), `contact` frame, `stagger`, dan nama kurva easing wajib ditulis di `keys.json` terlebih dahulu.
   - **Hukum Keras:** Komponen React/GSAP membaca nilai dari `keys.json`, **dilarang hardcode angka frame di komponen**. Jika beat telat 4 frame, cukup ubah 1 angka di `keys.json`.
3. **Trik #3 — Teks & Warna di Zod Schema (`zod` + `@remotion/zod-types`)**:
   - Simpan judul, subjudul, dan warna aksen di `sceneSchema` (`z.string()`, `zColor()`).
   - Mengubah copywriting atau warna brand cukup lewat `--props='...'` tanpa mengedit kode dan tanpa risiko merusak timing.
4. **Trik #4 — Ambil Ritme dari Video Referensi (Bukan Desainnya)**:
   - Jika ada klip referensi, kirim ke Gemini 4 Neon (`thinking_level: "high"`) dengan sampling `fps: 10` (`processing: {"type": "static", "fps": 10}`) untuk mengekstrak `keys.json`.
   - Pisahkan selalu daftar **TAKE** (timing, pacing, easing, tata letak) vs **LEAVE** (bentuk, logo, teks, warna milik referensi).

---

## 2. `@render` — Deterministik 100% di Setiap Frame (Trik #5–#7)

5. **Trik #5 — Semua Gerak dari Nomor Frame**:
   - Dilarang memakai CSS animations, CSS `transition`, `setTimeout`, atau `setInterval`. Semua properti gerak dihitung langsung dari `useCurrentFrame()` (Remotion) atau `tl.time()` (HyperFrames/GSAP).
6. **Trik #6 — Seeded Random, Dilarang `Math.random()`**:
   - Remotion merender banyak frame secara paralel di tab terpisah — `Math.random()` membuat partikel melompat acak di tiap frame. Wajib gunakan `random('seed-i')` (Remotion) atau PRNG ber-seed (`mulberry32`).
7. **Trik #7 — 3D di Dalam Komposisi (`@remotion/three`)**:
   - Gunakan `<ThreeCanvas>` dan animasikan objek/kamera 3D murni lewat `useCurrentFrame()`, **JANGAN pakai `useFrame()` dari React Three Fiber** karena menyebabkan flicker saat render paralel.
   - **Jangan fade from black di Frame 0**: Frame 0 adalah thumbnail di feed; mulai langsung pada visual utama!

---

## 3. `@easing` & `@squash` — Gerak Terasa Buatan Tangan (Trik #8–#9)

8. **Trik #8 — Satu Kurva per Keyframe**:
   - Satu easing untuk seluruh klip membuat animasi terasa robotik. Pilih kurva sesuai fisika tiap keyframe di `keys.json`:
     - `in` (`Easing.in(Easing.cubic)`) → jatuh / akselerasi
     - `out` (`Easing.bezier(0.16, 1, 0.3, 1)`) → mendarat / settling halus
     - `inOut` (`Easing.bezier(0.65, 0, 0.35, 1)`) → gerak kamera / menggambar garis
     - `back` (`Easing.out(Easing.back(1.4))`) → pop dengan overshoot kecil yang disengaja
9. **Trik #9 — Squash & Stretch Menjaga Volume Saat Kontak**:
   - Gunakan `t = frame - keys.beats.<id>.contact`, lalu `s = t < 0 ? 0 : 0.32 * Math.exp(-t / 6) * Math.cos(t / 2.2)`.
   - Terapkan `scale(${1 + s}, ${1 / (1 + s)})` dengan `transformOrigin: "50% 100%"` agar volume tetap konstan dan otomatis ikut bergeser jika `contact` di `keys.json` diubah.

---

## 4. `@watch` & `@timing` — Self-Review dengan FPS Nyata (Trik #10–#14)

10. **Trik #10 — Stills Dulu, Lalu Contact Sheet**:
    - Render stills di frame kunci (`npx remotion still Main out/f24.png --frame=24`) sebelum full render.
    - Setelah render penuh, buat 1 lembar grid 1 frame/detik via FFmpeg:
      `ffmpeg -i out/scene.mp4 -vf "select='not(mod(n\,60))',scale=360:-1,tile=5x3" -frames:v 1 out/sheet.png`
    - Bereskan bug layout (teks terpotong, overlap, frame kosong) di contact sheet sebelum membuang token review video.
11. **Trik #11 — Tonton Render pada 10 FPS, BUKAN Default 1 FPS**:
    - Default video sampling Gemini API adalah **1 FPS** — pada 1 FPS, overshoot spring, jitter ease-out, dan kilatan 2 frame hilang di antara sampel sehingga model keliru bilang "smooth".
    - Wajib set `"processing": {"type": "static", "fps": 10}` saat mengirim MP4 untuk review.
12. **Trik #12 — Review Harus Berakhir dengan Verdict (`SHIP` / `FIX`)**:
    - Gunakan `tools/neon-render-loop/review_prompt.md`. Setiap beat dinilai: `MM:SS`, `beat id`, `frames early/late`, kesesuaian `easing`, `verdict (ok/fix)`, dan diakhiri tepat satu kata keputusan: `SHIP` atau `FIX <beat ids>`.
13. **Trik #13 — Hemat Token: Low Res untuk Timing, Default Res untuk Polish**:
    - **Ronde 1–2 (cek gerak & timing):** `fps: 10`, `media_resolution: "low"` (66 token/frame → klip 15 dtk hanya ~9.900 token / ~\$0.03).
    - **Ronde Final (cek visual & ketajaman):** `fps: 10`, `media_resolution: "default"` (258 token/frame).
14. **Trik #14 — Retime di `keys.json`, Cek Ulang Beat Bermasalah Saja di 20 FPS**:
    - Ubah angkanya di `keys.json`, potong hanya beat itu dengan FFmpeg (`ffmpeg -ss 0.4 -to 1.5 -i out/scene.mp4 -c:v libx264 -an out/b2.mp4`), lalu tonton potongan tersebut pada `fps: 20` (presisi 2× lipat dengan seperlima token!).

---

## 5. `@rerender` — Batasi 3 Ronde & Paket Deliverable (Trik #15)

15. **Trik #15 — Cap Maksimal 3 Ronde + Output Lengkap**:
    - Ronde 1 (`@director` menulis kode awal): `thinking_level: "high"`.
    - Ronde perbaikan (patch `keys.json` dulu; sentuh kode hanya jika `keys.json` tidak cukup): `thinking_level: "medium"`.
    - **Maksimal 3 ronde.** Jika setelah ronde 3 masih `FIX`, berhenti dan serahkan catatan `review.md` ke manusia agar tidak terjebak loop tanpa akhir.
    - Paket ekspor akhir: `scene.mp4` (1080p 60fps), `loop.webm` (VP8 untuk web embed), `keys.json` (timing final), dan `review.md` (log semua ronde).

## Tabel Diagnosa Cepat (Saat Klip Terasa Aneh)

| Gejala | Tahap yang Salah | Perbaikan |
|---|---|---|
| Judul muncul sebelum musik jatuh | `@director` | Kunci timing per frame di `keys.json` (#2) |
| Mulus di preview, patah-patah di MP4 | `@render` | Hapus CSS transition/timer, pakai `useCurrentFrame()` (#5) |
| Partikel lompat-lompat antar frame | `@render` | Ganti `Math.random()` ke `random(seed)` (#6) |
| Scene 3D flicker saat render | `@render` | Ganti `useFrame()` R3F ke `useCurrentFrame()` (#7) |
| Gerak terasa kaku / robotik | `@easing` | Beri kurva berbeda tiap keyframe (`in`/`out`/`back`) (#8) |
| Objek mendarat keras seperti batu bata | `@squash` | Tambah volume-preserving squash di frame `contact` (#9) |
| Review bilang "bagus!" padahal pantulan meleset | `@watch` | Naikkan sampling dari default 1 fps → `10 fps` (#11) |
| Sudah ronde ke-9 masih terus dipoles | `@rerender` | Pasang batas keras 3 ronde (#15) |
