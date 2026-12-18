# 10-Angle Faceless Shopee Affiliate Framework (Single Mini-Studio Edition)

Select up to **10 distinct angles** so a batch of videos around one product filmed in **1 compact tabletop mini-studio** never feels repetitive or triggers duplicate-content suppression on Shopee Video. **All 10 angles default to 100% faceless execution** (hands-only POV, tabletop shots, macro close-ups, and graphic motion—no face on camera required).

Each video MUST use its **own unique 0–3s hook clip** (`maxUses: 1`) paired with a **distinct `cameraMove` + `cameraZone`** from [camera-shot-guide.md](./camera-shot-guide.md).

| # | Angle ID | Best For | Duration | Default Engine | Recommended Opening `cameraMove` (0–3s) | Bahasa Indonesia Hook Formula (0–3s) | Core Visual Beats |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `problem-solution` | Household, storage, skincare, tools | 18–25s | `remotion` | `snap-transform-cut` or `hand-cover-wipe` | *"Capek gak sih [masalah harian] tiap hari? Untung nemu ini..."* | Frustration moment (0–3s) -> Snap/wipe into product fix (3–15s) -> Result + CTA (15–22s) |
| 2 | `unboxing-first-impression` | Any packaged item, perfumes, gadgets | 18–25s | `remotion` | `top-down-flatlay` or `pov-unboxing-asmr` | *"Paket [nama produk] viral akhirnya dateng! Cek isinya beneran worth it gak..."* | Sealed box top-down -> Tear/open -> `foreground-depth-showcase` -> Quick test -> Verdict + CTA |
| 3 | `before-after-proof` | Cleaning, beauty, organizers, lighting | 15–22s | `hybrid` | `hand-cover-wipe` (locked tripod) | *"Sebelum vs sesudah pakai [produk], beda banget hasilnya..."* | Fast OpenMotion hook -> Locked tabletop wipe before/after raw demo -> Result CTA |
| 4 | `product-hero-motion` | Photo-ready aesthetic goods, promos | 12–18s | `openmotion` | `plant-parallax-pan` or kinetic photo | *"Ini dia [nama produk] yang lagi dicari-cari—tampilannya cakep banget tapi..."* | Kinetic OpenMotion typography + photo/parallax -> 3 key highlights -> Clean CTA |
| 5 | `durability-stress-test` | Cases, tumblers, cables, cookware | 15–22s | `remotion` | `table-drop-match` (`60fps`) | *"Katanya kuat / anti-bocor? Langsung kita tes beneran di kamera!"* | Bold drop/tap hook -> Real physical test (`zone-2-pov-45`) -> `macro-texture-glide` proof -> CTA |
| 6 | `price-vs-value` | Affordable gems, high-value items | 15–20s | `hybrid` | `low-angle-tilt-up` | *"Kualitasnya kerasa kayak barang mahal, padahal ramah banget di kantong..."* | Dramatic low-angle reveal -> `macro-texture-glide` (`2x`) material detail -> Functional demo -> CTA |
| 7 | `aesthetic-broll-asmr` | Perfumes, desk setups, mugs, lamps | 10–15s | `remotion` | `plant-parallax-pan` -> `orbit-arc-spin` | *"Biar meja / harian makin estetik cuma pakai satu barang ini..."* | Crisp ASMR sounds (cap click, spray, zip) + smooth parallax/orbit -> Minimalist captions |
| 8 | `myth-vs-fact` | Skincare, perfumes, electronics | 18–25s | `hybrid` | `rack-focus-shift` | *"Banyak yang salah kaprah soal [kategori produk]—cek faktanya sebelum beli!"* | Rack-focus box-to-product reveal -> Real demonstration -> Clear takeaway |
| 9 | `comparison-vs-ordinary` | Upgraded essentials vs cheap/old version | 20–28s | `remotion` | `whip-pan-cut` (old -> new) | *"Beda [produk ini] dibanding yang biasa—lihat detailnya langsung!"* | Side-by-side `top-down-flatlay` comparison -> Macro winner proof -> Checkout CTA |
| 10 | `honest-mini-review` | Higher-ticket or skeptical buyers | 22–30s | `remotion` | `foreground-depth-showcase` | *"Review jujur setelah pakai [produk]—bagusnya apa & kurangnya apa?"* | Box behind + product rotated in hand -> 2 real pros + 1 minor honest caveat -> Who should buy |

## Pacing Rules Across All 10 Videos

- **No slow intros:** Never start with *"Halo guys balik lagi..."*. Hook + camera movement starts at frame 0 (`0.0s`).
- **Cut every 1.5–3.0s:** Alternate camera zones (`Eye-Level` -> `45° POV` -> `Macro 2x` -> `Top-Down`) so 1 mini-studio feels rich and cinematic.
- **CTA anchor:** Every video closes its final `2.5–3.5s` on a clean result shot (`pull-out-reveal` or `foreground-depth-showcase`) + Shopee CTA pointing to *keranjang bawah / keranjang oranye*.
- **Output diversity:** Mix at least 5 distinct `cameraMove` styles across the batch, vary caption rhythm & BGM tracks, and leverage `openmotion` or `hybrid` on 2–3 videos where fitting.
