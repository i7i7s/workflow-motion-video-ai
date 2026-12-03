/**
 * Optional Reference Image Brief Generator
 * Scans <project>/references/ for user-dropped images (PNG/JPG/WEBP) and writes
 * a structured visual reference contract (reference_brief.md) for Agents 08 & 09.
 * If no images are dropped, exits cleanly without forcing references.
 *
 * Usage:
 *   node scripts/reference_brief.mjs --project projects/my-ep --keep composition,lighting,color,shape --evolve "Add 3D cutaway depth"
 */
import fs from "node:fs";
import path from "node:path";

const VALID_EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function parseArgs(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) flags[k] = true;
      else {
        flags[k] = next;
        i++;
      }
    }
  }
  return flags;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const projectDir = path.resolve(args.project || ".");
  const refDir = path.join(projectDir, "references");
  fs.mkdirSync(refDir, { recursive: true });

  const files = fs
    .readdirSync(refDir)
    .filter((f) => VALID_EXT.has(path.extname(f).toLowerCase()))
    .sort();

  const outPath = path.join(refDir, "reference_brief.md");

  if (!files.length) {
    console.log(`[INFO] No reference images found in ${refDir}. Skipping optional reference lock.`);
    return;
  }

  const keepList = (args.keep || "composition,color,lighting,perspective,shape,style")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const allTraits = ["composition", "color", "lighting", "perspective", "shape", "style"];
  const flexibleList = allTraits.filter((t) => !keepList.includes(t));
  const evolveNotes = args.evolve || "Enhance motion fluidity, depth, and clean 9:16 Safe Area composition.";

  const rows = files.map((f, i) => {
    const stat = fs.statSync(path.join(refDir, f));
    return `| ${i + 1} | \`${f}\` | ${(stat.size / 1024).toFixed(1)} KB | Primary Visual Anchor |`;
  });

  const md = [
    `# Visual Reference Brief (Auto-Generated)`,
    ``,
    `> Source Folder: \`${path.relative(process.cwd(), refDir)}\``,
    ``,
    `## Attached User Reference Images`,
    ``,
    `| # | File | Size | Role |`,
    `|---|---|---|---|`,
    ...rows,
    ``,
    `## Strictly Preserved Characteristics`,
    ...keepList.map((k) => `- **${k}**: Keep faithful to the uploaded visual reference(s).`),
    ``,
    `## Flexible / Open for Creative Development`,
    ...(flexibleList.length ? flexibleList.map((k) => `- **${k}**: May be adapted for 9:16 pacing and lighting continuity.`) : [`- All primary traits locked. Focus evolution strictly on motion and transitions.`]),
    ``,
    `## Evolution Directive`,
    `${evolveNotes}`,
    ``,
  ].join("\n");

  fs.writeFileSync(outPath, md, "utf8");
  console.log(`[OK] Reference brief generated for ${files.length} image(s) -> ${outPath}`);
}

main();
