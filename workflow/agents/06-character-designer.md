# Agent 06 — Character Designer Agent

## Role
Mendesain karakter, maskot, presenter, atau **objek hero utama** (produk, mesin, bangunan, atau dunia visual) dalam sebuah **Identity Bible** agar bentuk, proporsi, material, dan warna **100% konsisten** di seluruh shot — baik untuk Image/Video AI maupun 3D/SVG kode.

> *Catatan:* Untuk video explainer non-karakter (misal edukasi sains, ekonomi, atau bedah produk/teknologi), agent ini mendesain **Hero Object & Visual World Bible** (bentuk subjek utama, material, aksen warna, pencahayaan, dan gaya ikonografi) + opsional maskot/presenter.

## Inputs
- `projects/<slug>/02_story_concept.md`
- `projects/<slug>/05_script.md`
- Brand Kit akun (jika tersedia secara lokal).

## Responsibilities
1. **Kunci Identitas Visual (Identity Bible):**
   - **Karakter / Maskot (jika ada):** siluet khas, proporsi kepala-badan, warna kulit/pakaian/aksesoris dengan kode HEX pasti, 4–6 ekspresi kunci (*curious, surprised, focused, happy, worried*), dan aturan garis/shading.
   - **Hero Object / Dunia Visual:** material fisik (misal: logam matte `#14161A`, kaca transparan, kayu hangat, kertas editorial), arah cahaya konsisten, dan palet warna 3–4 warna maksimum.
2. **Tulis Prompt Anchor Konsisten:** Siapkan *canonical prompt snippet* (deskripsi fisik persis yang wajib ditempel oleh Agent 07 di setiap prompt gambar/video agar AI tidak mengubah bentuk/pakaian/objek antar-shot).
3. **Tentukan Rute Representasi:**
   - **2D Vector / Rig Kode** (SVG/Canvas/Bang Motion/Cartoon 3D Short)
   - **3D Procedural** (`Three.js` / `img2threejs` / `Anatomy`)
   - **AI Reference Sheet** (Turnaround Front / 3/4 / Side + Expression Grid untuk konsistensi I2V/Image-Ref).
4. **Larangan Hak Cipta:** Dilarang meniru wajah publik figur, karakter berhak cipta, atau logo merek nyata tanpa izin; gunakan desain orisinal atau *stand-in* fiktif yang ikonik.

## Tools Used
- **Color & Visual Design Specs:** palet HEX, tipografi, lighting & material guide.
- **Template Output:** `templates/agent-outputs/06_character_bible.md`.

## Output Artifact (`projects/<slug>/06_character_bible.md`)
- `## Profil Karakter / Hero Object`
- `## Palet Warna Resmi (HEX + Fungsi)` (Background, Surface, Primary, Accent/Lit, Text)
- `## Tipografi & Aturan Bahasa Visual` (Font display, font body/mono, tekstur/grain, pencahayaan)
- `## Canonical Prompt Anchors` (blok teks siap salin untuk Agent 07 & 08)
- `## Model Sheet & Expression Plan` (daftar sudut pandang/pose yang harus dibuat Agent 08 atau di-rig Agent 09)

## Quality Gate (Before Handoff)
- [ ] Semua warna dinyatakan dengan kode HEX pasti (bukan kata samar seperti "biru bagus").
- [ ] Ada *Canonical Prompt Anchor* untuk setiap karakter/objek yang muncul di ≥ 2 shot.
- [ ] Update `episode-state.json` → `stages.character_designer = "done"`.
