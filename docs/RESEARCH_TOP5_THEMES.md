# Phase 2 — Riset TOP 5 Tema Visual untuk Your Brand (Belum Dikunci — Menunggu Pilihan User)

> **Status Pemilihan:** `PENDING_USER_CHOICE` (`config/themes/top5-themes.json` diset `activeTheme: null`).
> Tidak ada satu pun tema yang diterapkan secara sepihak sebelum kamu memilih. Semua 5 tema disiapkan dalam struktur template JSON modular (`config/themes/top5-themes.json`) sehingga begitu kamu pilih (1 tema utama atau kombinasi hybrid), seluruh pipeline video & dashboard langsung mewarisi token warna, tipografi, dan gaya geraknya.

---

## Ringkasan Visual Preview Cards (Format 9:16)
Setiap tema dilengkapi kartu pratinjau visual nyata (`docs/theme-previews/`):
1. [Theme 1 — Dark Optical Studio Teardown](theme-previews/theme-1-dark-teardown.svg)
2. [Theme 2 — Swiss Technical Cutaway & Blueprint](theme-previews/theme-2-swiss-blueprint.svg)
3. [Theme 3 — Color-Coded Kinetic Mechanism](theme-previews/theme-3-color-mechanism.svg)
4. [Theme 4 — Editorial Documentary & Mixed-Media Collage](theme-previews/theme-4-editorial-collage.svg)
5. [Theme 5 — Viewfinder Tactile HUD & Macro Craft](theme-previews/theme-5-viewfinder-hud.svg)

---

## Tema 1: Dark Optical Studio Teardown (*Apple × Branch Education*)

![Preview Theme 1](theme-previews/theme-1-dark-teardown.svg)

1. **Nama Tema:** Dark Optical Studio Teardown
2. **Referensi Visual Nyata:**
   - **Apple Product Reveal & Internal Hardware Films** — https://www.youtube.com/@Apple (pencahayaan studio obsidian, rotasi halus pada logam & kaca, desain suara presisi).
   - **Branch Education** (Teddy Tablante) — https://www.youtube.com/@BranchEducation (bedah 3D *exploded view* sensor kamera CMOS, lensa, microchip, dan fisika optik).
   - **Lemo-Opuscar Gallery** (`teardown` & `glass-product`) — https://lemomo-ai.github.io/lemo-opuscar/
3. **Karakteristik Desain:** Latar belakang obsidian/grafit gelap bergradien halus, pencahayaan rim-light hangat & dingin yang menyapu permukaan logam/kaca PBR, garis penunjuk (*leader lines*) tipis terikat ke koordinat 3D objek, ruang negatif lega.
4. **Color Palette:**
   - Background: `#0B0D12` | Surface: `#151923`
   - Primary Text: `#F8FAFC` | Muted: `#94A3B8`
   - Primary Accent: `#FF6B1A` (Your Brand Orange) | Optical Ray Accent: `#38BDF8` (Cyan)
5. **Typography:** Display `Space Grotesk / Inter Tight Bold` · Body `Inter` · Telemetry/Spec `JetBrains Mono`.
6. **Gaya Motion Graphics:** *Exploded assembly* bertingkat berbasis fisika pegas (*spring overshoot*), interaksi mekanis nyata (aperture mengembang/menyempit sambil mengubah lebar berkas cahaya), gerak kamera orbital kontinu dengan perubahan FOV halus.
7. **Transisi & Animasi:** Match-cut menembus elemen kaca (*Z-depth push-through*), transisi bilah iris mekanis, dan *magnetic snap reassembly* dengan micro-recoil.
8. **Contoh Penerapan Konten Edukasi Kamera:** Bedah isi **Sony FE 70–200mm f/2.8 GM OSS II** — lens hood berputar lepas, bodi magnesium membelah, 17 elemen kaca meluncur berurutan sesuai bobotnya, 4 motor XD linear menggerakkan grup fokus, dan sinar cahaya membelok tepat ke sensor full-frame.
9. **Kelebihan & Kekurangan:**
   - ✅ **Kelebihan:** Terlihat paling premium/mahal di layar OLED HP; sangat menyatu dengan logo oranye Your Brand; membuat mekanisme tersembunyi di dalam lensa/kamera bisa dilihat langsung.
   - ⚠️ **Kekurangan:** Pembuatan aset 3D membutuhkan waktu lebih tinggi daripada 2D; pencahayaan/shader kaca harus teliti agar tidak terlihat gelap atau datar.
10. **Tools & Teknologi Cocok:** Remotion + Three.js (`@remotion/three`), Blender 5.3, FFmpeg NVENC, Lemo-Opuscar (`teardown`).

---

## Tema 2: Swiss Technical Cutaway & Blueprint (*Teenage Engineering × Animagraffs*)

![Preview Theme 2](theme-previews/theme-2-swiss-blueprint.svg)

1. **Nama Tema:** Swiss Technical Cutaway & Blueprint
2. **Referensi Visual Nyata:**
   - **Animagraffs** (Josh Parmenter) — https://animagraffs.com/ (infografis teknik penampang & exploded diagram presisi tinggi).
   - **Teenage Engineering** — https://teenage.engineering/ (bahasa desain industri Swedia: permukaan matte terang, garis dimensi, aksen oranye menyala, tipografi rasional).
   - **Lemo-Opuscar Gallery** (`hardcore-info` & `blueprint`) — https://lemomo-ai.github.io/lemo-opuscar/
3. **Karakteristik Desain:** Kanvas kertas hangat terang (`#F6F4EE`), ilustrasi garis teknik 3 ketebalan (tebal kontur, sedang struktur, tipis arsiran 45°), satu warna aksen oranye khusus untuk jalur cahaya/fokus utama, grid Swiss ketat.
4. **Color Palette:**
   - Background: `#F6F4EE` | Surface: `#EAE6DC`
   - Primary Text: `#14161A` | Muted: `#5C626E`
   - Primary Accent: `#FF5514` | Technical Ink Secondary: `#1E3A8A`
5. **Typography:** Display `Neue Haas Grotesk / Inter Bold` · Body `IBM Plex Sans` · Spec/Dimension `IBM Plex Mono`.
6. **Gaya Motion Graphics:** *Stroke draw-on* garis teknik secara deterministik, garis dimensi muncul dengan *spring-snap*, animasi diagram optik 2D/isometrik super bersih.
7. **Transisi & Animasi:** Geseran lembaran blueprint (*paper pan*), potongan melintang ortografis (*cross-section wipe*), dan grid-snap antar-spesifikasi.
8. **Contoh Penerapan Konten Edukasi Kamera:** *"Kenapa Lensa 50mm f/1.2 Harganya 10× Lipat dari 50mm f/1.8?"* — perbandingan penampang penampang kaca di atas kertas terang dengan jalur sinar oranye & grafik lingkaran proyeksi cahaya.
9. **Kelebihan & Kekurangan:**
   - ✅ **Kelebihan:** Keterbacaan terbaik di layar HP luar ruangan; langsung mencolok (*pattern interrupt*) di feed TikTok/Reels yang mayoritas gelap; sangat cepat dijadikan template episodik.
   - ⚠️ **Kekurangan:** Kurang sinematik untuk pamer kemewahan material fisik jika tidak dipadukan dengan shading 3D halus; butuh disiplin grid ketat.
10. **Tools & Teknologi Cocok:** Remotion (SVG + Three.js Toon/Edge), HyperFrames, GSAP, ManimGX, Lemo-Opuscar (`hardcore-info`).

---

## Tema 3: Color-Coded Kinetic Mechanism (*Cleo Abram × Veritasium Modular 3D*)

![Preview Theme 3](theme-previews/theme-3-color-mechanism.svg)

1. **Nama Tema:** Color-Coded Kinetic Mechanism
2. **Referensi Visual Nyata:**
   - **Cleo Abram** — https://www.youtube.com/@CleoAbram (penjelasan sains & teknologi pendek berenergi tinggi, pacing ketat, visual ramah audiens umum).
   - **Veritasium** — https://www.youtube.com/@veritasium (analogi fisika visual yang membedah konsep sulit jadi intuisi instan).
   - **Lemo-Opuscar Gallery** (`precise-mechanism`) — https://lemomo-ai.github.io/lemo-opuscar/
3. **Karakteristik Desain:** Latar matte netral terang (`#F3F0EA`) dengan sistem **kode warna fungsional** — tiap peran subsistem punya warna konsisten (Kuning = Cahaya/Energi, Hijau Sage = Optik/Transmisi, Ungu = Motor/Kontrol, Oranye = Aksi Utama).
4. **Color Palette:**
   - Background: `#F3F0EA` | Surface: `#E5E0D6`
   - Primary Text: `#18181B` | Muted: `#64748B`
   - Protagonist Accent: `#F95725` | Light/Energy: `#EAB308` | Optics: `#4D7C5D` | Control: `#6D5ACF`
5. **Typography:** Display `Plus Jakarta Sans ExtraBold` · Body `Plus Jakarta Sans Medium` · Labels `Space Mono`.
6. **Gaya Motion Graphics:** Bentuk 3D/2.5D matte halus (*clay/anodized feel*), transformasi bentuk (*morphing*) untuk menjelaskan hubungan sebab-akibat, kinetik tipografi ramah baca.
7. **Transisi & Animasi:** Zoom-in ke dalam subsistem berwarna, *color-block morphing*, dan kartu label *pop-in* tersinkronisasi ketukan VO.
8. **Contoh Penerapan Konten Edukasi Kamera:** *"Cara Kerja Rolling Shutter vs Global Shutter"* — cahaya kuning memindai sensor hijau baris per baris sehingga baling-baling terlihat bengkok, lalu dibandingkan langsung dengan Global Shutter oranye yang membaca seluruh piksel sekaligus.
9. **Kelebihan & Kekurangan:**
   - ✅ **Kelebihan:** Retensi paling tinggi untuk audiens umum & pemula fotografi; langsung bisa dipakai lintas niche (bisnis, AI, sains, lifestyle) tanpa ubah bahasa visual.
   - ⚠️ **Kekurangan:** Nuansa kurang "hardcore gearhead" dibanding tema gelap; aturan kode warna wajib dijaga konsisten lintas episode.
10. **Tools & Teknologi Cocok:** Remotion + Three.js, HyperFrames + GSAP, Lottie, Lemo-Opuscar (`precise-mechanism`).

---

## Tema 4: Editorial Documentary & Mixed-Media Collage (*Johnny Harris × Vox*)

![Preview Theme 4](theme-previews/theme-4-editorial-collage.svg)

1. **Nama Tema:** Editorial Documentary & Mixed-Media Collage
2. **Referensi Visual Nyata:**
   - **Johnny Harris** — https://www.youtube.com/@johnnyharris (kolase arsip nyata, tekstur kertas/film, kamera 2.5D, garis peta & sorotan stabilo).
   - **Vox Explainers** — https://www.youtube.com/@Vox (jurnalisme visual editorial dengan tipografi serif-sans kuat dan data bercerita).
   - **Bang Motion** (`Jurnalisme Visual`) & **Lemo-Opuscar** (`visual-investigation`) — https://github.com/bangtutorial/bang-motion
3. **Karakteristik Desain:** Perpaduan foto arsip/produk asli yang dipotong (*paper cutout*), tekstur film grain & kertas koran, garis lingkaran/stabilo buatan tangan, ruang kamera 2.5D penuh paralaks.
4. **Color Palette:**
   - Background: `#161412` | Paper Card Surface: `#EFE9DC`
   - Primary Text: `#F7F3EA` | Muted: `#B4AA99`
   - Highlight Accent: `#E85D26` | Warm Gold: `#D4A359`
5. **Typography:** Display `Instrument Serif / Playfair Display` · Body `Inter` · Stamp/Date `Courier Prime / JetBrains Mono`.
6. **Gaya Motion Graphics:** Paralaks 2.5D berlapis, tekstur *stop-motion* halus (12 fps *boil* ringan pada garis tangan), *highlighter reveal* mengikuti narasi, dan foto produk nyata yang masuk secara taktil.
7. **Transisi & Animasi:** *Whip-pan* melintasi meja investigasi/papan bukti, *film-burn flash cut*, dan tempelan dokumen/spec-sheet secara ritmis.
8. **Contoh Penerapan Konten Edukasi Kamera:** *"Kenapa 12 Kamera Hasselblad Ditinggalkan NASA di Bulan?"* — kolase foto Apollo 11, dokumen spesifikasi berat muatan yang distabilo oranye, dan transisi ke perbandingan harga kolektor hari ini.
9. **Kelebihan & Kekurangan:**
   - ✅ **Kelebihan:** Paling kuat untuk *storytelling*, sejarah kamera, drama brand (Kodak, Leica, Sony), dan menggabungkan **gambar referensi yang diunggah user** secara natural; terasa sangat manusiawi & anti-AI-slop.
   - ⚠️ **Kekurangan:** Kurang cocok untuk simulasi optik 3D real-time; butuh kurasi foto/arsip berkualitas.
10. **Tools & Teknologi Cocok:** HyperFrames, Remotion, GSAP, Bang Motion, ElevenLabs (`documentary` / `curious` tone).

---

## Tema 5: Viewfinder Tactile HUD & Macro Craft (*Jordi Koalitic × 3Blue1Brown Ray Optics*)

![Preview Theme 5](theme-previews/theme-5-viewfinder-hud.svg)

1. **Nama Tema:** Viewfinder Tactile HUD & Macro Craft
2. **Referensi Visual Nyata:**
   - **Jordi Koalitic** — https://www.youtube.com/@JordiKoalitic (hook optik makro dalam kamera, perspektif tak terduga, pacing super ketat).
   - **3Blue1Brown** — https://www.youtube.com/@3blue1brown (animasi prosedural berbasis matematika/ray-optics yang jernih dan intuitif).
   - **Sony Alpha / Leica Optical Lab Films** — https://www.youtube.com/@SonyAlphaUniverse
3. **Karakteristik Desain:** Rasio visual terasa seperti mengintip langsung melalui jendela bidik kamera (*optical viewfinder*): kotak AF tracking, garis horizon tipis, bar EXIF hidup (`1/1000 · f/2.8 · ISO 100`), partikel foton bercahaya, dan *rack-focus bokeh* nyata.
4. **Color Palette:**
   - Background: `#0E1014` | Surface: `#181C24`
   - Primary Text: `#F1F5F9` | Muted: `#8B95A5`
   - Shutter/AF Accent: `#FF6B1A` | Photon Ray Cyan: `#22D3EE` | AF Lock Green: `#22C55E`
5. **Typography:** Display `Barlow Condensed Bold` · Body `Inter` · EXIF/Viewfinder `JetBrains Mono / OCR-A`.
6. **Gaya Motion Graphics:** Simulasi sinar foton prosedural (*ray-tracing* dispersi RGB, pembiasan lensa cembung/cekung), *rack-focus* depth-of-field, kotak AF mengunci bagian penting di layar, dan audio ASMR mekanik shutter/ring.
7. **Transisi & Animasi:** Kedipan tirai shutter 2 frame (*intentional shutter blink*), perpindahan fokus bokeh (*rack-focus pull*), dan kunci zoom kotak AF hijau.
8. **Contoh Penerapan Konten Edukasi Kamera:** *"Apa Itu Chromatic Aberration & Kenapa Elemen Kaca ED Bisa Menghilangkannya?"* — sinar putih menabrak kaca biasa lalu terpecah jadi merah-hijau-biru, lalu lewat kaca Super ED menyatu tajam dengan bunyi *klik* AF lock.
9. **Kelebihan & Kekurangan:**
   - ✅ **Kelebihan:** Identitas brand fotografi paling otentik — audiens langsung tahu ini akun kamera dalam 0,5 detik; audio ASMR shutter + visual foton sangat adiktif.
   - ⚠️ **Kekurangan:** Elemen viewfinder harus dibuat minimalis agar tidak bertabrakan dengan UI TikTok/Reels; butuh sedikit adaptasi HUD jika nanti membuat channel di luar niche kamera.
10. **Tools & Teknologi Cocok:** Remotion + Three.js + GLSL Shaders, ManimGX (ray optics), Tone.js / ASMR foley, FFmpeg NVENC.

---

## Perbandingan Cepat & Rekomendasi Strategi Pilihan

| Kriteria | #1 Dark Teardown | #2 Swiss Blueprint | #3 Color Mechanism | #4 Editorial Collage | #5 Viewfinder HUD |
|---|---|---|---|---|---|
| **Kesan Mewah / Pro** | ★★★★★ | ★★★★☆ | ★★★☆☆ | ★★★★☆ | ★★★★★ |
| **Kecepatan Produksi** | ★★★☆☆ | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★☆☆ |
| **Ramah Pemula / Viral** | ★★★★☆ | ★★★★☆ | ★★★★★ | ★★★★★ | ★★★★☆ |
| **Cocok Lintas Niche (General)** | ★★★★☆ | ★★★★★ | ★★★★★ | ★★★★★ | ★★★☆☆ |
| **Harmoni dgn Logo Oranye Your Brand** | ★★★★★ | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★★★ |

> **Cara Memilih:** Kamu bisa memilih **1 tema utama** ATAU kombinasi **Hybrid Feed** (misalnya: **70% Tema #1 Dark Teardown** untuk seri bedah gear + **20% Tema #2 Swiss Blueprint** untuk edukasi cepat + **10% Tema #4 Editorial Collage** untuk sejarah/storytelling). Begitu kamu konfirmasi pilihanmu, kita kunci ke `config/themes/top5-themes.json` dan jadikan template default semua episode berikutnya!
