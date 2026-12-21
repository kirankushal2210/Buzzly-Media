# Buzzly V3 public website review

14 December 2026 · Local production preview · No deployment

## Audit and design decisions

| Section | Existing state | V3 change | Reused |
|---|---|---|---|
| Header and hero | Agency metadata, intro overlay and competing controls | Direct entry to a split film, preserved headline and tagline, one pause control, two actions | BuzzlyLogo, theme tokens, DM Sans, Instrument Serif, ThemeToggle |
| Navigation | Sub-company and portal links | Industry dropdown, mobile drawer and three direct industry routes | SiteHeader, MobileNav, Radix dialog, Link |
| Work | Previous venture stories | Industry examples, native players and a separate approved project collection | Local posters, clips, client logo records |
| Contact | Appointment selection and generic topics | Six fields, team follow-up and verified contact options when configured | ContactForm, existing API, validation and email integration |
| Search and sharing | Company builder and ownership language | Media positioning, per-page canonical and social URLs, updated preview and sitemap | OgCard, site settings and existing metadata conventions |

The homepage leads with work, then explains how Buzzly creates and distributes content on a business’s own channels. Desktop uses a diagonal split and large editorial type. Phones use a closer crop, smaller films and stacked industry panels. Tablet retains a compact menu and two-column content where space permits. Motion responds to visibility, manual pause and reduced-motion preferences. A discovery call links directly to /contact#lead-form, with industry preselection from a vertical. The form sends phone and industry in the existing enquiry message.

## Screen review

The no-ai-design-slop review was a human-readable criteria pass. The separate Impeccable detector reported no findings in the initial build.

| Screen | Issue identified | Change | Remaining dependency |
|---|---|---|---|
| Home | Competing pause controls and unverified media | One control, smaller mobile films, explicit illustration label, separate client logos | Approved hero footage |
| About | Generic company-builder language | Specific customer questions and channel workflow | Illustrative camera image only |
| Food | Existing channel ownership claims | Restaurant story concept with a dish as the focus | Approved food releases |
| Health | Example formats could imply delivered work | Public-question concept with illustrative footage | Approved healthcare releases and captions where applicable |
| Properties | Potential for fictional work to read as a listing | Labelled AI concept and buyer-focused example | No real estate clients yet |
| Our Work | Potential for sample projects to read as proof | Industry navigation, labelled examples and separate approved project data | Cleared videos, attribution, original links and project stories |
| Contact | Scheduling friction and unrelated topics | Direct enquiry, validation, failed delivery feedback and retry | Verify recipient, actual delivery and direct contact details |

## Verification

- Production build passed. Regenerate Next route types with `npx next typegen` after vinext builds and before `npx tsc --noEmit`. Both generators write different definitions into .next/types. The full type check passed in this order.
- 93 unit tests passed. App lint excluding qa passed with seven existing CRM navigation warnings. The earlier unfiltered lint run included generated QA reports, so this is not a full repository lint pass.
- Run `node qa/v3-review.mjs` against the preview on 127.0.0.1 port 8787 with the installed QA dependencies. See [Playwright and Axe results](../qa/v3-results.json). Chromium tested seven public routes at 390, 820 and 1440 pixels in both themes. All 42 returned 200, had a single H1 and a description, and had no detected overflow, broken images or Axe violations. No unexpected console or network errors recorded. This is not a screen-reader or cross-browser certification.
- Exercised desktop keyboard dropdown, touch menu dismissal, reduced motion, offscreen pause, form validation, mocked failure and retry. No real enquiry sent. Checked 28 unique internal link destinations including anchors, four redirect examples, sitemap, robots, social image and missing project 404. No configured external URLs were exposed in this crawl. Actual external contact and project destinations remain untested.
- [Mobile Lighthouse report](../qa/v3-mobile.json) from one simulated mobile run against the local production homepage. Performance 82/100, SEO 100/100, FCP and Speed Index 2.1 s, LCP 4.5 s, TBT 60 ms, CLS 0, total transferred 2,403 KiB. The food hero poster was the largest painted element. Improve its mobile loading and remeasure on the final approved media. These are lab readings only.
- The two silent mobile derivatives in public/media/hero were encoded from the licensed restaurant and hospital examples in public/media/verticals. Their combined size is 1,633,801 bytes versus 2,689,462 bytes for the desktop files. See [media provenance](../public/media/verticals/LICENSES.md).

## Release dependencies and implementation map

Client logos come from the existing client registry. Video approval cannot be inferred from the logos. Add only cleared entries to lib/projects.ts. Positive project-detail testing depends on an entry with an approved story. The hero still uses illustrative clips and needs a matching approved film, poster and mobile cut for each industry shown. Confirm the team inbox, delivery configuration, WhatsApp and phone numbers, consent wording, retention and caption requirements before publication. No CRM, admin or portal changes were made.

Public pages are in app/page.tsx, app/about, app/contact, app/food, app/health, app/properties and app/work. Shared pieces include components/Showcase.tsx, components/Film.tsx, SiteHeader, MobileNav, HomeFooter and ContactForm. Styling lives in app/v3.css. Content and integration changes include lib/industries.ts, lib/projects.ts, lib/site.ts, lib/inquiry-validation.ts, lib/page-metadata.ts, app/layout.tsx, the Open Graph image routes, app/llms.txt, app/sitemap.ts and next.config.ts.
