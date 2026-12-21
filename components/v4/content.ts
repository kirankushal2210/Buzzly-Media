/** V4 text and media. The words are the owner's reference page ("Buzzly Media website.html"), word for word;
    the posters, films and the Work list are Buzzly's own. */
export const ticker = [
  "Food Stories by Aravind: January 2027",
  "Buzzly Health goes live 1 February 2027",
  "Buzzly Homes goes live 1 February 2027",
  "Kompally Health Guide and Kompally Real Estate: local pages opening",
  "Next on the network: Buzzly Money and Buzzly Tech",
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

export const numbers = [
  ["3", "industry channels at launch"],
  ["24", "programs planned for health and real estate"],
  ["3", "layers: main, AI daily and local"],
  ["1 Feb", "2027: Health and Homes go live"],
];

export const channels = [
  {
    slug: "food", name: "Food Stories by Aravind", short: "Food Stories", when: "January 2027", mark: "#f2b23a", color: "#f2b23a", panel: "#1b0829",
    line: "The business stories behind food.",
    shows: [
      ["Food Stories", "Restaurant founders, kitchens and openings"],
      ["Doctor’s Plate", "Aravind cooks with a nutritionist"],
    ],
    action: "Feature your restaurant",
    caption: "Inside Hyderabad kitchens, plates, and local food culture.", badge: "Illustrative footage",
    poster: "/media/verticals/food-stories-by-aravind.webp", video: "/media/verticals/food-stories-by-aravind.mp4",
  },
  {
    slug: "health", name: "Buzzly Health", short: "Buzzly Health", when: "1 February 2027", mark: "#2fb3a6", color: "#8fe0d5", panel: "#0f6b63",
    line: "Everything about health, under one roof.",
    shows: [
      ["The Doctor Next Door", "A local specialist, one condition, weekly"],
      ["60-Second Doctor", "One question, one clear answer, daily"],
      ["Myth or Fact", "A viral forward, checked by a doctor"],
    ],
    action: "Feature your clinic",
    caption: "Clear conversations turning everyday patient questions into short episodes.", badge: "Illustrative footage",
    poster: "/media/verticals/social-hospital.webp", video: "/media/verticals/WhatsApp Video 2026-12-15 at 4.04.49 PM.mp4",
  },
  {
    slug: "properties", name: "Buzzly Homes", short: "Buzzly Homes", when: "1 February 2027", mark: "#4d6bff", color: "#b9c8ff", panel: "#2a3fbf",
    line: "Everything about real estate, under one roof.",
    shows: [
      ["Site Visit", "One project walked through, weekly"],
      ["Locality Report Card", "Schools, water, traffic and prices, scored"],
      ["Document Doctor", "A property lawyer on RERA and title checks"],
    ],
    action: "Feature your project",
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

export const answers = [
  ["Health", "Doctors explain conditions, costs and common myths"],
  ["Home", "Site visits, locality reports and legal checks"],
  ["Food", "The founders and kitchens behind great food businesses"],
  ["Money", "CAs explain savings, loans and taxes"],
];

export const founderBrands = [
  { name: "Telugu Aromas", followers: "36.6K", handle: "telugu_aromas", avatar: "/media/clients/telugu-aromas-profile.png" },
  { name: "Pakka Telangana", followers: "50.7K", handle: "pakkka_telangana", avatar: "/media/clients/pakka-telangana.webp" },
  { name: "Telangana Dhaba", followers: "23.9K", handle: "telanganadhaba", avatar: "/media/clients/telangana-dhaba.png" },
] as const;

export const aboutUs = {
  paragraphs: [
    "Buzzly Media is a media company for businesses in Hyderabad. We plan your shows, film your episodes, and run your channels so customers see your work before they call or visit.",
    "Aravind started Buzzly after growing his own restaurant brands, Telugu Aromas, Pakka Telangana, and Telangana Dhaba, through regular video and storytelling. Today we run our own industry channels and build the same kind of presence for restaurants, clinics, hospitals, and property brands.",
  ],
  pillars: [
    ["Our own channels", "We run Food Stories by Aravind, Buzzly Health, and Buzzly Homes in Telugu, with local specialists, chefs, and builders answering buyer questions."],
    ["Research and scripts", "We listen to what customers ask your team before they visit or call, then turn those questions into episode scripts and recurring shows."],
    ["Filming on location", "Our crew shoots at your kitchen, clinic, office, or project site, making podcasts, founder interviews, short films, and short-form reels."],
    ["Channel growth", "We edit, schedule, and publish across your social accounts, run local brand campaigns, and keep your audience growing."],
  ] as const,
};

export const ways = [
  ["Get featured", "Your hospital, project or restaurant on a Buzzly program."],
  ["Sponsor a series", "Your name on a show: health camps, locality reports, food series."],
  ["Build your personal brand", "Doctors, builders and founders become trusted faces with their own channels."],
  ["We run your channels", "Strategy, shoots, editing, posting and monthly reports."],
];
