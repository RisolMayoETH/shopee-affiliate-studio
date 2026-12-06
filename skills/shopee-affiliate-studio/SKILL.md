---
name: shopee-affiliate-studio
description: >-
  Turn uploaded Shopee affiliate product photos into a complete up-to-10-video faceless production
  pipeline with anti-duplicate protection: analyze the product, plan up to 10 high-converting short
  video concepts (15-30s) in conversational Bahasa Indonesia, generate a 3-spot faceless smartphone
  camera shot guide with unique 0-3s hooks, audit raw clips against duplicate reuse, and edit
  collected footage into vertical 9:16 MP4 videos using a hybrid Remotion + OpenMotion workflow.
  Use when the user uploads a product photo for Shopee/TikTok affiliate marketing, asks for multiple
  affiliate video concepts + camera advice, or asks to edit raw product clips with Remotion and OpenMotion.
---

# Shopee Affiliate Studio

Produce high-converting, **100% faceless**, **anti-duplicate** vertical (`1080x1920`, `30fps`) Shopee affiliate videos from a product photo through four gated phases.

## Core Defaults (Non-Negotiable Unless User Opts Out)

1. **Language Rule:** Skill instructions are English. **All user-facing deliverables** — product positioning, hooks, voiceover lines, captions, camera tips, and Shopee CTAs — **MUST be written in natural conversational Bahasa Indonesia** for Shopee Video / TikTok Shop buyers.
2. **Faceless-First Default:** Every shot guide, script, and visual direction defaults to **100% faceless framing** (hands-only, POV, tabletop hero, macro close-up, over-shoulder without showing face) unless the user explicitly asks for talking-head shots.
3. **Shopee Anti-Duplicate Protection:** Never reuse the exact same raw clips blindly across 10 videos:
   - Every video with raw footage MUST open with its own **dedicated unique 0–3s hook clip** (`role: "hook"`, `maxUses: 1`, zero overlap).
   - Group filming across **at least 3 distinct spots/surfaces** (`Spot A`, `Spot B`, `Spot C`) for batches of 6–10 videos.
   - Secondary demo/B-roll clips may be used in **at most 2 videos** (`maxUses: 2`), and MUST use **non-overlapping trim windows**, varied editing layouts, and distinct audio/BGM tracks.

## Workflow (4 Phases)

### Phase 1 — Product Intake & Workspace Setup

1. Inspect every uploaded product photo carefully (shape, material, color variants, packaging, visible features, scale cues, background clutter to remove before filming).
2. Ask up to **3 concise clarifying questions** only if missing critical info (e.g., promo price, top real-world benefits); otherwise infer sensibly and state assumptions.
3. Scaffold a dedicated campaign folder:
   ```bash
   node scripts/init-campaign.mjs init "<campaignDir>" "<Product Name>"
   ```
   Copy uploaded product photos into `<campaignDir>/photos/`.

### Phase 2 — Plan Up to 10 Anti-Duplicate Video Concepts

1. Read [references/10-angles-framework.md](./references/10-angles-framework.md), [references/shopee-compliance.md](./references/shopee-compliance.md), and [references/engine-routing.md](./references/engine-routing.md).
2. Select up to **10 distinct angles** (mostly **14–28s**) with varied formats (hands-only UGC, Split-Screen/Before–After, OpenMotion kinetic ad, ASMR/POV).
3. Assign dedicated unique `hook` clips + multi-take `demo`/`broll` clips across **3+ spots** so no clip exceeds `maxUses`.
4. Write:
   - `<campaignDir>/plan/campaign-plan.md` (human-readable Bahasa Indonesia plan).
   - `<campaignDir>/plan/campaign.json` strictly matching [resources/campaign-schema.json](./resources/campaign-schema.json).
5. **Gate:** Run `node scripts/init-campaign.mjs check-raw "<campaignDir>"` to confirm `antiDuplicate.passed === true` before presenting the summary table and asking user approval.

### Phase 3 — 3-Spot Faceless Smartphone Shot Guide

1. Read [references/camera-shot-guide.md](./references/camera-shot-guide.md).
2. Group required faceless clips into `<campaignDir>/plan/shot-list.md` ordered by **Spot A -> Spot B -> Spot C** so the user films smoothly in one ~25–30 minute session without moving lights back and forth.
3. Every entry MUST specify: `raw/clip-XX-<slug>.mp4`, `role` (`hook` / `demo` / `broll`), `spot`, `usedByVideos`, `9:16` framing (no face/mirror reflections), lighting, camera motion, and min duration.
4. **Gate:** Tell the user to save clips to `<campaignDir>/raw/` and pause until confirmed.

### Phase 4 — Raw Audit & Hybrid Editing (Remotion + OpenMotion)

1. Run raw + anti-duplicate audit:
   ```bash
   node scripts/init-campaign.mjs check-raw "<campaignDir>"
   ```
   Confirm zero missing files, zero duplicate violations, and fix any orientation/duration warnings.
2. Route each video per [references/engine-routing.md](./references/engine-routing.md) (`openmotion`, `remotion`, or `hybrid`), varying layout styles and BGM/audio across the batch so Shopee does not treat outputs as duplicates.
3. Enforce [references/shopee-compliance.md](./references/shopee-compliance.md) safe zones (`top >= 265px`, `bottom >= 775px`, `right >= 150px`) and default to **Preset B (Clean Top UGC)**: product shown in action at `0.0s`, borderless white text with dark stroke at `top: 290px` (`58px`/`12px` title, `52px`/`10px` chunks of 2–5 words), zero boxes/emojis/watermarks, no price text by default, and no distracting mid-cut `whoosh` SFX.
4. **Mandatory Verification:** Verify every output MP4 with `ffprobe` (`1080x1920`, `30fps`, H.264 `yuv420p` + AAC), extract keyframes to confirm cut-to-caption sync and crisp outline readability, update `campaign.json` (`status: "rendered"`, `outputPath`), and remind the user to upload gradually (1–2 videos/day).
