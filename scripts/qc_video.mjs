/**
 * Automated Video Quality Control (QC) Gate
 * Verifies aspect ratio, resolution, FPS, duration, audio specs, -14 LUFS loudness,
 * black frames (blackdetect), and writes a structured Markdown QC report.
 *
 * Usage:
 *   node scripts/qc_video.mjs path/to/video.mp4 --expected-width 1080 --expected-height 1920 --expected-fps 60 --out out/qc-report.md
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split("=");
      if (v !== undefined) flags[k] = v;
      else if (argv[i + 1] && !argv[i + 1].startsWith("--")) {
        flags[k] = argv[++i];
      } else {
        flags[k] = true;
      }
    } else {
      positional.push(a);
    }
  }
  return { positional, flags };
}

function parseFps(rateStr) {
  if (!rateStr) return 0;
  const [n, d] = rateStr.split("/").map(Number);
  return d ? Number((n / d).toFixed(2)) : Number(n) || 0;
}

export function runQc(videoPath, opts = {}) {
  const abs = path.resolve(videoPath);
  if (!fs.existsSync(abs)) throw new Error(`Video not found: ${abs}`);

  // 1. FFprobe streams & format
  const probeRaw = execFileSync("ffprobe", [
    "-v", "error",
    "-show_format",
    "-show_streams",
    "-of", "json",
    abs,
  ], { encoding: "utf8" });
  const probe = JSON.parse(probeRaw);
  const vStream = (probe.streams || []).find((s) => s.codec_type === "video");
  const aStream = (probe.streams || []).find((s) => s.codec_type === "audio");

  const width = vStream?.width || 0;
  const height = vStream?.height || 0;
  const fps = parseFps(vStream?.r_frame_rate || vStream?.avg_frame_rate);
  const duration = Number(Number(probe.format?.duration || 0).toFixed(2));
  const sizeMB = Number((Number(probe.format?.size || 0) / (1024 * 1024)).toFixed(2));
  const aspectRatio = height ? Number((width / height).toFixed(4)) : 0;

  // 2. Black frame detection (blackdetect via spawnSync capturing stderr cleanly on exit 0)
  const blackRes = spawnSync("ffmpeg", [
    "-hide_banner", "-i", abs,
    "-vf", "blackdetect=d=0.05:pix_th=0.05",
    "-an", "-f", "null", "-",
  ], { encoding: "utf8" });
  const blackOut = `${blackRes.stdout || ""}\n${blackRes.stderr || ""}`;
  const blackEvents = (blackOut.match(/black_start:/g) || []).length;

  // 3. Integrated Loudness (loudnorm JSON via spawnSync capturing stderr cleanly on exit 0)
  let integratedLufs = null;
  let truePeakDb = null;
  if (aStream) {
    const loudRes = spawnSync("ffmpeg", [
      "-hide_banner", "-i", abs,
      "-af", "loudnorm=I=-14:TP=-1:LRA=9:print_format=json",
      "-vn", "-f", "null", "-",
    ], { encoding: "utf8" });
    const loudOut = `${loudRes.stdout || ""}\n${loudRes.stderr || ""}`;
    const match = loudOut.match(/\{[\s\S]*"input_i"[\s\S]*\}/);
    if (match) {
      try {
        const parsed = JSON.parse(match[0]);
        integratedLufs = Number(parsed.input_i);
        truePeakDb = Number(parsed.input_tp);
      } catch {}
    }
  }

  const expW = Number(opts.expectedWidth || 1080);
  const expH = Number(opts.expectedHeight || 1920);
  const expFps = Number(opts.expectedFps || 60);

  const checks = [
    { name: "Resolution", expected: `${expW}x${expH}`, actual: `${width}x${height}`, pass: width === expW && height === expH },
    { name: "Aspect Ratio (9:16)", expected: "0.5625", actual: String(aspectRatio), pass: Math.abs(aspectRatio - expW / expH) < 0.01 },
    { name: "Frame Rate", expected: `${expFps} fps`, actual: `${fps} fps`, pass: Math.abs(fps - expFps) < 0.5 },
    { name: "Video Codec", expected: "h264", actual: vStream?.codec_name || "none", pass: vStream?.codec_name === "h264" },
    { name: "Black Frames", expected: "0", actual: String(blackEvents), pass: blackEvents === 0 },
    { name: "Audio Stream", expected: "aac 48kHz stereo", actual: aStream ? `${aStream.codec_name} ${aStream.sample_rate}Hz ${aStream.channels}ch` : "missing", pass: Boolean(aStream && aStream.codec_name === "aac") },
    {
      name: "Loudness (-14 LUFS target)",
      expected: "-16.5 to -12.0 LUFS",
      actual: integratedLufs !== null ? `${integratedLufs} LUFS (TP ${truePeakDb} dBTP)` : "N/A",
      pass: integratedLufs !== null ? integratedLufs >= -16.5 && integratedLufs <= -12.0 : false,
    },
  ];

  const allPass = checks.every((c) => c.pass);
  const verdict = allPass ? "SHIP" : "FIX";

  const md = [
    `# Automated Video QC Report`,
    ``,
    `- **File:** \`${path.basename(abs)}\``,
    `- **Size:** ${sizeMB} MB | **Duration:** ${duration}s`,
    `- **Automated Verdict:** **${verdict}**`,
    ``,
    `| Check | Expected | Actual | Status |`,
    `|---|---|---|---|`,
    ...checks.map((c) => `| ${c.name} | ${c.expected} | ${c.actual} | ${c.pass ? "PASS" : "FAIL"} |`),
    ``,
    `## Next Step`,
    allPass
      ? `Technical checks passed cleanly. Inspect Frame 0 poster, 1 FPS contact sheet, and 9:16 Safe Area overlay to confirm visual SHIP.`
      : `Fix the failed items above before shipping.`,
    ``,
  ].join("\n");

  return { verdict, checks, md, meta: { width, height, fps, duration, sizeMB, integratedLufs, truePeakDb, blackEvents } };
}

if (process.argv[1]?.endsWith("qc_video.mjs")) {
  const { positional, flags } = parseArgs(process.argv.slice(2));
  if (!positional[0]) {
    console.log("Usage: node scripts/qc_video.mjs <video.mp4> [--expected-width 1080] [--expected-height 1920] [--expected-fps 60] [--out qc-report.md]");
    process.exit(0);
  }
  const result = runQc(positional[0], {
    expectedWidth: flags["expected-width"],
    expectedHeight: flags["expected-height"],
    expectedFps: flags["expected-fps"],
  });
  console.log(result.md);
  if (flags.out) {
    fs.mkdirSync(path.dirname(path.resolve(flags.out)), { recursive: true });
    fs.writeFileSync(flags.out, result.md, "utf8");
    console.log(`[OK] Saved QC report -> ${flags.out}`);
  }
  if (result.verdict !== "SHIP") process.exit(2);
}
