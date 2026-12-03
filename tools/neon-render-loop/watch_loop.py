"""
Gemini 4 Neon Self-Reviewing Animation Watch & Contact Sheet Utility.
Implements Tricks #10-#15 from the Neon Render Loop:
  - Contact sheet extraction (1 frame/sec grid) via FFmpeg
  - Video review via Gemini 4 Neon at explicit 10 fps (low-res for timing, default for polish)
  - Single-beat slice extraction & 20 fps targeted re-check
  - Reference clip rhythm-to-keys.json extraction

Usage (inside studio .venv):
  .venv/Scripts/python.exe tools/neon-render-loop/watch_loop.py sheet out/scene.mp4 out/sheet.png --fps 60 --tile 5x3
  .venv/Scripts/python.exe tools/neon-render-loop/watch_loop.py watch out/scene.mp4 --keys keys.json --fps 10 --res low
  .venv/Scripts/python.exe tools/neon-render-loop/watch_loop.py slice out/scene.mp4 out/b2.mp4 --start 0.4 --end 1.5 --watch --fps 20
  .venv/Scripts/python.exe tools/neon-render-loop/watch_loop.py ref-keys refs/ref.mp4 --out keys.json
"""

import argparse
import os
import subprocess
import sys
import time
from pathlib import Path

MODEL_ID = "gemini-4-neon"
DEFAULT_REVIEW_PROMPT = Path(__file__).parent / "review_prompt.md"


def get_client():
    try:
        from google import genai
    except ImportError:
        sys.exit("google-genai not installed. Run: .venv\\Scripts\\pip.exe install google-genai")
    if not os.environ.get("GEMINI_API_KEY"):
        sys.exit("GEMINI_API_KEY environment variable is not set (requires paid AI Studio key for Gemini 4 Neon).")
    return genai.Client()


def make_contact_sheet(video_path: str, out_path: str, src_fps: int = 60, tile: str = "5x3", width: int = 360):
    cmd = [
        "ffmpeg", "-y", "-i", video_path,
        "-vf", f"select='not(mod(n\\,{src_fps}))',scale={width}:-1,tile={tile}",
        "-frames:v", "1", out_path,
    ]
    subprocess.run(cmd, check=True)
    print(f"Contact sheet written to: {out_path}")


def slice_beat(video_path: str, out_path: str, start: float, end: float):
    cmd = [
        "ffmpeg", "-y", "-ss", str(start), "-to", str(end),
        "-i", video_path, "-c:v", "libx264", "-an", out_path,
    ]
    subprocess.run(cmd, check=True)
    print(f"Beat slice written to: {out_path}")


def upload_and_wait(client, file_path: str):
    video = client.files.upload(file=file_path)
    while client.files.get(name=video.name).state.name == "PROCESSING":
        time.sleep(3)
    return video


def watch_video(
    video_path: str,
    keys_path: str | None = None,
    fps: int = 10,
    resolution: str = "low",
    thinking_level: str = "medium",
    prompt_path: str = str(DEFAULT_REVIEW_PROMPT),
) -> str:
    client = get_client()
    video = upload_and_wait(client, video_path)
    prompt_text = Path(prompt_path).read_text(encoding="utf-8")
    if keys_path and Path(keys_path).exists():
        keys_text = Path(keys_path).read_text(encoding="utf-8")
        prompt_text = f"keys.json:\n```json\n{keys_text}\n```\n\n{prompt_text}"

    video_part = {
        "type": "video",
        "uri": video.uri,
        "mime_type": "video/mp4",
        "processing": {"type": "static", "fps": fps},
    }
    if resolution in ("low", "medium", "high"):
        video_part["resolution"] = resolution

    review = client.interactions.create(
        model=MODEL_ID,
        input=[
            video_part,
            {"type": "text", "text": prompt_text},
        ],
        generation_config={
            "thinking_level": thinking_level,
            "max_output_tokens": 65536,
        },
    )
    return review.output_text


def extract_reference_keys(ref_path: str, target_fps: int = 60, sample_fps: int = 10) -> str:
    client = get_client()
    ref = upload_and_wait(client, ref_path)
    result = client.interactions.create(
        model=MODEL_ID,
        input=[
            {
                "type": "video",
                "uri": ref.uri,
                "mime_type": "video/mp4",
                "processing": {"type": "static", "fps": sample_fps},
            },
            {
                "type": "text",
                "text": (
                    f"Describe every motion beat in this reference clip as keys at {target_fps} fps. "
                    "Return valid keys.json with fps, durationInFrames, size, and beats "
                    "(each beat having what, keys [{f, ease, ...}], optional contact/stagger). "
                    "Copy ONLY the timing rhythm and easing curves; invent fresh shapes and colors."
                ),
            },
        ],
        generation_config={
            "thinking_level": "high",
            "max_output_tokens": 65536,
        },
    )
    return result.output_text


def main():
    parser = argparse.ArgumentParser(description="Gemini 4 Neon self-review render loop tools")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_sheet = sub.add_parser("sheet", help="Create 1-fps contact sheet via FFmpeg")
    p_sheet.add_argument("video")
    p_sheet.add_argument("out")
    p_sheet.add_argument("--fps", type=int, default=60)
    p_sheet.add_argument("--tile", default="5x3")
    p_sheet.add_argument("--width", type=int, default=360)

    p_watch = sub.add_parser("watch", help="Review rendered MP4 with Gemini 4 Neon at explicit FPS")
    p_watch.add_argument("video")
    p_watch.add_argument("--keys", default=None)
    p_watch.add_argument("--fps", type=int, default=10)
    p_watch.add_argument("--res", choices=["low", "default"], default="low")
    p_watch.add_argument("--thinking", choices=["low", "medium", "high"], default="medium")
    p_watch.add_argument("--log", default=None)

    p_slice = sub.add_parser("slice", help="Slice a single beat and optionally watch at 20 fps")
    p_slice.add_argument("video")
    p_slice.add_argument("out")
    p_slice.add_argument("--start", type=float, required=True)
    p_slice.add_argument("--end", type=float, required=True)
    p_slice.add_argument("--watch", action="store_true")
    p_slice.add_argument("--keys", default=None)
    p_slice.add_argument("--fps", type=int, default=20)

    p_ref = sub.add_parser("ref-keys", help="Extract timing & easing keys.json from a reference clip")
    p_ref.add_argument("ref_video")
    p_ref.add_argument("--out", default=None)
    p_ref.add_argument("--target-fps", type=int, default=60)

    args = parser.parse_args()

    if args.cmd == "sheet":
        make_contact_sheet(args.video, args.out, args.fps, args.tile, args.width)
    elif args.cmd == "watch":
        notes = watch_video(args.video, args.keys, args.fps, args.res, args.thinking)
        print(notes)
        if args.log:
            with open(args.log, "a", encoding="utf-8") as f:
                f.write(notes + "\n\n")
    elif args.cmd == "slice":
        slice_beat(args.video, args.out, args.start, args.end)
        if args.watch:
            notes = watch_video(args.out, args.keys, args.fps, "low", "medium")
            print(notes)
    elif args.cmd == "ref-keys":
        out_text = extract_reference_keys(args.ref_video, args.target_fps)
        if args.out:
            Path(args.out).write_text(out_text, encoding="utf-8")
            print(f"Saved reference keys to: {args.out}")
        else:
            print(out_text)


if __name__ == "__main__":
    main()
