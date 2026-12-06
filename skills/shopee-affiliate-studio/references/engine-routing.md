# Hybrid Engine Routing (Remotion + OpenMotion)

Automatically assign and combine **Remotion** and **OpenMotion** in Phase 2 (`campaign.json`) and execute cleanly in Phase 4.

## Engine Selection Matrix

| Assigned Engine | When to Choose Automatically | Production Pipeline |
| --- | --- | --- |
| `remotion` | Video built primarily from 2–5 real smartphone `raw/*.mp4` clips needing tight cuts, animated Bahasa Indonesia word/line subtitles, price stickers, and safe-zone CTAs. Best for batch consistency across many variants. | Follow installed `remotion-best-practices` / `remotion-markup` / `remotion-render`. Drive cuts, clip paths, captions, and timing from JSON props so multiple videos share one reusable template composition. |
| `openmotion` | Video relies mainly on uploaded **product photos**, stylized 3D/parallax product showcases, bold kinetic typography promos, or adapting an editable OpenMotion ad template without much raw footage. | Follow installed `openmotion` + `openmotion-director` (original) or `openmotion-template-to-video` (catalog template). Import product photos from `<campaignDir>/photos/` via `openmotion_import_assets`, preview in Studio, and export 1080x1920 MP4 via `openmotion_export_request`. |
| `hybrid` | Best-of-both conversion ad: starts with an eye-catching **OpenMotion** 2.5–3.5s animated hook/price/comparison intro card (using product photos + bold motion typography) and seamlessly transitions into **Remotion** raw demo clips, Indonesian captions, and Shopee CTA outro. | Step 1: Produce & export the motion intro/card in OpenMotion (`1080x1920`, `30fps`) to `<campaignDir>/out/segments/<videoId>-hook.mp4`. Step 2: Copy/reference that rendered segment alongside `raw/*.mp4` inside Remotion `<Sequence>` blocks, mix normalized audio/SFX, and render the complete MP4. |

## Fallback & Stability Rules

1. **If OpenMotion MCP tools are not connected in the current session:** Do NOT fail the entire batch. Check whether OpenMotion Studio / MCP is available; if unavailable, either ask the user to refresh MCP Servers or automatically fall back any `openmotion` / `hybrid` graphic hooks to kinetic Remotion compositions while clearly noting the fallback.
2. **Remotion Verified 3-Stage Alpha-PNG Composite Pipeline (Windows / VFR Smartphone Clips):**
   - **Stage A (Exact Frame-Aligned Base Cut):** Normalize VFR phone clips to `30fps` BEFORE trimming (`fps=30,trim=start=<sec>:duration=<sec>,setpts=PTS-STARTPTS` and `atrim` inside `ffmpeg -filter_complex`, avoiding input-side `-ss` keyframe snapping which causes 0.5s+ cut-to-caption drift).
   - **Stage B (Transparent PNG Sequence):** Render Remotion overlays via system Chrome with `--sequence --image-format=png --concurrency=2 --gl=angle --timeout=60000` (avoids Remotion's bundled `ffmpeg.exe`/`chrome-headless-shell` crashes on Windows).
   - **Stage C (Final Composite & Audio Mix):** Composite `[0:v][1:v]overlay=0:0:shortest=1,format=yuv420p` and mix normalized natural audio + BGM + optional `pop` SFX via `ffmpeg` (`libx264 -crf 18 -preset veryfast`, `aac 192k`, `-movflags +faststart`).
3. **Mandatory Post-Render Verification (`ffprobe`):**
   Every rendered deliverable (`out/v01-*.mp4` .. `out/v10-*.mp4`) MUST pass:
   - `width=1080`, `height=1920` (`9:16` portrait)
   - `r_frame_rate=30/1`
   - `codec_name=h264` (`yuv420p`) + `codec_name=aac` (`44100 Hz` stereo audio present)
   - Actual duration within `+-0.5s` of target script duration
