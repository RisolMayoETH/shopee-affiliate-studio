# Smartphone Camera & Shot List Guide (9:16 Affiliate)

Generate a **single consolidated shot list** (`plan/shot-list.md`) after the user approves their campaign plan, so all up to 10 videos reuse one clean filming session.

## Smartphone Baseline Setup (Explain Simply in Bahasa Indonesia)

1. **Resolution & FPS:** Vertical **9:16** (`1080x1920`), **30fps** (or **60fps** specifically for slow-motion/pour/stress-test shots). Avoid ultra-wide `0.5x` for close-ups (causes distortion); prefer `1x` or `2x`.
2. **Clean Lens & Grid:** Wipe the rear camera lens with microfiber cloth; enable `3x3 Grid` so the product sits cleanly inside the center safe zone (`middle 55%` vertically).
3. **Lock Focus & Exposure (AE/AF Lock):** Tap and hold the product until exposure/focus locks so brightness does not flicker when hands enter frame.
4. **Lighting (Zero Studio Required):** Place product `~45 degrees` from a bright window or soft ring light. Use a plain white paper/foam board on the opposite side to bounce shadows away. Never shoot with a bright window directly behind the product (silhouette).
5. **Stabilization:** Use a cheap phone tripod/stand for locked shots (`Before/After`, `Unboxing`, `Comparison`), and lock elbows against torso for smooth handheld pans.

## 6 Reusable Raw Shot Archetypes

Reuse these building blocks across multiple video concepts instead of forcing the user to refilm the same product angle 10 times:

| Shot Type | Framing & Angle | Camera Motion | Ideal Length | Used In Angles |
| --- | --- | --- | --- | --- |
| `hero-360` | Eye-level or slight 30° overhead, center frame | Slow 180°/360° lazy-susan spin or smooth side orbit | 5–6s | All videos (hero & outro) |
| `unboxing-pov` | 45° overhead looking down at clean table | Locked tripod | 6–8s | `unboxing-first-impression`, `honest-mini-review` |
| `hands-on-demo` | Medium shot showing hands using real feature | Locked or subtle push-in | 6–10s | `problem-solution`, `durability-stress-test`, `comparison` |
| `macro-texture` | Close-up (`1x` zoomed in `~1.5x–2x`), crisp sidelight | Very slow horizontal slide across surface/label | 4–5s | `price-vs-value`, `aesthetic-broll-asmr`, `myth-vs-fact` |
| `before-after-locked` | Fixed tripod exact same spot before & after use | Strictly locked (zero camera shift) | 4s before + 4s after | `problem-solution`, `before-after-proof` |
| `scale-in-hand` | Product held naturally in hand / next to common item (e.g. phone) | Gentle tilt showing thickness/weight | 4–5s | `price-vs-value`, `honest-mini-review` |

## Standardized Raw File Naming

Always assign concrete target filenames in `plan/shot-list.md` so `scripts/init-campaign.mjs check-raw` and Phase 4 editing map clips automatically:

- Pattern: `raw/clip-<NN>-<short-slug>.mp4`
- Examples:
  - `raw/clip-01-hero-360.mp4`
  - `raw/clip-02-unboxing-pov.mp4`
  - `raw/clip-03-problem-scene.mp4`
  - `raw/clip-04-demo-closeup.mp4`
  - `raw/clip-05-stress-test.mp4`
  - `raw/clip-06-macro-detail.mp4`
  - `raw/clip-07-before-after.mp4`

## Tips for Filming Once, Editing Ten Times

- Film **2 seconds of buffer** before and after each action (easier clean trims in Remotion).
- Keep background clear of clutter, unrelated brand logos, or personal reflections on glossy surfaces.
- Capture clean real sound (snaps, zippers, pouring, switches) whenever possible for `aesthetic-broll-asmr` and `durability-stress-test`.
