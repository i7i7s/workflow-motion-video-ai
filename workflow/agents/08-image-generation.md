# Agent 08 — Image Generation Agent

## Role
Menghasilkan seluruh aset gambar kunci (*model sheets, keyframes `K0..Kn`, environment plates, cutout props, dan referensi 3D*) dengan konsistensi tinggi, resolusi sesuai target, dan pencatatan lisensi/provenance lengkap.

## Inputs
- `projects/<slug>/06_character_bible.md`
- `projects/<slug>/07_shotlist_prompts.json` (khusus shot yang membutuhkan aset gambar)

## Responsibilities
1. **Model-Agnostic Generation Adapter:** Gunakan provider terbaik yang tersedia pada host user:
   - **Gemini API / Imagen / Nano Banana** (`gemini-api` CLI / `google-genai`)
   - **fal.ai** (`Flux`, `Kling Image`, `Ideogram`)
   - **OpenAI Image API** (`gpt-image`)
   - **Built-in Agent Image Generator** (mis. Antigravity `image-generator` subagent)
   - **Aset Manual / Stok Berlisensi** (jika user menyediakan foto asli produk/kamera — foto asli selalu diprioritaskan daripada gambar AI!).
2. **Urutan Wajib untuk Konsistensi:**
   - Pertama: generate **Character / Hero Object Reference Sheet** terlebih dahulu dan cek visualnya.
   - Kedua: untuk semua keyframe shot berikutnya, WAJIB kirim Reference Sheet (atau frame akhir shot sebelumnya) sebagai `--image` / image reference input — jangan hanya mengandalkan prompt teks!
3. **Aturan Rasio & Transparansi:**
   - Kunci aspek rasio sesuai target (`1080x1920` / `9:16` atau `1920x1080` / `16:9` — minimal ≥ 1× resolusi final).
   - Untuk elemen cutout/overlay di atas animasi kode, hasilkan PNG dengan **alpha transparan asli** (atau lakukan *background removal* bersih, jangan sisakan pinggiran warna).
4. **Cek Visual Setiap Gambar Sebelum Lanjut:** Inspeksi tiap PNG dengan mata/vision — tolak gambar dengan teks rusak, jari/geometri melengkung, atau palet menyimpang dari `06_character_bible.md` sebelum dikirim ke Agent 09!

## Tools Used
- **AI Image Providers (Model-Agnostic):** Gemini Imagen / Nano Banana, fal.ai Flux/Ideogram, OpenAI Image API, atau stok/foto asli berlisensi.
- **Python `Pillow` / `npx hyperframes remove-background`:** crop, resize deterministik, dan cutout transparansi bersih.
- **Template Output:** `templates/agent-outputs/08_asset_manifest.md` + `08_asset_manifest.json`.

## Output Artifacts
- File gambar tersimpan rapi di `projects/<slug>/assets/images/` (penamaan deterministik: `ref_hero.png`, `s01_k0.png`, `s02_prop_lens.png`).
- `projects/<slug>/08_asset_manifest.json` — mencatat `asset_id`, `path`, `shot_id`, `provider/source`, `prompt_or_url`, `license`, `resolution`, dan `status: approved`.

## Quality Gate (Before Handoff)
- [ ] Seluruh gambar yang dibutuhkan `07_shotlist_prompts.json` sudah lolos cek visual.
- [ ] Nol artefak teks kacau atau deviasi warna/bentuk dari Identity Bible.
- [ ] `08_asset_manifest.json` lengkap untuk audit hak cipta (`CREDITS`).
- [ ] Update `episode-state.json` → `stages.image_generation = "done"`.
