# Reference Image Workflow (Optional Drop-In Visual Anchors)

Users can supply their own reference images (product photos, lighting moods, color palettes, composition sketches, or brand screenshots) at any point without forcing references when none are provided.

---

## How to Use

1. **Drop Reference Image(s):** Place any `.jpg`, `.png`, or `.webp` inside your project's `references/` folder (e.g., `projects/<slug>/references/`).
2. **Generate a Structured Reference Contract:**
   ```bash
   node scripts/reference_brief.mjs --project projects/<slug> --keep composition,lighting,color,shape,perspective,style --evolve "Add dynamic 3D cutaway lighting and smooth camera push-in"
   ```
3. **Automatic Agent Handoff:** The script writes `projects/<slug>/references/reference_brief.md`, which Agent 08 (`Visual Prompt Engineer`) and Agent 09 (`Image Generation`) automatically read to preserve chosen traits while allowing creative exploration on unlocked traits.

---

## Preservation Controls (`--keep`)

| Flag | What the AI Preserves Strictly |
|---|---|
| `composition` | Camera framing, subject placement, negative space balance |
| `color` | Dominant hues, contrast temperature, accent balance |
| `lighting` | Key/rim light direction, hardness, specular falloff |
| `perspective` | Viewing angle, focal compression, horizon level |
| `shape` | Real silhouette, proportions, industrial geometry |
| `style` | Surface finish, texture grain, visual medium |

If no images exist in `references/`, all agents skip this step gracefully with zero errors.
