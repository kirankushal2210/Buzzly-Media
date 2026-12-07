# "What we do" photos: Gemini prompts

Six cut-out product photos for the homepage "What we do" row, one per offering.
Paste the **style line** first, then the item's prompt. Make each image square.

**Style line (start of every prompt):**

> Photorealistic studio product photograph, isolated on a pure white background (#FFFFFF), soft even studio lighting, a faint soft shadow directly beneath the object, object centred and filling about 70% of the frame, three-quarter angle, sharp detail. No text, no letters, no logos, no brand names, no people, no hands. Square 1:1.

| # | Offering | Prompt (after the style line) | Save as |
|---|---|---|---|
| 1 | Podcasts | A professional podcast setup: a black broadcast dynamic microphone on a black boom arm with a foam windscreen, a pair of over-ear studio headphones resting beside its base. | `podcast.png` |
| 2 | Interviews | A black handheld interview microphone held upright on a small stand, with a plain red square microphone flag (blank, no text) on its neck, and a small clip-on lavalier microphone lying beside it. | `interview.png` |
| 3 | Influencer marketing | A smartphone mounted in the centre of a round LED ring light, on a slim black tripod stand, ring light glowing softly. | `ring-light.png` |
| 4 | Brand campaigns | A red and white megaphone (bullhorn) with a black handle, pointing slightly to the right. | `campaign.png` |
| 5 | Instagram management | A modern black smartphone standing upright, screen facing the viewer at a slight angle, showing a social media profile page: a round profile photo at the top and a 3×3 grid of colourful square photos below. Screen content generic, no logos, no readable text. | `instagram-phone.png` |
| 6 | Shoots & reels | A professional cinema camera with a large lens, matte box and top handle, mounted on a black tripod. | `camera.png` |

**Current set (Dec 2026):** the row shows people doing each thing, not objects. Podcasts, Interviews,
Influencer marketing and Brand campaigns were generated in Canva (prompts: two hosts laughing at boom mics;
a host holding a mic to a guest in armchairs with a camera on a tripod; a creator showing a product to a
phone on a ring light; three people at a board of campaign posters). Each prompt asked for a plain white
backdrop, tightly cropped. Instagram management and Shoots & reels still use the drawings.

**To add or replace a photo:**
1. Put the white-backdrop original in `tools/offering-photos/source/` as `<name>.png` or `.jpg`
   (podcast, interview, ring-light, campaign, instagram-phone, camera). Use the full-size file
   (Canva: open the image, then Download), not a thumbnail.
2. Run `node tools/offering-photos/cutout.mjs` (or `... cutout.mjs podcast` for one). It removes the
   white backdrop, crops tight and writes a transparent PNG to `public/media/offerings/`.
3. Set that item's `photo` in `components/home/HomeStory.tsx`, for example `"/media/offerings/podcast.png"`.
   The drawing shows until you do.

**Tips**
- Keep all six on the same white background and at a similar size, so the row looks like one set.
- If a logo or writing appears on a product, ask Gemini to remove it, or regenerate.
- The phone's screen shows a generic photo-sharing profile rather than Instagram's own logo, which is Instagram's trademark.
