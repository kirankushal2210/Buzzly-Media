# Our verticals media

| File | Source | Notes |
|---|---|---|
| media-podcast.mp4, media-podcast.webp | https://www.pexels.com/video/36521302/ (Dy Dagomboy) | podcast recording; 720p, muted, 7.7 s |
| media-interview.mp4, media-interview.webp | https://www.pexels.com/video/6883837/ (cottonbro studio) | interview filmed through a camera; first 14 s, 720p, muted |
| social-hospital.mp4, social-hospital.webp | https://www.pexels.com/video/6130110/ | a doctor with a patient and family on a ward; stand-in until Buzzly's own hospital video; first 12 s, 720p, muted, `-crf 30` |
| social-restaurant.mp4, social-restaurant.webp | https://www.pexels.com/video/9574814/ | tandoori skewers over the grill; stand-in until Buzzly's own restaurant video; first 12 s, 720p, muted, `-crf 30` |
| social-real-estate.mp4, social-real-estate.webp | AI-generated with Canva (H3 Max model), 8 Dec 2026, Canva asset VAHdHcumJOo | a fictional modern home (garden, living room, balcony from golden hour to dusk); 15 s, 720p, muted, `-crf 30`. Not a real property or a Buzzly client listing |

The videos are from Pexels, used under the Pexels licence (free for commercial use, no attribution required): https://www.pexels.com/license/
They are stock footage shown as the kind of work Buzzly Media makes, never presented as Buzzly's own productions or clients.
Downloaded 8 Dec 2026. Re-encode: `ffmpeg -i <original> -an -vf "fps=25,scale=-2:720" -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart <out>.mp4` (interview: add `-t 14`).

The .webp posters are each video's first frame, converted from JPEG at quality 80 (8 Dec 2026).
