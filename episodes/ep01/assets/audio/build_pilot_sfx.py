#!/usr/bin/env python3
"""Synthesize original royalty-free documentary audio beds and UI SFX for TIB Episode 01."""
from __future__ import annotations

import math
import struct
import wave
from pathlib import Path

SR = 48000
OUT_DIR = Path(__file__).resolve().parent


def write_wav(path: Path, samples: list[float]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        buf = bytearray()
        for s in samples:
            clamped = max(-0.98, min(0.98, s))
            val = int(clamped * 32767)
            buf += struct.pack("<hh", val, val)
        wf.writeframes(bytes(buf))


def make_ambient_bed(duration_s: float = 36.0) -> list[float]:
    """Restrained low midnight-documentary drone + soft 0.5 Hz pulse."""
    n = int(SR * duration_s)
    out = [0.0] * n
    for i in range(n):
        t = i / SR
        fade_in = min(1.0, t / 2.0)
        fade_out = min(1.0, max(0.0, (duration_s - t) / 2.5))
        # Subtle warm A2/E3/B2 documentary harmonic bed + restrained pulse
        pulse = 0.72 + 0.28 * math.sin(2 * math.pi * 0.5 * t)
        drone = (
            0.48 * math.sin(2 * math.pi * 110.0 * t)
            + 0.28 * math.sin(2 * math.pi * 164.81 * t)
            + 0.14 * math.sin(2 * math.pi * 220.0 * t)
            + 0.10 * math.sin(2 * math.pi * 55.0 * t)
        )
        out[i] = 0.16 * drone * pulse * fade_in * fade_out
    return out


def make_notification_ping() -> list[float]:
    """Subtle clean two-tone glass chime (0.7 s)."""
    dur = 0.7
    n = int(SR * dur)
    out = [0.0] * n
    for i in range(n):
        t = i / SR
        env1 = math.exp(-t * 8.0) * min(1.0, t / 0.006)
        env2 = math.exp(-max(0.0, t - 0.09) * 7.0) * (1.0 if t >= 0.09 else 0.0) * min(1.0, max(0.0, (t - 0.09) / 0.006))
        s1 = 0.45 * math.sin(2 * math.pi * 880.0 * t) * env1
        s2 = 0.45 * math.sin(2 * math.pi * 1318.5 * t) * env2
        out[i] = s1 + s2
    return out


def main() -> None:
    write_wav(OUT_DIR / "ambient_pulse_36s.wav", make_ambient_bed(36.0))
    write_wav(OUT_DIR / "sfx_notification.wav", make_notification_ping())
    print("Generated original SFX & ambient bed in", OUT_DIR)


if __name__ == "__main__":
    main()
