# December 11, 2026: Buzzly Media redesign

This file records the full redesign of the Buzzly website built on 11 December 2026: what was built, where it stands, and the implementation plan it followed.

- **Code:** this branch, `redesign/business-media` (redesign commit `1affdcb`).
- **Look:** taken from the reference mockup "Buzzly Media website.pdf".
- **Copy:** taken from the "Buzzly Media positioning and plan" doc (10 Dec 2026): *"Every company can be a media company. We build yours."*

---

## Part 1. What was built, and where it stands

### Status (11 Dec 2026)

| Step | Result |
|---|---|
| Plan written and approved | Part 2 of this file |
| Site rebuilt | 13 public pages, 404 and error pages, redirects, enquiry form, sitemap, `llms.txt`, share image |
| Checks | 97/97 tests, TypeScript, ESLint (new code), `next build`; every page checked at 1440, 768 and 390 px with no horizontal overflow or console errors |
| Went live | `main` fast-forwarded to `1affdcb`, deployed by Vercel to www.buzzly.in |
| Rolled back | Same day, at the owner's request: `main` = `540cc04`, a revert whose files equal `bdea218` (the site before the redesign) |
| Kept | The redesign stays on this branch. Vercel builds a preview of it, separate from the live site |

**To put the redesign live again:** merge this branch into `main`, or revert `540cc04` on `main`. Don't fast-forward: `main` has moved past `1affdcb`.

### Pages

| URL | What it shows |
|---|---|
| `/` | Hero with three reel cards → "Not an ad agency" → three engines → industry channels → how it works → founder branding → our first story → enquiry |
| `/what-we-do` | "Not posts. Programs." · the gap · 7-row comparison table · three engines · how the engines feed each other · four offers (no prices) · how it works · enquiry |
| `/industries` | The three channels · three ways to reach an audience · one industry at a time · enquiry |
| `/industries/food`, `/homes`, `/health` | Audience message · what the channel publishes · example program ecosystem (Health: the hospital's eight programs) · rules note (Health, Homes) · enquiry preset to that industry |
| `/founders` | Founder branding offer, who it is for, the Founder Brand program |
| `/work` | "Our first story" plus an honest "client case studies on their way" state |
| `/contact` | "Book a call": what happens next, plus the enquiry form |
| `/careers`, `/insights`, `/privacy`, `/terms` | Rebuilt in the new design |

**Redirects (308):** `/services`, `/about`, `/what-we-do/:slug` → `/what-we-do` · `/companies` → `/industries` · `/companies/de-food-kampney` → `/industries/food` · `/companies/buzzly-properties` → `/industries/homes` · `/companies/buzzly-health` → `/industries/health` · `/clients`, `/work/:slug` → `/work` · `/team` → `/careers`.

### Where things live

| Path | Contents |
|---|---|
| `app/(site)/` | Every public page, with its own layout (header, footer, skip link) |
| `app/site.css` | The whole design system: `--bm-*` tokens, `bm-*` classes, all scoped under `.bm` |
| `components/site/` | `Header`, `Footer`, `Logo`, `Icons`, `EnquiryForm`, `blocks.tsx` (section components) |
| `lib/media.ts` | All reusable copy: engines, comparison, steps, offers, industries, program examples, form options |
| `lib/inquiry-validation.ts` | Form rules. Adds industry and optional phone, folded into the message so every lead channel works unchanged |
| `app/legacy-styles.ts`, `app/(legacy)/` | The old dark styles, now loaded only by `/portal`, `/admin`, `/p/[id]` and `/logo` |
| `next.config.ts` | Redirects for retired URLs |

### Where the build differs from the plan in Part 2

- Tokens are in `app/site.css` (prefixed `--bm-`), not a separate `tokens.css`, so they can't collide with the old styles that `/portal` and `/admin` still load.
- The heavy sans is **Geist** (variable 100–900, OFL, self-hosted from the copy bundled with Next.js) rather than Inter; it is very close to the mockup.
- Section labels are amber **sentence case**, not tracked uppercase. Setting `data-eyebrows="caps"` on the `.bm` wrapper switches to the mockup's look.
- `/insights` was kept and rebuilt (it has real written content); `/p/[id]` and `/logo` keep the old look in `app/(legacy)/`.
- The plan's 7 owner decisions were filled with the defaults listed at the end of Part 2.

### Still needed from the owner

1. **Enquiry form on production:** add the lead-channel variables in Vercel (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `MAINTAINER_TOKEN`, `CONTACT_IP_SALT`) and redeploy.
2. **Contact details:** `NEXT_PUBLIC_CONTACT_EMAIL` and `NEXT_PUBLIC_WHATSAPP_NUMBER` (each is hidden while empty).
3. **"Our first story":** a restaurant photo, and real figures for followers, monthly views and outlets. The stat tiles stay hidden until then.
4. **Copy sign-off:** the Food and Homes program descriptions and the "three ways to reach an audience" go beyond the positioning doc.
5. **Final names** for the industry channels (Buzzly Food / Homes / Health are working names).

---

## Part 2. Implementation plan (as approved on 11 Dec 2026)

**Content source:** "Buzzly Media positioning and plan" (10 Dec 2026). The PDF is a *reference for the look*; the positioning doc decides *what the site says*.

The site changes from a dark, editorial "content studio / company builder" to a light **content ecosystem company for businesses**: "Every company can be a media company. We build yours." Where the sources are silent, the plan proposes something and marks it **Decision** (section 8).

### 0. Positioning that drives the copy (from the 10 Dec doc)

- **Category:** a content ecosystem company, not "an agency". Buzzly builds a company's whole media house: 4–6 programs (podcast, expert interviews, story series, explainers, live Q&As) across YouTube, Instagram, Facebook, LinkedIn and WhatsApp, fed by one shoot day.
- **The gap:** agencies rent attention (it stops when the budget stops); entertainment media chases fame. Buzzly builds and owns distribution. The 7-row comparison table appears on `/what-we-do`.
- **Three engines:** 1. Industry channels (Buzzly Food / Homes / Health; *working names*), 2. Company media ecosystems (done for you), 3. Founder personal branding.
- **Four offers:** Media Ecosystem build (90 days) · Ecosystem Growth retainer · Founder Brand program · Industry distribution. **No prices** on the site (not set yet).
- **Worked example:** a hospital's 8-program ecosystem goes on `/industries/health`. Real estate and food get their program lists.
- **Food first:** Buzzly Food is "launching first", and the owner's restaurant brand is the first story.
- **Messages per audience:** used as the hero line on each industry page and on `/founders`.
- **Compliance note:** health content follows medical-council limits and property content shows RERA details, as stated in the doc. The site mentions this as a strength on those pages; it does not give legal claims.
- **Not on the site:** the 90-day internal plan, hiring, risks, pricing, open decisions.

---

### 1. What changes

| | Today | New (per PDF) |
|---|---|---|
| Positioning | "We build brands through content. Ours and everyone else's." | "We don't rent attention. *We build it.*": a business media & distribution company |
| Offer | Content, social, distribution; three sub-companies | Three engines: **Industry channels**, **Brand channels**, **Founder brands** |
| Sub-brands | De Food Kampney, Buzzly Health, Buzzly Properties | **Buzzly Food** (launching first), **Buzzly Homes**, **Buzzly Health**, as industry media channels |
| Navigation | Work, About, Services ⌄, Our sub-companies, Clients, Team, Careers, Let's Connect | **What we do, Industries, Founders, Work**, then a **Book a call** button |
| Look | Dark `#151313`, cream, red `#ef342d`; Instrument Serif + DM Sans | Light cream, white bands, deep aubergine, amber italic accents; heavy grotesk + italic serif |
| Homepage | Splash → hero film → lens-zoom "What we do" → verticals → client curve → form | 9 plain sections (section 4) |
| Primary CTA | Let's Connect | **Book a call** / **Build my channels** |

---

### 2. Design system (built first, used everywhere)

All tokens live in one new file, `app/tokens.css`, and every page reads them from there. These values are sampled from the PDF; I'll check them against the original export before locking them.

**Colour**
| Token | Use | Approx. value |
|---|---|---|
| `--bg` | page cream | `#f4efe8` |
| `--surface` | white bands, cards | `#ffffff` |
| `--ink` | headings, body | `#141019` |
| `--ink-muted` | secondary text | `#5a5560` |
| `--plum` | primary buttons, dark bands, footer | `#1b0a26` |
| `--plum-2` | rows inside dark bands | `#2a1538` |
| `--amber` | italic accent words, eyebrows, step rules | `#b06f12` |
| `--gold` | button on dark, logo mark, play icon | `#f0b33c` |
| `--food` / `--homes` / `--health` | industry cards | `#fde3bd` / `#dce8fb` / `#dcefe2` |
| `--rule` | hairlines, input borders | `#e6dfd5` |

**Type**
- Display and UI: a heavy grotesk. The PDF looks like Inter at 800 with tight tracking. It would be self-hosted (OFL licence), replacing DM Sans.
- Accent: Instrument Serif *italic*, in amber, for one or two words per headline ("We build it.", "your industry.", "you own."). It's already self-hosted.
- Scale: hero about 88/0.95, section heads 48/1.0, card titles 20, body 16/1.55, eyebrows 11 uppercase in amber.

**Shape and spacing:** pill buttons; 16–20px card radius; soft, large, low-opacity shadows on white cards; 1200px content width; sections about 120px apart on desktop and 72px on mobile.

**Primitives** (in the new folder `components/site/`): `Button` (plum, gold, white ghost), `Eyebrow`, `Heading` (with an `<em>` accent slot), `Section` (cream, white or plum tone), `Card`, `IndustryCard`, `StepRow`, `ReelCard`, `Header`, `Footer`, `EnquiryForm`.

**Motion:** quiet. Sections fade in, the hero card stack drifts or tilts slightly, buttons and cards respond on hover. Everything is static under `prefers-reduced-motion`. No scroll-jacking.

---

### 3. Information architecture

```
/                       Home (single long page per PDF)
/what-we-do             The three engines in depth + how it works
/industries             Buzzly Food, Homes, Health
/industries/food        Channel page: what it publishes, "Feature your restaurant"
/industries/homes       "Feature your project"
/industries/health      "Feature your clinic"
/founders               Founder branding offer
/work                   Proof (real work only; empty states until approved)
/work/[slug]            Case study, only once approved
/contact                "Book a call": the enquiry form (header button target)
/careers, /privacy, /terms        Kept, reskinned, linked from the footer
```

**Redirects** (permanent, in `next.config.ts`), so old links and search results still land somewhere:
`/services` → `/what-we-do` · `/what-we-do/[slug]` → `/what-we-do` · `/companies` → `/industries` · `/companies/de-food-kampney` → `/industries/food` · `/companies/buzzly-properties` → `/industries/homes` · `/companies/buzzly-health` → `/industries/health` · plus `/about`, `/clients`, `/team`, `/insights` per Decision 2.

**Not touched:** `/portal` (the client area keeps its own look), `/api/*`.

---

### 4. Homepage, section by section

| # | Section | Content (from PDF) | Notes |
|---|---|---|---|
| 1 | Header | Logo · What we do · Industries · Founders · Work · **Book a call** | Sticky, cream background; drawer on mobile |
| 2 | Hero | Eyebrow "A business media & distribution company" · headline · lede · **Build my channels** / **See how it works** | Right side: a stack of 3 reel cards (Food, Homes, Health), the front one playing. Real thumbnails or video once supplied (Decision 6) |
| 3 | Positioning | "Not an ad agency. Not a movie house. *A business media company.*" + 3 comparison cards (Ad agencies / Entertainment media / **Buzzly Media** in plum) | White band |
| 4 | What we do | "Three engines, *one goal:* customers who already trust you." · 01 Industry channels · 02 Brand channels (platform icons) · 03 Founder brands | Cards link to `/what-we-do#…` |
| 5 | Industry channels | "Media built for *your industry.*" · Food ("Launching first"), Homes, Health in pastel cards · "Feature your … →" | Links to `/industries/*` |
| 6 | How it works | "From zero to a channel *you own.*" · Audit → Content system → Shoot and publish → Grow and report | `id="how-it-works"` is the target of "See how it works" |
| 7 | Founder branding | Plum band · "People buy from *people.*" · 4 deliverable rows · **Build my founder brand** (gold) | Links to `/founders` |
| 8 | Our first story | Restaurant photo · "We built our own restaurant brand *first.*" · 3 stat tiles | **Stats ship only with real numbers.** Until then the tiles are hidden and the section is text + photo (CLAUDE.md: never fabricate numbers) |
| 9 | Enquiry | "Let's build your *audience.*" · 2-working-day promise · contact details · form | Form fields in section 6 |
| 10 | Footer | Plum · logo · "Building brands through content." · Instagram, YouTube, LinkedIn, Facebook | Adds Careers / Privacy / Terms links |

---

### 5. Interior pages

Every interior page uses the same kit: an eyebrow + headline hero, 2–4 sections, then the shared enquiry block.

- **What we do:** the three engines, each with what's included, who it suits and the platforms; then How it works; then the enquiry form. The copy expands the PDF; new copy needs owner sign-off before launch.
- **Industries:** an overview card for each channel. Each detail page covers: what the channel publishes, who watches, how a business gets featured or sponsors a series, and an enquiry form with the industry preset.
- **Founders:** the four deliverables in depth, who it's for (founders, doctors, builders, restaurant owners), process, CTA.
- **Work:** a reskinned grid. It shows only approved work; otherwise an honest "first case studies coming" state.
- **Contact / Book a call:** the full-page enquiry form, with direct contact details once supplied.
- **Careers, Privacy, Terms, 404, error page, share images:** reskinned to the new tokens, with no structural change.

---

### 6. Enquiry form

The PDF's fields are: Your name · Business name · Industry (select) · What do you need? (select). It has **no email or phone field**, so the team could not reply. The plan adds a required **Email or WhatsApp number** field.

- Industry options: Food and restaurants · Real estate · Healthcare · Other
- Need options: Build my brand's channels · Feature my business on an industry channel · Build my founder brand · Not sure yet
- This needs changes to `lib/inquiry-validation.ts` (new fields, new `INTERESTS` list), `components/ContactForm.tsx` and the notify payload. Existing rate-limit and lead-channel delivery stay as they are.
- The form stays `ready:false` in production until the lead-channel environment variables are set. The new design drives traffic to the form, so this is the moment to set them.

---

### 7. Build phases

| Phase | Work | Done when |
|---|---|---|
| **0. Safety net** | This folder is **not a git repo**. Clone `kirankushal2210/Buzzly-Media` (or `git init` here), branch `redesign/business-media`. Before/after screenshots of the current site. | Branch exists; current site captured |
| **1. Foundation** | `tokens.css`, fonts, primitives, new Header and Footer. Behind a `(site)` route group so old pages keep working while new ones are built. | Kit page renders at 1440, 768 and 390 |
| **2. Homepage** | Sections 1–10 from section 4 | Matches the PDF at 1440; clean at 768 and 390 |
| **3. Core pages** | What we do, Industries ×4, Founders, Contact | All nav links resolve to new pages |
| **4. Secondary pages** | Work, Careers, Privacy, Terms, 404, error, OG images | No page uses the old theme |
| **5. Clean-up** | Redirects; update `sitemap.ts`, `robots.ts`, `llms.txt`, JSON-LD, metadata (new title/description); delete retired components and the old stylesheets (`prototype.css` 3.6k lines, `react-sections.css` 2.5k, `design-match.css`, `growth.css`, …) | `rg` finds no references to the retired files |
| **6. QA and ship** | `npm run check`, production build, `npm run smoke`, keyboard and focus, reduced motion, console clean, Lighthouse, per-frame motion measurement. PR → review → merge → Vercel. | Owner approves the preview URL before production |

**Retired:** `HomeIntro` splash, `LensZoom`, `OurVerticals`, `ClientCurve`, `PhoneReelStory` + `strategy-reel.ts`, `FooterGlobe`, `ThemeToggle` (light only), `lib/scenes.ts`, the six `/what-we-do/[slug]` scene pages. They're deleted in phase 5, after the new pages are live on the branch, so nothing breaks midway.

---

### 8. Decisions needed from the owner

1. **Sub-brand names.** The PDF says Buzzly Food / Homes / Health. Does De Food Kampney become Buzzly Food, and Buzzly Properties become Buzzly Homes? The current films and posters are named for the old brands.
2. **Pages not in the PDF:** About, Clients, Team, Insights. Drop each (with a redirect), or keep it in the footer only?
3. **Intro splash and refresh-to-home.** The new design has no splash. Is the "reload any page returns to `/`" behaviour still wanted?
4. **Uppercase amber eyebrows.** The PDF uses them; in November you called tracked uppercase labels "AI slop". Build them as in the PDF?
5. **Assets to supply:** the hexagon logo (SVG), a restaurant photo, reel thumbnails or videos for the hero cards, contact email and WhatsApp number, social profile URLs.
6. **"Our first story" numbers:** followers, monthly views, outlets. Until real numbers arrive, the tiles stay hidden.
7. **Light theme only?** The PDF is light throughout; the current site has a theme toggle.

None of these block phases 0–1. Phase 2 can start with placeholders that never ship to production.

#### Defaults taken while building (11 Dec 2026, after "start the entire implementation plan")

Each one is easy to reverse; tell me if any is wrong.
1. **Working names used:** Buzzly Food / Homes / Health. The old company films are not used.
2. `/about` → `/what-we-do`; `/clients` → `/work`; `/team` → `/careers` (team list is empty); `/services`, `/companies/*`, `/what-we-do/[slug]` redirect as in section 3. `/insights` is kept and reskinned (it has real written content).
3. **Refresh-to-home behaviour is kept** (standing owner decision); there is no splash any more.
4. **Eyebrows are small amber sentence-case labels**, not tracked uppercase (per the Nov feedback). One CSS rule switches them to the PDF's uppercase look.
5. **Light theme only on the public site.** `/portal` and `/admin` keep their old dark styles, now loaded in their own layouts.
6. **Missing assets:** reel cards use typographic covers, the restaurant photo slot shows a drawn panel, and stat tiles are hidden. Email and WhatsApp show only when set in env.
