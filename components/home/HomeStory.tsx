import type { ReactNode } from "react";
import { CinemaCamera, InterviewMic, Megaphone, PodcastMic, ProfilePhone, RingLight } from "@/components/home/OfferingArt";
import { LensZoom, type ScenePiece } from "@/components/home/LensZoom";

/**
 * The homepage sections after the hero: what we do (the gist, at a glance) →
 * our verticals (what sits inside each one). Copy comes from the confirmed
 * brief (three verticals, "a new-age media company"); nothing here is invented.
 * The verticals and their items live in components/home/OurVerticals.tsx.
 */

/**
 * The gist: one picture per thing people most often come to us for. Set `photo` to a
 * photo in public/media/offerings/ (free Pexels photos, sources in its LICENSES.md),
 * e.g. "/media/offerings/podcast.webp"; while it is null the drawing shows instead.
 * (A plain list, not a file check: the site runs on Cloudflare, which has no disk to look at.)
 */
const offerings: { label: string; photo: string | null; Art: () => ReactNode; vertical: string }[] = [
  { label: "Podcasts", photo: "/media/offerings/podcast.webp", Art: PodcastMic, vertical: "media" },
  { label: "Interviews", photo: "/media/offerings/interview.webp", Art: InterviewMic, vertical: "media" },
  { label: "Influencer marketing", photo: "/media/offerings/influencer.webp", Art: RingLight, vertical: "social" },
  { label: "Brand campaigns", photo: "/media/offerings/campaign.webp", Art: Megaphone, vertical: "social" },
  { label: "Instagram management", photo: "/media/offerings/instagram.webp", Art: ProfilePhone, vertical: "social" },
  { label: "Shoots & reels", photo: "/media/offerings/reels.webp", Art: CinemaCamera, vertical: "social" },
];

const verticalNames: Record<string, string> = {
  media: "Buzzly Media",
  social: "Social Media Marketing",
};

/** What we do: a push through a camera lens onto a clapperboard of the six offerings (components/home/LensZoom.tsx). */
export function WhatWeDo() {
  const pieces: ScenePiece[] = offerings
    .filter((item): item is typeof item & { photo: string } => Boolean(item.photo))
    .map(item => ({ label: item.label, photo: item.photo, vertical: item.vertical, verticalName: verticalNames[item.vertical] }));
  return <LensZoom pieces={pieces} />;
}

export { OurVerticals } from "@/components/home/OurVerticals";
