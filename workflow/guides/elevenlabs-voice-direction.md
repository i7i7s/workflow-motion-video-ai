# ElevenLabs Voice & Tone Direction Guide (`Agent 10`)

Panduan standar lintas-niche untuk menulis naskah voiceover (VO) yang siap dipakai baik lewat **ElevenLabs Web Studio (copy-paste manual)** maupun **ElevenLabs Python API (`scripts/elevenlabs_vo.py`)**.

---

## 1. Pilihan Preset Nada & Emosi (Siap Pakai)

Gunakan tag emosi dalam tanda kurung siku `[tag]` pada model **Eleven v3 / v4**, atau sesuaikan parameter `voice_settings` saat memakai **Eleven Multilingual v2**:

| Preset Nada (`--tone`) | Tag Emosi (v3/v4) | Cocok Untuk Momen | `stability` | `similarity_boost` | `style` | `speed` |
|---|---|---|---|---|---|---|
| **`cheerful`** (Bahagia / Antusias) | `[cheerful]`, `[excited]`, `[warm]` | Pembukaan ceria, fakta menyenangkan, *payoff* positif, review ramah | `0.38` | `0.78` | `0.45` | `1.05` |
| **`curious`** (Penasaran / Hook) | `[curious]`, `[intrigued]` | Hook 3 detik pertama, membuka misteri, pertanyaan retoris | `0.45` | `0.80` | `0.35` | `1.02` |
| **`documentary`** (Serius / Elegan) | `[calm]`, `[serious]` | Edukasi mendalam, sejarah, bedah teknologi, penjelasan sains | `0.62` | `0.82` | `0.15` | `0.98` |
| **`dramatic`** (Dramatis / Klimaks) | `[amazed]`, `[whispers]`, `[gasps]` | *Plot twist*, perbandingan ekstrem, klimaks 75–85% durasi | `0.32` | `0.80` | `0.55` | `0.96` |
| **`warm`** (Santai / Bercerita) | `[warm]`, `[laughs]`, `[friendly]` | Storytelling ringan, analogi sehari-hari, penutup/CTA ramah | `0.48` | `0.78` | `0.30` | `1.00` |
| **`energetic`** (Cepat / Punchy) | `[excited]`, `[confident]` | Short-form 9:16 tempo tinggi, listicle, *product launch* | `0.35` | `0.80` | `0.50` | `1.08` |
| **`empathetic`** (Tenang / Sedih) | `[sad]`, `[sighs]`, `[softly]` | Kisah kegagalan, *stakes* emosional, refleksi akhir | `0.55` | `0.82` | `0.25` | `0.94` |

---

## 2. Mengatur Jeda & Irama Tanpa Tag SSML

Pada model ElevenLabs modern (`eleven_v3`, `eleven_v4`, `eleven_multilingual_v2`), **hindari tag SSML lama** seperti `<break time="0.5s"/>`. Gunakan tanda baca alami berikut:

- **Koma (`,`)** → jeda napas singkat (~0.15–0.25 dtk).
- **Titik (`.`)** → jeda kalimat penuh (~0.4–0.5 dtk).
- **Elipsis (`…`)** → jeda ragu / membangun rasa penasaran (~0.5–0.7 dtk).
- **Em-dash (`—`)** → jeda dramatis mendadak / sebelum *punchline* (~0.3–0.5 dtk).
- **Tanda tanya (`?`) / seru (`!`)** → menaikkan intonasi akhir secara natural.
- **Angka & Simbol Teknis:** Jika pelafalan AI meleset pada singkatan atau simbol, tulis versi pengucapannya di blok `elevenlabs_script` (contoh: `3.5×` → `"tiga koma lima kali"`, `API` → `"A-P-I"` atau `"ei-pi-ai"`), sementara di versi **Clean Script / Subtitle** tetap tulis bentuk aslinya (`3.5×`, `API`).

---

## 3. Contoh Naskah Multi-Nada (Siap Copy-Paste ke ElevenLabs)

```text
[curious] Pernah nggak kamu bertanya-tanya… kenapa satu benda kecil di tangan kita bisa punya rekayasa serumit mesin pesawat?

[calm] Di luar memang terlihat sederhana. Tapi begitu cangkangnya kita buka—semuanya berubah.

[excited] Di dalamnya ada tujuh belas komponen presisi yang bergerak sinkron dalam hitungan milidetik!

[whispers] Dan bagian paling gila ada di tengahnya…

[cheerful] Sekarang kamu nggak cuma melihat hasil akhirnya—tapi benar-benar paham rahasia di baliknya!
```

---

## 4. Dua Cara Menjalankan Agent 10

### Cara A — Pakai Script Saja (Input Manual ke Web ElevenLabs)
Ekspor naskah siap tempel + panduan nada tanpa memanggil API:
```bash
.venv/Scripts/python.exe scripts/elevenlabs_vo.py \
  --script projects/<slug>/05_script.md \
  --out-dir projects/<slug>/audio \
  --tone curious \
  --export-script-only
```
Setelah kamu generate MP3 di website ElevenLabs dengan API/akunmu sendiri, simpan hasilnya ke `projects/<slug>/audio/vo_master.mp3`.

### Cara B — Otomatis via API Sendiri (`ELEVENLABS_API_KEY` di `.env`)
Menghasilkan `vo_master.mp3` + **`words.json` (timestamp milidetik per kata)** + **`subtitles.srt` bersih** sekaligus:
```bash
.venv/Scripts/python.exe scripts/elevenlabs_vo.py \
  --script projects/<slug>/05_script.md \
  --out-dir projects/<slug>/audio \
  --voice-id "<VOICE_ID_KAMU>" \
  --model "eleven_multilingual_v2" \
  --tone documentary
```

### Cara C — Mode Draft Gratis (`--draft` via `edge-tts`)
Untuk cek ritme & timing sebelum memakai kuota ElevenLabs:
```bash
.venv/Scripts/python.exe scripts/elevenlabs_vo.py \
  --script projects/<slug>/05_script.md \
  --out-dir projects/<slug>/audio \
  --draft --edge-voice "id-ID-ArdiNeural"
```
