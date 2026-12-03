# 09 — Video Generation & Code Motion Build Log

> **Agent:** Video Generation Agent (`09-video-generation.md`)

## Status Produksi per Shot
| Shot | Track | Engine | Output Path (`shots/` atau `src/`) | Deterministik? | Stills Dicek? |
|---|---|---|---|---|---|
| `s01` | `code-threejs` | Remotion / Three.js | `src/scenes/Scene01.tsx` | Ya (`useCurrentFrame`) | Ya |
| `s02` | `ai-i2v` | Kling / Veo | `shots/s02_norm.mp4` | N/A (I2V normalized) | Ya |

## Checklist Hukum Deterministik (Track B)
- [ ] Nol CSS transitions / animations / `setTimeout` / `Date.now()`.
- [ ] Semua randomness pakai `random('seed')` / `mulberry32`.
- [ ] Semua 3D di `<ThreeCanvas>` digerakkan oleh `useCurrentFrame()` (nol `useFrame()`).
- [ ] Semua timing & easing dibaca dari `keys.json` (`key-helper.ts`).
