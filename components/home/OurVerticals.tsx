"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Three ways we build: the three verticals as joined photo panels on a dark band.
 * Content is exactly the confirmed list below; nothing else is shown.
 *
 * Motion (styles: .vx-* in app/design-match.css), no libraries:
 *  - on entering view (data-in): heading words rise from masks, photos are wiped in from below
 *    and settle from a slight zoom, dividers draw down, titles and items rise one after another;
 *  - while on screen: photos drift a little against the scroll, the outlined names behind
 *    slide with the scroll (no autoplay loop);
 *  - desktop: pointing at or focusing a panel widens it and re-runs its items;
 *    phones: the panels are a tap-to-open list (first one open). Reduced motion: all still and open.
 * Panel ids (vertical-*) are the targets of the What we do prints.
 */
const verticals = [
  { id: "media", title: "Buzzly Media", tone: "media", photo: "/media/reel/film-camera-rig.jpg", items: ["Podcasts", "Interviews"] },
  { id: "marketing", title: "Buzzly Marketing", tone: "marketing", photo: "/media/verticals/marketing-ring-light.jpg", items: ["Marketing Campaigns", "Influencer Marketing", "Brand Promotions"] },
  { id: "social", title: "Buzzly Social Media Management", tone: "social", photo: "/media/reel/post-phone.jpg", items: ["Hospitals", "Restaurants & Cafés", "Real Estate"] },
];

const heading: { word: string; accent?: boolean }[] = [
  { word: "Three" }, { word: "ways" }, { word: "we", accent: true }, { word: "build.", accent: true },
];

const driftLine = verticals.map(v => `${v.title}. `).join("");

const vars = (values: Record<string, number>) => values as unknown as CSSProperties;

export function OurVerticals() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  // Phone layout switch; the first panel starts open there.
  useEffect(() => {
    const query = window.matchMedia("(max-width: 900px)");
    const apply = () => { setCompact(query.matches); setActive(query.matches ? 0 : null); };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  // Entrance (once), then scroll-linked drift and parallax only while the section is on screen.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("IntersectionObserver" in window)) { setInView(true); return; }

    let frame = 0;
    let listening = false;
    const photos = Array.from(node.querySelectorAll<HTMLElement>(".vx-parallax"));
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh - rect.top) / (vh + rect.height); // 0 entering → 1 leaving
      node.style.setProperty("--drift", (progress * 2 - 1).toFixed(4));
      const depth = window.innerWidth <= 900 ? 0.04 : 0.08;
      for (const photo of photos) {
        const box = photo.parentElement!.getBoundingClientRect();
        const offset = (box.top + box.height / 2 - vh / 2) * -depth;
        photo.style.setProperty("--py", `${offset.toFixed(1)}px`);
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    const entrance = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setInView(true); entrance.disconnect(); }
    }, { threshold: 0.18 });
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) {
        listening = true; update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
      } else if (!entry.isIntersecting && listening) {
        listening = false;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    });
    entrance.observe(node);
    visible.observe(node);
    return () => {
      entrance.disconnect(); visible.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="home-verticals vx" id="services" aria-labelledby="verticals-title" data-in={inView || undefined}>
      <div className="vx-drift" aria-hidden="true">
        {[0, 1, 2].map(row => (
          <div key={row} className="vx-drift-row"><span>{driftLine.repeat(3)}</span></div>
        ))}
      </div>
      <div className="vx-head">
        <h2 id="verticals-title">
          {heading.map(({ word, accent }, index) => (
            <Fragment key={word}>
              {index > 0 ? " " : null}
              <span className="vx-word">
                <span style={vars({ "--i": index })}>{accent ? <em>{word}</em> : word}</span>
              </span>
            </Fragment>
          ))}
        </h2>
      </div>
      <ol className="vx-panels" onPointerLeave={event => { if (!compact && event.pointerType === "mouse") setActive(null); }}>
        {verticals.map((vertical, index) => {
          const open = compact ? active === index : true;
          return (
            <li
              key={vertical.id}
              id={`vertical-${vertical.id}`}
              className={`vx-panel vx-${vertical.tone}`}
              style={vars({ "--i": index })}
              data-active={active === index || undefined}
              data-open={open || undefined}
              onPointerEnter={event => { if (!compact && event.pointerType === "mouse") setActive(index); }}
            >
              <div className="vx-frame" aria-hidden="true">
                <div className="vx-parallax">
                  {/* eslint-disable-next-line @next/next/no-img-element -- decorative mood photo behind the panel */}
                  <img className="vx-photo" src={vertical.photo} alt="" loading="lazy" decoding="async" />
                </div>
              </div>
              <div className="vx-body">
                <h3>
                  <button
                    type="button"
                    className="vx-toggle"
                    aria-expanded={open}
                    aria-controls={`vx-list-${vertical.id}`}
                    onFocus={() => { if (!compact) setActive(index); }}
                    onClick={() => setActive(current => (compact && current === index ? null : index))}
                  >
                    <span className="vx-mask"><span>{vertical.title}<i>.</i></span></span>
                  </button>
                </h3>
                <div className="vx-list-wrap" id={`vx-list-${vertical.id}`}>
                  <ul className="vx-list">
                    {vertical.items.map((item, itemIndex) => (
                      <li key={item}>
                        <span className="vx-mask"><span style={vars({ "--j": itemIndex })}>{item}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
