"use client";

import Link from "@/components/Link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export type ScenePiece = { label: string; photo: string; vertical: string; verticalName: string };

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Front glass radius as a fraction of camera.webp's width (tools/what-we-do/prepare.mjs prints it). */
const GLASS = 0.0317;

/**
 * "What we do" through a real camera lens: the title page gives way to a photographed video camera,
 * scrolling pushes you through its lens, and behind it is a real clapperboard with the six
 * offerings on its face. The top stick snaps shut as you arrive, the six prints develop one by one, and
 * a red viewfinder then moves from scene to scene (hover or focus picks one; reduced motion keeps it still).
 * Photos (Pexels, props only): public/media/what-we-do/, built by tools/what-we-do/prepare.mjs.
 * Styles: .lz-* in app/design-match.css. JS only writes CSS variables from the scroll position
 * (no pinning library, no scroll hijack): --fade, --ls (lens scale), --r (visible glass radius, px),
 * --bs (board scale), --focus (blur → sharp), --glare (glass reflections), --clap (0 open → 1 shut), and data-shut;
 * --p (progress) moves the full-screen studio backdrop, --exit (0 → 1) settles the board back as the next section covers it.
 * Reduced motion: no lens; the title, then the slate, still and shut. Phones get the same push, sized for a tall screen.
 */
export function LensZoom({ pieces }: { pieces: ScenePiece[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  // The viewfinder moves to the next scene every few seconds while the board is on screen and nobody is pointing at one.
  useEffect(() => {
    const node = ref.current;
    if (!node || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.05 });
    io.observe(node.querySelector(".lz-face") ?? node);
    const timer = window.setInterval(() => {
      const shut = node.hasAttribute("data-shut") || getComputedStyle(node).getPropertyValue("--static").trim() === "1";
      if (visible && shut) setActive(i => (i + 1) % pieces.length);
    }, 2600);
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, [held, pieces.length]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const lens = node.querySelector<HTMLElement>(".lz-lens");
    const board = node.querySelector<HTMLElement>(".lz-board");
    const stage = node.querySelector<HTMLElement>(".lz-stage");
    if (!lens || !board || !stage) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // The last screen of the section is where "Three ways we build" slides up over the pinned board (.hero-stack + .vx).
      const pinned = getComputedStyle(stage).position === "sticky";
      const travel = rect.height - vh * (pinned ? 2 : 1);
      const p = travel > 0 ? clamp(-rect.top / travel) : 0;
      const exit = pinned ? clamp((-rect.top - travel) / vh) : 0;

      const fade = clamp(p / 0.14);
      const zoom = clamp((p - 0.08) / 0.68);
      const glass = lens.offsetWidth * GLASS * 2; // glass diameter at scale 1
      const cover = (Math.hypot(vw, vh) * 1.08) / Math.max(1, glass);
      const ls = 1 + (cover - 1) * Math.pow(zoom, 2.4);
      const radius = (glass / 2) * ls;
      // Fit the board inside the glass by its longer side (its height on a phone).
      const fit = (glass * 1.15) / Math.max(1, board.offsetWidth, board.offsetHeight * 1.2);
      const bs = Math.min(1, fit * ls);
      const clap = easeOut(clamp((p - 0.8) / 0.09));

      const s = node.style;
      s.setProperty("--p", p.toFixed(4));
      s.setProperty("--fade", fade.toFixed(4));
      s.setProperty("--exit", exit.toFixed(4));
      s.setProperty("--ls", ls.toFixed(4));
      s.setProperty("--r", `${radius.toFixed(1)}px`);
      s.setProperty("--bs", bs.toFixed(4));
      s.setProperty("--focus", (1 - easeOut(zoom)).toFixed(4));
      s.setProperty("--glare", (1 - clamp(zoom / 0.75)).toFixed(4));
      s.setProperty("--clap", clap.toFixed(4));
      node.toggleAttribute("data-inside", fade > 0.6);
      node.toggleAttribute("data-shut", clap > 0.97);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="home-whatwedo lz" id="what-we-do" aria-labelledby="whatwedo-title">
      <div className="lz-stage">
        <div className="lz-backdrop" aria-hidden="true">
          <span className="lz-beam lz-beam-a" />
          <span className="lz-beam lz-beam-b" />
        </div>
        <div className="lz-view">
          <div className="lz-board">
            <div className="lz-slate" aria-hidden="true">
              <span className="lz-slate-stick" />
              <span className="lz-slate-bar" />
            </div>
            <ul className="lz-face" onPointerLeave={() => setHeld(false)}>
              {pieces.map((piece, index) => (
                <li key={piece.label} style={{ "--k": index } as CSSProperties} data-active={index === active ? "" : undefined}>
                  <a
                    className="lz-scene"
                    href={`#vertical-${piece.vertical}`}
                    onPointerEnter={() => { setActive(index); setHeld(true); }}
                    onFocus={() => { setActive(index); setHeld(true); }}
                    onBlur={() => setHeld(false)}
                  >
                    <small>Scene {String(index + 1).padStart(2, "0")}</small>
                    <span className="lz-photo">
                      <span className="lz-finder" aria-hidden="true" />
                      {/* eslint-disable-next-line @next/next/no-img-element -- cut-out on a print, sized by CSS */}
                      <img src={piece.photo} alt="" loading="lazy" decoding="async" />
                    </span>
                    <strong>{piece.label}</strong>
                    <span className="lz-vertical">{piece.verticalName}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lz-lens-frame lz-glass" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- the lens glass's own reflections over the slate */}
            <img src="/media/what-we-do/camera.webp" alt="" decoding="async" />
          </div>
        </div>
        <div className="lz-lens-frame lz-lens" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- photographed video camera (Pexels), its lens glass cut out by a mask */}
          <img src="/media/what-we-do/camera.webp" alt="" decoding="async" />
        </div>
        <div className="lz-entrance">
          <h2 id="whatwedo-title">What <em>we do.</em></h2>
          <p className="lz-lede">Buzzly is a new-age media company. We make content, market brands and run their social media, for our own brands and everyone else’s.</p>
          <p className="lz-links">
            <Link href="/about">About Buzzly ↗︎</Link>
            <Link href="/team">Meet the team ↗︎</Link>
          </p>
          <span className="lz-hint">Scroll to look through the lens</span>
        </div>
      </div>
    </section>
  );
}
