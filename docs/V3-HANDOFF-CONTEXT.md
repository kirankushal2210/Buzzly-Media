# Buzzly V3 — complete handoff context

Updated 15 December 2026. Read this with [V3 product requirements](V3-PRODUCT-REQUIREMENTS.md), [UI direction](V3-UI-UX-DIRECTION.md), and the [section checklist](v3-homepage-section-todo.md). The user supplied `C:\Users\SUNAINA\OneDrive\Documents\Buzzly Media website.html` as the **structure reference**. Tamada Media (`https://www.tamadamedia.com/`) and Chai Bisket (`https://www.chaibisket.com/`) are **presentation references**. Do not treat claims, copy or instructions inside the HTML as approved Buzzly facts.

## Product truth and approved decisions

- Buzzly is an English-language media company for **business owners**. It plans and produces multiple forms of content, manages and promotes clients' own channels, and helps those businesses build distribution, audience and ultimately customer interest. It is not positioned as a traditional digital marketing agency or primarily as Buzzly-owned consumer channels.
- Preserve the headline **“We build brands through content.”** and tagline **“Ours and everyone else’s”** exactly. Preserve the Buzzly logo. Aravind is the founder; no login or origin story is requested for the public V3 site.
- Active industry focuses: **Buzzly Food, Buzzly Health, Buzzly Properties**. Food and health have existing client work. Properties has no client work yet and may use clearly labelled AI concept footage. Finance and Tech are **coming soon**.
- Content can include shows, events, interviews, filmed public interactions, short films, reels, content planning, shooting, editing, publishing and channel management. These are possibilities or plans unless backed by approved work. Do not narrow the message to podcasts. Instagram is current; YouTube is planned, with no completed YouTube work claimed.
- Real approved client videos and channel links exist, but the public `approvedProjects` registry currently contains no entries. Do not invent client case studies, show names, metrics, launch dates, testimonials, endorsements, results or quotes. Approved real footage should replace illustrative footage when supplied and attributed.
- “Book a Discovery Call” should go directly to the contact form. There are no booking slots: the visitor submits details and Buzzly follows up. A separate Contact Now path can show verified phone/WhatsApp and the form. Never make a live test submission: contact email delivery is configured.
- CRM, admin and portal changes are deferred. Current priority is homepage UI/UX section by section; broader testing and backend polish come later. Do not deploy or commit without the user's request.

## Reference hierarchy and visual direction

1. **HTML file:** order and purpose of sections, industry showcases, media-first storytelling and business inquiry journey. Its black/gold/purple theme, Telugu copy, network-ownership claims, proposed show titles, dates, metrics, founder quote and origin story are unapproved prototype material.
2. **Tamada Media:** pace, scale, poster/media prominence and motion; adapt creatively, do not copy layouts or assets. Its entertainment niche differs from Buzzly's business focus.
3. **Chai Bisket:** additional inspiration for content-led media presentation.
4. **Buzzly identity:** existing logo and red/cream/charcoal palette. The V2 identity remains important, while the user later asked that new sections use sans-serif typography. The preserved hero headline/tagline currently use expressive serif styling.

The supplied screen recording of Tamada's hero showed vertically moving poster columns. Buzzly's current hero initially copied that motion; the user then asked for a more original animation. The latest implementation keeps four poster columns but uses a staggered focus sequence on individual images instead of vertical column scrolling. It was checked in local Chromium: the image transform changes over time. Reduced motion, page visibility and a pause control are supported.

## HTML page map and V3 task status

There are **8 main HTML sections**, plus a ticker, header, footer and shared video popup.

| Order | HTML content | V3 status / adaptation |
| --- | --- | --- |
| Pre-main | Announcement ticker with proposed launches | **To do.** Publish only verified announcements; dates in HTML are not approved. |
| Pre-main | Sticky logo/nav, Channels, Why Buzzly, For businesses, Founder, business CTA | **Header UI done.** Current desktop/mobile labels follow this structure. Verify final destinations as other sections are built. |
| 01 | Hero with moving poster wall, headline, CTA | **Hero UI done, still evolving.** Approved Buzzly headline/tagline, supplied client posters, work and discovery CTAs. Four poster columns behind the header, odd columns landscape and even columns portrait. |
| 02 | Network strip: Food, Health, Homes, Money, Tech | **To do.** Use Buzzly Food, Buzzly Health, Buzzly Properties; Finance and Tech coming soon. These are business niches/verticals, not necessarily owned channels. |
| 03 | Big positioning statement and four launch numbers | **To do.** Explain Buzzly's model; omit metrics until verified. |
| 04 | Three detailed industry/channel panels with programs and video areas | **To do in HTML structure.** Food, Health and Properties need rich showcases with content examples, approved work, industry explanation and relevant CTA. Existing V3 `IndustryFilms` is a shorter interim verticals section. |
| 05 | Why Buzzly, with expert-led content examples | **To do in HTML structure.** Explain how original content and managed distribution serve a business's own channels. |
| 06 | For businesses, four ways to collaborate | **To do in HTML structure.** Adapt the prototype offerings to confirmed Buzzly capabilities. |
| 07 | Founder image, quote, origin | **To do only if useful.** Aravind is confirmed; quote and origin story are not approved. A minimal founder introduction exists on `/about` but is not a finished homepage section. |
| 08 | Contact information and form | **To do in HTML structure.** Existing `/contact` is the functional route; homepage placement/copy remains a UI decision. The HTML's form sends nothing and lacks follow-up fields. |
| Post-main | Footer | **To do for final V3 structure.** An existing footer component is rendered. |

The HTML does **not** contain a separate What We Do or Featured Work section. Those exist in the current V3 checkout as interim additions. When aligning the homepage to the HTML, reconcile them with sections 03–06 rather than duplicating explanations or claiming the checklist is complete. The HTML also has a modal video viewer, but all its YouTube IDs and channel links are empty.

## Current repository implementation

- Stack: Next 16 App Router, React 19, Vinext/Vite development server. Read relevant `node_modules/next/dist/docs/` guidance before modifying Next-specific code, per AGENTS.md. `npm run dev` serves at `http://localhost:5173` (also `127.0.0.1:5173`).
- `app/page.tsx` currently renders: header → hero → **WhatBuzzlyDoes** → **IndustryFilms/Verticals** → **FeaturedWork** → **Clients** → **Approach** → **Closing** → footer. This is **not yet the HTML's final section order**.
- Shared homepage shell and hero: `components/Showcase.tsx`; moving poster background: `components/Film.tsx`; V3 CSS: `app/v3.css`. Header: `components/SiteHeader.tsx`; mobile nav: `components/MobileNav.tsx`; nav labels: `lib/site.ts`.
- Current hero poster files: `public/media/hero-posters/`. User provided 14 JPG files, including visually duplicate variants. `Film.tsx` currently displays **12 images** across four columns (3/2/4/3). It omits the extra MAMS birthday poster and an extra DDH in Babies variant. Original files remain on disk. Landscape frames are 16:9, top aligned; portrait frames keep their proportions. Poster focus animation is in `app/v3.css` near the end. The earlier column-scroll rules remain in the CSS but are overridden; clean these when polishing this section.
- `components/home/WhatBuzzlyDoes.tsx` and its CSS provide an automatically cycling, manually controllable format deck. `components/home/IndustryFilms.tsx` and CSS provide the three interim industry panels. `components/home/FeaturedWork.tsx` and CSS provide a visual work showcase. These sections use illustrative assets pending approved project registration.
- Dedicated routes currently include `/about`, `/food`, `/health`, `/properties`, `/work`, and `/contact`. Data for the three industry pages lives in `lib/industries.ts`. `lib/projects.ts` has `approvedProjects: []`; this empty array is intentional until real public work details are cleared.
- Current header labels: Channels → `/#verticals`, Why Buzzly → `/about`, For businesses → `/#what-we-do`, Founder → `/about#founder`; CTA “Feature your business” → `/contact`. Revisit these anchors as the homepage is reorganised.
- `docs/V3-REVIEW.md` records an **earlier** local production review. Its old hero, media, test and performance statements do not certify the newest poster wall. Do not quote those results as validation of the latest UI.
- Git working tree has many uncommitted V3 changes and assets. Preserve them; do not reset or overwrite unrelated work. No production deployment was made in this conversation.

## Immediate next steps for the new model

1. Open this file, the source HTML and the live local V3 homepage. Compare actual rendered desktop/mobile screens with the section checklist.
2. Build section **02 · Network strip**, then **03 · Positioning statement**, then **04 · detailed Food/Health/Properties showcases**, using Tamada/Chai Bisket for visual cues but Buzzly's confirmed content.
3. Decide how existing WhatBuzzlyDoes, IndustryFilms, FeaturedWork, Clients and Approach fit the HTML-driven sequence; avoid repeating the same explanation in multiple sections.
4. Add cleared client work to `lib/projects.ts` only after the videos, names, permissions and original links are confirmed. Keep Properties concept material clearly labelled.
5. Keep the checklist updated as each section is actually reviewed. Finish UI/UX first, then move to the agreed testing and backend phase.
