"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { flipTheme, useSiteTheme } from "@/components/ThemeSwitch";
import s from "./ThemeCord.module.css";

const MAX_PULL = 84; // how far the cord can stretch, px
const CLICK_AT = 34; // how far it is pulled before the light changes, px
const MAX_SWAY = 24; // degrees

/**
 * Lamp cord in the header: pull it down and the site goes from light to dark, or back; let go and it springs up.
 * The light changes once per pull, as the cord passes CLICK_AT. A tap, Enter or Space pulls it automatically.
 * Motion is written straight to the DOM in requestAnimationFrame, so React does not re-render while it moves.
 */
export function ThemeCord() {
  const theme = useSiteTheme();
  const cord = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLElement>(null);
  const knob = useRef<HTMLButtonElement>(null);
  const motion = useRef({ pull: 0, pullV: 0, sway: 0, swayV: 0, frame: 0 });
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean; clicked: boolean } | null>(null);
  const skipClick = useRef(false);

  function paint() {
    if (!line.current) return; // the page was left while the cord was still moving
    const { pull, sway } = motion.current;
    const length = line.current!.offsetHeight;
    cord.current!.style.transform = `rotate(${sway}deg)`;
    line.current!.style.transform = `scaleY(${(length + pull) / length})`;
    knob.current!.style.transform = `translateY(${pull}px)`;
  }

  /** Spring back to rest, with a little swing. */
  function release() {
    const m = motion.current;
    cancelAnimationFrame(m.frame);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Object.assign(m, { pull: 0, pullV: 0, sway: 0, swayV: 0 });
      paint();
      return;
    }
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(.032, (now - last) / 1000);
      last = now;
      m.pullV += (-260 * m.pull - 15 * m.pullV) * dt;
      m.pull += m.pullV * dt;
      m.swayV += (-70 * m.sway - 3.2 * m.swayV) * dt;
      m.sway += m.swayV * dt;
      const moving = Math.abs(m.pull) > .2 || Math.abs(m.pullV) > 3 || Math.abs(m.sway) > .1 || Math.abs(m.swayV) > .6;
      if (!moving || document.hidden) Object.assign(m, { pull: 0, pullV: 0, sway: 0, swayV: 0 });
      paint();
      if (moving && !document.hidden) m.frame = requestAnimationFrame(step);
    };
    m.frame = requestAnimationFrame(step);
  }

  // One small swing after the page settles, so it reads as something that hangs and can be pulled.
  useEffect(() => {
    const m = motion.current;
    const timer = window.setTimeout(() => {
      if (drag.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      m.swayV = 70;
      release();
    }, 1600);
    return () => { window.clearTimeout(timer); cancelAnimationFrame(m.frame); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- runs once; release only touches refs

  function down(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(motion.current.frame);
    event.currentTarget.setPointerCapture(event.pointerId);
    skipClick.current = false;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false, clicked: false };
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 5) return;
    d.moved = true;
    const m = motion.current;
    m.pull = dy > 0 ? MAX_PULL * (1 - Math.exp(-dy / MAX_PULL)) : 0;
    const angle = -Math.atan2(dx, line.current!.offsetHeight + m.pull) * 180 / Math.PI;
    m.sway = Math.max(-MAX_SWAY, Math.min(MAX_SWAY, angle));
    m.pullV = m.swayV = 0;
    paint();
    if (!d.clicked && m.pull >= CLICK_AT) { d.clicked = true; flipTheme(); }
  }

  function up(event: PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    skipClick.current = d.moved;
    release();
  }

  /** Tap or keyboard: the cord pulls itself. A drag has already done its work by now. */
  function press() {
    if (skipClick.current) { skipClick.current = false; return; }
    flipTheme();
    motion.current.pullV = 520;
    release();
  }

  return (
    <span className={s.slot}>
      <span ref={cord} className={s.cord}>
        <i ref={line} className={s.line} aria-hidden="true" />
        <button ref={knob} type="button" role="switch" aria-checked={theme === "dark"} aria-label="Dark mode" title="Pull to switch between light and dark"
          className={s.knob} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={press}>
          <svg viewBox="0 0 18 30" width="26" height="43" aria-hidden="true">
            <path d="M9 1v5" stroke="currentColor" strokeWidth="2" />
            <path d="M6.2 6h5.6l3.7 17.2a2.6 2.6 0 0 1-2.5 3.1H5a2.6 2.6 0 0 1-2.5-3.1z" fill="var(--red)" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </button>
      </span>
    </span>
  );
}
