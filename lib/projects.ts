import type {Industry} from "./industries";

export type Project = {
  slug: string;
  industry: Industry["slug"];
  client: string;
  description: string;
  poster: string;
  original: string;
  video?: string;
  captions?: string;
  story?: string;
};

// Only add projects cleared for public display. Illustrative reels live separately.
export const approvedProjects: Project[] = [];
