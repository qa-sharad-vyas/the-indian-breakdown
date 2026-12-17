# Project State — The Indian Breakdown (Episode 01)

**Last Updated:** 2026-12-17 08:57 IST  
**Workspace:** `d:\VS Code Project\The Indian Breakdown`  
**Topic:** ₹1 Lakh Salary, Phir Bhi Paise Nahi Bachte? | Indian Middle-Class Reality (`10–12 min` Hinglish documentary)

---

## Current Checkpoint

- **Status:** **v2 Remotion Master & Trailer Complete and QA-Verified; Code/Docs Pushed to GitHub (`main`).**
- **Git Repository:** `https://github.com/qa-sharad-vyas/the-indian-breakdown` (`main` branch; excludes `.mp4`, `.wav`, `.mp3`, `.ai-memory/`, `.venv/`, `build/`, `node_modules/`, `remotion/build_bundle/`, `remotion/public/`).
- **Master Video:** `episodes/ep01/export/TIB_E01_1080p.mp4` (`683.60 s` / `11m 23.60s`, `225.03 MiB`, `1920x1080 @ 30.00 fps`, `H.264 yuv420p bt709`, `AAC 48000 Hz stereo`, `-13.9 LUFS`, `-1.5 dBFS` peak, embedded `mov_text` Hinglish subtitle stream + `+faststart`).
- **Teaser Trailer:** `episodes/ep01/export/TIB_E01_Trailer.mp4` (`26.50 s`, `10.11 MiB`, `1920x1080 @ 30.00 fps`, `H.264 yuv420p`, `AAC 48000 Hz stereo`).
- **External Assets:** `subtitles/TIB_E01_Hinglish.srt` (`81` cues), `export/TIB_E01_Thumbnail_Draft.jpg`, `publishing/description.md`, `research/source-register.md`, `assets/licenses/asset-register.csv`, `qa/QA_Report.md`.

---

## Completed Tasks

- [x] **Research & Source Verification:** Verified all 6 official URLs (`S1`–`S6`) live (`research/source-register.md`).
- [x] **Script & Manifest:** Locked `script/voiceover.md`, `script/scene-plan.md`, `build/full_scenes.json` (`48` beats, `683.61 s`), and `remotion/src/scenesData.json` (`20,508` frames).
- [x] **Audio Production:** Synthesized `48` Hinglish narration beats, continuous `assets/audio/full_narration.wav`, `assets/audio/ambient_bed_full.wav`, `assets/audio/sfx_notification.wav`, and mastered `build/full_audio_mix.wav` (`-13.9 LUFS`, `-1.5 dBFS` peak).
- [x] **Subtitles:** Generated synchronized `81`-cue `subtitles/TIB_E01_Hinglish.srt`.
- [x] **B-Roll Visuals (`SC01`–`SC06` + Crops):** Verified `20` AI documentary stills (`sc01_01`..`sc06_03`) + `5` macro/detail crops (`sc04_crop_veggies`, `sc05_crop_car`, `sc07_crop_phone`, `sc07_crop_calc`, `sc07_crop_calendar`).
- [x] **Remotion Motion Graphics Composition & Render:** Built all 10 chapters (`48` beats) in `episodes/ep01/remotion/src/`, rendered `SC01`–`SC10` (`20,508` frames), normalized to `bt709 yuv420p` (`tv` range), and muxed master + trailer via `episodes/ep01/build/render_remotion_scenes.py`.
- [x] **Full `video-qa` Verification Gate:** Passed `probe.py` (exit `0`) on both `TIB_E01_1080p.mp4` and `TIB_E01_Trailer.mp4`, zero `blackdetect` / `silencedetect` triggers, `-13.9 LUFS` / `-1.5 dBFS` loudness verified, and `remotion_final_contact_sheet.jpg` visually inspected clean.

---

## Pending Tasks (Owner Manual / Optional)

- [ ] Owner full playback review and YouTube Studio upload (confirm AI synthetic content disclosure for `SC01`–`SC06` stills and `edge-tts` narration).
- [ ] Optional: Replace provisional `edge-tts` narration (`assets/audio/full_narration.wav`) with owner's recorded voice or licensed commercial TTS API before monetization; supply owner PNG logo/watermark in `assets/branding/` if desired.
- [ ] Optional (when `image-generator` quota resets after ~4h45m): Generate dedicated `SC07`–`SC09` B-roll stills (`9` images) and re-render only `SC07`–`SC09` via `render_remotion_scenes.py --scenes SC07 SC08 SC09 --mux`.

---

## Errors & Resolutions Log

- **2026-12-17 01:16 & 07:27 IST — `image-generator` quota (`HTTP 429`):** `SC01`–`SC06` (`20` stills) completed before quota cap hit ahead of `SC07`–`SC09`. Resolved cleanly using `sc07_crop_calendar.jpg` + existing verified stills + animated Remotion data graphics.
- **2026-12-17 07:36 IST — Remotion FFmpeg `EPIPE` / `0xC0000005`:** Resolved via `--binaries-directory` pointing to local `ffmpeg-9.1` and `--browser-executable` pointing to local Chrome.
- **2026-12-17 08:25 IST — `yuvj420p` (`pc` range) & `-shortest` 2s truncation:** Resolved by normalizing `SC01`–`SC10` to `bt709 yuv420p` (`tv` range) in parallel and padding audio to `683.600 s`.
- **2026-12-17 08:55 IST — MoviePy trailer seek hang:** Replaced MoviePy subclipping in `build_trailer()` with fast-seek FFmpeg (`-ss` before `-i`).

---

## Recovery Instructions

1. Read `PROJECT_STATE.md` and `.ai-memory/SESSION_HANDOFF.md`.
2. All 10 rendered scene caches (`build/remotion_SC01.mp4`..`SC10.mp4` and `remotion_bt709_SC01.mp4`..`SC10.mp4`) and audio (`full_audio_mix.wav`) are preserved on disk.
3. To re-render any individual scene after a visual/asset update without redoing the rest of the episode, run:
   `.\.venv\Scripts\python.exe episodes/ep01/build/render_remotion_scenes.py --scenes SC07 --mux`
4. Always run `probe.py`, `ebur128`, `blackdetect`, `silencedetect`, and compressed contact-sheet inspection after any re-mux.
