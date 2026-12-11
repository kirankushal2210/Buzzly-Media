/**
 * Buzzly Media: every piece of public-site copy that is reused across pages.
 *
 * Sources, and nothing else:
 *  - "Buzzly Media positioning and plan" (10 Dec 2026)
 *  - the reference mockup "Buzzly Media website.pdf" (11 Dec 2026)
 * Never add client names, numbers, prices or quotes here that the owner has not supplied.
 */

export const tagline = "Building brands through content.";
export const oneLiner = "Every company can be a media company. We build yours.";

export type Platform = "YouTube" | "Instagram" | "Facebook" | "LinkedIn" | "WhatsApp";

/** The three engines (doc §"The three engines"; mockup "What we do"). */
export const engines = [
  {
    id: "industry-channels",
    number: "01",
    title: "Industry channels",
    short: "Our own media channels for food, real estate and healthcare. Get featured, launch or sponsor a series in front of an audience that already cares about your industry.",
    long: "Buzzly builds and owns a content channel for each industry. Each one publishes useful content its audience actually wants. Once an audience is built, businesses in that industry can be featured, launch on it or sponsor a series. Buzzly owns the audience, so every client benefits from it.",
    href: "/industries",
  },
  {
    id: "media-ecosystems",
    number: "02",
    title: "Company media ecosystems",
    short: "We plan and run your whole media house: four to six programs across YouTube, Instagram, Facebook, LinkedIn and WhatsApp, all fed by one shoot day.",
    long: "Most agencies put the founder on camera and post a few reels. Buzzly plans a company’s whole media house: four to six programs, each in its own format and for its own audience, such as a podcast, expert interviews, customer stories, behind-the-scenes series, explainers and live Q&As. One shoot day feeds them all. You end up owning a media channel, not just a marketing page.",
    href: "/what-we-do#ecosystems",
    platforms: ["YouTube", "Instagram", "Facebook", "LinkedIn", "WhatsApp"] as Platform[],
  },
  {
    id: "founder-brands",
    number: "03",
    title: "Founder brands",
    short: "We turn founders, doctors, builders and restaurant owners into trusted voices, with a clear story, regular videos and a growing following.",
    long: "Buzzly turns founders into trusted voices in their industry: a clear story and point of view, regular videos and posts, podcasts and talks, and help growing a following on LinkedIn, Instagram and YouTube. A known founder brings customers, partners, hires and investors to the company.",
    href: "/founders",
  },
] as const;

/** Mockup "Not an ad agency. Not a movie house." */
export const contrast = [
  { who: "Ad agencies", line: "Rent attention with ads. When the budget stops, the results stop." },
  { who: "Entertainment media", line: "Built for films and stars. Big views, little that turns into customers." },
  { who: "Buzzly Media", line: "Builds audiences your business owns, and keeps when the contract ends.", ours: true },
] as const;

/** Doc "How Buzzly differs" table. Columns: agency, entertainment, Buzzly. */
export const comparison = {
  columns: ["Traditional marketing agency", "Entertainment media agency", "Buzzly Media"],
  rows: [
    { label: "Main job", values: ["Run ads and campaigns", "Promote films, music, celebrities", "Build distribution for businesses through content"] },
    { label: "Who owns the audience", values: ["The ad platforms", "The star or the studio", "Buzzly’s industry channels, and your own channels"] },
    { label: "Industries", values: ["Anyone with a budget", "Entertainment", "Healthcare, real estate, food first"] },
    { label: "What you get", values: ["Campaign reports", "Buzz around a release", "Channels and an audience that keep growing"] },
    { label: "How success is measured", values: ["Impressions, clicks, cost per lead", "Views and hype", "Followers, reach, saves, shares and real enquiries over time"] },
    { label: "Role of the founder", values: ["Rarely on camera", "Not relevant", "The founder becomes a trusted face of the brand"] },
    { label: "When the contract ends", values: ["The results stop", "The moment passes", "The audience stays with you"] },
  ],
} as const;

/** Mockup "How it works". */
export const steps = [
  { title: "Audit", copy: "We study your business, your customers and your channels today." },
  { title: "Content system", copy: "A clear story, content formats and a posting calendar built for you." },
  { title: "Shoot and publish", copy: "Monthly shoot days, editing and posting across every platform." },
  { title: "Grow and report", copy: "We report on audience and enquiries, not just posts delivered." },
] as const;

/** Doc "First offers". Prices are not set, so none are shown. */
export const offers = [
  {
    title: "Media Ecosystem build",
    term: "90 days",
    who: "A business with weak or no social channels.",
    gets: "An ecosystem plan of four to six programs (podcast, expert interviews, stories, explainers), channel setup, monthly shoot days, editing, posting and replies.",
    measured: "Followers, reach, saves and shares, and enquiries from social.",
  },
  {
    title: "Ecosystem Growth retainer",
    term: "Monthly",
    who: "A business after the 90-day build.",
    gets: "Ongoing content, posting, community management, a monthly report and plan.",
    measured: "Steady growth month on month, enquiries and leads.",
  },
  {
    title: "Founder Brand program",
    term: "Ongoing",
    who: "Founders, doctors, builders and restaurant owners.",
    gets: "Story and positioning, a monthly shoot day, LinkedIn and Instagram content, podcast and talk bookings.",
    measured: "Founder followers, profile visits, inbound partners and customers.",
  },
  {
    title: "Industry distribution",
    term: "Per feature or series",
    who: "Businesses in healthcare, real estate and food.",
    gets: "Features, launches and sponsored series on Buzzly’s own industry channels.",
    measured: "Reach and views delivered, enquiries generated.",
  },
] as const;

/** Mockup founder-branding list (doc §3). */
export const founderDeliverables = [
  "Your story and point of view, written down",
  "A monthly shoot day for videos and photos",
  "LinkedIn, Instagram and YouTube, posted for you",
  "Podcast and stage bookings",
] as const;

export type IndustrySlug = "food" | "homes" | "health";

export type Program = { name: string; format: string; reaches?: string };

export type Industry = {
  slug: IndustrySlug;
  name: string;
  field: string;
  /** Mockup card copy. */
  publishes: string;
  /** Doc §1 list for the industry. */
  topics: string[];
  cta: string;
  /** Doc "Messages for each audience". */
  message: string;
  status?: string;
  /** Example company ecosystem (doc "Example" and "The same model works…"). */
  example: { business: string; intro: string; programs: Program[] };
  /** Rules the doc says content must respect in this industry. */
  rules?: string;
  /** Sample titles for the hero reel cards: format examples, not published episodes. */
  reel: string;
  reelKind: string;
};

export const industries: Industry[] = [
  {
    slug: "food",
    name: "Buzzly Food",
    field: "Food and restaurants",
    publishes: "Restaurant stories, chefs and kitchens, new openings and food-business founders.",
    topics: ["Restaurant stories", "Chef and kitchen content", "New openings", "Food-business founders"],
    cta: "Feature your restaurant",
    message: "Great food deserves a following. We turn your kitchen’s story into full tables.",
    status: "Launching first",
    example: {
      business: "a restaurant",
      intro: "A restaurant brand gets a set of connected programs, all fed by the same shoot days.",
      programs: [
        { name: "Kitchen series", format: "What happens behind the pass, service by service" },
        { name: "Chef stories", format: "The people who cook, in their own words" },
        { name: "How we make it", format: "One dish, start to finish" },
        { name: "Customer reactions", format: "First bites and regulars, filmed with consent" },
        { name: "The founder’s journey", format: "Why the restaurant exists, told by the person who started it" },
      ],
    },
    reel: "Inside a restaurant kitchen at full service",
    reelKind: "Restaurant story",
  },
  {
    slug: "homes",
    name: "Buzzly Homes",
    field: "Real estate",
    publishes: "Project walkthroughs, area guides, buying and loan explainers, builder and broker stories.",
    topics: ["Project walkthroughs", "Area guides", "Buying and loan explainers", "Builder and broker stories"],
    cta: "Feature your project",
    message: "Buyers research for months. Be the builder they have watched and trust when they are ready.",
    example: {
      business: "a builder",
      intro: "A builder gets a set of connected programs that follow buyers through months of research.",
      programs: [
        { name: "Project walkthroughs", format: "Every project, room by room" },
        { name: "Area-guide show", format: "What it is like to live in the neighbourhood" },
        { name: "Buyer Q&As", format: "Loans, paperwork and the questions buyers actually ask" },
        { name: "Construction diaries", format: "Progress on site, month by month" },
        { name: "The builder’s story", format: "Who is behind the projects and why" },
      ],
    },
    rules: "Property promotions must show RERA registration details. We plan every format to follow the rules from day one.",
    reel: "What to check before you buy a flat",
    reelKind: "Buyer guide",
  },
  {
    slug: "health",
    name: "Buzzly Health",
    field: "Healthcare",
    publishes: "Doctors explaining conditions simply, clinic and hospital stories, everyday health tips.",
    topics: ["Doctors explaining conditions simply", "Hospital and clinic stories", "Preventive-health tips", "Patient journeys"],
    cta: "Feature your clinic",
    message: "Patients choose doctors they already trust. We help them meet you before they need you.",
    example: {
      business: "a hospital",
      intro: "One hospital gets eight connected programs, each reaching a different audience, all fed by the same shoot days.",
      programs: [
        { name: "The Doctor Podcast", format: "Long-form YouTube talks with the hospital’s specialists", reaches: "People researching a treatment" },
        { name: "Doctor in 60 Seconds", format: "Reels cut from the podcast", reaches: "Everyday Instagram viewers" },
        { name: "Recovery Stories", format: "Patient journeys, with consent", reaches: "Families choosing where to go" },
        { name: "Behind the Scenes", format: "A day in the ICU, how an MRI works, nurses’ stories", reaches: "Builds trust and warmth" },
        { name: "Ask Our Doctors", format: "Weekly live Q&A with questions from WhatsApp", reaches: "A loyal community" },
        { name: "Health Camps", format: "Filmed camps in nearby communities", reaches: "The local neighbourhood" },
        { name: "MD and founder voice", format: "Leadership talks and posts on LinkedIn", reaches: "Partners, hires, corporates" },
        { name: "WhatsApp Channel", format: "Tips and updates", reaches: "Direct reach, no algorithm" },
      ],
    },
    rules: "Doctors face limits on self-promotion under medical council rules. We plan every format to follow them from day one.",
    reel: "A doctor explains it in 60 seconds",
    reelKind: "Doctor explainer",
  },
];

export const industryBySlug = (slug: string) => industries.find(industry => industry.slug === slug);

/** Doc "Messages for each audience": business owners and founders. */
export const messages = {
  owners: "Ads stop when the budget stops. An audience you own keeps working for you.",
  founders: "People buy from people. We make you the trusted face of your industry.",
} as const;

/** Enquiry form options (mockup "Industry" and "What do you need?"). */
export const industryOptions = [
  { value: "food", label: "Food and restaurants" },
  { value: "real-estate", label: "Real estate" },
  { value: "healthcare", label: "Healthcare" },
  { value: "other", label: "Something else" },
] as const;

export const needOptions = [
  { value: "ecosystem", label: "Build my brand’s channels" },
  { value: "distribution", label: "Feature my business on an industry channel" },
  { value: "founder", label: "Build my founder brand" },
  { value: "unsure", label: "Not sure yet" },
] as const;
