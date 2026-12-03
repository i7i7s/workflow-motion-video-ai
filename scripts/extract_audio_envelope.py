"""
Deterministic Audio-Reactive Envelope Extractor (Python + FFmpeg + NumPy)
Extracts per-frame RMS, Bass (20-200Hz), Mid/Voice (250-3500Hz), Treble (4k-14kHz),
and transient Onset spikes at exact video FPS (default 60fps) into audio/envelope.json.

Usage:
  .venv/Scripts/python scripts/extract_audio_envelope.py --audio audio/mix_master.wav --out audio/envelope.json --fps 60
"""
import argparse
import json
import subprocess
from pathlib import Path
import numpy as np

SR = 48000


def decode_mono_pcm(audio_path: Path) -> np.ndarray:
    cmd = [
        "ffmpeg", "-v", "error", "-i", str(audio_path),
        "-ac", "1", "-ar", str(SR), "-f", "f32le", "pipe:1",
    ]
    res = subprocess.run(cmd, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    return np.frombuffer(res.stdout, dtype=np.float32)


def norm01(arr: np.ndarray, p_high: float = 98.5) -> np.ndarray:
    if len(arr) == 0:
        return arr
    hi = float(np.percentile(arr, p_high))
    if hi < 1e-8:
        return np.zeros_like(arr)
    return np.clip(arr / hi, 0.0, 1.0)


def extract_envelope(audio_path: Path, fps: int = 60) -> dict:
    samples = decode_mono_pcm(audio_path)
    duration = len(samples) / SR
    hop = int(round(SR / fps))
    win = max(hop * 2, 2048)
    frame_count = max(1, int(round(duration * fps)))

    freqs = np.fft.rfftfreq(win, d=1.0 / SR)
    hann = np.hanning(win)
    bass_mask = (freqs >= 20) & (freqs <= 200)
    mid_mask = (freqs >= 250) & (freqs <= 3500)
    treble_mask = (freqs >= 4000) & (freqs <= 14000)

    rms_arr = np.zeros(frame_count, dtype=np.float64)
    bass_arr = np.zeros(frame_count, dtype=np.float64)
    mid_arr = np.zeros(frame_count, dtype=np.float64)
    treble_arr = np.zeros(frame_count, dtype=np.float64)

    for f in range(frame_count):
        center = f * hop
        i0 = max(0, center - win // 2)
        chunk = samples[i0 : i0 + win]
        if len(chunk) < win:
            chunk = np.pad(chunk, (0, win - len(chunk)))
        rms_arr[f] = float(np.sqrt(np.mean(chunk * chunk)))
        spec = np.abs(np.fft.rfft(chunk * hann))
        bass_arr[f] = float(np.mean(spec[bass_mask]))
        mid_arr[f] = float(np.mean(spec[mid_mask]))
        treble_arr[f] = float(np.mean(spec[treble_mask]))

    rms_n = norm01(rms_arr)
    bass_n = norm01(bass_arr)
    mid_n = norm01(mid_arr)
    treble_n = norm01(treble_arr)

    # Positive first-difference onset flux (catches voice hits, mechanical clicks & music beats)
    diff = np.maximum(0.0, np.diff(rms_n, prepend=rms_n[0]))
    onset_n = norm01(diff, p_high=99.0)

    frames = [
        {
            "rms": round(float(rms_n[i]), 3),
            "bass": round(float(bass_n[i]), 3),
            "mid": round(float(mid_n[i]), 3),
            "treble": round(float(treble_n[i]), 3),
            "onset": round(float(onset_n[i]), 3),
        }
        for i in range(frame_count)
    ]

    return {
        "source": audio_path.name,
        "fps": fps,
        "duration": round(duration, 3),
        "frameCount": frame_count,
        "frames": frames,
    }


def main():
    parser = argparse.ArgumentParser(description="Extract deterministic audio-reactive envelope JSON")
    parser.add_argument("--audio", required=True, help="Input WAV/MP3 audio file")
    parser.add_argument("--out", required=True, help="Output envelope.json path")
    parser.add_argument("--fps", type=int, default=60, help="Target video FPS (default 60)")
    args = parser.parse_args()

    audio_path = Path(args.audio).resolve()
    out_path = Path(args.out).resolve()
    out_path.parent.mkdir(parents=True, exist_ok=True)

    data = extract_envelope(audio_path, fps=args.fps)
    out_path.write_text(json.dumps(data, indent=2), encoding="utf-8")
    print(f"[OK] Extracted {data['frameCount']} audio-reactive frames ({data['duration']}s @ {data['fps']}fps) -> {out_path}")


if __name__ == "__main__":
    main()
