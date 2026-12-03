/**
 * Automated Animation & Motion Quality Control Analyzer
 * Measures real frame-to-frame visual motion energy across a rendered MP4 via FFmpeg
 * (`tblend=all_mode=difference,signalstats`) to mathematically detect dead static spans,
 * monotone pacing, and choppy discontinuities, paired with the 10-Point Studio Motion Rubric.
 *
 * Usage:
 *   node scripts/qc_motion.mjs path/to/video.mp4 --out out/qc-motion-report.md
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

function parseArgs(argv) {
  const pos = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split("=");
      if (v !== undefined) flags[k] = v;
      else if (argv[i + 1] && !argv[i + 1].startsWith("--")) flags[k] = argv[++i];
      else flags[k] = true;
    } else {
      pos.push(a);
    }
  }
  return { pos, flags };
}

export function analyzeMotion(videoPath, maxStaticSec = 1.5) {
  const abs = path.resolve(videoPath);
  if (!fs.existsSync(abs)) throw new Error(`Video not found: ${abs}`);

  // Sample at 10 FPS (same cadence as Gemini Neon self-review!) and measure frame-to-frame luma delta
  const sampleFps = 10;
  const res = spawnSync("ffmpeg", [
    "-hide_banner",
    "-i", abs,
    "-vf", `fps=${sampleFps},scale=360:-2,tblend=all_mode=difference,signalstats,metadata=mode=print:file=-`,
    "-an",
    "-f", "null",
    "-",
  ], { encoding: "utf8", maxBuffer: 25 * 1024 * 1024 });

  const out = `${res.stdout || ""}\n${res.stderr || ""}`;
  const yavgs = [];
  const regex = /lavfi\.signalstats\.YAVG=([0-9.]+)/g;
  let m;
  while ((m = regex.exec(out)) !== null) {
    yavgs.push(Number(m[1]));
  }

  // Drop frame 0 (tblend has no previous frame)
  const deltas = yavgs.slice(1);
  if (deltas.length === 0) {
    throw new Error("Could not extract frame motion deltas from FFmpeg output.");
  }

  const staticThresh = 0.28; // below ~0.28 luma diff = visually dead/frozen frame
  let curStatic = 0;
  let maxStaticFrames = 0;
  let staticTotal = 0;
  for (const d of deltas) {
    if (d < staticThresh) {
      curStatic++;
      staticTotal++;
      if (curStatic > maxStaticFrames) maxStaticFrames = curStatic;
    } else {
      curStatic = 0;
    }
  }

  const avgMotion = deltas.reduce((a, b) => a + b, 0) / deltas.length;
  const peakMotion = Math.max(...deltas);
  const minMotion = Math.min(...deltas);
  const variance = deltas.reduce((acc, v) => acc + (v - avgMotion) ** 2, 0) / deltas.length;
  const stdMotion = Math.sqrt(variance);
  const maxStaticDur = Number((maxStaticFrames / sampleFps).toFixed(2));
  const staticRatioPct = Number(((staticTotal / deltas.length) * 100).toFixed(1));
  const dynamicRatio = avgMotion > 0.01 ? Number((peakMotion / avgMotion).toFixed(2)) : 0;

  const checks = [
    {
      name: "No Dead Static Spans",
      expected: `<= ${maxStaticSec}s continuous freeze`,
      actual: `${maxStaticDur}s max static hold (${staticRatioPct}% low-motion frames)`,
      pass: maxStaticDur <= maxStaticSec,
    },
    {
      name: "Scene Life & Continuous Motion",
      expected: "Avg delta >= 0.45",
      actual: `Avg ${avgMotion.toFixed(2)} | Peak ${peakMotion.toFixed(2)} | Std ${stdMotion.toFixed(2)}`,
      pass: avgMotion >= 0.45,
    },
    {
      name: "Dynamic Pacing Variety (Anti-Monotone)",
      expected: "Peak/Avg ratio >= 1.4x",
      actual: `${dynamicRatio}x pacing contrast`,
      pass: dynamicRatio >= 1.4,
    },
  ];

  const allPass = checks.every((c) => c.pass);
  const verdict = allPass ? "PASS" : "NEEDS_MOTION_UPGRADE";

  const md = [
    `# Automated Motion & Animation QC Report`,
    ``,
    `- **File:** \`${path.basename(abs)}\``,
    `- **Sampled Motion Frames:** ${deltas.length} (@ ${sampleFps} FPS)`,
    `- **Automated Motion Verdict:** **${verdict}**`,
    ``,
    `## Measured Visual Dynamics`,
    `| Metric | Target | Measured | Status |`,
    `|---|---|---|---|`,
    ...checks.map((c) => `| ${c.name} | ${c.expected} | ${c.actual} | ${c.pass ? "PASS" : "FIX"} |`),
    ``,
    `## 10-Point Studio Animation Visual Audit Checklist`,
    `- [ ] **No Stiff / Linear Motion:** Uses spring physics, anticipation, and follow-through (not uniform linear slides).`,
    `- [ ] **Purposeful Object Movement:** Every moving object serves the explanation or visual story.`,
    `- [ ] **Seamless Transitions:** Cuts/transitions flow via camera velocity, morphs, masks, or geometry (no choppy cuts).`,
    `- [ ] **Dynamic Camera Flow:** Multi-axis orbit/dolly/FOV rack — never frozen or monotonously drifting.`,
    `- [ ] **Zero Prolonged Static Frames:** Confirmed by automated delta check above (${maxStaticDur}s max hold).`,
    `- [ ] **Zero Visual Collisions:** 3D parts, HUD callouts, and word-synced captions never overlap or clip.`,
    `- [ ] **Clean Motion Blur & Depth:** Appropriate depth cues, lighting sweeps, and particle parallax.`,
    `- [ ] **Comfortable Mobile Framing:** 9:16 Safe Area verified (clear of Like/Comment/Share/Caption overlays).`,
    `- [ ] **Consistent Visual Identity:** Unified color hierarchy, material shading, and typography across every beat.`,
    `- [ ] **Narrative & Audio Sync:** Visual emphasis aligns tightly with voiceover pacing and SFX transients.`,
    ``,
  ].join("\n");

  return { verdict, checks, md, stats: { avgMotion, peakMotion, minMotion, stdMotion, maxStaticDur, staticRatioPct, dynamicRatio } };
}

if (process.argv[1]?.endsWith("qc_motion.mjs")) {
  const { pos, flags } = parseArgs(process.argv.slice(2));
  if (!pos[0]) {
    console.log("Usage: node scripts/qc_motion.mjs <video.mp4> [--max-static 1.5] [--out qc-motion-report.md]");
    process.exit(0);
  }
  const result = analyzeMotion(pos[0], Number(flags["max-static"] || 1.5));
  console.log(result.md);
  if (flags.out) {
    fs.mkdirSync(path.dirname(path.resolve(flags.out)), { recursive: true });
    fs.writeFileSync(flags.out, result.md, "utf8");
    console.log(`[OK] Saved Motion QC report -> ${flags.out}`);
  }
  if (result.verdict !== "PASS") process.exit(2);
}
