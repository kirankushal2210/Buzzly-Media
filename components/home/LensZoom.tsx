"use client";

import Link from "@/components/Link";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/** One scene on the clapperboard; `href` is the page it opens (/what-we-do/<slug>). */
export type ScenePiece = { label: string; photo: string; href: string; verticalName: string };

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const LEDE = "Buzzly is a new-age media company. We make content, market brands and run their social media, for our own brands and everyone else’s.";

/** Each word as its own span, so the words can land on the page one after another (--w is its place in the order). */
function Land({ words, from }: { words: string; from: number }) {
  return words.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="lz-w" style={{ "--w": from + i } as CSSProperties}>{word}</span>
    </span>
  ));
}

/** Front glass radius as a fraction of camera-lens.webp's width (tools/what-we-do/prepare.mjs prints it). */
const GLASS = 0.1031;

/**
 * "What we do" through a real camera lens: the title page gives way to a full-screen photo of a camera held front on,
 * scrolling pushes you through its lens, and behind it is a real clapperboard with the six
 * offerings on its face. The top stick snaps shut as you arrive, the six prints develop one by one, and
 * a red viewfinder then moves from scene to scene (hover or focus picks one; reduced motion keeps it still).
 * Photos: public/media/what-we-do/, built by tools/what-we-do/prepare.mjs.
 * Styles: .lz-* in app/design-match.css. JS only writes CSS variables from the scroll position
 * (no pinning library, no scroll hijack), each straight onto the element that uses it and only when it changes
 * (they are registered as non-inherited in the CSS, so a change never restyles the board's contents):
 * --fade, --ls (lens scale), --r (visible glass radius, px),
 * --bs (board scale), --focus (blur → sharp), --glare (glass reflections), --clap (0 open → 1 shut), and data-shut;
 * --id/--iw open and swirl the iris blades, --twist turns the camera as you push in, --tx/--tz swing the board up
 * from a tilt, --dx/--dy move the camera as the operator walks the gimbal in; data-hit runs the impact as it meets the screen;
 * --exit (0 → 1) settles the board back as the next section covers it.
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
    const view = node.querySelector<HTMLElement>(".lz-view");
    const glassLayer = node.querySelector<HTMLElement>(".lz-glass");
    const iris = node.querySelector<HTMLElement>(".lz-iris");
    if (!lens || !board || !stage || !view || !glassLayer || !iris) return;
    const frames = [...node.querySelectorAll<HTMLElement>(".lz-lens-frame")];
    const faders = [...node.querySelectorAll<HTMLElement>(".lz-entrance, .lz-hint")];
    const stick = node.querySelector<HTMLElement>(".lz-slate-stick");

    // Each value goes only on the elements that use it, and only when it changes.
    const last = new Map<HTMLElement, Record<string, string>>();
    const put = (targets: (HTMLElement | null)[], name: string, value: string) => {
      for (const el of targets) {
        if (!el) continue;
        const seen = last.get(el) ?? {};
        if (seen[name] === value) continue;
        seen[name] = value;
        last.set(el, seen);
        el.style.setProperty(name, value);
      }
    };

    // Sizes that only change on resize, read once instead of on every frame.
    let size = { pinned: true, lensW: 0, boardW: 0, boardH: 0 };
    const measure = () => {
      size = { pinned: getComputedStyle(stage).position === "sticky", lensW: lens.offsetWidth, boardW: board.offsetWidth, boardH: board.offsetHeight };
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // The last screen of the section is where "Three ways we build" slides up over the pinned board (.hero-stack + .vx).
      const pinned = size.pinned;
      const travel = rect.height - vh * (pinned ? 2 : 1);
      const p = travel > 0 ? clamp(-rect.top / travel) : 0;
      const exit = pinned ? clamp((-rect.top - travel) / vh) : 0;

      const fade = clamp(p / 0.14);
      const zoom = clamp((p - 0.08) / 0.68);
      const glass = size.lensW * GLASS * 2; // glass diameter at scale 1
      const cover = (Math.hypot(vw, vh) * 1.08) / Math.max(1, glass);
      const ls = 1 + (cover - 1) * Math.pow(zoom, 2.4);
      const radius = (glass / 2) * ls;
      // Fit the board inside the glass by its longer side (its height on a phone).
      const fit = (glass * 1.15) / Math.max(1, size.boardW, size.boardH * 1.2);
      const bs = Math.min(1, fit * ls);
      const clap = easeOut(clamp((p - 0.8) / 0.09));
      const open = easeInOut(clamp((p - 0.11) / 0.2));
      const settle = 1 - easeOut(clamp((zoom - 0.25) / 0.75));
      // The operator walks the gimbal in: it drifts side to side, bobs with each step and rolls a little, then lines up
      // dead centre just before it hits the screen. Held back wherever it would pull the photo's edge into view.
      const sway = Math.sin(Math.PI * clamp(zoom / 0.92));
      let dx = Math.sin(zoom * Math.PI * 3.2) * sway * 0.045 * vw;
      let dy = Math.sin(zoom * Math.PI * 5.1 + 1) * sway * 0.03 * vh;
      let roll = Math.sin(zoom * Math.PI * 2.4 + 0.6) * sway * 5;
      const half = (size.lensW * ls) / 2;
      for (const k of [1, 0.75, 0.5, 0.25, 0]) {
        const a = (-roll * k * Math.PI) / 180;
        const fits = [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([sx, sy]) => {
          const x = (sx * vw) / 2 - dx * k;
          const y = (sy * vh) / 2 - dy * k;
          return Math.abs(x * Math.cos(a) - y * Math.sin(a)) <= half && Math.abs(x * Math.sin(a) + y * Math.cos(a)) <= half;
        });
        if (fits) { dx *= k; dy *= k; roll *= k; break; }
      }

      put(faders, "--fade", fade.toFixed(4));
      put([board], "--exit", exit.toFixed(4));
      put([board], "--bs", bs.toFixed(4));
      put([board], "--focus", (1 - easeOut(zoom)).toFixed(4));
      put([board], "--tx", (24 * settle).toFixed(3));
      put([board], "--tz", (6 * settle).toFixed(3));
      put(frames, "--ls", ls.toFixed(4));
      put(frames, "--twist", roll.toFixed(3));
      put([...frames, view], "--dx", `${dx.toFixed(1)}px`);
      put([...frames, view], "--dy", `${dy.toFixed(1)}px`);
      put([view], "--r", `${radius.toFixed(1)}px`);
      put([glassLayer], "--glare", (1 - clamp(zoom / 0.75)).toFixed(4));
      put([stick], "--clap", clap.toFixed(4));
      put([iris], "--id", (4 + open * 104).toFixed(2));
      put([iris], "--iw", ((1 - open) * -28).toFixed(2));
      node.toggleAttribute("data-open", open > 0.999);
      // The camera meets the screen: a shake and a shock ring, then the clapperboard. Re-arms once you back off.
      if (zoom > 0.985) node.setAttribute("data-hit", "");
      else if (zoom < 0.9) node.removeAttribute("data-hit");
      node.toggleAttribute("data-inside", fade > 0.6);
      node.toggleAttribute("data-shut", clap > 0.97);
      // The title and intro land word by word once most of the sheet is on screen, and land again after you scroll back above it.
      if (rect.top < vh * 0.5) node.setAttribute("data-landed", "");
      else if (rect.top > vh * 0.9) node.removeAttribute("data-landed");
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onResize = () => { measure(); onScroll(); };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    // The board's size also changes when fonts or photos finish loading.
    const resized = new ResizeObserver(onResize);
    resized.observe(board);
    resized.observe(lens);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      resized.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="home-whatwedo lz" id="what-we-do" aria-labelledby="whatwedo-title">
      <div className="lz-stage">
        <div className="lz-view">
          <div className="lz-board">
            <div className="lz-slate" aria-hidden="true">
              <span className="lz-slate-stick" />
              <span className="lz-slate-bar" />
            </div>
            <ul className="lz-face" onPointerLeave={() => setHeld(false)}>
              {pieces.map((piece, index) => (
                <li key={piece.label} style={{ "--k": index } as CSSProperties} data-active={index === active ? "" : undefined}>
                  <Link
                    className="lz-scene"
                    href={piece.href}
                    onPointerEnter={() => { setActive(index); setHeld(true); }}
                    onFocus={() => { setActive(index); setHeld(true); }}
                    onBlur={() => setHeld(false)}
                  >
                    <small>Scene {String(index + 1).padStart(2, "0")}</small>
                    <span className="lz-photo">
                      <span className="lz-finder" aria-hidden="true" />
                      {/* eslint-disable-next-line @next/next/no-img-element -- photo on a print, sized by CSS */}
                      <img src={piece.photo} alt="" loading="lazy" decoding="async" />
                    </span>
                    <strong>{piece.label}</strong>
                    <span className="lz-vertical">{piece.verticalName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lz-lens-frame lz-iris" aria-hidden="true">
            <svg viewBox="-100 -100 200 200">
              <defs>
                <clipPath id="lz-iris-clip"><circle r="100" /></clipPath>
                <linearGradient id="lz-blade-metal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2a2a2c" />
                  <stop offset=".55" stopColor="#141415" />
                  <stop offset="1" stopColor="#060606" />
                </linearGradient>
              </defs>
              <g clipPath="url(#lz-iris-clip)">
                {Array.from({ length: 8 }, (_, i) => (
                  <g key={i} className="lz-blade" style={{ "--i": i } as CSSProperties}>
                    <path d="M-46 0 L170 0 L170 -240 L-46 -240 Z" fill="url(#lz-blade-metal)" stroke="rgba(255,255,255,.16)" strokeWidth="1.2" />
                  </g>
                ))}
              </g>
            </svg>
          </div>
          <div className="lz-lens-frame lz-glass" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- the lens glass's own reflections over the slate */}
            <img src="/media/what-we-do/camera-lens.webp" alt="" decoding="async" />
          </div>
        </div>
        <div className="lz-lens-frame lz-lens" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- the camera photo, its lens glass cut out by a mask */}
          <img src="/media/what-we-do/camera-lens.webp" alt="" decoding="async" />
        </div>
        <div className="lz-impact" aria-hidden="true">
          <span className="lz-ring" />
        </div>
        <div className="lz-entrance">
          <h2 id="whatwedo-title"><Land words="What" from={0} /> <em><Land words="we do." from={1} /></em></h2>
          <p className="lz-lede"><Land words={LEDE} from={3} /></p>
          <p className="lz-links">
            <Link href="/about">About Buzzly ↗︎</Link>
            <Link href="/team">Meet the team ↗︎</Link>
          </p>
        </div>
        <span className="lz-hint" aria-hidden="true">Scroll to look through the lens</span>
      </div>
    </section>
  );
}
