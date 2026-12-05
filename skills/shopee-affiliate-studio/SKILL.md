---
name: shopee-affiliate-studio
description: >-
  Turn uploaded Shopee affiliate product photos into a complete up-to-10-video production pipeline:
  analyze the product, plan up to 10 high-converting short video concepts (15-30s) in conversational
  Bahasa Indonesia, generate a consolidated smartphone camera shot guide before filming, and edit
  collected raw clips into vertical 9:16 MP4 videos using a hybrid Remotion + OpenMotion workflow.
  Use when the user uploads a product photo for Shopee/TikTok affiliate marketing, asks for multiple
  affiliate video concepts + camera advice, or asks to edit raw product clips with Remotion and OpenMotion.
---

# Shopee Affiliate Studio

Produce high-converting vertical (`1080x1920`, `30fps`) Shopee affiliate videos from a product photo through four gated phases.

## Language Rule

- Skill files and technical tooling are English.
- **All user-facing creative deliverables** — product positioning, hooks, spoken voiceover lines, on-screen captions, camera instructions, and Shopee CTAs — **MUST be written in natural conversational Bahasa Indonesia** tailored to Shopee Video / TikTok Shop buyers, unless the user explicitly asks for another language.

## Workflow (4 Phases)

### Phase 1 — Product Intake & Workspace Setup

1. Inspect every uploaded product photo carefully (shape, material, color variants, packaging, visible features, scale cues, flaws to avoid showing).
2. Ask up to **3 concise clarifying questions** only if missing critical info (e.g., selling price/promo range, main target buyer, or top 1–2 real-world benefits); otherwise infer sensibly and state assumptions.
3. Scaffold a dedicated campaign folder:
   ```bash
   node scripts/init-campaign.mjs init "<campaignDir>" "<Product Name>"
   ```
   Copy or save uploaded product photos into `<campaignDir>/photos/`.

### Phase 2 — Plan Up to 10 Affiliate Video Concepts

1. Read [references/10-angles-framework.md](./references/10-angles-framework.md), [references/shopee-compliance.md](./references/shopee-compliance.md), and [references/engine-routing.md](./references/engine-routing.md).
2. Select up to **10 distinct angles** suited to the product (avoid repeating the same hook or structure). Keep target durations mostly between **15s and 30s** (8–15s allowed for pure visual/ASMR impulse products).
3. Write:
   - `<campaignDir>/plan/campaign-plan.md` (human-readable Bahasa Indonesia plan: angle, duration target, 0–3s hook, timed beat breakdown, CTA, and assigned engine: `remotion`, `openmotion`, or `hybrid`).
   - `<campaignDir>/plan/campaign.json` strictly matching [resources/campaign-schema.json](./resources/campaign-schema.json).
4. **Gate:** Present the summary table of concepts to the user and ask them to confirm/trim which video IDs (`v01`–`v10`) they want to film.

### Phase 3 — Consolidated Smartphone Shot Guide

1. Read [references/camera-shot-guide.md](./references/camera-shot-guide.md).
2. Deduplicate visual needs across all approved concepts into **one single-session shooting checklist** (`<campaignDir>/plan/shot-list.md`) so the user sets up lighting once and films every needed raw clip efficiently.
3. Every shot entry MUST specify:
   - Exact target filename: `raw/clip-XX-<slug>.mp4`
   - Used by which video IDs (`v01`, `v04`, etc.)
   - Smartphone orientation (`9:16` vertical, `1080x1920`, `30/60fps`), angle, distance, camera movement, lighting note, and minimum duration in seconds.
4. **Gate:** Tell the user where to place recorded clips (`<campaignDir>/raw/`) and pause until they confirm raw footage is ready.

### Phase 4 — Raw Audit & Hybrid Editing (Remotion + OpenMotion)

1. Run the raw footage audit before editing:
   ```bash
   node scripts/init-campaign.mjs check-raw "<campaignDir>"
   ```
   Report missing clips, horizontal clips (`width > height`), or clips shorter than `1.5s`.
2. Follow [references/engine-routing.md](./references/engine-routing.md) to route each approved video:
   - **`openmotion`**: Invoke the installed OpenMotion skills (`openmotion-director`, `openmotion-template-to-video`, `openmotion-production`) and OpenMotion MCP tools to render motion-graphic hero ads or photo-driven showcases.
   - **`remotion`**: Assemble raw smartphone clips, hook banners, Indonesian animated captions, price callouts, and Shopee safe-zone CTAs via `remotion-best-practices`.
   - **`hybrid`**: Produce high-impact hook/outro motion segments in OpenMotion, import those exported clips into `<campaignDir>/out/` or Remotion `public/`, and composite seamlessly with raw demos + synchronized Indonesian captions in Remotion.
3. Enforce [references/shopee-compliance.md](./references/shopee-compliance.md) safe zones (`top >= 150px`, `bottom >= 340px`, `right >= 140px`) on all text/CTA overlays.
4. **Mandatory Verification:** Verify every final MP4 with `ffprobe` (`1080x1920`, `30fps`, H.264 `yuv420p` + AAC audio, exact planned duration, zero missing frames) and update `status` / `outputPath` in `<campaignDir>/plan/campaign.json` before presenting final clickable file paths.
