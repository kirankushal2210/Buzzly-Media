"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "@/components/Link";
import { sceneByLabel, scenePath } from "@/lib/scenes";

/**
 * Our verticals: the two verticals as full-height halves of the screen, side by side (stacked on phones).
 * Each half plays like one edited film: full-bleed videos (a podcast and an interview for Media; a hospital, a restaurant
 * and a home for Social) with hard cuts from one shot to the next, and a big title with what sits inside it at the bottom left.
 * Content is exactly the confirmed list below; nothing else is shown.
 *
 * Motion (styles: .vx-* in app/design-match.css), no libraries:
 *  - on entering view (data-in): heading words rise from masks, both halves wipe in from below,
 *    the titles and items rise one after another;
 *  - while on screen: each half cuts to its next shot every few seconds, the incoming clip starting from its first
 *    frame (the two halves are out of step). Off screen or with reduced motion they hold still.
 * Panel ids (vertical-*) are the targets of the What we do prints.
 */
const SLIDE_MS = 7000;

/**
 * A slide is a photo, or a muted looping video with its first frame as the poster. `label` names the item it shows
 * (one of the vertical's items): that pill lights up while the slide is on screen.
 */
type Slide = { src: string; video?: string; focus?: string; label?: string };

const verticals = [
  {
    id: "media",
    title: "Buzzly Media",
    line: "We make the content.",
    items: ["Podcasts", "Interviews"],
    ms: SLIDE_MS,
    // Free Pexels videos (licence and sources: public/media/verticals/LICENSES.md).
    photos: [
      { src: "/media/verticals/media-podcast.webp", video: "/media/verticals/media-podcast.mp4", label: "Podcasts" },
      { src: "/media/verticals/media-interview.webp", video: "/media/verticals/media-interview.mp4", focus: "34% 50%", label: "Interviews" },
    ] as Slide[],
  },
  {
    id: "social",
    title: "Social Media Marketing",
    line: "We run your Instagram.",
    items: ["Food Stories by Aravind", "Buzzly Health Care", "Buzzly Homes"],
    ms: SLIDE_MS,
    // Restaurant and hospital: free Pexels stand-ins until Buzzly's own videos arrive; the home is AI-generated
    // (a fictional house). Sources: public/media/verticals/LICENSES.md.
    photos: [
      { src: "/media/verticals/food-stories-by-aravind.webp", video: "/media/verticals/food-stories-by-aravind.mp4", label: "Food Stories by Aravind" },
      { src: "/media/verticals/social-hospital.webp", video: "/media/verticals/social-hospital.mp4", label: "Buzzly Health Care" },
      { src: "/media/verticals/social-real-estate.webp", video: "/media/verticals/social-real-estate.mp4", label: "Buzzly Homes" },
    ] as Slide[],
  },
];

const heading: { word: string; accent?: boolean }[] = [{ word: "Our" }, { word: "verticals.", accent: true }];

const vars = (values: Record<string, number | string>) => values as unknown as CSSProperties;

export function OurVerticals() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  // The clips and their posters load only once the section is within a screen of view, not with the page.
  const [near, setNear] = useState(false);
  const [slides, setSlides] = useState(() => verticals.map(() => 0));

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("IntersectionObserver" in window)) { setInView(true); setNear(true); return; } // eslint-disable-line react-hooks/set-state-in-effect -- one-time fallback when motion is off or observers are missing
    const approach = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setNear(true); approach.disconnect(); }
    }, { rootMargin: "100% 0px" });
    approach.observe(node);
    const entrance = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setInView(true); entrance.disconnect(); }
    }, { threshold: 0.15 });
    const visible = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    entrance.observe(node);
    visible.observe(node);
    return () => { approach.disconnect(); entrance.disconnect(); visible.disconnect(); };
  }, []);

  // Only the clip showing in each half plays, and only while the section is on screen; the rest wait, paused.
  useEffect(() => {
    ref.current?.querySelectorAll<HTMLVideoElement>("video").forEach(video => {
      if (!onScreen || !video.hasAttribute("data-on")) video.pause();
    });
  }, [slides, onScreen]);

  // On each cut the incoming clip starts from its first frame, like the next shot of an edit.
  useEffect(() => {
    if (!onScreen) return;
    ref.current?.querySelectorAll<HTMLVideoElement>("video[data-on]").forEach(video => {
      video.currentTime = 0;
      void video.play().catch(() => {});
    });
  }, [slides, onScreen]);

  // The cuts, only while the section is on screen; the second half changes half a beat after the first.
  useEffect(() => {
    if (!onScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = verticals.map((vertical, index) => {
      let interval = 0;
      const start = window.setTimeout(() => {
        interval = window.setInterval(() => {
          setSlides(current => current.map((slide, i) => (i === index ? (slide + 1) % vertical.photos.length : slide)));
        }, vertical.ms);
      }, index * (SLIDE_MS / 2));
      return () => { window.clearTimeout(start); window.clearInterval(interval); };
    });
    return () => timers.forEach(stop => stop());
  }, [onScreen]);

  return (
    <section ref={ref} className="home-verticals vx" id="services" aria-labelledby="verticals-title" data-in={inView || undefined} data-playing={onScreen || undefined}>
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
      <ol className="vx-panels">
        {verticals.map((vertical, index) => {
          const current = slides[index];
          return (
            <li key={vertical.id} id={`vertical-${vertical.id}`} className={`vx-panel vx-${vertical.id}`} style={vars({ "--i": index })}>
              <div className="vx-frame" aria-hidden="true">
                {vertical.photos.map((slide, photoIndex) =>
                  slide.video ? (
                    <video key={slide.src} className="vx-photo" style={slide.focus ? { objectPosition: slide.focus } : undefined} src={near ? slide.video : undefined} poster={near ? slide.src : undefined} muted loop playsInline preload="metadata" data-on={photoIndex === current || undefined} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- a still shot behind the panel
                    <img key={slide.src} className="vx-photo" src={near ? slide.src : undefined} alt="" loading="lazy" decoding="async" data-on={photoIndex === current || undefined} />
                  ),
                )}
              </div>
              <div className="vx-body">
                <h3><span className="vx-mask"><span>{vertical.title}<i>.</i></span></span></h3>
                <p className="vx-line vx-mask"><span>{vertical.line}</span></p>
                <ul className="vx-list">
                  {vertical.items.map((item, itemIndex) => {
                    // Each item opens its page (/what-we-do/<slug>), the same one its clapperboard scene opens.
                    const scene = sceneByLabel(item);
                    const pill = <span className="vx-mask"><span style={vars({ "--j": itemIndex })}>{item}</span></span>;
                    return (
                      <li key={item} data-on={vertical.photos[current]?.label === item || undefined}>
                        {scene ? <Link className="vx-item" href={scenePath(scene)}>{pill}</Link> : pill}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
