/**
 * Local GPU-Accelerated Render Pipeline (Intel Core Ultra 9 + NVIDIA RTX NVENC)
 * Zero confirmation prompts — starts local render immediately, streams live progress,
 * supports chunked/resumable rendering, mixes -14 LUFS audio, exports Frame 0 poster + 1fps contact sheet,
 * and triggers automated QC automatically.
 *
 * Usage:
 *   node scripts/local_render.mjs --project "PER KAMERAAN/ep01-sony-70-200-gm2-teardown" --composition SonyLensVertical916 --preset social_60 --audio audio/mix_master.wav
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

export const RENDER_PRESETS = {
  draft:     { width: 720,  height: 1280, fps: 30, cq: 24, crf: 23, label: "Draft Preview 720x1280 @ 30fps" },
  social_30: { width: 1080, height: 1920, fps: 30, cq: 19, crf: 18, label: "Social Vertical 1080x1920 @ 30fps" },
  social_60: { width: 1080, height: 1920, fps: 60, cq: 18, crf: 17, label: "Flagship Vertical 1080x1920 @ 60fps" },
  master_4k: { width: 2160, height: 3840, fps: 60, cq: 16, crf: 16, label: "4K Vertical Master 2160x3840 @ 60fps" },
};

export function detectHardware() {
  const cpus = os.cpus();
  const threads = cpus.length;
  const cpuModel = cpus[0]?.model || "Unknown CPU";
  const ramGB = Number((os.totalmem() / 1073741824).toFixed(1));

  let gpuName = null;
  let vramMiB = 0;
  try {
    const out = execFileSync("nvidia-smi", [
      "--query-gpu=name,memory.total",
      "--format=csv,noheader,nounits",
    ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (out) {
      const [name, mem] = out.split(",").map((s) => s.trim());
      gpuName = name;
      vramMiB = Number(mem) || 0;
    }
  } catch {
    gpuName = null;
  }

  let hasNvenc = false;
  try {
    const enc = execFileSync("ffmpeg", ["-hide_banner", "-encoders"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    hasNvenc = enc.includes("h264_nvenc");
  } catch {
    hasNvenc = false;
  }

  const chromeCandidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ];
  const chromePath = chromeCandidates.find((p) => fs.existsSync(p)) || null;

  // High-throughput concurrency tuned for RTX 5060 8GB VRAM + Core Ultra 9 16T / 32GB RAM
  const recommendedConcurrency = Math.max(4, Math.min(12, Math.floor(threads * 0.75)));

  return {
    cpuModel,
    threads,
    ramGB,
    gpuName,
    vramMiB,
    hasNvenc,
    encoder: hasNvenc ? "h264_nvenc" : "libx264",
    chromePath,
    recommendedConcurrency,
  };
}

function runCmd(cmd, args, cwd, label) {
  console.log(`\n>>> [${label}] ${cmd} ${args.join(" ")}`);
  const res = spawnSync(cmd, args, { cwd, stdio: "inherit", shell: process.platform === "win32" });
  if (res.status !== 0) {
    throw new Error(`${label} failed with exit code ${res.status}`);
  }
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) out[k] = true;
      else {
        out[k] = next;
        i++;
      }
    }
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const hw = detectHardware();

  if (args.probe) {
    console.log(JSON.stringify(hw, null, 2));
    return;
  }

  const projectDir = path.resolve(args.project || ".");
  const composition = args.composition || "SonyLensVertical916";
  const presetName = args.preset || "social_60";
  const preset = RENDER_PRESETS[presetName] || RENDER_PRESETS.social_60;
  const outName = args.out || `${composition.toLowerCase()}.mp4`;
  const outDir = path.join(projectDir, "out");
  const buildDir = path.join(projectDir, "build");
  const statePath = path.join(outDir, "render-state.json");
  const rawVideo = path.join(outDir, "_raw_remotion.mp4");
  const finalVideo = path.join(outDir, outName);
  const posterPath = path.join(outDir, "poster.jpg");
  const sheetPath = path.join(outDir, "sheet.png");

  fs.mkdirSync(outDir, { recursive: true });

  console.log("==============================================================");
  console.log("  WORKFLOW MOTION VIDEO AI — LOCAL GPU RENDER ENGINE");
  console.log("==============================================================");
  console.log(`  CPU         : ${hw.cpuModel} (${hw.threads} threads, ${hw.ramGB} GB RAM)`);
  console.log(`  GPU         : ${hw.gpuName || "Software / CPU"} (${hw.vramMiB} MiB VRAM)`);
  console.log(`  Encoder     : ${hw.encoder} ${hw.hasNvenc ? "(NVIDIA NVENC Hardware)" : "(CPU Fallback)"}`);
  console.log(`  Preset      : ${preset.label}`);
  console.log(`  Concurrency : ${args.concurrency || hw.recommendedConcurrency}`);
  console.log("==============================================================");

  const state = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, "utf8")) : {};
  const saveState = (patch) => {
    Object.assign(state, patch, { updatedAt: new Date().toISOString(), hardware: hw, preset: presetName });
    fs.writeFileSync(statePath, JSON.stringify(state, null, 2), "utf8");
  };

  // Stage 1: Bundle Remotion project
  const entry = path.join(projectDir, "src", "index.ts");
  if (!args.resume || !state.bundled || !fs.existsSync(buildDir)) {
    runCmd("npx", ["remotion", "bundle", `"${entry}"`, `--out-dir="${buildDir}"`], process.cwd(), "1/5 Remotion Bundle");
    saveState({ bundled: true });
  } else {
    console.log("\n>>> [1/5 Remotion Bundle] Resuming with existing bundle.");
  }

  const browserArgs = hw.chromePath ? [`--browser-executable="${hw.chromePath}"`] : [];
  const propsArgs = args.props ? [`--props="${args.props}"`] : [];
  const conc = String(args.concurrency || hw.recommendedConcurrency);

  // Stage 2: Frame 0 Thumbnail (always verify Frame 0 first!)
  runCmd(
    "npx",
    ["remotion", "still", `"${buildDir}"`, composition, `"${posterPath}"`, "--frame=0", "--gl=angle", ...browserArgs, ...propsArgs],
    process.cwd(),
    "2/5 Render Frame 0 Poster"
  );
  saveState({ posterDone: true });

  // Stage 3: Render Master Frames via Remotion ANGLE GPU
  if (!args.resume || !state.rawRendered || !fs.existsSync(rawVideo)) {
    runCmd(
      "npx",
      [
        "remotion",
        "render",
        `"${buildDir}"`,
        composition,
        `"${rawVideo}"`,
        `--concurrency=${conc}`,
        "--gl=angle",
        "--jpeg-quality=95",
        "--crf=14",
        "--pixel-format=yuv420p",
        ...browserArgs,
        ...propsArgs,
      ],
      process.cwd(),
      "3/5 Remotion ANGLE GPU Render"
    );
    saveState({ rawRendered: true });
  } else {
    console.log("\n>>> [3/5 Remotion Render] Resuming with existing raw render.");
  }

  // Stage 4: Hardware NVENC H.264 Encode + Audio Mix (-14 LUFS Loudnorm)
  const audioInput = args.audio ? path.resolve(projectDir, args.audio) : null;
  const hasAudio = audioInput && fs.existsSync(audioInput);

  const ffmpegArgs = ["-y", "-i", `"${rawVideo}"`];
  if (hasAudio) {
    ffmpegArgs.push("-i", `"${audioInput}"`);
  }

  if (hw.hasNvenc && !args.cpu) {
    ffmpegArgs.push(
      "-c:v", "h264_nvenc",
      "-preset", "p6",
      "-tune", "hq",
      "-rc", "vbr",
      "-cq", String(preset.cq),
      "-b:v", "0",
      "-profile:v", "high",
      "-pix_fmt", "yuv420p"
    );
  } else {
    ffmpegArgs.push(
      "-c:v", "libx264",
      "-preset", "medium",
      "-crf", String(preset.crf),
      "-profile:v", "high",
      "-pix_fmt", "yuv420p"
    );
  }

  if (hasAudio) {
    ffmpegArgs.push(
      "-map", "0:v:0",
      "-map", "1:a:0",
      "-af", "loudnorm=I=-14:TP=-1.0:LRA=9",
      "-c:a", "aac",
      "-b:a", "192k",
      "-ar", "48000",
      "-ac", "2",
      "-shortest"
    );
  } else {
    ffmpegArgs.push("-an");
  }

  ffmpegArgs.push("-movflags", "+faststart", `"${finalVideo}"`);
  runCmd("ffmpeg", ffmpegArgs, process.cwd(), `4/5 FFmpeg ${hw.hasNvenc && !args.cpu ? "NVENC GPU" : "CPU"} Master Encode`);

  // Clean up temporary raw render file once master encode succeeds
  if (fs.existsSync(rawVideo)) fs.unlinkSync(rawVideo);
  saveState({ finalRendered: true, output: finalVideo });

  // Stage 5: 1 FPS Visual QC Contact Sheet + Automated QC Check
  runCmd(
    "ffmpeg",
    ["-y", "-i", `"${finalVideo}"`, "-vf", "fps=1,scale=320:-1,tile=5x2", "-frames:v", "1", "-update", "1", `"${sheetPath}"`],
    process.cwd(),
    "5/5 Generate 1 FPS QC Contact Sheet"
  );

  const qcScript = path.resolve(process.cwd(), "scripts", "qc_video.mjs");
  if (fs.existsSync(qcScript)) {
    runCmd(
      "node",
      [`"${qcScript}"`, `"${finalVideo}"`, `--expected-fps=${preset.fps}`, `--expected-width=${preset.width}`, `--expected-height=${preset.height}`, `--out="${path.join(outDir, "qc-report.md")}"`],
      process.cwd(),
      "QC Video Technical Verification"
    );
  }

  const qcMotionScript = path.resolve(process.cwd(), "scripts", "qc_motion.mjs");
  if (fs.existsSync(qcMotionScript)) {
    runCmd(
      "node",
      [`"${qcMotionScript}"`, `"${finalVideo}"`, `--out="${path.join(outDir, "qc-motion-report.md")}"`],
      process.cwd(),
      "QC Motion & Static-Frame Verification"
    );
  }

  console.log(`\n[DONE] Master Video Ready -> ${finalVideo}`);
}

main().catch((err) => {
  console.error("\n[RENDER ERROR]", err.message || err);
  process.exit(1);
});
