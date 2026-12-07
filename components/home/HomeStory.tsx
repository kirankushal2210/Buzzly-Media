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
 * cut-out in public/media/offerings/ (prompts in docs/site-guide/offering-photo-prompts.md),
 * e.g. "/media/offerings/podcast.png"; while it is null the drawing shows instead.
 * (A plain list, not a file check: the site runs on Cloudflare, which has no disk to look at.)
 */
const offerings: { label: string; photo: string | null; Art: () => ReactNode; vertical: string }[] = [
  { label: "Podcasts", photo: "/media/offerings/podcast.png", Art: PodcastMic, vertical: "media" },
  { label: "Interviews", photo: "/media/offerings/interview.png", Art: InterviewMic, vertical: "media" },
  { label: "Influencer marketing", photo: "/media/offerings/ring-light.png", Art: RingLight, vertical: "marketing" },
  { label: "Brand campaigns", photo: "/media/offerings/campaign.png", Art: Megaphone, vertical: "marketing" },
  { label: "Instagram management", photo: "/media/offerings/instagram-phone.png", Art: ProfilePhone, vertical: "social" },
  { label: "Shoots & reels", photo: "/media/offerings/camera.png", Art: CinemaCamera, vertical: "social" },
];

const verticalNames: Record<string, string> = {
  media: "Buzzly Media",
  marketing: "Buzzly Marketing",
  social: "Social Media Management",
};

/** What we do: a push through a camera lens onto a clapperboard of the six offerings (components/home/LensZoom.tsx). */
export function WhatWeDo() {
  const pieces: ScenePiece[] = offerings
    .filter((item): item is typeof item & { photo: string } => Boolean(item.photo))
    .map(item => ({ label: item.label, photo: item.photo, vertical: item.vertical, verticalName: verticalNames[item.vertical] }));
  return <LensZoom pieces={pieces} />;
}

export { OurVerticals } from "@/components/home/OurVerticals";
