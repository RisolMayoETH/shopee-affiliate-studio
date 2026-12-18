# Shopee Affiliate Studio

An Agent Skill that turns a single product photo into a **complete up-to-10-video Shopee Affiliate campaign**: strategy, Indonesian conversion scripts, a consolidated smartphone shot list, and hybrid video production using **Remotion** and **OpenMotion**.

## Workflow Overview

1. **Product Intake (Photo Analysis)** — Upload a product photo (plus optional price/link/USP). The agent identifies buyer pain points, key visual proofs, and initializes a **100% faceless-first** campaign workspace.
2. **10-Video Campaign Plan** — Plans up to 10 distinct 15–30s concepts using different psychological angles (*Problem–Solution*, *Unboxing POV*, *Before–After*, *Stress Test*, *Price vs Value*, etc.) with Bahasa Indonesia hooks, scripts, and Shopee CTAs.
3. **Single Mini-Studio Smartphone Cinematography Guide** — Designed for **1 fixed compact tabletop mini-studio** (matte desk mat + back frame + corner plants + soft light). Rotates **4 Camera Height Zones** (`Eye-Level`, `45° POV`, `90° Top-Down`, `Macro 2x`), **14 creative tabletop camera movements** (`plant-parallax-pan`, `foreground-depth-showcase`, `push-in-glide`, `low-angle-tilt-up`, `hand-cover-wipe`, `table-drop-match`, `rack-focus-shift`, `orbit-arc-spin`, `whip-pan-cut`, `snap-transform-cut`, etc.), and **unique 0–3s hook clips** so all 10 videos feel fresh and pass Shopee Video's anti-duplicate checks without moving rooms.
4. **Raw & Anti-Duplicate Audit + Hybrid Production (Remotion + OpenMotion + BT.709 + Mona VO)** — Runs automated `ffprobe` + anti-duplicate checks on `campaign.json` & `raw/`, supports both **tactile tabletop ASMR** and **expressive Indonesian Mona VO (`scripts/generate-vo.mjs`)**, and encodes every MP4 with **Broadcast BT.709 `yuv420p` VUI color lock** so colors stay vivid after Shopee Video upload:
   - **Remotion**: fast batch assembly of raw smartphone footage, animated Indonesian captions, price tags, and Shopee safe-zone CTAs.
   - **OpenMotion**: high-impact 3D/typography hero motion ads, product-photo showcases, and graphic hooks.
   - **Hybrid**: OpenMotion hero hook/outro cards composited seamlessly with Remotion raw footage and captions.

## Installation

Install directly from GitHub via Skills CLI:

```bash
npx skills add RisolMayoETH/shopee-affiliate-studio
```

Or copy `skills/shopee-affiliate-studio/` manually into your workspace `.agents/skills/` directory (or global `~/.gemini/config/skills/`).

## Prerequisites

- **Node.js >= 20** (for running helper scripts and Remotion / OpenMotion)
- **FFmpeg & FFprobe** on `PATH` (for raw clip auditing and MP4 verification)
- **Remotion** workspace / `remotion-best-practices` skills (for data-driven raw footage assembly)
- **OpenMotion** Studio + MCP tools (`openmotion` / `openmotion-director` / `openmotion-template-to-video`) for motion graphics & hybrid hero intros (optional if producing Remotion-only batches)

## Repository Structure

```text
shopee-affiliate-studio/
├── README.md
└── skills/
    └── shopee-affiliate-studio/
        ├── SKILL.md
        ├── references/
        │   ├── 10-angles-framework.md
        │   ├── camera-shot-guide.md
        │   ├── engine-routing.md
        │   ├── shopee-compliance.md
        │   └── voiceover-and-audio.md
        ├── resources/
        │   └── campaign-schema.json
        └── scripts/
            ├── generate-vo.mjs
            └── init-campaign.mjs
```

## Example Prompts

- *(Indonesian)*: *"Pakai skill shopee-affiliate-studio, ini foto produk botol minum 1L Rp49.000. Tolong buatkan konsep sampai 10 video affiliate Shopee dan panduan syuting HP-nya."*
- *(English)*: *"Use shopee-affiliate-studio on this product photo and plan a 10-video Shopee affiliate batch + camera shot list."*
