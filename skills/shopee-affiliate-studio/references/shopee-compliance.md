# Shopee Video Safe Zones, Compliance & Anti-Duplicate Rules

All vertical `1080x1920` affiliate videos MUST stay inside Shopee safe zones, avoid overclaim copy, and pass originality/anti-duplicate checks.

## 1080x1920 Safe-Zone Margins (Calibrated Against Live Shopee Video UI)

| Edge | Reserved UI Overlay on Shopee Video | Required Safe Padding |
| --- | --- | --- |
| **Top** (`y < 250px`) | Status bar, Back button, `Cari` search bar | Start hooks/badges at **`y >= 265px`** |
| **Bottom** (`y > 1180px`) | Expanded white `"Garansi Harga Terbaik"` product card, `Beli Sekarang` button, handle, caption | Keep ALL subtitles & CTA strips at **`y <= 1145px`** (**`bottom >= 775px`**) |
| **Right** (`x > 930px`) | Like, Comment, Share, Orange basket icon stack | Keep badges/subtitles within `x <= 930px` (**`right >= 150px`**) |
| **Left** (`x < 48px`) | Screen edge breathing margin | Minimum `left >= 56px` |

## Minimal-Emoji Clean Typography Rule

- Do **NOT** clutter pills, badges, captions, or CTAs with emojis on every beat (looks spammy/low-trust in Indonesia Shopee Video). Use **zero emojis** by default, or at most 1 deliberate emoji in a full video when genuinely helpful.
- Never place large opaque white CTA cards over the center of the product—keep floating CTAs sleek and point directly down (`↓`) to Shopee's real **`Beli Sekarang`** card.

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
