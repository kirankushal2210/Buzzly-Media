"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const WIRE_ITEMS = [
  "Kompally Health Guide and Kompally Real Estate: local pages opening",
  "Next on the network: Buzzly Money and Buzzly Tech",
  "Food Stories by Aravind: January 2027",
  "Buzzly Health goes live 1 February 2027",
] as const;

function WireHalf({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="v-wire-group" aria-hidden={duplicate || undefined}>
      {[0, 1].map(pass =>
        WIRE_ITEMS.map(item => (
          <li
            key={`${pass}-${item}`}
            className="v-wire-item"
            aria-hidden={!duplicate && pass === 1 ? true : undefined}
          >
            <span className="v-wire-text">{item}</span>
            <span className="v-wire-sep" aria-hidden="true">|</span>
          </li>
        ))
      )}
    </ul>
  );
}

/**
 * Network announcement strip above the main header bar.
 * Pauses on hover/focus and provides an accessible pause/resume toggle.
 */
export function HeaderWire({ variant }: { variant: "home" | "interior" }) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`v-wire ${variant}`}
      data-paused={paused ? "true" : "false"}
      role="region"
      aria-label="Buzzly network announcements"
    >
      <div className="v-wire-viewport">
        <div className="v-wire-track">
          <WireHalf />
          <WireHalf duplicate />
        </div>
      </div>

      <button
        type="button"
        className="v-wire-toggle"
        aria-pressed={paused}
        aria-label={paused ? "Resume announcement ticker" : "Pause announcement ticker"}
        title={paused ? "Resume ticker" : "Pause ticker"}
        onClick={() => setPaused(prev => !prev)}
      >
        {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
      </button>
    </div>
  );
}
