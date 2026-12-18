# Voice Over, ASMR & Broadcast Audio Guide (Single Mini-Studio UGC)

High-converting Shopee Video faceless reels succeed on **authentic sound**: either crisp real tabletop ASMR or lively, conversational Indonesian voice-over paired with subtle real product sound.

---

## 1. Choose the Right Audio Mode per Video

Vary audio modes across a 6–10 video batch to maximize viewer retention and Shopee anti-duplicate diversity:

| Audio Mode | Best Angles | Structure |
| --- | --- | --- |
| **Mode A — Expressive Creator VO (ElevenLabs Mona) + Subtle BGM + Real Product SFX** | `problem-solution`, `price-vs-value`, `myth-vs-fact`, `comparison-vs-ordinary`, `honest-mini-review`, `before-after-proof` | Natural conversational Bahasa Indonesia VO (`1.0`) + low upbeat BGM (`0.14–0.16`, ducked under voice) + real tabletop sounds (clicks, sprays, zips) kept softly at `0.25–0.35`. |
| **Mode B — Pure Tactile ASMR + Clean Top Captions (+ Optional Soft BGM)** | `aesthetic-broll-asmr`, `unboxing-first-impression`, `durability-stress-test` | Preserve real smartphone mic audio normalized (`-16 LUFS`) so box tears, cap clicks, water drops, and spray mists sound crisp + subtle BGM (`0.10–0.14`) or clean export ready for trending Shopee audio. |

---

## 2. Conversational Bahasa Indonesia Creator Copywriting Rules

Write like a real Indonesian creator recommending a genuine find to a friend — **never** stiff textbook spec reading:
- Use natural spoken phrases: *"Capek gak sih..."*, *"Asli baru tahu..."*, *"Coba lihat detailnya deh..."*, *"Enaknya tuh..."*, *"Yuk, cek detailnya di keranjang bawah!"*.
- Use punctuation intentionally to drive natural pitch & pauses: **`?`** for rising hooks, **`...`** for micro-pauses, **`!`** for warm enthusiasm.
- **Zero Promo/Store Spam:** Avoid `Diskon 60%`, `Flash Sale`, `Mall ORI`, `Garansi 12 bulan`, `Star+ Seller`, or unverified claims.
- Keep scripts tight to the target duration (**~35–65 words** for 15–25s videos @ speed `1.14`).

---

## 3. Expressive ElevenLabs Mona Configuration (Non-Robotic Standard)

When generating Indonesian VO for `shopee-affiliate-studio`, use **ElevenLabs `eleven_multilingual_v2`** with Voice **Mona** (`zjmMdjff4JG35O3EQJBV`):

```json
{
  "voice_id": "zjmMdjff4JG35O3EQJBV",
  "model_id": "eleven_multilingual_v2",
  "endpoint": "https://api.elevenlabs.io/v1/text-to-speech/zjmMdjff4JG35O3EQJBV/with-timestamps",
  "voice_settings": {
    "stability": 0.28,
    "similarity_boost": 0.78,
    "style": 0.70,
    "speed": 1.14,
    "use_speaker_boost": true
  }
}
```

### Generate Beat-Locked VO + Word Timestamps (`scripts/generate-vo.mjs`)
Requires environment variable `ELEVENLABS_API_KEY` (never commit `.env` to Git):
```bash
node scripts/generate-vo.mjs "<campaignDir>/plan/v01-vo.json" "<campaignDir>/out/audio/v01-vo.mp3" "<campaignDir>/plan/v01-transcript.ts"
```
- Produces normalized stereo `44100 Hz` `192k` MP3 (`-15 LUFS`) + exact `30fps` word-level `startFrame` / `endFrame` so Preset B top captions (`2–5 word` chunks) sync frame-perfectly to speech!

---

## 4. Broadcast Loudness Targets (Mandatory QC)

Verify every rendered MP4 with `ffmpeg -i out.mp4 -af volumedetect -f null -`:
- **`mean_volume`:** between **`-16.0 dB` and `-12.0 dB`** (clear and punchy on mobile speakers)
- **`max_volume`:** **`<= -0.1 dB`** (zero digital clipping; apply `alimiter=limit=0.90:level=false:attack=5:release=60` in the final FFmpeg mix)
- Avoid harsh mid-cut `whoosh` SFX between raw clips; keep natural tabletop audio clean.
