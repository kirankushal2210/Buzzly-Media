export const VERTICAL_FILTERS = ["All", "Food", "Healthcare", "Real Estate"] as const;
export type Vertical = typeof VERTICAL_FILTERS[number];

export const LENS_SERVICES = [
  {
    id: "01", focal: "18MM", tStop: "T2.8", title: "STRATEGY & SCRIPTING",
    shortLabel: "Strategy &\nScripting", punchline: "Buyer-first. Scripted. Intentional.",
    description: "We turn customer questions into scripts built around your business.",
    deliverable: "Topic plan and episode scripts",
    examples: {
      All: "Build an episode around a question customers ask before booking.",
      Food: "Script a kitchen tour around how the house biryani is made.",
      Healthcare: "Plan a doctor-led guide to a first consultation.",
      "Real Estate": "Outline the questions buyers should ask on a site visit.",
    },
  },
  {
    id: "02", focal: "24MM", tStop: "T2.0", title: "SHOWS & BRAND IP",
    shortLabel: "Shows &\nBrand IP", punchline: "Recurring. Recognizable. Ownable.",
    description: "We develop repeatable shows with a familiar host and structure.",
    deliverable: "Series concept and episode guide",
    examples: {
      All: "Give viewers a recurring look behind the scenes.",
      Food: "Follow the story behind a different family recipe each week.",
      Healthcare: "Invite specialists to answer recurring patient questions.",
      "Real Estate": "Compare neighborhoods through a recurring walking tour.",
    },
  },
  {
    id: "03", focal: "35MM", tStop: "T1.5", title: "ON-SITE SHOOTS",
    shortLabel: "On-site\nShoots", punchline: "Live. Unscripted. Real energy.",
    description: "We film your team at work in its own surroundings.",
    deliverable: "On-location footage",
    examples: {
      All: "Follow a team from opening time to the busiest part of the day.",
      Food: "Film the lunch rush from the kitchen pass.",
      Healthcare: "Walk through a clinic with the care team before opening.",
      "Real Estate": "Visit a build with the site engineer.",
    },
  },
  {
    id: "04", focal: "50MM", tStop: "T1.8", title: "PODCASTS",
    shortLabel: "Podcasts", punchline: "Long-form. Conversational. Authoritative.",
    description: "We plan and record in-depth conversations with hosts and guests.",
    deliverable: "Edited podcast and highlights",
    examples: {
      All: "Bring two experts together to discuss a common customer dilemma.",
      Food: "Pair a chef and a farmer to discuss seasonal ingredients.",
      Healthcare: "Host a conversation about how different specialists work together.",
      "Real Estate": "Ask an architect and a builder to compare floor plans.",
    },
  },
  {
    id: "05", focal: "60MM", tStop: "T2.0", title: "FOUNDER INTERVIEWS",
    shortLabel: "Founder\nInterviews", punchline: "Direct. Human. Trust-building.",
    description: "We interview founders about decisions customers rarely see.",
    deliverable: "Founder interview and short cuts",
    examples: {
      All: "Ask a founder which standard they refuse to compromise on.",
      Food: "Hear why the owner kept a particular dish on the menu.",
      Healthcare: "Ask the founder how the clinic handles patient feedback.",
      "Real Estate": "Hear how the developer chose the project location.",
    },
  },
  {
    id: "06", focal: "70MM", tStop: "T2.8", title: "CONTENT EVENTS",
    shortLabel: "Content\nEvents", punchline: "Multi-camera. Live. Community-led.",
    description: "We plan and capture live conversations with your community.",
    deliverable: "Event recording and recap",
    examples: {
      All: "Turn audience questions at a live event into follow-up clips.",
      Food: "Capture a chef-led tasting and guest reactions.",
      Healthcare: "Film a public health Q&A with local doctors.",
      "Real Estate": "Record a guided open house and buyer questions.",
    },
  },
  {
    id: "07", focal: "85MM", tStop: "T1.4", title: "SHORT FILMS",
    shortLabel: "Short\nFilms", punchline: "Cinematic. Craft-led. Memorable.",
    description: "We tell a focused story about the people behind your work.",
    deliverable: "Edited short film",
    examples: {
      All: "Follow a single idea from first sketch to finished work.",
      Food: "Trace a signature dish from market to table.",
      Healthcare: "Follow the people who prepare a hospital for the morning shift.",
      "Real Estate": "Show a home taking shape from blueprint to handover.",
    },
  },
  {
    id: "08", focal: "105MM", tStop: "T2.2", title: "SHORT-FORM REELS",
    shortLabel: "Short-form\nReels", punchline: "Fast. Vertical. Local discovery.",
    description: "We cut short vertical videos around a single moment or idea.",
    deliverable: "Vertical reels with captions",
    examples: {
      All: "Answer a frequently asked question in a quick vertical clip.",
      Food: "Show the final moments before a dish leaves the kitchen.",
      Healthcare: "Let a doctor explain a familiar medical term in plain language.",
      "Real Estate": "Show the view from the entrance to the balcony.",
    },
  },
  {
    id: "09", focal: "120MM", tStop: "T3.2", title: "EDITING & PACKAGING",
    shortLabel: "Editing &\nPackaging", punchline: "Pacing. Sound. Retention-first.",
    description: "We shape footage with sound, captions and a clear opening.",
    deliverable: "Final cuts, titles and thumbnails",
    examples: {
      All: "Turn a long conversation into a full episode and short previews.",
      Food: "Cut a recipe to the rhythm of the kitchen.",
      Healthcare: "Add plain-language captions to a specialist interview.",
      "Real Estate": "Pair walkthrough footage with room labels and floor plans.",
    },
  },
  {
    id: "10", focal: "135MM", tStop: "T4.0", title: "CHANNEL DISTRIBUTION",
    shortLabel: "Channel\nDistribution", punchline: "Consistent. Compounding. Owned.",
    description: "We schedule and publish content on your own social channels.",
    deliverable: "Publishing calendar and channel management",
    examples: {
      All: "Schedule an episode, its highlights and a follow-up Q&A.",
      Food: "Time a menu preview to the start of weekend service.",
      Healthcare: "Publish a sequence of specialist explainers on the clinic account.",
      "Real Estate": "Coordinate walkthrough reels with upcoming site visits.",
    },
  },
] as const;
