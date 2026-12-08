/**
 * The results band on the homepage (components/home/ResultsShowcase.tsx): one client account's numbers,
 * then the logos of clients Buzzly is working with.
 *
 * Every number must come from the client's own Instagram / Facebook Insights and be approved by them before launch.
 * While `sample` is true the figures below are LAYOUT PLACEHOLDERS, not results, and the homepage leaves the whole
 * band out of production builds (app/page.tsx) so they can never go live. Replace them with real, approved numbers
 * (and real client logos in /public/media/clients/), then set `sample: false` to publish the band.
 * The multiple (e.g. "4×") and the bar lengths are worked out from the numbers, never typed in.
 */
export type ResultStat = { value: number; label: string; note?: string };
export type ResultGrowth = { percent: number; label: string; note?: string };
export type ResultClient = { name: string; logo?: string };

export type ResultsShowcase = {
  sample: boolean;
  /** Bold opening of the caption, e.g. "Calder United's Instagram, the first three months we ran it." */
  caption: string;
  /** Where the numbers come from, e.g. "Straight from the club's Instagram Insights." */
  source: string;
  /** The headline number and the month it started from: shown as one big figure, its multiple and two bars. */
  headline: { label: string; from: { when: string; value: number }; to: { when: string; value: number } };
  /** Up to three stacked figures beside the headline. */
  stats: ResultStat[];
  /** Three growth percentages in a row. */
  growth: ResultGrowth[];
  /** Clients we are working with: a logo image, or the name set as a wordmark until there is one. */
  clients: ResultClient[];
};

export const results: ResultsShowcase = {
  sample: true,
  caption: "A client's Instagram, the first three months we ran it.",
  source: "Straight from the account's Instagram Insights.",
  headline: { label: "Instagram followers", from: { when: "Month 1", value: 10000 }, to: { when: "Month 3", value: 40000 } },
  stats: [
    { value: 500000, label: "Instagram views", note: "Across all posts, months 1 to 3." },
    { value: 200000, label: "Facebook views", note: "Across all posts, months 1 to 3." },
    { value: 25000, label: "Views on one post", note: "The best-performing reel." },
  ],
  growth: [
    { percent: 400, label: "Accounts reached", note: "Against the three months before." },
    { percent: 300, label: "Account impressions", note: "Against the three months before." },
    { percent: 250, label: "Content interactions", note: "Against the three months before." },
  ],
  clients: Array.from({ length: 8 }, (_, i) => ({ name: `Client ${String(i + 1).padStart(2, "0")}` })),
};
