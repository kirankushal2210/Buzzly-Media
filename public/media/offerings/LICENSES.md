# "What we do" scene photos

Free Pexels photos, used under the Pexels licence (free for commercial use, no attribution required): https://www.pexels.com/license/
They illustrate each kind of work on the clapperboard. They are stock photos, never presented as Buzzly's own shoots, team or clients.

| File | Scene | Source |
|---|---|---|
| podcast.webp | Podcasts | https://www.pexels.com/photo/36917956/ |
| interview.webp | Interviews | https://www.pexels.com/photo/6883807/ |
| instagram.webp | Social media marketing | https://www.pexels.com/photo/4549414/ |

Downloaded 8 Dec 2026 from images.pexels.com at 1600 px wide, centre-cropped to 5:4 and saved at 900×720:
`ffmpeg -i <original> -vf "crop='min(iw,ih*5/4)':'min(ih,iw*4/5)',scale=900:720" -q:v 3 <out>.jpg`, then converted to WebP (quality 80) for the site.

Three scenes reuse the first frames of the "Our verticals" clips (licences and sources in public/media/verticals/LICENSES.md),
centre-cropped to 5:4 and saved at 900×720, WebP quality 80:

| File | Scene | Made from |
|---|---|---|
| health-care.webp | Buzzly Health Care | verticals/social-hospital.webp (Pexels video 6130110) |
| properties.webp | Buzzly Properties | verticals/social-real-estate.webp (AI-generated fictional home, Canva) |
| food.webp | Buzzly Food | verticals/social-restaurant.webp (Pexels video 9574814) |
