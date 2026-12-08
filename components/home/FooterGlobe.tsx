"use client";

import { useEffect, useRef } from "react";

/**
 * Opens the footer's two grids like a globe splitting in half (styles: .sitefooter in app/design-match.css).
 * As the footer comes up the screen, the bottom grid is first pulled up against the top one so their points touch;
 * scrolling on through the footer lets it slide back down to its place while the footer's content fades in between.
 * Sets --shut (px the bottom grid is pulled up) and --open (0 to 1, the content's reveal) on the footer.
 * Without JS, or with reduced motion, the footer simply shows open.
 * It only works while the footer is near the screen, and only writes a value when it changes.
 */
const clamp = (value: number) => Math.min(1, Math.max(0, value));
/** The grid's lines meet 15 units above the bottom of its 190-unit viewBox: joining the points, not the boxes. */
const POINT_GAP = 15 / 190;

export function FooterGlobe() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const footer = ref.current?.closest("footer");
    const top = footer?.querySelector<SVGSVGElement>(":scope > .footer-grid");
    const bottom = footer?.querySelector<HTMLElement>(":scope > .footer-grid-wrap");
    if (!footer || !top || !bottom || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let shutBy = 0;
    let closedHeight = 0;
    let frame = 0;
    let near = false;
    let shut = "";
    let open = "";

    const measure = () => {
      const gridTop = top.getBoundingClientRect().top - footer.getBoundingClientRect().top;
      const gridHeight = top.getBoundingClientRect().height;
      const overlap = gridHeight * POINT_GAP * 2;
      shutBy = Math.max(0, bottom.offsetTop - (gridTop + gridHeight) + overlap);
      closedHeight = gridTop + gridHeight * 2 - overlap;
    };

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const shown = viewport - footer.getBoundingClientRect().top;
      const left = document.documentElement.scrollHeight - viewport - window.scrollY;
      const end = shown + left;
      // 0 while the joined globe is just coming fully into view, 1 at the end of the page.
      const progress = clamp((shown - closedHeight) / Math.max(1, end - closedHeight));
      const eased = 1 - (1 - progress) ** 2;
      const nextShut = `${((1 - eased) * shutBy).toFixed(1)}px`;
      const nextOpen = clamp((progress - 0.08) / 0.6).toFixed(3);
      if (nextShut !== shut) footer.style.setProperty("--shut", (shut = nextShut));
      if (nextOpen !== open) footer.style.setProperty("--open", (open = nextOpen));
    };

    const schedule = () => { if (near && !frame) frame = window.requestAnimationFrame(update); };
    // Far from the footer there is nothing to do: start listening only when it comes within a screen of view.
    const watch = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; if (near) schedule(); }, { rootMargin: "100% 0px" });
    watch.observe(footer);
    const resize = () => { measure(); schedule(); };

    measure();
    update();
    footer.toggleAttribute("data-globe", true);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    const fonts = document.fonts;
    void fonts?.ready.then(resize);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      watch.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <span ref={ref} hidden />;
}
