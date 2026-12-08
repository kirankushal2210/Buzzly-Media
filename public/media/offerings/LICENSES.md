# "What we do" scene photos

Free Pexels photos, used under the Pexels licence (free for commercial use, no attribution required): https://www.pexels.com/license/
They illustrate each kind of work on the clapperboard. They are stock photos, never presented as Buzzly's own shoots, team or clients.

| File | Scene | Source |
|---|---|---|
| podcast.webp | Podcasts | https://www.pexels.com/photo/36917956/ |
| interview.webp | Interviews | https://www.pexels.com/photo/6883807/ |
| influencer.webp | Influencer marketing | https://www.pexels.com/photo/8303436/ |
| campaign.webp | Brand campaigns | https://www.pexels.com/photo/19222075/ |
| instagram.webp | Instagram management | https://www.pexels.com/photo/4549414/ |
| reels.webp | Shoots & reels | https://www.pexels.com/photo/34037223/ |

Downloaded 8 Dec 2026 from images.pexels.com at 1600 px wide, centre-cropped to 5:4 and saved at 900×720:
`ffmpeg -i <original> -vf "crop='min(iw,ih*5/4)':'min(ih,iw*4/5)',scale=900:720" -q:v 3 <out>.jpg`, then converted to WebP (quality 80) for the site.
