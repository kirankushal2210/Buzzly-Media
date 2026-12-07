/**
 * Small flat illustrations for the "What we do" offerings, drawn in the site's
 * own colours (classes in app/design-match.css: art-red, art-gold, art-ink,
 * art-paper; outlines use the text colour, so they follow light and dark).
 * The phone shows a generic profile page, not Instagram's logo.
 */

import type { ReactNode } from "react";

function Art({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg className="offering-art" viewBox="0 0 120 120" role="img" aria-label={label}>
      <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">{children}</g>
    </svg>
  );
}

/** Studio podcast mic on a stand. */
export function PodcastMic() {
  return (
    <Art label="Podcast microphone">
      <path className="art-none" fill="none" d="M34 46v6a26 26 0 0 0 52 0v-6" />
      <rect className="art-red" x="44" y="10" width="32" height="56" rx="16" />
      <path fill="none" d="M50 26h20M50 34h20M50 42h20" strokeWidth="2.5" />
      <rect className="art-gold" x="41" y="50" width="38" height="9" rx="3" />
      <path fill="none" d="M60 78v18" />
      <rect className="art-ink" x="38" y="96" width="44" height="9" rx="4.5" />
    </Art>
  );
}

/** Handheld interview mic between two speech bubbles. */
export function InterviewMic() {
  return (
    <Art label="Interview microphone and speech bubbles">
      <path className="art-gold" d="M10 16h40a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8H28l-9 8v-8h-9a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z" />
      <path className="art-paper" d="M70 30h40a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-9v8l-9-8H70a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" />
      <path fill="none" d="M18 31h0M30 31h0M42 31h0" strokeWidth="5" />
      <path fill="none" d="M72 42h28M72 50h18" strokeWidth="2.5" />
      <circle className="art-ink" cx="58" cy="70" r="14" />
      <path fill="none" className="art-grille" d="M50 64l16 12M50 76l16-12" strokeWidth="2" />
      <rect className="art-red" x="49" y="84" width="18" height="12" rx="2" />
      <rect className="art-ink" x="54" y="96" width="8" height="20" rx="3" />
    </Art>
  );
}

/** A phone filming on a ring light. */
export function RingLight() {
  return (
    <Art label="Phone on a ring light">
      <circle className="art-none" fill="none" cx="60" cy="50" r="36" strokeWidth="3" />
      <circle className="art-gold-ring" fill="none" cx="60" cy="50" r="30" strokeWidth="9" />
      <rect className="art-paper" x="48" y="28" width="24" height="44" rx="5" />
      <circle className="art-red" cx="60" cy="58" r="4.5" strokeWidth="2" />
      <path fill="none" d="M55 33h10" strokeWidth="2.5" />
      <path fill="none" d="M60 86v8M60 94l-16 22M60 94l16 22M60 94v22" />
    </Art>
  );
}

/** Megaphone with sound waves. */
export function Megaphone() {
  return (
    <Art label="Megaphone">
      <rect className="art-ink" x="10" y="50" width="14" height="22" rx="3" />
      <path className="art-red" d="M24 50l46-22v66L24 72z" />
      <ellipse className="art-gold" cx="70" cy="61" rx="8" ry="33" />
      <path className="art-paper" d="M34 74l5 22h11l-4-26z" />
      <path fill="none" className="art-wave" d="M88 48q8 13 0 26M98 38q15 23 0 46" />
    </Art>
  );
}

/** An iPhone showing a social profile: story ring, name, grid of posts. */
export function ProfilePhone() {
  const tiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const tone = ["art-red", "art-gold", "art-ink", "art-gold", "art-ink", "art-red", "art-ink", "art-red", "art-gold"];
  return (
    <Art label="Phone showing a social media profile">
      <defs>
        <linearGradient id="bz-story-ring" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#e5a93b" />
          <stop offset="1" stopColor="#ef342d" />
        </linearGradient>
      </defs>
      <rect className="art-ink" x="30" y="4" width="60" height="112" rx="13" />
      <rect className="art-paper" x="35" y="9" width="50" height="102" rx="9" strokeWidth="0" />
      <rect className="art-ink" x="52" y="13" width="16" height="5" rx="2.5" strokeWidth="0" />
      <circle cx="46" cy="31" r="7.5" fill="none" stroke="url(#bz-story-ring)" strokeWidth="3" />
      <circle className="art-gold" cx="46" cy="31" r="4" strokeWidth="0" />
      <rect className="art-ink" x="57" y="27" width="22" height="3.5" rx="1.75" strokeWidth="0" />
      <rect className="art-soft" x="57" y="33" width="14" height="3" rx="1.5" strokeWidth="0" />
      {tiles.map(i => (
        <rect key={i} className={tone[i]} x={38 + (i % 3) * 15} y={44 + Math.floor(i / 3) * 15} width="13.5" height="13.5" rx="1.5" strokeWidth="0" />
      ))}
      <path className="art-red" strokeWidth="0" d="M60 104.5l-5.2-4.8a3.2 3.2 0 0 1 4.6-4.5l.6.7.6-.7a3.2 3.2 0 0 1 4.6 4.5z" />
    </Art>
  );
}

/** Cinema camera on a tripod. */
export function CinemaCamera() {
  return (
    <Art label="Film camera on a tripod">
      <circle className="art-paper" cx="32" cy="30" r="13" />
      <circle className="art-paper" cx="60" cy="27" r="15" />
      <circle className="art-ink" cx="32" cy="30" r="3" strokeWidth="0" />
      <circle className="art-ink" cx="60" cy="27" r="3.5" strokeWidth="0" />
      <rect className="art-ink" x="16" y="44" width="60" height="38" rx="6" />
      <circle className="art-red" cx="27" cy="55" r="3.5" strokeWidth="0" />
      <rect className="art-gold" x="76" y="52" width="14" height="22" rx="2" />
      <path className="art-red" d="M90 52l22-10v42l-22-10z" />
      <path fill="none" d="M46 82l-14 32M46 82l14 32M46 82v32" />
    </Art>
  );
}
