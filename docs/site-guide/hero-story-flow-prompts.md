# Hero story film: shot list and Google Flow prompts

**What it's for:** the full-screen video behind WE BUILD BRANDS. Like the reference recording, it fills the whole hero behind a dark shade with the headline on the left. Instead of a wall of tiles, it tells Buzzly's story from start to finish, so a visitor has the whole picture before scrolling.

**Rules for every shot:**
- Hands, gear and places only. No faces, no real brands or logos.
- No readable text on screen: Flow garbles lettering. The chapter words (MEDIA / MARKETING / SOCIAL) are added afterwards in our own type, so they match the site.
- Only what the site already says Buzzly does. No invented clients or numbers.

**Length:**
- 10 shots. Generate each at 8 s in 16:9, then trim each to about 4–5 s, for a film of about 45 s that loops.
- Shot 10 ends where shot 1 begins, so the loop has no visible seam.
- The film plays muted, so ignore any audio Flow adds.

**Phones:** if Flow offers 9:16, generate the same prompts again in portrait. If not, I'll crop the 16:9 shots to the centre.

---

## The story in one line

> Buzzly is a media company first: we make content (MEDIA), get it in front of the right people (MARKETING), run brands' Instagram day to day (SOCIAL), and do it for real places: restaurants, hospitals, homes. **We build brands through content. Ours and everyone else's.**

| # | Chapter | What the viewer understands | Caption added in the edit |
|---|---|---|---|
| 1 | Open | A studio wakes up: this is a media company | *A media company first.* |
| 2 | MEDIA | Podcasts and interviews are recorded here | Podcasts · interviews |
| 3 | MEDIA | Films are shot on location | Video production |
| 4 | MEDIA | Everything is cut in the edit | Original & branded content |
| 5 | MARKETING | Creators tell a brand's story their way | Influencer marketing |
| 6 | MARKETING | Campaigns are planned as one idea across formats | Creative campaigns |
| 7 | SOCIAL | The month is planned, then reels are cut on the phone | Content strategy · reels |
| 8 | SOCIAL | Posts go out, people respond, results are read | Publishing · growth · reporting |
| 9 | WHERE | Real businesses: kitchen, clinic, property | Restaurants · healthcare · real estate |
| 10 | Close | The studio light goes out; back to the start | *We build brands.* |

---

## Style block

Paste this at the end of every prompt so all 10 shots look like one film:

```
Cinematic, shot on a full-frame cinema camera with a 35mm lens, shallow depth of field, slow deliberate camera movement, warm low-key lighting with deep charcoal shadows and soft cream highlights, a single vivid red accent in frame, subtle film grain, natural colour grade, 24fps. Only hands and forearms are visible; no faces, no heads, no full bodies. No readable text, no letters, no logos, no brand names, no screens with legible words. No subtitles or watermarks.
```

**Negative prompt** (if Flow gives you a field for one):
```
faces, heads, eyes, people looking at camera, text, letters, words, logos, watermark, subtitles, cartoon, CGI look, oversaturated colours, fast shaky camera
```

---

## The 10 prompts

**1. Open: the studio wakes up**
```
Dark, empty content studio at dawn. A hand flips a wall switch and rows of soft studio lights warm up one by one, revealing a podcast table with two microphones, a camera on a tripod and acoustic panels. A small red recording light glows on the camera. Slow push-in from the doorway.
```

**2. MEDIA: podcast and interview recording**
```
Extreme close-up of hands adjusting a broadcast microphone on a boom arm over a wooden podcast table, then sliding a fader up on a compact audio mixer. Headphones rest beside a notebook. A red "on air" lamp glows softly in the blurred background, no lettering on it. Slow lateral dolly along the table.
```

**3. MEDIA: shooting on location**
```
On location in a sunlit city street at golden hour, hands pull focus on a cinema camera mounted on a gimbal, then the operator's hands lift and move the rig forward smoothly. Background busy but blurred. A red strap on the camera is the only strong colour. Camera follows the rig from behind, over the shoulder at hand height.
```

**4. MEDIA: the edit**
```
Night-time edit suite. Close-up of hands on a keyboard and jog wheel, the monitor glow lighting the fingers in cool blue and warm amber. The screen is out of focus, showing only colourful abstract video thumbnails and a timeline, nothing readable. A red tally light blinks on the desk. Slow push-in toward the hands.
```

**5. MARKETING: a creator tells the story**
```
Close-up of a creator's hands holding a smartphone on a small tripod grip, filming a beautifully plated dish on a café table in soft window light. The hands tilt the phone and tap to focus. Only hands and the product are in frame. A red napkin adds the accent colour. Slow orbit around the table.
```

**6. MARKETING: planning the campaign**
```
Top-down shot of a large table covered with printed photo frames, colour swatches, film stills and blank cards. Hands slide cards into one row and tie them together with red string, forming one clear sequence. Warm practical light, shallow focus at the edges. Slow overhead drift.
```

**7. SOCIAL: planning the month, cutting the reel**
```
Close-up of hands placing blank coloured sticky notes in a grid on a cream wall calendar with no visible numbers, then switch to hands holding a phone vertically and scrubbing through a short vertical video with a thumb. The phone screen shows only colourful motion, nothing readable. A red sticky note stands out. Smooth slow cut-in movement.
```

**8. SOCIAL: publish, respond, read the results**
```
Hand holding a phone in a dim room; a thumb taps a large button and soft glowing heart and chat-bubble shapes float up from the screen like gentle sparks, abstract and wordless. Then hands on a laptop trackpad beside a printed bar chart with no labels, one bar coloured red. Slow push-in, warm low light.
```

**9. WHERE: real businesses**
```
Three-beat sequence in one continuous slow dolly: a busy restaurant kitchen with hands plating food under warm pass lights and steam; then a calm, bright hospital corridor with a hand in a light-blue sleeve pushing open a door; then hands holding a small architectural model of a modern house in a sunlit unfinished apartment with large windows. No faces anywhere. A red element in each place: a chili, a red cross on a first-aid box with no text, a red tape measure.
```

**10. Close: lights out, back to the start**
```
The same content studio as the opening, late at night. A hand places a camera gently back on the podcast table, then reaches up and flips the wall switch; the studio lights fade down one by one until only the small red recording light on the camera glows in the dark. Slow pull-back toward the doorway.
```

---

## Flow settings that keep it consistent

- **Shots 1 and 10:** use Frames to Video with the same studio still as the start or end frame. Then the loop closes on the same room.
- **Shot 1 first:** make it first and save a frame of the studio. Add it as an Ingredient for shots 2 and 4, so the studio stays the same room.
- **Spares:** generate 2–4 takes of each shot and keep the one with the steadiest hands. Hands are where AI video most often goes wrong; reject extra fingers or melting objects.
- **Export:** the highest quality Flow allows (1080p). Send me the 10 chosen clips named `01.mp4` … `10.mp4`.

## What happens after you send the clips

1. **Trim** each clip to its best 4–5 s and cut them in order.
2. **Captions:** add chapter captions (MEDIA / MARKETING / SOCIAL, with the lines in the table above) in the site's own fonts and red.
3. **Grade** the shots to one look.
4. **Export** a web cut and a phone cut with a matching still, as before. They replace `public/media/hero/services-film*`.
5. **Layout:** make the hero full-bleed with the headline on the left over a dark shade, like the reference recording.
