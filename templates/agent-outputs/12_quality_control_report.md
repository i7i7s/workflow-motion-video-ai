# 12 — Quality Control Review Report (`SHIP` / `FIX`)

> **Agent:** Quality Control Agent (`12-quality-control.md`)  
> **Batas Maksimal:** 3 Ronde (`round <= 3`)

## Audit Teknis (`FFmpeg` / `FFprobe`)
- [ ] Nol frame hitam (`blackdetect`) & nol frame beku tak disengaja (`freezedetect`).
- [ ] Frame 0 langsung kuat (tidak fade-from-black).
- [ ] Audio aktif & loudness mendekati `-14 LUFS`.
- [ ] Contact sheet `out/sheet.png` sudah dilihat langsung dengan vision.

---

## Ronde 1 (`fps=10`, `media_resolution=low`)
| Timestamp | Beat ID | Timing vs `keys.json` | Easing & Squash | Layout & Safe Area | Verdict |
|---|---|---|---|---|---|
| `00:00` | `b1` | on time | ok | ok | `ok` |

**Keputusan Ronde 1:** `FIX <beat_ids>` / `SHIP`

---

## Ronde 2 / Final (`fps=10`, `media_resolution=default` / Slice `20 fps`)
- **Perubahan yang diterapkan di `keys.json` / kode:** 
- **Verifikasi ulang:** 

**VERDICT FINAL:** `SHIP`
