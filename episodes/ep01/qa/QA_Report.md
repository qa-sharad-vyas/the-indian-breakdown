# QA Report — The Indian Breakdown, Episode 01 (v2 Remotion Master)

**Date:** 2026-12-17  
**Master Deliverable:** `export/TIB_E01_1080p.mp4` (`683.60 s` / `11m 23.60s`, `225.03 MiB`)  
**Teaser Deliverable:** `export/TIB_E01_Trailer.mp4` (`26.50 s`, `10.11 MiB`)  
**Subtitles:** `subtitles/TIB_E01_Hinglish.srt` (`81` cues, UTF-8) + embedded `mov_text` (`hin`) stream  

---

## Release Gate Summary

| Gate | Status | Evidence & Notes |
|---|---|---|
| 1. Source Audit | **PASS** | All 6 official URLs (`S1`–`S6`) verified live on `2026-12-17` via `curl.exe` (all HTTP `200`) and corroborated in `research/source-register.md`. |
| 2. Numeric Audit | **PASS** | Section 4 ledger (`₹1,00,000` take-home, `₹48,000` EMIs, `₹40,000` household/family, `₹10,000` personal/other, `₹98,000` total, `₹2,000` balance, `₹15,000` shock → `-₹13,000` gap) and `S1`–`S6` figures verified across `voiceover.md`, Remotion components (`GraphicsScenesA.tsx`, `GraphicsScenesB.tsx`), `description.md`, and `TIB_E01_Hinglish.srt`. |
| 3. Context Audit | **PASS** | Fictional case studies explicitly labeled `FICTIONAL ILLUSTRATION — NOT A NATIONAL AVERAGE` / `CONCEPTUAL EXAMPLE`; macro vs household denominators explicitly distinguished. |
| 4. Licensing & AI Review | **PROVISIONAL (OWNER CHECK)** | Original Remotion React/SVG motion graphics (`20,508` frames), original Pillow/Matplotlib graphics (`21` files), original synthesized audio (`ambient_bed_full.wav`, `sfx_notification.wav`), and `20` AI-generated documentary stills (`SC01`–`SC06`) + `5` detail crops documented in `assets/licenses/asset-register.csv`. `edge-tts` (`hi-IN-MadhurNeural`) used for rapid local build — verify commercial TTS rights or substitute owner/licensed voice before monetization. Owner branding (`assets/branding/`) not supplied; clean typographic branding used. |
| 5. Visual Audit | **PASS** | Inspected compressed contact sheets `qa/new_broll_sc04_06_sheet.jpg`, `qa/remotion_design_check.jpg`, and final 25-frame `qa/remotion_final_contact_sheet.jpg` (`303 KB`). Caught and fixed 4 layout/timing items before final render (`PlfsSalary` font sizing, `AmitStage1Emis` ticker speed, `LifestyleStaircase` full-width SVG, `EmiCalendar` cell spacing). No watermarks, logos, distorted anatomy, or chart overlaps. |
| 6. Audio Audit | **PASS (TECH) / OWNER LISTEN** | `ebur128`: integrated loudness **`-13.9 LUFS`**, LRA `4.2 LU`, true peak **`-1.5 dBFS`**. `volumedetect`: `mean_volume -16.9 dB`, `max_volume -1.5 dB` (no clipping). `silencedetect`: zero unintended silence `>= 1.5 s`. Full human listening pass pending owner review. |
| 7. Technical Audit | **PASS** | `probe.py` on `TIB_E01_1080p.mp4` (`1920x1080 @ 30.00 fps`, `h264`, `yuv420p`, `bt709 tv`, `aac 48000 Hz stereo`, `mov_text`, `+faststart`, `683.60 s`) and `TIB_E01_Trailer.mp4` (`1920x1080 @ 30.00 fps`, `h264`, `yuv420p`, `aac 48000 Hz stereo`, `26.50 s`) both returned `OK all checks passed` (exit `0`). Zero `blackdetect` (`>= 0.5 s`) triggers; `freezedetect` flagged only intentional post-animation static holds on editorial data charts and title slates (`0` frozen B-roll shots). |
| 8. Owner Watch & Publish | **PENDING OWNER** | Ready for owner full playback review and YouTube Studio upload + AI disclosure selection. |

---

## Defects Identified & Fixed Across v1 → v2 Remotion Upgrade
1. **Remotion FFmpeg `EPIPE` / `0xC0000005` Crash:** Remotion's internal compositor FFmpeg crashed on Windows sandbox; resolved via `--binaries-directory` pointing to system `ffmpeg-9.1` and `--browser-executable` pointing to local Chrome.
2. **Remotion Layout & Ticker Fixes (Caught in `remotion_design_check.jpg`):** Fixed `₹1,00,000` font sizing in `PlfsSalaryScene`, accelerated `AmitStage1EmisScene` counter to `[2, 22]` frames so it lands on `₹52,000` within the `3.6 s` beat, expanded `LifestyleStaircaseScene` SVG to full panel width, and tightened `EmiCalendarScene` cell spacing.
3. **Remotion `yuvj420p` (`pc` range) & `-shortest` 2s Outro Truncation:** Normalized all 10 Remotion scenes to `bt709` `yuv420p` (`tv` range) in parallel and padded audio to `683.600 s` without `-shortest` so the final 2-second hold on `OutroBrandScene` is preserved intact.
4. **Image-Generator Quota Limit (`SC07`–`SC09`):** `SC04`–`SC06` (`9` AI stills) completed before hitting HTTP `429` (`~4h45m` reset) ahead of `SC07`–`SC09`; resolved cleanly with targeted detail crop `sc07_crop_calendar.jpg` + verified `SC01`–`SC06` stills + bespoke animated Remotion data visualizations.
5. **MoviePy Trailer Seek Stall:** Replaced slow MoviePy `VideoFileClip` subclipping with fast-seek FFmpeg (`-ss` before `-i`), rendering `TIB_E01_Trailer.mp4` (`26.50 s`, `10.11 MiB`) cleanly.
