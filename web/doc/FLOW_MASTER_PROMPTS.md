# Meghbunon — Google Flow Master Prompt Playbook

> **Model stack:** Nano Banana 2.1 (0 credits for keyframes) + **Veo 3.1 Lite** (10 credits / 8s clip, `first_frame` + `last_frame`, `9:16` vertical).
> **Credit budget:** Always check [`FLOW_CREDIT_RULES.md`](/Volumes/Salim_EX/salim/production_house/FLOW_CREDIT_RULES.md) and [`FLOW_CREDIT_TRACKER.md`](/Volumes/Salim_EX/salim/production_house/FLOW_CREDIT_TRACKER.md) (hard cap: 83 credits/day).
> **Branding rule:** Never ask Flow to render text or logos. Add the Meghbunon top logo watermark, price/order caption, and animated Meghbunon logo end-card in post (`ffmpeg` or CapCut).

---

## Blueprint A — Seamless 8s Macro Needle & Thread Loop (10 credits)

Use this as a signature looping opener / hero motif before cutting to the real product, adapting the two colours to each garment.

### 1. Keyframe Prompt (Nano Banana · 0 credits · `9:16`)
> Extreme macro photograph of fabric being made. The bottom half of the frame shows tightly textured fabric in deep midnight teal and champagne gold. Tall twisted yarn loops rise from the surface, each strand showing tiny soft fibres. Thin straight metal needles and taut threads come down vertically from above the frame into the loops. Camera low, almost level with the fabric. Very shallow depth of field: the middle loops are razor sharp, the front and back are softly blurred. Warm side light from the right, gentle rim light on the fibres, smooth warm ivory to dark midnight teal blurred background. Photorealistic 3D render, vertical 9:16, no text, no hands, no logo.

### 2. Animation Prompt (Veo 3.1 Lite · 8s · 10 credits)
- **Start Frame (`first_frame`):** Keyframe above
- **End Frame (`last_frame`):** **Exact same keyframe** (seamless loop!)

> One continuous extreme macro shot with a locked camera and no cuts.
> 0-2s: the needles slide down smoothly into the fabric, one after another from left to right, like a wave.
> 2-4s: the needles rise, pulling up tall twisted yarn loops that stretch and bounce slightly.
> 4-6s: the loops tighten and settle back into the fabric in the same left-to-right wave, while tiny fibres and dust float in the light.
> 6-8s: everything returns smoothly to the exact starting position.
> Motion is rhythmic, even and mechanical, with realistic yarn tension and weight. Lighting, colours, focus and framing stay constant.
> Sound: soft rhythmic clicks of needles and a gentle fabric rustle, no music, no voice.

### 3. Loop Check (`ffmpeg` / CapCut)
- Play twice in a row; trim **2–3 frames** (`~0.1s`) from the end if there is a tiny pause at the join.
- Follow with a crisp shot of the real Meghbunon garment (since Jamdani/muslin is woven, use this as the signature craft-motif opener).

---

## Blueprint B — 5-Shot Three-Piece Master Product Film (50 credits · 5 × 3s = 15s + Logo Outro)

Anchor every start/end keyframe to the real product photo (e.g. `web/public/images/products/nilambari-3pc-01.jpg`) using:
`Use the uploaded product photo. Keep the fabric colour, print and embroidery exactly the same. [SHOT IMAGE]. Premium studio light, soft blurred background, vertical 9:16, no text.`

1. **Shot 1 — Threads Become Fabric** (Start: hanging loose dress-colour threads on dark bg → End: extreme macro of printed/woven fabric).
   - *Veo 3.1 Lite:* `Macro shot. Fine threads rush in and weave tightly over and under into flat woven fabric, revealing the print. Slow camera push-in, shallow depth of field.`
2. **Shot 2 — Embroidery** (Start: macro of plain neckline fabric, needle poised above → End: macro of finished embroidery).
   - *Veo 3.1 Lite:* `A needle stitches quickly, and the embroidery grows thread by thread until complete. Camera glides sideways very close to the surface.`
3. **Shot 3 — The Three Pieces (Hero Shot)** (Start: folded fabric floating in centre → End: kameez, salwar, and dupatta neatly arranged, all fully visible).
   - *Veo 3.1 Lite:* `The folded fabric opens and separates into three pieces that float smoothly into their places and settle. Gentle, realistic cloth movement. Camera slowly pulls back.`
4. **Shot 4 — Dupatta Flow** (Start: dupatta close-up filling frame → End: dupatta sweeping aside to reveal kameez).
   - *Veo 3.1 Lite:* `The dupatta waves softly in a light breeze and sweeps past the camera, revealing the kameez. Slow motion.`
5. **Shot 5 — Final Display** (Start: complete set on mannequin, side angle → End: complete set on mannequin, front view, empty space above).
   - *Veo 3.1 Lite:* `The camera makes a slow quarter orbit and stops at the front view. Light sweeps once across the fabric.`

### Post-Assembly Checklist
- Trim each Veo 3.1 Lite clip to its cleanest **3.0s**.
- Compare every clip against the real garment photo to confirm zero colour/print drift.
- Overlay the **Meghbunon logo** (`wordmark-white.svg` / `navbar-horizontal-dark.svg`) at the top.
- Append an **animated Meghbunon logo end-card** + brand name, BDT price, and WhatsApp order number in post.
