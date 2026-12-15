---
description: Onboarding studio video untuk Claude Opus 5.5 — baca konteks project & episode yang sudah selesai, audit 12/13 agent workflow, cari skill tambahan via find-skills, lalu ajukan ide/konsep baru untuk episode berikutnya, series baru, atau karakter baru.
---

Jalankan urutan onboarding berikut secara menyeluruh sebelum menulis kode produksi apa pun:

1. **Pahami Project, Episode yang Sudah Selesai, & 10 Skill Khusus Claude:**
   - Baca `CLAUDE.md`, `AGENTS.md`, `workflow/WORKFLOW.md`, dan `config/themes/optical-lab-fusion.json`.
   - Pindai folder `projects/` dan folder channel lokal (gitignored) di workspace untuk membaca panduan brand lokal (`BRAND_*.md`) serta seluruh episode yang sudah selesai agar ide berikutnya segar dan tidak mengulang topik lama.
   - Verifikasi 10 skill Claude di `.claude/skills/` (`claude-video-director`, `lemo-opuscar-templates`, `opus55-video-prompts`, `claude-animation-base`, `remotion-best-practices`, `hyperframes-ffmpeg-pipeline`, `img2threejs`, `storytelling-craft`, `cinematography-transitions`, `find-skills`) beserta engine lokal (`Remotion`, `HyperFrames`, `FFmpeg NVENC`, `Three.js`, `p5.brush`).

2. **Audit Kritis 12/13 Agent Workflow (`workflow/agents/01..13-*.md`):**
   - Baca seluruh file di `workflow/agents/` dan bandingkan dengan realitas produksi episode sebelumnya serta kebutuhan Claude Opus 5.5.
   - Identifikasi semua celah, kejanggalan, kontradiksi antar aturan (path `projects/` vs folder channel lokal, urutan nomor file vs urutan eksekusi, alur `vo_master.mp3` manual ke `words.json`, stage yang mubazir/tumpang tindih, kontradiksi FPS/safe-area, serta QC Gemini-only vs Claude native vision).
   - Berikan ringkasan audit per kategori (Kritis / Penting / Optimasi) lengkap dengan usulan perbaikan konkret.

3. **Cari Skill Tambahan yang Berguna Memakai `find-skills`:**
   - Gunakan skill `.claude/skills/find-skills/SKILL.md` (`npx skills find ...`) untuk mencari skill tambahan yang benar-benar relevan bagi studio video ini (mis. `ffmpeg`, `hyperframes`, `threejs`, `gsap`, `shader`, `audio`, `subtitles`, `motion`).
   - Filter ketat berdasarkan install count (`1K+` diprioritaskan), reputasi pembuat resmi, dan kecocokan nyata (hindari duplikat atau bloat!).
   - Tampilkan rekomendasi top 3–5 skill terbaik lengkap dengan alasan, jumlah install, dan perintah instalasinya — **tunggu konfirmasi user sebelum menginstal**.

4. **Ajukan Ide/Konsep Baru & Tanyakan Arah Berikutnya ke User:**
   Berikan **3–5 usulan ide/konsep video baru yang segar** (masing-masing lengkap dengan hook singkat, acuan template dari 99 gaya **Lemo-Opuscar**, dan engine rekomendasi), lalu **berhenti dan tanyakan** mau mulai dari mana:
   - **Opsi 1:** Perbaiki & rapikan dulu celah pada 12/13 agent workflow (dan/atau install skill tambahan yang disetujui).
   - **Opsi 2:** Lanjut produksi **Episode Berikutnya** pada channel aktif dari salah satu ide baru yang diajukan (atau topik pilihan user).
   - **Opsi 3:** Buat **Series / Konsep Konten Baru** (niche/format baru + template baru dari 99 gaya Lemo-Opuscar).
   - **Opsi 4:** Buat **Karakter / Maskot Baru** memakai `claude-animation-base` (`p5.js` + `p5.brush`).
   - **Opsi 5:** Arah atau ide lain dari user.

Tunggu jawaban user sebelum mulai mengedit file atau membangun scene.
