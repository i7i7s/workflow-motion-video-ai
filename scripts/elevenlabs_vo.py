"""
Agent 10 — Universal Voice Over Generator (ElevenLabs API + Script-Only Export + Free edge-tts Draft).

Generates:
  - vo_master.mp3              : Master narration audio (unless --export-script-only)
  - words.json                 : Exact word-level start/end timestamps (seconds) for animation sync
  - subtitles.srt              : Clean SRT captions with ElevenLabs [audio tags] stripped
  - elevenlabs_ready_script.md : Copy-paste script + tone preset guide (always written for human reuse)

Examples:
  # 1. Export clean copy-paste script + tone settings (no API call):
  .venv/Scripts/python.exe scripts/elevenlabs_vo.py \
    --script projects/demo/05_script.md --out-dir projects/demo/audio \
    --tone cheerful --export-script-only

  # 2. Production via your own ELEVENLABS_API_KEY (with word timestamps & SRT):
  .venv/Scripts/python.exe scripts/elevenlabs_vo.py \
    --script projects/demo/05_script.md --out-dir projects/demo/audio \
    --voice-id "JBFqnCBsd6RMkjVDRZzb" --model "eleven_multilingual_v2" --tone documentary

  # 3. Free Draft Mode (edge-tts, identical output contract):
  .venv/Scripts/python.exe scripts/elevenlabs_vo.py \
    --script projects/demo/05_script.md --out-dir projects/demo/audio \
    --draft --edge-voice "id-ID-ArdiNeural"
"""

import argparse
import asyncio
import base64
import json
import os
import re
import sys
from pathlib import Path


AUDIO_TAG_RE = re.compile(r"\[[^\]]+\]")

TONE_PRESETS = {
    "cheerful":    {"stability": 0.38, "similarity_boost": 0.78, "style": 0.45, "speed": 1.05, "tags": "[cheerful] / [excited] / [warm]"},
    "curious":     {"stability": 0.45, "similarity_boost": 0.80, "style": 0.35, "speed": 1.02, "tags": "[curious] / [intrigued]"},
    "documentary": {"stability": 0.62, "similarity_boost": 0.82, "style": 0.15, "speed": 0.98, "tags": "[calm] / [serious]"},
    "dramatic":    {"stability": 0.32, "similarity_boost": 0.80, "style": 0.55, "speed": 0.96, "tags": "[amazed] / [whispers] / [gasps]"},
    "warm":        {"stability": 0.48, "similarity_boost": 0.78, "style": 0.30, "speed": 1.00, "tags": "[warm] / [laughs] / [friendly]"},
    "energetic":   {"stability": 0.35, "similarity_boost": 0.80, "style": 0.50, "speed": 1.08, "tags": "[excited] / [confident]"},
    "empathetic":  {"stability": 0.55, "similarity_boost": 0.82, "style": 0.25, "speed": 0.94, "tags": "[sad] / [sighs] / [softly]"},
}


def load_script_text(script_path: str | None, inline_text: str | None) -> str:
    if inline_text:
        return inline_text.strip()
    if not script_path:
        sys.exit("Provide either --text or --script.")
    raw = Path(script_path).read_text(encoding="utf-8")
    match = re.search(r"```elevenlabs_script\s*\n(.*?)\n```", raw, flags=re.DOTALL)
    if match:
        return match.group(1).strip()
    lines = []
    for line in raw.splitlines():
        s = line.strip()
        if not s or s.startswith("#") or re.match(r"^\[BEAT\s+\w+\]$", s, re.I):
            continue
        lines.append(s)
    return " ".join(lines).strip()


def write_ready_script_md(out_dir: Path, text: str, tone: str, model_id: str, voice_id: str):
    preset = TONE_PRESETS[tone]
    clean_text = re.sub(r"\s+", " ", AUDIO_TAG_RE.sub("", text)).strip()
    md = (
        f"# ElevenLabs Ready Script (`tone: {tone}`)\n\n"
        f"## Recommended Voice Settings\n"
        f"- **Model:** `{model_id}`\n"
        f"- **Voice ID:** `{voice_id}`\n"
        f"- **Tone Preset:** `{tone}` ({preset['tags']})\n"
        f"- **Stability:** `{preset['stability']}` · **Similarity Boost:** `{preset['similarity_boost']}` · **Style:** `{preset['style']}` · **Speed:** `{preset['speed']}`\n\n"
        f"## Script With Emotion Tags (For Eleven v3 / v4)\n"
        f"```text\n{text}\n```\n\n"
        f"## Clean Script (For Multilingual v2 / Subtitles)\n"
        f"```text\n{clean_text}\n```\n"
    )
    (out_dir / "elevenlabs_ready_script.md").write_text(md, encoding="utf-8")


def format_srt_time(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    hours = ms_total // 3_600_000
    minutes = (ms_total % 3_600_000) // 60_000
    secs = (ms_total % 60_000) // 1000
    ms = ms_total % 1000
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{ms:03d}"


def build_srt(words: list[dict], max_words_per_cue: int = 5, max_chars_per_cue: int = 34) -> str:
    cues = []
    bucket: list[dict] = []
    for w in words:
        clean = AUDIO_TAG_RE.sub("", w["word"]).strip()
        if not clean:
            continue
        candidate = " ".join([b["word"] for b in bucket] + [clean])
        if bucket and (len(bucket) >= max_words_per_cue or len(candidate) > max_chars_per_cue):
            cues.append((bucket[0]["start"], bucket[-1]["end"], " ".join(b["word"] for b in bucket)))
            bucket = []
        bucket.append({"word": clean, "start": w["start"], "end": w["end"]})
        if clean.endswith((".", "!", "?", "…")):
            cues.append((bucket[0]["start"], bucket[-1]["end"], " ".join(b["word"] for b in bucket)))
            bucket = []
    if bucket:
        cues.append((bucket[0]["start"], bucket[-1]["end"], " ".join(b["word"] for b in bucket)))

    blocks = []
    for idx, (start, end, text) in enumerate(cues, start=1):
        blocks.append(f"{idx}\n{format_srt_time(start)} --> {format_srt_time(end)}\n{text}\n")
    return "\n".join(blocks)


def chars_to_words(chars: list[str], starts: list[float], ends: list[float], is_ms: bool = False) -> list[dict]:
    scale = 0.001 if is_ms else 1.0
    words: list[dict] = []
    cur_chars: list[str] = []
    cur_start: float | None = None
    cur_end: float | None = None
    in_tag = False

    for ch, st, en in zip(chars, starts, ends):
        if ch == "[":
            in_tag = True
            continue
        if ch == "]":
            in_tag = False
            continue
        if in_tag:
            continue

        if ch.isspace():
            if cur_chars and cur_start is not None and cur_end is not None:
                words.append({
                    "word": "".join(cur_chars),
                    "start": round(cur_start * scale, 4),
                    "end": round(cur_end * scale, 4),
                })
                cur_chars, cur_start, cur_end = [], None, None
        else:
            if cur_start is None:
                cur_start = float(st)
            cur_end = float(en)
            cur_chars.append(ch)

    if cur_chars and cur_start is not None and cur_end is not None:
        words.append({
            "word": "".join(cur_chars),
            "start": round(cur_start * scale, 4),
            "end": round(cur_end * scale, 4),
        })
    return words


def generate_elevenlabs(text: str, out_dir: Path, voice_id: str, model_id: str, tone: str):
    try:
        from elevenlabs.client import ElevenLabs
    except ImportError:
        sys.exit("elevenlabs SDK not installed. Run: .venv\\Scripts\\pip.exe install elevenlabs")

    api_key = os.environ.get("ELEVENLABS_API_KEY")
    if not api_key:
        sys.exit("ELEVENLABS_API_KEY is not set. Add it to .env, use --export-script-only, or pass --draft for free edge-tts.")

    preset = TONE_PRESETS[tone]
    payload_text = text if model_id in ("eleven_v3", "eleven_v4") else re.sub(r"\s+", " ", AUDIO_TAG_RE.sub("", text)).strip()

    client = ElevenLabs(api_key=api_key)
    response = client.text_to_speech.convert_with_timestamps(
        voice_id=voice_id,
        model_id=model_id,
        text=payload_text,
        voice_settings={
            "stability": preset["stability"],
            "similarity_boost": preset["similarity_boost"],
            "style": preset["style"],
            "speed": preset["speed"],
        },
    )

    audio_b64 = getattr(response, "audio_base_64", None) or getattr(response, "audio_base64", None)
    if audio_b64 is None and isinstance(response, dict):
        audio_b64 = response.get("audio_base_64") or response.get("audio_base64")
    if not audio_b64:
        sys.exit("Unexpected ElevenLabs response: missing audio_base_64 payload.")

    audio_bytes = base64.b64decode(audio_b64) if isinstance(audio_b64, str) else audio_b64
    (out_dir / "vo_master.mp3").write_bytes(audio_bytes)

    alignment = getattr(response, "alignment", None)
    if alignment is None and isinstance(response, dict):
        alignment = response.get("alignment")

    if hasattr(alignment, "model_dump"):
        alignment = alignment.model_dump()
    elif hasattr(alignment, "__dict__") and not isinstance(alignment, dict):
        alignment = vars(alignment)

    chars = alignment.get("characters", [])
    if "character_start_times_seconds" in alignment:
        starts = alignment["character_start_times_seconds"]
        ends = alignment["character_end_times_seconds"]
        return chars_to_words(chars, starts, ends, is_ms=False)
    starts = alignment.get("character_start_times_ms", [])
    ends = alignment.get("character_end_times_ms", [])
    return chars_to_words(chars, starts, ends, is_ms=True)


async def _generate_edge_tts_async(text: str, out_dir: Path, edge_voice: str, rate: str) -> list[dict]:
    import edge_tts

    clean_text = re.sub(r"\s+", " ", AUDIO_TAG_RE.sub("", text)).strip()
    communicate = edge_tts.Communicate(clean_text, edge_voice, rate=rate, boundary="WordBoundary")

    words: list[dict] = []
    audio_chunks = bytearray()
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_chunks.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start_sec = chunk["offset"] / 10_000_000.0
            end_sec = (chunk["offset"] + chunk["duration"]) / 10_000_000.0
            words.append({
                "word": chunk["text"],
                "start": round(start_sec, 4),
                "end": round(end_sec, 4),
            })

    (out_dir / "vo_master.mp3").write_bytes(bytes(audio_chunks))
    return words


def main():
    parser = argparse.ArgumentParser(description="Agent 10 Universal Voice Over Generator (ElevenLabs + Script Export + edge-tts draft)")
    parser.add_argument("--script", default=None, help="Path to 05_script.md or plain text script")
    parser.add_argument("--text", default=None, help="Inline script text")
    parser.add_argument("--out-dir", required=True, help="Output directory (e.g. projects/<slug>/audio)")
    parser.add_argument("--voice-id", default=os.environ.get("ELEVENLABS_VOICE_ID", "JBFqnCBsd6RMkjVDRZzb"))
    parser.add_argument("--model", default="eleven_multilingual_v2", help="ElevenLabs model_id (eleven_multilingual_v2, eleven_v3, eleven_v4)")
    parser.add_argument("--tone", choices=list(TONE_PRESETS.keys()), default="documentary", help="Emotion/tone preset for ElevenLabs")
    parser.add_argument("--export-script-only", action="store_true", help="Write elevenlabs_ready_script.md without calling any TTS API")
    parser.add_argument("--draft", action="store_true", help="Use free edge-tts instead of ElevenLabs credits")
    parser.add_argument("--edge-voice", default="id-ID-ArdiNeural", help="edge-tts voice for --draft mode")
    parser.add_argument("--rate", default="+0%", help="Speech rate for --draft mode")
    parser.add_argument("--max-words", type=int, default=5, help="Max words per SRT cue")
    args = parser.parse_args()

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    text = load_script_text(args.script, args.text)
    write_ready_script_md(out_dir, text, args.tone, args.model, args.voice_id)

    if args.export_script_only:
        print(f"ElevenLabs script exported (no API called): {out_dir / 'elevenlabs_ready_script.md'}")
        return

    if args.draft:
        words = asyncio.run(_generate_edge_tts_async(text, out_dir, args.edge_voice, args.rate))
        provider = f"edge-tts ({args.edge_voice})"
    else:
        words = generate_elevenlabs(text, out_dir, args.voice_id, args.model, args.tone)
        provider = f"elevenlabs ({args.model}, tone={args.tone}, voice={args.voice_id})"

    (out_dir / "words.json").write_text(json.dumps(words, indent=2, ensure_ascii=False), encoding="utf-8")
    (out_dir / "subtitles.srt").write_text(build_srt(words, max_words_per_cue=args.max_words), encoding="utf-8")

    duration = words[-1]["end"] if words else 0.0
    print(f"VO generated via {provider}")
    print(f"  Script   : {out_dir / 'elevenlabs_ready_script.md'}")
    print(f"  Audio    : {out_dir / 'vo_master.mp3'}")
    print(f"  Words    : {out_dir / 'words.json'} ({len(words)} words, ~{duration:.2f}s)")
    print(f"  Subtitles: {out_dir / 'subtitles.srt'}")


if __name__ == "__main__":
    main()
