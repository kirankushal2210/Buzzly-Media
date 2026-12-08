import { LensZoom, type ScenePiece } from "@/components/home/LensZoom";
import { scenePath, scenes, verticalNames } from "@/lib/scenes";

/**
 * The homepage sections after the hero: what we do (the gist, at a glance) →
 * our verticals (what sits inside each one). Copy comes from the confirmed
 * brief (three verticals, "a new-age media company"); nothing here is invented.
 * The verticals and their items live in components/home/OurVerticals.tsx.
 */

/** What we do: a push through a camera lens onto a clapperboard of the six scenes (components/home/LensZoom.tsx).
 * Each scene opens its own page (/what-we-do/<slug>); the scenes and their copy live in lib/scenes.ts. */
export function WhatWeDo() {
  const pieces: ScenePiece[] = scenes.map(scene => ({
    label: scene.label, photo: scene.photo, href: scenePath(scene), verticalName: verticalNames[scene.vertical],
  }));
  return <LensZoom pieces={pieces} />;
}

export { OurVerticals } from "@/components/home/OurVerticals";
