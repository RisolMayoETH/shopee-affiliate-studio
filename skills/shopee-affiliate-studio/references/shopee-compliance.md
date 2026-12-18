# Shopee Video Safe Zones, Compliance & Anti-Duplicate Rules

All vertical `1080x1920` affiliate videos MUST stay inside Shopee safe zones, avoid overclaim copy, and pass originality/anti-duplicate checks.

## 1080x1920 Safe-Zone Margins (Calibrated Against Live Shopee Video UI)

| Edge | Reserved UI Overlay on Shopee Video | Required Safe Padding |
| --- | --- | --- |
| **Top** (`y < 250px`) | Status bar, Back button, `Cari` search bar | Start hooks/badges at **`y >= 265px`** |
| **Bottom** (`y > 1180px`) | Expanded `"Garansi Harga Terbaik"` / `"Diskon"` product tag, `Beli Sekarang` button, `@username`, caption | Keep ALL subtitles & CTA strips at **`y <= 1145px`** (**`bottom >= 775px`**) — NEVER place subtitles near bottom where they collide with the Shopee product link! |
| **Right** (`x > 930px`) | Like, Comment, Share, Orange basket icon stack | Keep badges/subtitles within `x <= 930px` (**`right >= 150px`**) |
| **Left** (`x < 48px`) | Screen edge breathing margin | Minimum `left >= 56px` |

## Minimal-Emoji Clean Typography & Preset B (Centang Emas UGC Standard)

1. **Default Style — Preset B (Clean Top UGC):**
   - Use **borderless white sentence-case text with a crisp dark outline** (`paintOrder: "stroke fill"`) positioned cleanly at the top safe zone (`top: 290px`, `left: 60px`, `right: 144px`), leaving the entire middle & bottom product demo unobstructed:
     - **Opening Title (`0.0–1.5s`):** `fontSize: 58`, `WebkitTextStroke: "12px rgba(15,23,42,0.92)"`.
     - **Caption Chunks (`2–5` words):** `fontSize: 52`, `WebkitTextStroke: "10px rgba(15,23,42,0.92)"`.
   - **No boxes, no pill badges, no oversized CTA cards, no watermarks by default**, and **zero emojis**.
   - **1.5s Opening Title -> 2–5 Word Rapid Chunks:** Show a concise plain title for the first `1.5s`, then switch rapidly to `2–5 word` spoken/action chunks synced cleanly to scene cuts.
   - **Product in Action at `0.0s`:** Always open immediately with the product in motion (never waste the first 2–3s without showing the item).
   - **No Price in Video Text by Default:** Omit price numbers from on-screen titles and captions unless the user explicitly asks to display price (Shopee's dynamic product card already shows live promo pricing).
   - **Clean Audio Rule:** Avoid harsh/distracting `whoosh` transition SFX between raw cuts; preserve natural product audio (ASMR clicks/sprays/zips), subtle `pop` accents only where helpful, low-volume BGM, or casual natural voiceover.
   - **Natural Closing Line:** Close cleanly with a short, price-free Shopee prompt (*"Yuk cek detailnya di keranjang bawah"*) sitting safely above Shopee's real product anchor card.

## Shopee Anti-Duplicate & Originality Compliance (Single Mini-Studio Ready)

Shopee Video checks visual frame similarity (heaviest in the first 3 seconds), clip sequence overlap, and audio fingerprints. Even when filming all videos in **1 compact tabletop mini-studio**, you stay 100% original by enforcing these 5 layers:

1. **Unique First 3 Seconds (`maxUses: 1`):** Never start two videos in a batch with the same raw opening clip, same opening movement, or identical animated hook card.
2. **Rotate 4 Camera Height Zones + 5+ Camera Movements:** Inside the same mini-studio, rotate `zone-1-eye-level` (low horizontal), `zone-2-pov-45` (45° hands-on), `zone-3-top-down` (90° flat-lay — hides wall/frame completely!), and `zone-4-macro-2x` (tight bokeh detail) combined with at least **5 distinct `cameraMove` styles** (`plant-parallax-pan`, `foreground-depth-showcase`, `hand-cover-wipe`, `table-drop-match`, `low-angle-tilt-up`, `orbit-arc-spin`, `rack-focus-shift`, etc.).
3. **Optional 5-Second Micro-Staging:** Between groups of clips on the same table, optionally place/remove the product box behind it, shift the corner plant, or flip a 2-sided desk mat for even stronger visual variety without leaving the mini-studio.
4. **Multi-Take Key Proofs & Strict Reuse Limit (`<= 2`):** Record separate takes from different zones for high-impact demos (e.g., spray test from `zone-2-pov-45` vs `zone-4-macro-2x`). If any B-roll clip appears twice, use strictly non-overlapping `trimStartSec`–`trimEndSec` slices.
5. **Vary Editing Style, Audio & Upload Cadence:** Mix visual formats across the batch, use distinct BGM tracks per video, and publish **1–2 videos per day** spaced apart rather than dumping 10 videos in one hour.

## Shopee Affiliate Copywriting Rules

1. **No Unverified Medical or Absolute Claims:** Avoid *"pasti sembuh"*, *"100% ampuh selamanya"*, or fake specs not seen/confirmed on the product.
2. **No External Watermarks / Off-Platform Links:** Keep CTAs inside Shopee (**keranjang bawah**, **keranjang oranye**, **cek tag produk**).
3. **Honest Limitations Build Trust:** Mention real power type/size/scent-type limits candidly.

## High-Converting Bahasa Indonesia CTA Patterns

- Curiosity: *"Penasaran detail & variannya? Cek detailnya di keranjang bawah ya."*
- Solution: *"Biar gak ribet lagi, langsung cek detailnya di keranjang bawah!"*
- Honest Review: *"Menurutku worth it banget—langsung cek sendiri di keranjang bawah!"*
