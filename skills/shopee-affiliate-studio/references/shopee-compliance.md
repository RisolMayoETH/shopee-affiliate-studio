# Shopee Video Safe Zones, Compliance & Anti-Duplicate Rules

All vertical `1080x1920` affiliate videos MUST stay inside Shopee safe zones, avoid overclaim copy, and pass originality/anti-duplicate checks.

## 1080x1920 Safe-Zone Margins (Calibrated Against Live Shopee Video UI)

| Edge | Reserved UI Overlay on Shopee Video | Required Safe Padding |
| --- | --- | --- |
| **Top** (`y < 250px`) | Status bar, Back button, `Cari` search bar | Start hooks/badges at **`y >= 265px`** |
| **Bottom** (`y > 1180px`) | Expanded white `"Garansi Harga Terbaik"` product card, `Beli Sekarang` button, handle, caption | Keep ALL subtitles & CTA strips at **`y <= 1145px`** (**`bottom >= 775px`**) |
| **Right** (`x > 930px`) | Like, Comment, Share, Orange basket icon stack | Keep badges/subtitles within `x <= 930px` (**`right >= 150px`**) |
| **Left** (`x < 48px`) | Screen edge breathing margin | Minimum `left >= 56px` |

## Minimal-Emoji Clean Typography & Preset B (Centang Emas UGC Standard)

1. **Default Style — Preset B (Clean Top UGC):**
   - Use **borderless white sentence-case text with a crisp dark outline** (`paintOrder: "stroke fill"`) positioned cleanly at the top safe zone (`top: 290px`, `left: 60px`, `right: 144px`), leaving the entire middle & bottom product demo unobstructed:
     - **Opening Title (`0.0–1.5s`):** `fontSize: 58`, `WebkitTextStroke: "12px rgba(15,23,42,0.92)"`.
     - **Caption Chunks (`2–5` words):** `fontSize: 52`, `WebkitTextStroke: "10px rgba(15,23,42,0.92)"`.
   - **No boxes, no pill badges, no oversized CTA cards, no watermarks by default**, and **zero emojis**.
   - **1.5s Opening Title -> 2–5 Word Rapid Chunks:** Show a concise plain title for the first `1.5s`, then switch rapidly to `2–5 word` spoken/action chunks synced cleanly to scene cuts.
   - **Product in Action at `0.0s`:** Always open immediately with the product in action (never waste the first 2–3s without showing the item).
   - **No Price in Video Text by Default:** Omit price numbers from on-screen titles and captions unless the user explicitly asks to display price (Shopee's dynamic product card already shows live promo pricing).
   - **Clean Audio Rule:** Avoid harsh/distracting `whoosh` transition SFX between raw cuts; preserve natural product audio, subtle `pop` accents only where helpful, low-volume BGM, or casual natural voiceover.
   - **Natural Closing Line:** Close cleanly with a short, price-free Shopee prompt (*"Yuk cek keranjang sekarang"*) sitting safely above Shopee's real **`Beli Sekarang`** card.

## Shopee Anti-Duplicate & Originality Compliance

Shopee Video checks visual frame similarity (heaviest in the first 3 seconds), clip sequence overlap, and audio fingerprints:

1. **Unique First 3 Seconds (`maxUses: 1`):** Never start two videos in a batch with the same raw opening clip, same photo zoom, or identical animated hook card.
2. **Minimum 3 Distinct Visual Spots:** Rotate between Spot A (desk), Spot B (bedside/shelf), and Spot C (window/plain backdrop/POV hands) across a 6–10 video batch.
3. **Multi-Take Key Proofs & Strict Reuse Limit (`<= 2`):** Record separate takes from different angles for high-impact demos (e.g., wind/stress tests). If any B-roll clip appears twice, crop differently or use strictly non-overlapping `trimStartSec`–`trimEndSec` slices.
4. **Vary Editing Style & Audio Fingerprints:** Mix visual formats across the batch (plain UGC caption style, split-screen comparison, OpenMotion kinetic showcase, ASMR sound-first) and use distinct BGM tracks per video (or mute/light-SFX export so creator picks trending Shopee audio on upload).
5. **Staggered Upload Cadence:** Advise the creator to publish **1–2 videos per day** spaced apart rather than dumping 10 videos in one hour.

## Shopee Affiliate Copywriting Rules

1. **No Unverified Medical or Absolute Claims:** Avoid *"pasti sembuh"*, *"100% ampuh selamanya"*, or fake specs not seen/confirmed on the product.
2. **No External Watermarks / Off-Platform Links:** Keep CTAs inside Shopee (**keranjang oranye**, **cek tag produk**, **cek etalase**).
3. **Honest Limitations Build Trust:** Mention real power type/size limits candidly (e.g., AC plug cord vs rechargeable battery).

## High-Converting Bahasa Indonesia CTA Patterns

- Curiosity: *"Penasaran detail & warnanya? Cek keranjang oranye sekarang ya."*
- Promo: *"Mumpung stok masih aman & ada promo, langsung klik keranjang oranye di bawah!"*
- Solution: *"Biar gak ribet lagi, langsung amankan di keranjang oranye sebelum kehabisan."*
- Honest Review: *"Menurutku worth it buat harga segini—cek aja sendiri di keranjang oranye!"*
