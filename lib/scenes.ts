/**
 * The six scenes on the homepage clapperboard ("What we do") and the page each one opens (/what-we-do/<slug>).
 * Copy is written only from the confirmed brief: Buzzly Media makes podcasts and interviews; Social Media
 * Marketing runs a business's Instagram (planning, content, reels, photo and video, publishing, Instagram and
 * influencer marketing, growing the audience) for food, health care and property businesses.
 * No clients, numbers or results here: add those only once they are real and approved.
 */
export type SceneVertical = "media" | "social";

export type Scene = {
  slug: string;
  label: string;
  vertical: SceneVertical;
  /** The scene's photo (900×720, sources in public/media/offerings/LICENSES.md). */
  photo: string;
  /** Optional showcase video and poster frame for this scene. */
  video?: string;
  poster?: string;
  /** The contact form topic this scene's "start a project" link selects. */
  interest: "media" | "social";
  intro: string;
  headline: [string, string];
  story: string;
  includesTitle: string;
  includes: { title: string; copy: string }[];
  cta: string;
};

export const verticalNames: Record<SceneVertical, string> = {
  media: "Buzzly Media",
  social: "Social Media Marketing",
};

/** What Social Media Marketing does for every business, from the confirmed list of core offerings. */
const instagramWork = [
  { title: "Channel management", copy: "We run the Instagram account from week to week, so it never goes quiet." },
  { title: "Content planning", copy: "What to post, when, and why, planned ahead." },
  { title: "Content creation", copy: "Reels, photography and videography, made for the feed they are going to." },
  { title: "Publishing", copy: "Every post captioned and put out on schedule." },
  { title: "Instagram and influencer marketing", copy: "Campaigns and creators that put the account in front of the right people." },
  { title: "Audience growth", copy: "Promoting the channel and growing the following around it." },
];

export const scenes: Scene[] = [
  {
    slug: "podcasts",
    label: "Podcasts",
    vertical: "media",
    photo: "/media/offerings/podcast.webp",
    interest: "media",
    intro: "Conversations made into a show. Buzzly Media plans, records and edits podcasts, and cuts every episode into clips for the feeds.",
    headline: ["Good conversations.", "Made to be watched."],
    story: "Buzzly Media is the part of Buzzly that makes the content. A podcast starts with who should be in the room and what is worth talking about, and ends as full episodes and short clips made for wherever people will watch them.",
    includesTitle: "What a podcast with us includes.",
    includes: [
      { title: "The idea", copy: "What the show is about, who it is for, and who sits at the mic." },
      { title: "Recording", copy: "The conversation, captured on camera and on mic." },
      { title: "The edit", copy: "Each full episode, cut and finished." },
      { title: "Clips", copy: "The best moments cut into short videos for reels and shorts." },
    ],
    cta: "Start a podcast with us",
  },
  {
    slug: "interviews",
    label: "Interviews",
    vertical: "media",
    photo: "/media/offerings/interview.webp",
    interest: "media",
    intro: "People telling their story in their own words. Buzzly Media prepares, films and edits interviews.",
    headline: ["One person.", "Their whole story."],
    story: "An interview works when the person in the chair forgets the camera. We do the homework first, ask the questions that open people up, and edit the conversation into a film and short clips that keep what matters.",
    includesTitle: "What an interview with us includes.",
    includes: [
      { title: "Preparation", copy: "Research on the person and the questions worth asking." },
      { title: "Filming", copy: "The interview, shot and recorded." },
      { title: "The edit", copy: "The full interview, cut and finished." },
      { title: "Clips", copy: "Short cuts of the strongest answers for the feeds." },
    ],
    cta: "Plan an interview with us",
  },
  {
    slug: "social-media-marketing",
    label: "Social media marketing",
    vertical: "social",
    photo: "/media/offerings/instagram.webp",
    interest: "social",
    intro: "We run your Instagram. Planning, making and posting the content, and growing the audience around it, for food, health care and property businesses.",
    headline: ["Your Instagram.", "Run for you."],
    story: "Social Media Marketing is the part of Buzzly that runs a business's Instagram from end to end. You keep running the business; we plan the posts, make the reels, photos and videos, publish them, and grow the account.",
    includesTitle: "What we take care of.",
    includes: instagramWork,
    cta: "Hand us your Instagram",
  },
  {
    slug: "buzzly-health-care",
    label: "Buzzly Health Care",
    vertical: "social",
    photo: "/media/offerings/health-care.webp",
    interest: "social",
    intro: "Social media marketing for hospitals and healthcare professionals. We run their Instagram, so people can see the doctors and the care behind the name.",
    headline: ["Care you can see.", "Before the first visit."],
    story: "Buzzly Health Care is our social media marketing for health care. We plan, make and post the content for hospitals and healthcare professionals, and grow the audience that follows them.",
    includesTitle: "What we take care of.",
    includes: instagramWork,
    cta: "Talk to us about your hospital or practice",
  },
  {
    slug: "buzzly-properties",
    label: "Buzzly Homes",
    vertical: "social",
    photo: "/media/offerings/properties.webp",
    interest: "social",
    intro: "Social media marketing for real estate. We run the Instagram for property businesses, so buyers can walk through a project before they visit.",
    headline: ["Every project.", "On every feed."],
    story: "Buzzly Homes is our social media marketing for real estate. We plan, make and post the content for property businesses, from walkthrough reels to photos of every space, and grow the audience that follows them.",
    includesTitle: "What we take care of.",
    includes: instagramWork,
    cta: "Talk to us about your property",
  },
  {
    slug: "buzzly-food",
    label: "Food Stories by Aravind",
    vertical: "social",
    photo: "/media/offerings/food.webp",
    video: "/media/verticals/food-stories-by-aravind.mp4",
    poster: "/media/verticals/food-stories-by-aravind.webp",
    interest: "social",
    intro: "Social media marketing for restaurants and cafés. We run their Instagram, so people can taste the place before they walk in.",
    headline: ["The kitchen.", "On camera."],
    story: "Food Stories by Aravind is our social media marketing for restaurants and cafés. We plan, make and post the content, from reels of the kitchen to photos of every plate, and grow the audience that follows them.",
    includesTitle: "What we take care of.",
    includes: instagramWork,
    cta: "Talk to us about your restaurant",
  },
];

export const sceneBySlug = (slug: string) => scenes.find(scene => scene.slug === slug);
export const scenePath = (scene: Pick<Scene, "slug">) => `/what-we-do/${scene.slug}`;
/** The scene page an "Our verticals" item opens, matched by its label. */
export const sceneByLabel = (label: string) => scenes.find(scene => scene.label === label);
