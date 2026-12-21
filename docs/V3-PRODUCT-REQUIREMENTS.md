# Buzzly V3 — Product Requirements

Status: working PRD, 14 December 2026. Confirmed decisions and explicit assumptions are distinguished below. This is a product specification, not an implementation plan.

## Purpose and audience

Buzzly is a media company helping businesses build their brands and grow distribution through content. Its primary visitors are business owners looking to grow their own social channels, reach potential customers and build an audience. The website must show the work, explain Buzzly's approach and make an enquiry easy.

Keep the headline **“We build brands through content.”** and tagline **“Ours and everyone else’s”**. Site copy is in English. The HTML reference is a structural reference; Version 2 is the visual authority. Tamada Media and Chai Bisket inform media-first presentation, not copied branding or layout.

## Scope

- Public website, industry pages, work showcase and contact journey.
- Three active industry focuses: Buzzly Food, Buzzly Health and Buzzly Properties. These describe industries served, not a confirmed network of owned channels.
- Food and healthcare have existing clients. Properties is a new focus: use clearly identified illustrative AI visuals where actual client footage is unavailable; do not imply completed real-estate work.
- Mention tech and finance as coming soon, clearly separated from active offerings.
- No public login. CRM, admin and client portal work are deferred. No founder origin story; Aravind is the founder, but founder content is not required.
- Careers is undecided; preserve existing functionality until a separate scope decision is made rather than claiming it is included or removed.

## Offering and content truth

Explain content planning and writing, creative development, content production, client-channel management, publishing and promotion. Formats may include shows, events, interviews and public interactions, depending on the business. These are examples or planned activities unless supported by actual work. Do not reduce the offering to podcasts.

Instagram is a current focus. YouTube is a planned focus: do not imply that Buzzly has already delivered YouTube work. Do not guarantee reach, views, client acquisition or other outcomes.

## Website experience

### Homepage

1. Hero: preserved headline and tagline over a video composition drawn from approved food and healthcare client footage; offer paths to explore work and contact Buzzly.
2. Introduction: explain the media-company model and how Buzzly builds a business's brand through content.
3. Our Verticals: introduce Food, Health and Properties and link to their dedicated pages; show Finance and Tech as coming soon without suggesting active service.
4. Featured work: visually led work grouped by niche, inspired by reference media-company showcases; use real approved projects and link to the full portfolio.
5. What Buzzly does and how it works: explain creative planning, production, channel management, publishing and promotion with varied content examples.
6. Business collaboration/contact: a discovery-call action takes visitors to the contact page's enquiry form; a Contact Now action provides contact options.
7. Footer: business contact information, navigation and existing applicable legal links; no public login.

The HTML's moving media wall and business section are inspiration. Its Telugu positioning, invented launch dates, metrics, promises, show titles, founder quote and owned-channel narrative are not approved product facts.

### Industry pages

Each of Food, Health and Properties has a dedicated page explaining who the vertical serves, what Buzzly can do for businesses in that industry, example formats, relevant work and a contact CTA. Use approved food and healthcare projects. Properties may show AI concepts labelled as illustrative, with no invented client logos, case studies or results. Finance and Tech are coming soon, not active industry pages by default.

### Work

Organise work by niche rather than by podcast or a single content type. Each real item can play a video or link to its original post, with an approved client name and short description. Where sufficient approved information exists, offer a fuller project page; do not manufacture missing details. Only display categories with truthful content, except Properties can be identified as illustrative.

### Contact

Discovery-call and Contact Now entry points lead to the contact page. Discovery call points directly to the enquiry form; Contact Now offers the form, WhatsApp and phone if configured. No booking slots or appointment scheduling. Gather name, phone, business name, industry, a short needs description and email. Send the enquiry to the Buzzly team and provide clear success and failure feedback; no real test emails or leads during development.

**Assumptions:** email is required; WhatsApp and phone are displayed only when verified contact details are configured; no visitor auto-reply until confirmed. Enquiry destination, consent wording, retention and fallback if email delivery fails remain open.

## Quality and acceptance criteria

- Headline, tagline and existing logo remain intact; V3 carries the Version 2 identity rather than the HTML's black-and-gold theme.
- Desktop, tablet and mobile support usable navigation, accessible forms, readable contrast, keyboard controls and reduced motion.
- Hero uses approved existing-client footage, muted with a poster fallback, and does not block meaningful page content while loading. AI visuals are not misrepresented as real work.
- Users can reach all three vertical pages, explore work by niche and reach a functional enquiry form. No public login is offered.
- Contact form validates input and presents clear submission, success and failure states. Email delivery is tested using mocks or safe local configuration.
- SEO metadata, descriptive headings, sitemap, social previews, internal links and appropriate redirects are updated for the final routes.
- Optimise videos and images, lazy-load noncritical media, minimise layout shift and check accessibility and performance on mobile.
- No invented clients, testimonials, results, launch dates or claims. Use only approved assets and permissions.

## Open items and dependencies

- Approved client names, video files, publication permissions, original post/channel URLs, descriptions and any verified metrics.
- AI footage creation, review and labelling for Properties and illustrative behind-the-scenes material.
- Enquiry recipient address, WhatsApp number, phone number, privacy/retention details, visitor acknowledgement policy and email failure handling.
- Careers and other existing public pages to retain in V3; final URLs and redirects; final launch date and success metrics.
- Finance and Tech availability and wording beyond “coming soon”.
- Verify current integrations and infrastructure before implementation; no technology change is authorised by this PRD.
