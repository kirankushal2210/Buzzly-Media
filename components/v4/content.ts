/** V4 text and media. The words come from the V3 homepage sections; nothing here is new copy or a new claim. */
export const ticker = [
  "Kompally Health Guide and Kompally Real Estate: local pages opening",
  "Next on the network: Buzzly Money and Buzzly Tech",
  "Food Stories by Aravind: January 2027",
  "Buzzly Health goes live 1 February 2027",
];

/** Client posters behind the headline (public/media/hero-posters). */
const wall = ([
  ["1cf3ef0e-1afb-484b-abdc-21ced0f2c991", 900, 1600], ["82cddfb6-1ca9-41fa-ac71-ccffef5b71cc", 1600, 900],
  ["42edd021-2e4d-4755-a571-6491de7ddc4f", 1080, 1350], ["2374cc29-49cb-4ef5-9edb-34c2a2b729b6", 900, 1600],
  ["ba39a604-5a19-41f6-a3e0-106cf65baa8b", 1600, 960], ["d0476a78-8cca-4469-9752-4837ed70213c", 900, 1600],
  ["2ac73b18-8e21-4cb7-8474-c1e71622b545", 1080, 1350], ["78ea0731-f8d0-4e7a-8320-995102eddc16", 900, 1600],
  ["cf206d5e-a623-4cf6-9dd2-06d03a3b4f2e", 1600, 959], ["db7153e8-00d4-4ec0-bd3d-362bf69f3249", 1122, 1402],
  ["2ae66557-6394-4f6f-8c97-d7207a50cc0f", 900, 1600], ["c5213e0f-c820-4ab7-9ea4-df298327b419", 900, 1600],
] as const).map(([name, width, height]) => ({ src: `/media/hero-posters/${name}.JPG`, ratio: width / height }));
export const lanes = [wall, [...wall].reverse(), [...wall.slice(5), ...wall.slice(0, 5)]];

export const channels = [
  {
    slug: "food", name: "Food Stories by Aravind", field: "Food & hospitality", mark: "#f2b23a", color: "#f2b23a", panel: "#1b0829",
    line: "Give diners a reason to visit before they’ve even seen the menu.",
    ideas: [
      ["Kitchen films", "Follow a signature dish from the morning market to the first order."],
      ["Chef interviews", "Meet the person behind the recipe and hear how it made the menu."],
    ],
    caption: "Inside Hyderabad kitchens, plates, and local food culture.", badge: "Illustrative footage",
    poster: "/media/verticals/food-stories-by-aravind.webp", video: "/media/verticals/food-stories-by-aravind.mp4",
  },
  {
    slug: "health", name: "Buzzly Health", field: "Healthcare", mark: "#2fb3a6", color: "#8fe0d5", panel: "#0f6b63",
    line: "Turn the questions patients bring to your clinic into a series they can follow.",
    ideas: [
      ["Street interviews", "Ask people in a park what they’ve always wanted to ask a surgeon."],
      ["Doctor Q&As", "Bring those questions to a specialist and film one answer per reel."],
    ],
    caption: "Clear conversations turning everyday patient questions into short episodes.", badge: "Illustrative footage",
    poster: "/media/verticals/social-hospital.webp", video: "/media/verticals/WhatsApp Video 2026-12-15 at 4.04.49 PM.mp4",
  },
  {
    slug: "properties", name: "Buzzly Homes", field: "Real estate", mark: "#4d6bff", color: "#b9c8ff", panel: "#2a3fbf",
    line: "Help buyers picture an ordinary day in a home they haven’t visited yet.",
    ideas: [
      ["Home tours", "Walk through a flat with an agent as the afternoon light moves from room to room."],
      ["Neighbourhood walks", "Time the walk from the front door to the nearest market."],
    ],
    caption: "AI concept walkthroughs showing the home, light, and neighbourhood.", badge: "AI concept footage",
    poster: "/media/verticals/social-real-estate.webp", video: "/media/verticals/social-real-estate.mp4",
  },
];

export const work = [
  ["Food", "A warm welcome to Telangana", "093F850C-EDBC-40E9-86E2-B861A0D2D339.PNG"],
  ["Health", "Expert care for a healthy heartbeat", "4545a2f8-11a0-475e-aa6e-9632f7d0fa00.JPG"],
  ["Food", "Nellore Pelli Bojanam", "579ae2ce-5ebe-4683-9f37-a8918643f6d8.JPG"],
  ["Health", "MAMS Hospitals podcast", "54182aa7-fce3-44f7-97f2-7404a1e6a618.JPG"],
  ["Food", "Bagara Rice and Ankapur Natu Kodi", "IMG_8911.PNG"],
  ["Health", "Care for every stage of life", "6cc64fb6-e718-49be-9ae2-a88b1985400d.JPG"],
  ["Food", "Pakka Telangana food conversation", "IMG_8920.PNG"],
  ["Health", "Weight loss surgery", "82cddfb6-1ca9-41fa-ac71-ccffef5b71cc.JPG"],
  ["Food", "Pakka Telangana tour", "IMG_8921.JPG"],
  ["Health", "Obesity in Hyderabad", "bd7ea49a-ff41-4487-a03c-8f0b0aeba36b.JPG"],
].map(([field, title, file]) => ({ field, title, poster: `/media/work-posters/${file}` }));

export const questions = [
  ["Food", "What should I order on my first visit?", "Your chef picks a dish for a first-time guest. Viewers tell us what they like in the comments, and the chef picks the next dish for one of them."],
  ["Health", "What happens at my first appointment?", "Your doctor walks viewers through a first visit in an empty clinic. Each follow-up reel answers a question patients often ask before they arrive."],
  ["Properties", "How loud is this street at rush hour?", "An agent films from the same balcony at breakfast and again at rush hour. Buyers hear the difference and suggest where to film next."],
];

export const steps = [
  {
    title: "What you know", copy: "Your expertise and the questions customers bring to you.",
    items: ["Founder discovery sessions", "Audience objection & topic research", "Structured episode scripts and hooks"],
  },
  {
    title: "A reason to return", copy: "Recognizable series that give people a reason to watch again.",
    items: ["On-site shoots, podcasts, and founder interviews", "Live brand events and documentary short films", "Editing, sound design, captions, and vertical cuts"],
  },
  {
    title: "An audience you keep", copy: "Published on your handles, where the relationship keeps growing.",
    items: ["Managed publishing schedule on your own handles", "Audience feedback looped into future scripts", "Direct route from discovery to real inquiries"],
  },
];

export const brands = [
  { name: "Telugu Aromas", followers: "36.6K", handle: "telugu_aromas" },
  { name: "Pakka Telangana", followers: "50.7K", handle: "pakkka_telangana" },
  { name: "Telangana Dhaba", followers: "23.9K", handle: "telanganadhaba" },
];
