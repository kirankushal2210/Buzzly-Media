// PER_DAY_OUTPUT contains editable planning estimates for a typical Buzzly monthly cadence.
// Enter numeric values in VERIFIED_SCALE_STATS to enable the dark reach strip above
// the fader automatically. Null entries remain hidden without any UI changes.
export const VERIFIED_SCALE_STATS = [
  { id: "views", value: null as number | null, suffix: "+", label: "MONTHLY VIEWS", sublabel: "Across owned and client handles" },
  { id: "followers", value: null as number | null, suffix: "+", label: "FOLLOWERS BUILT", sublabel: "Compounding owned audiences" },
  { id: "brands", value: null as number | null, suffix: "+", label: "ACTIVE BRANDS", sublabel: "Food, Healthcare, and Real Estate" },
  { id: "output", value: null as number | null, suffix: "+", label: "ASSETS SHIPPED", sublabel: "Shot, edited, and published end to end" },
];

export const ENGINE_VERTICALS = ["Food", "Healthcare", "Real Estate"] as const;
export type Vertical = typeof ENGINE_VERTICALS[number];
export const SHOOT_DAYS_RANGE = [1, 2, 3, 4] as const;
export const ENGINE_VIDEOS: Record<Vertical, string | null> = {
  Food: "/media/verticals/food-stories-by-aravind.mp4",
  Healthcare: "/media/verticals/WhatsApp%20Video%202026-12-15%20at%204.04.49%20PM.mp4",
  "Real Estate": "/media/verticals/social-real-estate.mp4",
};

const PER_DAY_OUTPUT = { flagship: 1, reels: 8, podcasts: 2, publish: 11 };
function entry(title: string, detail: string, slateLabel: string) {
  return { title, detail, slateLabel };
}

export const ENGINE_ROWS = [
  {
    id: "flagship", perDay: PER_DAY_OUTPUT.flagship, ratio: "16:9", label: "FLAGSHIP EPISODES", color: "charcoal",
    examples: {
      Food: entry("Kitchen stories and chef episodes", "Menu craft, sourcing, and dining room atmosphere shot in full length.", "Kitchen stories"),
      Healthcare: entry("Specialist deep dives and clinic tours", "Clear patient education episodes explaining care standards calmly.", "Clinic tour"),
      "Real Estate": entry("Property walkthroughs and site films", "Architecture, floorplan flow, and neighborhood stories built for buyers.", "Site film"),
    },
  },
  {
    id: "reels", perDay: PER_DAY_OUTPUT.reels, ratio: "9:16", label: "VERTICAL REELS", color: "red",
    examples: {
      Food: entry("Sensory dish hooks and service cuts", "Fast vertical edits paced for local discovery and saves.", "Service cuts"),
      Healthcare: entry("45-second doctor Q&A clips", "Straightforward answers prospects watch before booking a visit.", "Doctor Q&A"),
      "Real Estate": entry("Highlight hooks and layout clips", "Crisp vertical cuts pulling viewers toward scheduled site visits.", "Layout clips"),
    },
  },
  {
    id: "podcasts", perDay: PER_DAY_OUTPUT.podcasts, ratio: "16:9 / 9:16", label: "PODCAST & Q&A CUTS", color: "charcoal",
    examples: {
      Food: entry("Founder perspective clips", "Stories behind the kitchen, culture, and hospitality vision.", "Founder perspective"),
      Healthcare: entry("Doctor myth-busting clips", "Conversational authority cuts answering common patient fears.", "Myth busting"),
      "Real Estate": entry("Developer and architect Q&As", "Buyer objection clips covering timelines, pricing logic, and build quality.", "Architect Q&A"),
    },
  },
  {
    id: "publish", perDay: PER_DAY_OUTPUT.publish, ratio: "OWNED", label: "SCHEDULED PUBLISH SLOTS", color: "red",
    examples: {
      Food: entry("Consistent handle cadence", "Packaged and scheduled directly onto your brand channels.", "Channel schedule"),
      Healthcare: entry("Steady educational calendar", "Published cleanly to build repeat trust on your own handles.", "Education calendar"),
      "Real Estate": entry("Ongoing buyer recall cycle", "Distributed consistently across weeks so projects stay top of mind.", "Project schedule"),
    },
  },
] as const;

export const BUZZLY_FOOTNOTE = {
  live: "3 Live Verticals (Food, Healthcare, Real Estate)",
  expanding: "2 Expanding (Finance, Tech)",
  owned: "Built around owned brand channels",
};
