#!/usr/bin/env python3
"""Synthesize original long-form documentary ambient music bed matching exact narration length."""
from __future__ import annotations

import json
from pathlib import Path
import numpy as np
import wave

EP_DIR = Path(__file__).resolve().parent.parent.parent
BUILD_DIR = EP_DIR / "build"
AUDIO_DIR = EP_DIR / "assets" / "audio"
SR = 48000


def main() -> None:
    manifest = json.loads((BUILD_DIR / "full_scenes.json").read_text(encoding="utf-8"))
    dur = float(manifest["total_seconds"]) + 1.0
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False, dtype=np.float32)

    # Subtle 16-second harmonic progression (Am -> F -> C -> G low documentary drone)
    cycle = 16.0
    phase_idx = ((t % (cycle * 4)) // cycle).astype(np.int32)
    roots = np.array([110.0, 87.31, 130.81, 98.00], dtype=np.float32)
    fifths = np.array([164.81, 130.81, 196.00, 146.83], dtype=np.float32)
    f1 = roots[phase_idx]
    f2 = fifths[phase_idx]

    # Smooth phase integration so chord switches have zero clicks
    ph1 = 2.0 * np.pi * np.cumsum(f1) / SR
    ph2 = 2.0 * np.pi * np.cumsum(f2) / SR
    ph3 = 2.0 * np.pi * np.cumsum(f1 * 2.0) / SR

    pulse = 0.78 + 0.22 * np.sin(2.0 * np.pi * 0.5 * t)
    sig = (0.48 * np.sin(ph1) + 0.30 * np.sin(ph2) + 0.12 * np.sin(ph3)) * pulse * 0.16

    # Fade in & out
    fi = np.minimum(1.0, t / 2.5)
    fo = np.minimum(1.0, np.maximum(0.0, (dur - t) / 3.0))
    sig = sig * fi * fo

    pcm = np.clip(sig * 32767.0, -32000, 32000).astype(np.int16)
    stereo = np.column_stack([pcm, pcm]).tobytes()

    out_wav = AUDIO_DIR / "ambient_bed_full.wav"
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(stereo)
    print(f"Generated full ambient bed: {out_wav} ({dur:.2f}s)")


if __name__ == "__main__":
    main()
