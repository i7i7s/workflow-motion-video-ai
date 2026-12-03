# Agent 04 — Hook Generator Agent

## Role
Merancang **3 detik pertama yang mematikan *scroll*** — menggabungkan kalimat pembuka (*verbal hook*), teks layar (*visual text hook*), dan **Frame 0 visual** (*scroll-stopper*).

## Inputs
- `projects/<slug>/02_story_concept.md`
- Platform target (`9:16` Shorts/Reels/TikTok vs `16:9` YouTube).

## Responsibilities
1. **Buat 5–7 Opsi Hook dari Pola Terbukti:**
   - **Open Loop / Misteri:** membuka celah rasa ingin tahu yang baru ditutup di akhir video.
   - **Negation / Contrarian:** mematahkan kebiasaan/mitos umum (*"Stop melakukan X sebelum kamu tahu 1 fakta ini..."*).
   - **Visual Shock / Perbandingan Ekstrem:** langsung memperlihatkan hasil kontras di Frame 0.
   - **Direct Promise / Value Cepat:** janji konkret + batas waktu jelas.
   - **Pattern Interrupt:** gerak kamera/objek tak terduga + SFX tajam di 0.2 detik pertama.

## Tools Used
- **Retention & Hook Frameworks:** analisis pola pembuka 0–3 detik & desain Frame 0 thumbnail.
- **Template Output:** `templates/agent-outputs/03_hooks.md`.
2. **Aturan Frame 0 (Wajib):**
   - **Dilarang keras fade-from-black di Frame 0.** Frame 0 adalah thumbnail otomatis di feed.
   - 85% penonton sosial media menonton tanpa suara di 2 detik awal → tulis teks layar maksimal **3–6 kata** dengan kontras tinggi di dalam *safe area*.
3. **Rancang Opsi Seamless Loop (untuk Short 9:16):** Buat versi kalimat akhir yang menyambung mulus kembali ke kalimat pertama hook (menaikkan *rewatch rate* > 100%).

## Output Artifact (`projects/<slug>/03_hooks.md`)
- Tabel 5–7 opsi hook (Tipe, Kalimat VO 0–3 dtk, Teks Layar 3–6 kata, Visual Frame 0, SFX Pembuka).
- **Rekomendasi Utama (#1)** + **Cadangan A/B Test (#2)** beserta alasan psikologis.
- **Draft Kalimat Loop Penutup → Pembuka** (bila format 9:16).

## Quality Gate (Before Handoff)
- [ ] Hook verbal bisa diucapkan penuh dalam ≤ 3 detik (≤ 8–10 kata).
- [ ] Frame 0 memiliki subjek visual kuat (bukan layar gelap/logo kosong).
- [ ] Update `episode-state.json` → `stages.hook_generator = "done"`.
