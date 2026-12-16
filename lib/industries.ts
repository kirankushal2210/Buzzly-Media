export interface IndustryItem {
  slug: "food" | "health" | "properties";
  name: string;
  film: string;
  aspect: "portrait" | "landscape";
  instagramUrl?: string;
  youtubeUrl?: string;
  intro: string;
  headline: string;
  copy: string;
  idea: string;
}

export const industries: readonly IndustryItem[] = [
  {
    slug: "food",
    name: "Food Stories by Aravind",
    film: "food-stories-by-aravind",
    aspect: "portrait",
    intro: "For restaurants, chefs and food brands.",
    headline: "Before the first bite.",
    copy: "What makes someone cross town for a meal? We plan stories around the people in the kitchen, the dishes they make and the regulars who keep coming back.",
    idea: "Follow a signature dish from the morning market to the first table of the evening. Cut the film into a chef’s story, a recipe detail and a short invitation to visit.",
  },
  {
    slug: "health",
    name: "Buzzly Health",
    film: "social-hospital",
    aspect: "landscape",
    intro: "For doctors, clinics and hospitals.",
    headline: "Start with a real question.",
    copy: "We work with healthcare professionals to turn everyday questions into clear conversations on their own channels. Each episode can focus on one question that people bring to the clinic.",
    idea: "Ask people in a park what they wish they could ask a surgeon. Bring the questions into a filmed conversation, then publish each answer as a short, self-contained clip.",
  },
  {
    slug: "properties",
    name: "Buzzly Homes",
    film: "social-real-estate",
    aspect: "landscape",
    intro: "For builders, agents and property businesses.",
    headline: "Beyond the floor plan.",
    copy: "Help buyers picture life in a neighbourhood. We can plan and produce films about the home, the street and the people who know the area.",
    idea: "Walk the route from the front door to the nearest market with a local agent. Pair that neighbourhood story with a walkthrough that answers buyers’ questions.",
  },
];
export type Industry = IndustryItem;
export const discovery = "/contact#lead-form";
export const mediaPath = (film:string) => "/media/verticals/"+film;
