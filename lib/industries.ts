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
    headline: "The business stories behind food.",
    copy: "Buzzly produces Food Stories by Aravind and manages social media channels for restaurants, chefs, and food brands across Hyderabad.",
    idea: "Programs include Food Stories on restaurant founders, kitchens, and openings, alongside Doctor’s Plate and ongoing video production for brands including Telugu Aromas, Pakka Telangana, Telangana Dhaba, and Mastaru Gari Military Hotel.",
  },
  {
    slug: "health",
    name: "Buzzly Health",
    film: "social-hospital",
    aspect: "landscape",
    intro: "For doctors, clinics and hospitals.",
    headline: "Everything about health, under one roof.",
    copy: "Buzzly Health partners with doctors, clinics, and hospitals to turn everyday patient questions into clear medical conversations on their own channels.",
    idea: "Programs include The Doctor Next Door, 60-Second Doctor, and Myth or Fact, alongside podcast and video productions with healthcare partners including MAMS Hospitals, Dr. Shashank, and The Ortho Family.",
  },
  {
    slug: "properties",
    name: "Buzzly Homes",
    film: "social-real-estate",
    aspect: "landscape",
    intro: "For builders, agents and property businesses.",
    headline: "Everything about real estate, under one roof.",
    copy: "Buzzly Homes works with builders, developers, and property teams to present projects, neighbourhoods, and legal checks clearly before buyers schedule a visit.",
    idea: "Programs include Site Visit project walkthroughs, Locality Report Card breakdowns covering schools, water, traffic, and prices, and Document Doctor episodes covering RERA and title checks.",
  },
];
export type Industry = IndustryItem;
export const discovery = "/contact";
export const mediaPath = (film:string) => "/media/verticals/"+film;
