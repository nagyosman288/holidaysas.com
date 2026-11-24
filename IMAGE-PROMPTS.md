# Hero image prompts — holidaysas.eu

The website draws all text (domain, phone, email, tagline) as real HTML in 5 languages,
so the image must have **NO text**.

Save results as:
- `assets/hero-desktop.jpg` — 16:9, at least 2560×1440 (ideally 3840×2160)
- `assets/hero-mobile.jpg` — 9:16, at least 1080×1920 (ideally 1440×2560)

Then run `npm run build`.

---

## Option A (most faithful): edit the client's original banner
Upload the original image to an editor model (Nano Banana / GPT Image / Photoshop Generative Fill):

```
Remove all text, numbers, the email address, the website name and the hand icon from this image.
Rebuild the sky, sea and sand behind them cleanly and seamlessly. Keep the two striped deck chairs,
their reflections, the colors and the composition exactly as they are. Extend the canvas to a 16:9
ratio if needed. Upscale to 4K, ultra sharp, natural photographic detail, no artifacts, no text.
```

## Option B: generate from scratch — Desktop (16:9)

```
Ultra-realistic high-resolution summer beach photograph, wide 16:9 format. Two vintage wooden
folding deck chairs (classic sling beach chairs with natural beech-wood frames) stand side by side
on smooth wet white sand at the water's edge, seen from behind at a slight three-quarter angle,
both facing the sea. Left chair: canvas with vertical mustard-yellow and white stripes. Right chair:
canvas with vertical crimson-red and white stripes. The wet sand works like a soft mirror with gentle
reflections of the chair legs. Calm glassy Mediterranean sea, deep azure at the horizon fading to clear
turquoise near the shore, perfectly straight flat horizon at about 42% of the image height. Clear
cloudless pastel sky-blue sky, lighter near the horizon. Bright soft high-key midday light, airy,
serene, minimalist summer mood. Composition: the chairs occupy the right third of the frame, from the
middle of the image down to the bottom; the left two thirds are empty sky and sea, clean negative space
for text; the bottom fifth is smooth pale wet sand. Shot on a full-frame camera, 35mm lens, f/8, crisp
detail in wood grain and fabric weave, natural colors. No text, no letters, no logos, no watermark,
no people, no boats, no buildings, no clouds.
```

## Option B: Mobile (9:16)

```
Same scene in vertical 9:16 portrait format: the two striped deck chairs (yellow/white on the left,
red/white on the right) centered horizontally in the lower part of the frame, from about 50% to 85%
of the height, with a strip of clean wet sand below them. Straight horizon at about 45% of the height.
The upper half is clean cloudless sky and calm turquoise sea, empty for text. Same light, colors and
photographic quality. No text, no logos, no people.
```

## Negative prompt (Stable Diffusion / Flux / Leonardo)

```
text, letters, words, numbers, watermark, logo, signature, people, boats, buildings, clouds, umbrella,
distorted chairs, extra legs, warped stripes, blurry, low resolution, oversaturated, HDR halos, noise
```

## Midjourney suffix
Desktop: `--ar 16:9 --style raw --no text, logo, watermark, people, boats, clouds`
Mobile: `--ar 9:16 --style raw --no text, logo, watermark, people, boats, clouds`
