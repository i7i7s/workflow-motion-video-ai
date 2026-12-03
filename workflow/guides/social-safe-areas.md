# Social Media 9:16 Safe Area Guidelines (`1080 × 1920`)

Every vertical video exported by **BUKAAN AI Content Studio** (`1080 × 1920`, `9:16`) must keep critical text, subtitles, brand marks, callouts, and hero mechanical details strictly inside the **Universal Safe Zone** so nothing is blocked by platform UI overlays on **TikTok**, **Instagram Reels**, or **YouTube Shorts**.

---

## Verified Pixel Danger Zones (`1080 × 1920` Canvas)

| Zone | TikTok | Instagram Reels | YouTube Shorts | **Universal Safe Rule (Strictest)** |
|---|---|---|---|---|
| **Top Danger Zone** (tabs, search, camera) | `0 – 220 px` | `0 – 260 px` | `0 – 190 px` | **Keep clear: `Y < 260 px`** |
| **Bottom Danger Zone** (username, caption, audio, nav) | `1400 – 1920 px` (`520 px`) | `1380 – 1920 px` (`540 px`) | `1490 – 1920 px` (`430 px`) | **Keep clear: `Y > 1380 px`** |
| **Right Action Rail** (avatar, Like, Comment, Share, disc) | `904 – 1080 px` (`176 px`) | `930 – 1080 px` (`150 px`) | `932 – 1080 px` (`148 px`) | **Keep clear: `X > 900 px`** |
| **Left Breathing Margin** | `0 – 64 px` | `0 – 64 px` | `0 – 64 px` | **Keep clear: `X < 72 px`** |
| **Instagram 4:5 Feed Crop** | — | Crops `285 px` top & bottom | — | Center hero object inside **`Y: 300 – 1280 px`** |

---

## Guaranteed-Safe Layout Blueprint (`1080 × 1920`)

- **Header / Hook Title:** `Y = 270 – 410 px`, `X = 72 – 890 px`
- **3D / Main Subject Stage:** `Y = 420 – 1140 px`, centered visually around `X = 480 – 540 px` (avoid placing tiny specs past `X = 890 px`)
- **Active Captions / Subtitles (Word-Synced):** `Y = 1200 – 1340 px`, `X = 72 – 890 px` (always comfortably ABOVE the `Y = 1380 px` bottom caption/nav danger zone!)
- **Brand Signature / CTA Pill:** `Y = 1280 – 1360 px` (never at the very bottom edge!)

## Programmatic Enforcement & Simulator
- Shared constants & validator: [`scripts/safe-areas.mjs`](../../scripts/safe-areas.mjs)
- Toggleable platform overlay (`off` / `tiktok` / `reels` / `shorts` / `universal`): built directly into the Remotion composition (`safeAreaOverlay` prop) for zero-guesswork QC!
