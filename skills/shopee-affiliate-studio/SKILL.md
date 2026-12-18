---
name: shopee-affiliate-studio
description: >-
  Turn uploaded Shopee affiliate product photos into a complete up-to-10-video faceless production
  pipeline filmed inside a SINGLE compact tabletop mini-studio with anti-duplicate protection:
  analyze the product, plan up to 10 high-converting short video concepts (15-30s) in conversational
  Bahasa Indonesia, generate a Single Mini-Studio smartphone cinematography & camera-movement guide
  (4 camera height zones + 14 creative tabletop camera moves + unique 0-3s hooks), audit raw clips
  against duplicate reuse, and edit collected footage into vertical 9:16 MP4 videos using a hybrid
  Remotion + OpenMotion workflow.
  Use when the user uploads a product photo for Shopee/TikTok affiliate marketing, asks for multiple
  affiliate video concepts + camera movement advice, or asks to edit raw product clips with Remotion
  and OpenMotion.
---

# Shopee Affiliate Studio

Produce high-converting, **100% faceless**, **anti-duplicate** vertical (`1080x1920`, `30fps`) Shopee affiliate videos from a product photo — **all filmed inside 1 compact tabletop mini-studio** — through four gated phases.

## Core Defaults (Non-Negotiable Unless User Opts Out)

1. **Language Rule:** Skill instructions are English. **All user-facing deliverables** — product positioning, hooks, voiceover lines, captions, camera movement instructions, and Shopee CTAs — **MUST be written in natural conversational Bahasa Indonesia** for Shopee Video / TikTok Shop buyers.
2. **Faceless-First Single Mini-Studio Default:** Every shot guide, script, and visual direction defaults to **100% faceless framing** filmed in **1 fixed tabletop mini-studio** (`studioMode: "single-mini-studio"` — matte tabletop mat, minimalist back frame, small corner plants, soft front/overhead lighting). Do **NOT** ask the user to move across 3 separate rooms unless they explicitly request `multi-spot`.
3. **Shopee Anti-Duplicate Protection (Single Mini-Studio Method):** Never reuse the exact same raw clips blindly across 10 videos:
   - Every video with raw footage MUST open with its own **dedicated unique 0–3s hook clip** (`role: "hook"`, `maxUses: 1`, zero overlap) using a distinct **camera movement + opening action**.
   - Across batches of 6–10 videos in 1 mini-studio, rotate **at least 3–4 Camera Height Zones** (`zone-1-eye-level`, `zone-2-pov-45`, `zone-3-top-down`, `zone-4-macro-2x`) and **at least 5 distinct `cameraMove` styles** from [references/camera-shot-guide.md](./references/camera-shot-guide.md) (`plant-parallax-pan`, `foreground-depth-showcase`, `push-in-glide`, `low-angle-tilt-up`, `top-down-flatlay`, `hand-cover-wipe`, `table-drop-match`, `rack-focus-shift`, `orbit-arc-spin`, `whip-pan-cut`, `snap-transform-cut`, `macro-texture-glide`, `pull-out-reveal`, `pov-unboxing-asmr`).
   - Secondary demo/B-roll clips may be used in **at most 2 videos** (`maxUses: 2`), and MUST use **non-overlapping trim windows**, varied editing layouts, and distinct audio/BGM tracks.

## Workflow (4 Phases)

### Phase 1 — Product Intake & Workspace Setup

1. Inspect every uploaded product photo carefully (shape, material, color variants, packaging/box, visible features, scale cues, glossy surfaces that could reflect the camera).
2. Ask up to **3 concise clarifying questions** only if missing critical info (e.g., top real-world benefits or whether the user has a tripod/overhead arm/turntable); otherwise infer sensibly and state assumptions.
3. Scaffold a dedicated campaign folder:
   ```bash
   node scripts/init-campaign.mjs init "<campaignDir>" "<Product Name>"
   ```
   Copy uploaded product photos into `<campaignDir>/photos/`.

### Phase 2 — Plan Up to 10 Anti-Duplicate Video Concepts

1. Read [references/10-angles-framework.md](./references/10-angles-framework.md), [references/camera-shot-guide.md](./references/camera-shot-guide.md), [references/shopee-compliance.md](./references/shopee-compliance.md), and [references/engine-routing.md](./references/engine-routing.md).
2. Select up to **10 distinct angles** (mostly **14–28s**) with varied formats (hands-only UGC, Split-Screen/Before–After, OpenMotion kinetic ad, ASMR/POV).
3. Assign dedicated unique `hook` clips + multi-take `demo`/`broll` clips inside the single mini-studio, rotating **`cameraZone`** (`zone-1-eye-level`..`zone-4-macro-2x`) and **`cameraMove`** (at least 5 distinct moves across 6–10 videos) so no clip exceeds `maxUses`.
4. Write:
   - `<campaignDir>/plan/campaign-plan.md` (human-readable Bahasa Indonesia plan).
   - `<campaignDir>/plan/campaign.json` strictly matching [resources/campaign-schema.json](./resources/campaign-schema.json).
5. **Gate:** Run `node scripts/init-campaign.mjs check-raw "<campaignDir>"` to confirm `antiDuplicate.passed === true` before presenting the summary table and asking user approval.

### Phase 3 — Single Mini-Studio Smartphone Camera Movement Guide

1. Read [references/camera-shot-guide.md](./references/camera-shot-guide.md).
2. Group required faceless clips into `<campaignDir>/plan/shot-list.md` ordered by **Camera Height Zone** (`Zone 1: Eye-Level` -> `Zone 2: 45° POV` -> `Zone 3: 90° Top-Down` -> `Zone 4: Tight Macro 2x`) so the user films smoothly in **one ~20–30 minute session at the exact same mini-studio table** without moving rooms or constantly re-adjusting tripod height!
3. Every entry MUST specify in clear, actionable Bahasa Indonesia:
   - `raw/clip-XX-<slug>.mp4`, `role` (`hook` / `demo` / `broll`), `cameraZone`, **`cameraMove`** (exact move name from the 14-move library), `fps` (`30fps` or `60fps`), `lens` (`1x` or `2x`), `usedByVideos`, **step-by-step hand & phone movement instructions** (where to hold the phone, start/end position, foreground/background staging like box-behind + product-in-hand, buffer 2s), and min duration.
4. **Gate:** Tell the user to save clips to `<campaignDir>/raw/` and pause until confirmed.

### Phase 4 — Raw Audit & Hybrid Editing (Remotion + OpenMotion)

1. Run raw + anti-duplicate audit:
   ```bash
   node scripts/init-campaign.mjs check-raw "<campaignDir>"
   ```
   Confirm zero missing files, zero duplicate violations, sufficient camera-move/zone variety, and fix any orientation/duration warnings.
2. Route each video per [references/engine-routing.md](./references/engine-routing.md) (`openmotion`, `remotion`, or `hybrid`), varying layout styles and audio modes per [references/voiceover-and-audio.md](./references/voiceover-and-audio.md) (real tabletop ASMR vs expressive ElevenLabs Mona VO via `scripts/generate-vo.mjs` + ducked BGM) so Shopee does not treat outputs as duplicates.
3. Enforce [references/shopee-compliance.md](./references/shopee-compliance.md) safe zones (`top >= 265px`, `bottom >= 775px`, `right >= 150px`) and default to **Preset B (Clean Top UGC)**: product shown in action at `0.0s`, borderless white text with dark stroke at `top: 290px` (`58px`/`12px` title, `52px`/`10px` chunks of 2–5 words), zero boxes/emojis/watermarks, no price text by default, and no distracting mid-cut `whoosh` SFX.
4. **Broadcast BT.709 Color Lock & Mandatory Verification:** Encode every final MP4 with the **BT.709 `yuv420p` VUI color-lock pass** (`h264_metadata` in `references/engine-routing.md`) so colors never fade on Shopee Video. Verify every output MP4 with `ffprobe` (`1080x1920`, `30fps`, H.264 `yuv420p` `bt709` + AAC `44100Hz` stereo) and `volumedetect` (`mean_volume` `-16..-12 dB`, `max_volume <= -0.1 dB`), extract keyframes to confirm cut-to-caption sync and crisp outline readability above Shopee's bottom UI, update `campaign.json` (`status: "rendered"`, `outputPath`), and remind the user to upload gradually (1–2 videos/day).
