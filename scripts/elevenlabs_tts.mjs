/**
 * Official ElevenLabs TTS & Word-Timestamp Generator (Node.js)
 * Built per official ElevenLabs text-to-speech skill using @elevenlabs/elevenlabs-js.
 * Reads ELEVENLABS_API_KEY exclusively from environment / .env (never hardcoded).
 *
 * Usage:
 *   node scripts/elevenlabs_tts.mjs --text "Naskah..." --out audio/vo_master.mp3 --tone curious
 *   node scripts/elevenlabs_tts.mjs --script-file script.txt --out audio/vo_master.mp3 --timestamps
 *   node scripts/elevenlabs_tts.mjs --script-file script.txt --out audio/script_ready.md --export-script-only
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

export const TONE_PRESETS = {
  curious:     { stability: 0.45, similarityBoost: 0.80, tag: "",           desc: "Penasaran, hangat, cocok untuk hook edukasi" },
  documentary: { stability: 0.65, similarityBoost: 0.85, tag: "",           desc: "Tenang, berwibawa, cocok untuk dokumenter & bedah teknis" },
  cheerful:    { stability: 0.38, similarityBoost: 0.78, tag: "[cheerful]", desc: "Ceria, ramah, cocok untuk tips cepat & lifestyle" },
  energetic:   { stability: 0.35, similarityBoost: 0.76, tag: "[excited]",  desc: "Cepat, antusias, cocok untuk hook 3 detik pertama" },
  dramatic:    { stability: 0.32, similarityBoost: 0.82, tag: "",           desc: "Tegang, dalam, cocok untuk plot twist & investigasi" },
  warm:        { stability: 0.58, similarityBoost: 0.84, tag: "",           desc: "Akrab, santai, cocok untuk storytelling personal" },
};

// Pre-made voices confirmed usable on ALL ElevenLabs tiers (including Free plan)
export const PREMADE_VOICES = {
  george: "JBFqnCBsd6RMkjVDRZzb", // Male, crisp narrative (default)
  daniel: "onwK4e9ZLuTAKqWW03F9", // Male, authoritative documentary
  sarah:  "EXAVITQu4vr4xnSDxMaL", // Female, warm & clear
};

export function sanitizeSpokenText(raw) {
  return raw
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+-\s+/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function charsToWords(alignment) {
  if (!alignment?.characters?.length) return [];
  const chars = alignment.characters;
  const starts = alignment.characterStartTimesSeconds || alignment.character_start_times_seconds || [];
  const ends = alignment.characterEndTimesSeconds || alignment.character_end_times_seconds || [];
  const words = [];
  let buf = "";
  let wStart = null;
  let wEnd = 0;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (/\s/.test(ch)) {
      if (buf) {
        words.push({ word: buf, start: Number(wStart.toFixed(3)), end: Number(wEnd.toFixed(3)) });
        buf = "";
        wStart = null;
      }
    } else {
      if (wStart === null) wStart = starts[i] ?? wEnd;
      buf += ch;
      wEnd = ends[i] ?? wStart + 0.08;
    }
  }
  if (buf) {
    words.push({ word: buf, start: Number(wStart.toFixed(3)), end: Number(wEnd.toFixed(3)) });
  }
  return words;
}

function formatSrtTime(sec) {
  const ms = Math.max(0, Math.round(sec * 1000));
  const hh = String(Math.floor(ms / 3600000)).padStart(2, "0");
  const mm = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0");
  const ss = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
  const rem = String(ms % 1000).padStart(3, "0");
  return `${hh}:${mm}:${ss},${rem}`;
}

function wordsToSrt(words, maxWordsPerCue = 5) {
  const cues = [];
  for (let i = 0; i < words.length; i += maxWordsPerCue) {
    const chunk = words.slice(i, i + maxWordsPerCue);
    if (!chunk.length) continue;
    const text = chunk.map((w) => w.word).join(" ");
    cues.push(
      `${cues.length + 1}\n${formatSrtTime(chunk[0].start)} --> ${formatSrtTime(chunk[chunk.length - 1].end)}\n${text}\n`
    );
  }
  return cues.join("\n");
}

export async function generateVoiceover({
  text,
  outPath,
  voiceId = process.env.ELEVENLABS_VOICE_ID || PREMADE_VOICES.george,
  modelId = "eleven_multilingual_v2",
  tone = "curious",
  withTimestamps = true,
}) {
  const cleanText = sanitizeSpokenText(text);
  const preset = TONE_PRESETS[tone] || TONE_PRESETS.curious;
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });

  const client = new ElevenLabsClient();

  if (withTimestamps) {
    // Official convertWithTimestamps returns base64 audio + exact character alignment
    const res = await client.textToSpeech.convertWithTimestamps(voiceId, {
      text: cleanText,
      modelId,
      outputFormat: "mp3_44100_128",
      voiceSettings: {
        stability: preset.stability,
        similarityBoost: preset.similarityBoost,
      },
    });

    const audioB64 = res.audioBase64 || res.audio_base64;
    if (!audioB64) throw new Error("ElevenLabs response missing audioBase64 payload");
    fs.writeFileSync(outPath, Buffer.from(audioB64, "base64"));

    const words = charsToWords(res.normalizedAlignment || res.alignment);
    const dir = path.dirname(path.resolve(outPath));
    const wordsPath = path.join(dir, "words.json");
    const srtPath = path.join(dir, "subtitles.srt");
    const duration = words.length ? words[words.length - 1].end : 0;

    fs.writeFileSync(
      wordsPath,
      JSON.stringify({ modelId, voiceId, tone, duration, text: cleanText, words }, null, 2),
      "utf8"
    );
    fs.writeFileSync(srtPath, wordsToSrt(words, 4), "utf8");

    return { outPath, wordsPath, srtPath, wordCount: words.length, duration };
  }

  // Standard convert() returning Web ReadableStream (per official ElevenLabs JS skill)
  const audioStream = await client.textToSpeech.convert(voiceId, {
    text: cleanText,
    modelId,
    outputFormat: "mp3_44100_128",
    voiceSettings: {
      stability: preset.stability,
      similarityBoost: preset.similarityBoost,
    },
  });
  await pipeline(Readable.fromWeb(audioStream), fs.createWriteStream(outPath));
  return { outPath };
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

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` || process.argv[1]?.endsWith("elevenlabs_tts.mjs")) {
  const args = parseArgs(process.argv.slice(2));
  const rawText = args["script-file"]
    ? fs.readFileSync(args["script-file"], "utf8")
    : args.text || "";

  if (!rawText) {
    console.log("Usage: node scripts/elevenlabs_tts.mjs --text \"...\" --out audio/vo_master.mp3 [--tone curious] [--model eleven_multilingual_v2] [--export-script-only]");
    process.exit(0);
  }

  const tone = args.tone || "curious";
  const outPath = args.out || "outputs/vo_master.mp3";

  if (args["export-script-only"]) {
    const preset = TONE_PRESETS[tone] || TONE_PRESETS.curious;
    const clean = sanitizeSpokenText(rawText);
    const md = `# ElevenLabs Ready Voiceover Script\n\n- **Tone Preset:** \`${tone}\` (${preset.desc})\n- **Recommended Model:** \`eleven_v4\` or \`eleven_multilingual_v2\`\n- **Voice Settings:** Stability \`${preset.stability}\`, Similarity \`${preset.similarityBoost}\`\n- **Default Free-Compatible Voice:** George (\`JBFqnCBsd6RMkjVDRZzb\`)\n\n## Clean Spoken Script (Zero Dashes)\n\n${clean}\n`;
    fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
    fs.writeFileSync(outPath, md, "utf8");
    console.log(`[OK] Exported script-only Markdown -> ${outPath}`);
    process.exit(0);
  }

  const voiceKey = (args.voice || "george").toLowerCase();
  const voiceId = PREMADE_VOICES[voiceKey] || args["voice-id"] || process.env.ELEVENLABS_VOICE_ID || PREMADE_VOICES.george;
  const modelId = args.model || "eleven_multilingual_v2";

  generateVoiceover({
    text: rawText,
    outPath,
    voiceId,
    modelId,
    tone,
    withTimestamps: args["no-timestamps"] ? false : true,
  })
    .then((r) => {
      console.log(`[OK] ElevenLabs VO generated -> ${r.outPath}`);
      if (r.wordsPath) {
        console.log(`[OK] Word timestamps (${r.wordCount} words, ${r.duration}s) -> ${r.wordsPath}`);
        console.log(`[OK] Subtitles -> ${r.srtPath}`);
      }
    })
    .catch((err) => {
      console.error("[ERR] ElevenLabs TTS failed:", err.message || err);
      process.exit(1);
    });
}
