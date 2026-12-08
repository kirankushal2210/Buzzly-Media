"use client";

import { useEffect, useRef, useState } from "react";
import { BuzzlyLogo } from "@/components/BuzzlyLogo";
import { SiteHeader } from "@/components/SiteHeader";
import { hasAnchorTarget, scrollToTopNow } from "@/lib/scroll";

const INTRO_KEY = "buzzlyIntroSeen";

/** Short brand intro. Shown once per browser session and skipped entirely for reduced motion. */
export function Splash() {
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(INTRO_KEY) === "1"; } catch { /* storage unavailable */ }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const skip = seen || reduced;
    // Start at the hero before the splash lifts (instant, not smooth), unless the URL targets an anchor.
    if (!hasAnchorTarget()) scrollToTopNow();
    window.scrollTo(0, 0);
    if (!skip) document.body.classList.add("is-loading");
    const timer = window.setTimeout(() => setDone(true), skip ? 0 : 1250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!done) return;
    document.body.classList.remove("is-loading");
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* storage unavailable */ }
    const timer = window.setTimeout(() => setRemoved(true), 850);
    return () => window.clearTimeout(timer);
  }, [done]);

  // Never leave the page locked if the component unmounts mid-intro (client navigation).
  useEffect(() => () => document.body.classList.remove("is-loading"), []);

  if (removed) return null;
  return (
    <div className={`splash${done ? " done" : ""}`} id="splash" role="status" aria-label="Buzzly Media introduction" aria-hidden={done}>
      <div className="splash-inner">
        <div className="splash-brand" style={{ marginBottom: "20px" }}>
          <BuzzlyLogo variant="vertical" theme="dark" size="lg" />
        </div>
        <h2>We build brands through content.<br /><em>Ours and everyone else’s.</em></h2>
      </div>
      <button className="splash-skip" type="button" onClick={() => setDone(true)} aria-label="Skip introduction">Skip intro ↗︎</button>
    </div>
  );
}

export function HomeHeader() {
  return <SiteHeader variant="home" />;
}

/** Bump the ?v= number whenever the film is replaced, so browsers and the CDN fetch the new one. */
const STORY_FILM = "/media/hero/story-film.mp4?v=2";
const STORY_POSTER = "/media/hero/story-film.webp?v=2";

/**
 * The story film behind the headline. The poster shows first; the film loads only
 * after the page has loaded, and never for reduced motion or data saver.
 * It pauses while it can't be seen: scrolled away, or covered by "What we do" sliding over the pinned hero.
 */
function StoryFilm() {
  const [src, setSrc] = useState<string | null>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const film = video.current;
    const cover = document.getElementById("what-we-do");
    if (!film || !src || !("IntersectionObserver" in window)) return;
    let seen = true;
    let covered = false;
    const sync = () => { if (seen && !covered) void film.play().catch(() => {}); else film.pause(); };
    const onScreen = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); });
    // The section above covers the whole screen once its top passes the top edge of the screen.
    const over = new IntersectionObserver(([entry]) => { covered = entry.isIntersecting; sync(); }, { rootMargin: "0px 0px -100% 0px" });
    onScreen.observe(film);
    if (cover) over.observe(cover);
    return () => { onScreen.disconnect(); over.disconnect(); };
  }, [src]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    const start = () => setSrc(STORY_FILM);
    if (document.readyState === "complete") { start(); return; }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <div className="hero-film" aria-hidden="true">
      <video ref={video} src={src ?? undefined} poster={STORY_POSTER} autoPlay={!!src} muted loop playsInline preload="none" tabIndex={-1} />
      <span className="hero-film-shade" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="intro wrap hero-stage">
      <StoryFilm />
      <h1>
        <span>We build brands</span>
        <span>through content.</span>
        <em>Ours and everyone else’s.</em>
      </h1>
      <div className="herooffer">
        <a className="cta" href="#start-project">Start a Project</a>
      </div>
    </section>
  );
}
