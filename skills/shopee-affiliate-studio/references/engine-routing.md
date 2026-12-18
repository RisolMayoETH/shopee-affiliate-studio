# Hybrid Engine Routing, BT.709 Color Lock & Rendering Pipeline (Remotion + OpenMotion)

Automatically assign and combine **Remotion** and **OpenMotion** in Phase 2 (`campaign.json`) and execute cleanly in Phase 4.

## Engine Selection Matrix

| Assigned Engine | When to Choose Automatically | Production Pipeline |
| --- | --- | --- |
| `remotion` | Video built primarily from 2–5 real smartphone `raw/*.mp4` clips needing tight cuts, animated Bahasa Indonesia word/line subtitles (Preset B Clean Top UGC), Mona VO sync, and safe-zone CTAs. Best for batch consistency across many variants. | Follow installed `remotion-best-practices` / `remotion-markup` / `remotion-render`. Drive cuts, clip paths, captions, and timing from JSON props so multiple videos share one reusable template composition. |
| `openmotion` | Video relies mainly on uploaded **product photos**, stylized 3D/parallax product showcases, bold kinetic typography promos, or adapting an editable OpenMotion ad template without much raw footage. | Follow installed `openmotion` + `openmotion-director` (original) or `openmotion-template-to-video` (catalog template). Import product photos from `<campaignDir>/photos/` via `openmotion_import_assets`, preview in Studio, and export `1080x1920` MP4 via `openmotion_export_request`, then run the BT.709 color-lock pass below. |
| `hybrid` | Best-of-both conversion ad: starts with an eye-catching **OpenMotion** 2.5–3.5s animated hook/comparison intro card (using product photos + bold motion typography) and seamlessly transitions into **Remotion** raw mini-studio demo clips, Indonesian captions, and Shopee CTA outro. | Step 1: Produce & export the motion intro/card in OpenMotion (`1080x1920`, `30fps`) to `<campaignDir>/out/segments/<videoId>-hook.mp4`. Step 2: Reference that segment alongside `raw/*.mp4` inside Remotion `<Sequence>` blocks, mix normalized audio/VO/BGM, and encode with the BT.709 color-lock pass. |

## Fallback & Stability Rules

1. **If OpenMotion MCP tools are not connected in the current session:** Do NOT fail the entire batch. Check whether OpenMotion Studio / MCP is available; if unavailable, either ask the user to refresh MCP Servers or automatically fall back any `openmotion` / `hybrid` graphic hooks to kinetic Remotion compositions while clearly noting the fallback.
2. **Remotion Verified 3-Stage Alpha-PNG Composite + Broadcast BT.709 Color-Lock Pipeline (Windows / VFR Smartphone Clips):**
   - **Stage A (Exact Frame-Aligned Base Cut):** Normalize VFR phone clips to `30fps` BEFORE trimming (`fps=30,trim=start=<sec>:duration=<sec>,setpts=PTS-STARTPTS` and `atrim` inside `ffmpeg -filter_complex`, avoiding input-side `-ss` keyframe snapping which causes `0.5s+` cut-to-caption drift).
   - **Stage B (Transparent PNG Sequence):** Render Remotion overlays (`Config.setVideoImageFormat("png"); Config.setColorSpace("bt709");`) via Chrome with `--sequence --image-format=png --concurrency=2 --gl=angle --timeout=60000` (avoids bundled `ffmpeg.exe`/`chrome-headless-shell` crashes on Windows).
   - **Stage C (Final Composite, Audio Mix & Shopee Broadcast BT.709 Color Lock):**
     Shopee Video aggressively re-encodes uploaded MP4s; without explicit BT.709 TV-range VUI metadata, smartphone videos look washed out/faded after upload. Always apply the BT.709 color-lock flags in Stage C:
     ```bash
     ffmpeg -y -i base_cuts.mp4 -framerate 30 -i overlay_%04d.png -i mixed_audio.wav \
       -filter_complex "[0:v][1:v]overlay=0:0:shortest=1,scale=out_range=tv:out_color_matrix=bt709,eq=saturation=1.06:contrast=1.02:gamma=0.99,format=yuv420p[vout]" \
       -map "[vout]" -map 2:a \
       -c:v libx264 -profile:v high -level 4.2 -crf 17 -preset slow \
       -pix_fmt yuv420p -color_range tv \
       -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
       -bsf:v "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0" \
       -c:a aac -b:a 192k -ar 44100 -ac 2 -movflags +faststart \
       out/v01-product.mp4
     ```
     - Mix audio with `alimiter=limit=0.90:level=false:attack=5:release=60` (see [voiceover-and-audio.md](./voiceover-and-audio.md)).
3. **Mandatory Post-Render Verification (`ffprobe` + `volumedetect`):**
   Every rendered deliverable (`out/v01-*.mp4` .. `out/v10-*.mp4`) MUST pass:
   - `width=1080`, `height=1920` (`9:16` portrait)
   - `r_frame_rate=30/1`
   - `codec_name=h264`, `pix_fmt=yuv420p`, `color_space=bt709`
   - `codec_name=aac`, `sample_rate=44100`, `channels=2`
   - Audio loudness: `mean_volume` between `-16.0 dB` and `-12.0 dB`, `max_volume <= -0.1 dB`
   - Actual duration within `+-0.5s` of target script duration
