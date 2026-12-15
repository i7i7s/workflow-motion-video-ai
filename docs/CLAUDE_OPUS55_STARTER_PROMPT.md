# Starter Prompts — Claude Opus 5.5 (Kickoff Ide Baru + Audit 12 Agent + `find-skills`)

> Prompt di bawah mengarahkan **Claude Opus 5.5** untuk:
> 1. Membaca seluruh studio & riwayat episode yang sudah selesai di workspace,
> 2. Mengaudit 12/13 agent workflow,
> 3. Mencari skill tambahan berguna via `find-skills`, dan
> 4. Mengajukan **ide/konsep baru untuk episode berikutnya, series baru, atau karakter baru** lalu menanyakan arahmu!
>
> Kamu bisa copy-paste **Prompt 1** di bawah ke Claude Code (Opus 5.5), atau cukup ketik **`/start-studio`**.

---

## Prompt 1 — Master Kickoff (Baca Project + Audit 12 Agent + Cari Skill `find-skills` + Pitch Ide & Konsep Baru)

```text
Halo Claude! Episode-episode sebelumnya sudah selesai, dan mulai sekarang aku mau pakai Claude Opus 5.5 sebagai alat utama untuk episode berikutnya maupun konsep/series baru. Sebelum menulis kode animasi apa pun, jalankan 4 langkah ini secara berurutan:

### Langkah 1 — Pahami Project, Episode Selesai, Engine, & 10 Skill Khusus Claude
1. Baca `CLAUDE.md`, `AGENTS.md`, `workflow/WORKFLOW.md`, dan `config/themes/optical-lab-fusion.json`.
2. Pindai folder `projects/` dan folder channel lokal yang ada di workspace (termasuk panduan brand `BRAND_*.md` dan episode `ep01`–`ep05` yang sudah selesai) supaya kamu tahu gaya, standar kualitas, dan topik apa saja yang sudah pernah dibahas (jangan mengulang topik lama).
3. Kenali seluruh 10 skill Claude di `.claude/skills/` (`claude-video-director`, `lemo-opuscar-templates`, `opus55-video-prompts`, `claude-animation-base`, `remotion-best-practices`, `hyperframes-ffmpeg-pipeline`, `img2threejs`, `storytelling-craft`, `cinematography-transitions`, `find-skills`) dan ingat bahwa semua engine lokal di `package.json` & `.venv` (Remotion, HyperFrames, Three.js, FFmpeg NVENC, GSAP, p5.brush, ManimGX) bisa kamu pakai penuh.

### Langkah 2 — Audit Kritis 12/13 Agent Workflow (`workflow/agents/01..13-*.md`)
Baca seluruh file `workflow/agents/01..13-*.md` dan `workflow/WORKFLOW.md`, lalu audit secara jujur:
- Mana agent yang mubazir, tumpang tindih, atau terlalu terpecah untuk video 60–90 detik?
- Apakah masih ada celah, kejanggalan, atau kontradiksi aturan (mis. path `projects/` vs folder channel lokal, urutan nomor file vs urutan eksekusi, alur `vo_master.mp3` manual ElevenLabs ke `words.json`, FPS/safe-area, atau QC yang masih mengasumsikan Gemini `watch_loop.py`)?
- Berikan daftar celah prioritas dan usulan perbaikan konkret untuk eksekusi Claude Opus 5.5.

### Langkah 3 — Cari Skill Tambahan yang Berguna Memakai `find-skills`
Gunakan skill `.claude/skills/find-skills/SKILL.md` (`npx skills find ...`) untuk mencari skill berkualitas tinggi di ekosistem `skills.sh` yang benar-benar melengkapi studio video ini (misal terkait `ffmpeg`, `hyperframes`, `threejs`, `glsl`/`shader`, `gsap`, `audio`/`subtitles`, atau `video`).
- Verifikasi ketat install count & reputasi repo, dan hindari duplikat dengan 10 skill yang sudah terpasang.
- Sajikan top 3–5 rekomendasi lengkap dengan alasan, install count, dan perintah instalasinya. JANGAN langsung install sebelum aku setujui.

### Langkah 4 — Pitch Ide/Konsep Baru & Tanyakan Arah Berikutnya
Setelah Langkah 1–3 selesai, rangkum hasilnya secara ringkas dan **ajukan 3–5 usulan ide/konsep baru yang segar** (lengkap dengan hook singkat, rekomendasi gaya template dari 99 gaya **Lemo-Opuscar**, dan engine terbaiknya: Remotion/Three.js, HyperFrames, Opus 5.5 HTML/GLSL, atau `claude-animation-base` p5.brush).

Lalu BERHENTI dan tanyakan kepadaku mau mulai dari mana:
1. Perbaiki & upgrade dulu celah pada 12/13 agent workflow + install skill rekomendasi?
2. Lanjut **Episode Berikutnya** pada channel aktif dari salah satu ide baru yang kamu ajukan (atau topik baruku)?
3. Buat **Series / Konsep Konten Baru** (pilih niche + template baru dari 99 gaya Lemo-Opuscar)?
4. Buat **Karakter / Maskot Baru** memakai `claude-animation-base` (`p5.js` + `p5.brush`)?
5. Atau arahan lain sesuai keputusanku?
```

---

## Prompt 2 — Prompt Khusus Deep Audit 12 Agent + Pencarian Skill (`find-skills`)

Gunakan prompt ini jika kamu ingin Claude fokus membedah 12/13 agent & berburu skill baru dulu sebelum brainstorming episode/konsep baru:

```text
Tolong lakukan Deep Audit terhadap sistem 12/13 agent video studio di repo ini (`workflow/WORKFLOW.md`, `workflow/agents/01..13-*.md`, `AGENTS.md`, `CLAUDE.md`, `config/themes/optical-lab-fusion.json`, dan bandingkan dengan eksekusi nyata episode-episode yang sudah selesai di workspace lokal).

Untuk setiap agent (`01` sampai `13`), evaluasi dalam tabel yang tajam:
1. Status aktual: Wajib / Opsional / Bisa Digabung / Redundan.
2. Celah & kejanggalan yang ditemukan (kontradiksi aturan, langkah yang hilang seperti forced-alignment `vo_master.mp3` -> `words.json`, mismatch path `projects/` vs folder channel lokal, ketergantungan tool yang sudah dihapus atau khusus Gemini API).
3. Usulan desain ulang pipeline versi ramping & paling optimal khusus eksekusi Claude Opus 5.5 (dengan tetap menjaga Lemo-Opuscar sebagai acuan template, Remotion/HyperFrames/Three.js/p5.brush/FFmpeg NVENC sebagai engine utama, dan Human Gate 1 ElevenLabs Web).

Setelah audit selesai, gunakan skill `.claude/skills/find-skills/SKILL.md` (`npx skills find`) untuk mencari skill tambahan yang benar-benar menutup celah yang kamu temukan (fokus ke domain: FFmpeg, HyperFrames, Three.js/WebGL/GLSL, GSAP/SVG motion, audio/subtitle sync, atau visual QA). Verifikasi kualitas tiap kandidat (install count + reputasi repo), lalu rekomendasikan hanya yang layak dipasang di `.claude/skills/`.

Jangan langsung edit file agent atau install skill dulu. Tampilkan laporan audit + rencana perbaikan + rekomendasi skill, lalu ajukan juga 3 ide segar untuk episode berikutnya atau series/karakter baru dan tunggu konfirmasiku.
```
