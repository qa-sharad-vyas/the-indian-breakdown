# Workspace Agent Rules — The Indian Breakdown

## Master Use Key (`VIDEO_MASTER` / `/video-master`)

Whenever the user types **`VIDEO_MASTER`** or **`/video-master`** (with a prompt or standalone):

1. Immediately load and execute the master orchestrator skill at `C:/Users/Sharad Pareek/.gemini/config/skills/video-master/SKILL.md`.
2. Activate and coordinate all 14 installed video generation & editing skills from `C:/Users/Sharad Pareek/.gemini/config/skills/` in end-to-end order (`video-editing-router` -> `video-planning` -> `voiceover-tts` -> visual route (`remotion-programmatic-video`, `moviepy-python-video`, `screen-recording-demos`, `ffmpeg-essentials`, `vertical-shorts`) + `motion-design-craft` -> `captions-subtitles` + `audio-mixing` -> `platform-export` + `thumbnails` -> `video-qa`).
3. Follow universal pipeline rules: probe inputs before editing, never overwrite raw sources (write drafts to `build/` and deliverables to `out/`), derive visual timing from narration (`scenes.json`), never ship without running `video-qa` (`probe.py` + detectors), and keep `.ai-memory/` updated.

## Installed Video Skills Reference

| Skill | Use when | File |
|---|---|---|
| `video-master` | Master key to recall & run all 14 video skills together | `C:/Users/Sharad Pareek/.gemini/config/skills/video-master/SKILL.md` |
| `video-editing-router` | Entry point: route classification & checks | `C:/Users/Sharad Pareek/.gemini/config/skills/video-editing-router/SKILL.md` |
| `video-planning` | Brief, script, scene table, frame math (`PLAN.md`) | `C:/Users/Sharad Pareek/.gemini/config/skills/video-planning/SKILL.md` |
| `voiceover-tts` | Narration generation, pacing, per-scene timing | `C:/Users/Sharad Pareek/.gemini/config/skills/voiceover-tts/SKILL.md` |
| `remotion-programmatic-video` | React/Remotion code-driven videos | `C:/Users/Sharad Pareek/.gemini/config/skills/remotion-programmatic-video/SKILL.md` |
| `moviepy-python-video` | Python `moviepy 2.x` compositions & text overlays | `C:/Users/Sharad Pareek/.gemini/config/skills/moviepy-python-video/SKILL.md` |
| `motion-design-craft` | Timing, easing, springs, anti-AI-look craft | `C:/Users/Sharad Pareek/.gemini/config/skills/motion-design-craft/SKILL.md` |
| `screen-recording-demos` | Scripted Playwright web app recordings | `C:/Users/Sharad Pareek/.gemini/config/skills/screen-recording-demos/SKILL.md` |
| `ffmpeg-essentials` | Trim, join, resize, compress, speed, fades, GIF | `C:/Users/Sharad Pareek/.gemini/config/skills/ffmpeg-essentials/SKILL.md` |
| `vertical-shorts` | 9:16 Shorts/Reels/TikTok reframing & safe zones | `C:/Users/Sharad Pareek/.gemini/config/skills/vertical-shorts/SKILL.md` |
| `captions-subtitles` | Whisper transcription, SRT/ASS, burned-in captions | `C:/Users/Sharad Pareek/.gemini/config/skills/captions-subtitles/SKILL.md` |
| `audio-mixing` | Ducking, fades, `-14 LUFS` normalization | `C:/Users/Sharad Pareek/.gemini/config/skills/audio-mixing/SKILL.md` |
| `platform-export` | Multi-platform export (`export_platforms.py`) | `C:/Users/Sharad Pareek/.gemini/config/skills/platform-export/SKILL.md` |
| `thumbnails` | Frame extraction, contact sheets, cover images | `C:/Users/Sharad Pareek/.gemini/config/skills/thumbnails/SKILL.md` |
| `video-qa` | Mandatory QA gate (`probe.py`, black/silence/loudness) | `C:/Users/Sharad Pareek/.gemini/config/skills/video-qa/SKILL.md` |
