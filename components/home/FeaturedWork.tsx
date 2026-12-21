"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { ArrowUpRight, Maximize, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import Link from "@/components/Link";
import { industries, mediaPath } from "@/lib/industries";
import { approvedProjects, type Project } from "@/lib/projects";
import "./featured-work.css";

type Feature = Pick<Project, "poster" | "video" | "captions" | "original"> & {
  title: string;
  category: string;
  vertical: string;
  format: "Reel" | "Film" | "Concept" | "Poster";
  badge?: string;
  portrait?: boolean;
  credit: string;
  detail?: string;
};

const examples = {
  food: "Over the coals",
  health: "On the ward",
  properties: "A home at dusk",
};

const features: Feature[] = industries.flatMap<Feature>(industry => {
  const category = industry.name.replace(/^Buzzly /, "");
  const projects = approvedProjects.filter(project => project.industry === industry.slug);
  if (projects.length) return projects.map(project => ({
    ...project, category, vertical: industry.name, title: project.client, credit: project.description,
    format: project.video ? "Film" : "Reel",
    detail: project.story ? "/work/" + project.slug : undefined,
  }));
  const concept = industry.slug === "properties";
  return [{
    title: examples[industry.slug], category, vertical: industry.name,
    format: concept ? "Concept" : "Reel",
    badge: concept ? "AI concept footage" : "Illustrative footage",
    credit: concept ? "AI concept · Fictional property" : "Illustrative footage",
    poster: mediaPath(industry.film) + ".webp",
    video: mediaPath(industry.film) + ".mp4", original: "",
  }];
});

const clock = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
};

/** Only one film plays at a time: starting this one pauses every other <video> on the page. */
const pauseOthers = (mine: HTMLVideoElement) => {
  document.querySelectorAll("video").forEach(other => { if (other !== mine && !other.paused) other.pause(); });
};

function TheaterPlayer({ item }: { item: Feature }) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const titleId = useId();

  // The server-rendered <video> can finish loading its metadata before React attaches the listeners.
  useEffect(() => {
    const v = video.current;
    if (v && v.readyState >= 1 && Number.isFinite(v.duration)) setDuration(v.duration);
  }, []);

  // While a film plays, the page's auto-scrolling strips hold still (see featured-work.css).
  useEffect(() => {
    if (!playing) return;
    document.documentElement.setAttribute("data-video-playing", "");
    return () => { document.documentElement.removeAttribute("data-video-playing"); };
  }, [playing]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) { pauseOthers(v); setStarted(true); void v.play().catch(() => setPlaying(false)); }
    else v.pause();
  };
  const toggleMute = () => { const v = video.current; if (v) v.muted = !v.muted; };
  const fullscreen = () => {
    const box = frame.current;
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (box?.requestFullscreen) void box.requestFullscreen();
    else v?.webkitEnterFullscreen?.(); // iPhone Safari only goes fullscreen on the video itself
  };
  const seekTo = (fraction: number) => {
    const v = video.current;
    if (!v || !duration) return;
    v.currentTime = Math.min(duration, Math.max(0, fraction * duration));
    setTime(v.currentTime);
  };
  const seekBy = (delta: number) => { if (duration) seekTo((time + delta) / duration); };
  const onScrub = (event: MouseEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    seekTo((event.clientX - box.left) / box.width);
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const onControl = target.tagName === "BUTTON" || target.getAttribute("role") === "slider";
    switch (event.key) {
      case " ": case "Enter": if (onControl) return; event.preventDefault(); toggle(); break;
      case "m": case "M": event.preventDefault(); toggleMute(); break;
      case "f": case "F": event.preventDefault(); fullscreen(); break;
      case "ArrowLeft": event.preventDefault(); seekBy(-5); break;
      case "ArrowRight": event.preventDefault(); seekBy(5); break;
      default: return;
    }
  };
  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div ref={frame} className="fw-theater" data-playing={playing || undefined} data-started={started || undefined}
      tabIndex={0} role="group" aria-roledescription="video player" aria-labelledby={titleId} onKeyDown={onKey}>
      <div className="fw-screen">
        <video ref={video} key={item.video} playsInline preload="metadata" poster={item.poster} src={item.video}
          aria-label={item.title} onClick={toggle}
          autoPlay onPlay={event => { pauseOthers(event.currentTarget); setPlaying(true); }} onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); setStarted(false); }}
          onTimeUpdate={e => { setTime(e.currentTarget.currentTime); if (!duration && Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration); }}
          onDurationChange={e => setDuration(e.currentTarget.duration)}
          onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
          onVolumeChange={e => setMuted(e.currentTarget.muted)}>
          {item.captions && <track kind="captions" srcLang="en" src={item.captions} />}
        </video>
        {item.badge && <span className="fw-badge">{item.badge}</span>}
        {!playing && (
          <button type="button" className="fw-big-play" onClick={toggle} aria-label={(started ? "Resume " : "Play ") + item.title}>
            <Play fill="currentColor" aria-hidden="true" />
          </button>
        )}
        <div className="fw-controls">
          <div className="fw-scrub" role="slider" tabIndex={0} aria-label="Seek" aria-valuemin={0}
            aria-valuemax={Math.round(duration) || 0} aria-valuenow={Math.round(time)}
            aria-valuetext={clock(time) + " of " + clock(duration)} onClick={onScrub}
            onKeyDown={e => { if (e.key === "ArrowLeft") { e.preventDefault(); seekBy(-5); } if (e.key === "ArrowRight") { e.preventDefault(); seekBy(5); } }}>
            <span className="fw-scrub-fill" style={{ width: progress + "%" }} />
            <span className="fw-scrub-dot" style={{ left: progress + "%" }} />
          </div>
          <div className="fw-bar">
            <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} aria-pressed={playing}>
              {playing ? <Pause fill="currentColor" aria-hidden="true" /> : <Play fill="currentColor" aria-hidden="true" />}
            </button>
            <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted}>
              {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
            </button>
            <span className="fw-time" aria-hidden="true">{clock(time)} / {clock(duration)}</span>
            <button type="button" className="fw-full" onClick={fullscreen} aria-label="Fullscreen">
              <Maximize aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <div className="fw-meta" aria-live="polite" aria-atomic="true">
        <h3 id={titleId}>{item.title}</h3>
        <p className="fw-tags">
          <span className="fw-pill">{item.vertical}</span>
          <span className="fw-format">{item.format}</span>
          <span className="fw-credit">{item.credit}</span>
          {item.original && <a href={item.original}>Original post ↗</a>}
          {item.detail && <Link href={item.detail}>Project story ↗</Link>}
        </p>
      </div>
    </div>
  );
}

const posters: Feature[] = [
  ["Food", "A warm welcome to Telangana", "093F850C-EDBC-40E9-86E2-B861A0D2D339.PNG"],
  ["Health", "Expert care for a healthy heartbeat", "4545a2f8-11a0-475e-aa6e-9632f7d0fa00.JPG"],
  ["Food", "Nellore Pelli Bojanam", "579ae2ce-5ebe-4683-9f37-a8918643f6d8.JPG"],
  ["Health", "MAMS Hospitals podcast", "54182aa7-fce3-44f7-97f2-7404a1e6a618.JPG"],
  ["Food", "Bagara Rice and Ankapur Natu Kodi", "IMG_8911.PNG"],
  ["Health", "Care for every stage of life", "6cc64fb6-e718-49be-9ae2-a88b1985400d.JPG"],
  ["Food", "Pakka Telangana food conversation", "IMG_8920.PNG"],
  ["Health", "Weight loss surgery", "82cddfb6-1ca9-41fa-ac71-ccffef5b71cc.JPG"],
  ["Food", "Pakka Telangana tour", "IMG_8921.JPG"],
  ["Health", "Obesity in Hyderabad", "bd7ea49a-ff41-4487-a03c-8f0b0aeba36b.JPG"],
].map(([category, title, filename]) => ({
  category, title, vertical: "Buzzly " + category, format: "Poster",
  poster: "/media/work-posters/" + filename, original: "", credit: "",
}));

const previewFilms = features.filter(feature => feature.poster !== "/media/verticals/food-stories-by-aravind.webp");
const work = posters.flatMap((poster, index) => [poster, ...previewFilms.slice(index, index + 1)])
  .concat(previewFilms.slice(posters.length));

export function FeaturedWork() {
  const rail = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [item, select] = useState<Feature | null>(null);
  const [paused, pause] = useState(false);

  useEffect(() => {
    const row = rail.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, carry = 0, visible = false;
    function move(now: number) {
      const distance = carry + Math.min(now - last, 50) * Math.min(.08, innerWidth / 18000);
      last = now;
      carry = distance % 1;
      row.scrollLeft = (row.scrollLeft + Math.floor(distance)) % row.children[0].clientWidth;
      frame = requestAnimationFrame(move);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !paused && !item && !reduced.matches) {
        last = performance.now();
        frame = requestAnimationFrame(move);
      }
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(row);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, item]);

  return (
    <section className="fw" id="featured-work" aria-labelledby="featured-heading">
      <div className="fw-head">
        <h2 id="featured-heading">Work</h2>
        <div className="fw-actions">
          <Link href="/work">View all work <ArrowUpRight aria-hidden="true" size={18}/></Link>
        </div>
      </div>
      <div className="fw-rail" ref={rail} onTouchStart={() => pause(true)}
        onWheel={event => { if (event.deltaX) pause(true); }}
        onFocus={event => { if (event.target.matches(":focus-visible")) pause(true); }}>
        {[0, 1].map(copy => (
          <div key={copy} className="fw-run" aria-hidden={copy === 1}>
            {work.map(film => (
              <button type="button" className="fw-print" data-portrait={film.portrait} key={film.poster} tabIndex={copy ? -1 : 0}
                aria-label={`Open ${film.title}, ${film.category}, ${film.badge || film.format}`}
                data-format={film.format} aria-haspopup="dialog" onClick={() => {
                  select(film);
                  dialog.current?.showModal();
                }}>
                {/* eslint-disable-next-line @next/next/no-img-element -- supplied local artwork */}
                <img loading="lazy" alt="" src={film.poster}/>
              </button>
            ))}
          </div>
        ))}
      </div>
      <dialog ref={dialog} className="fw-dialog" aria-label={item?.title || "Work preview"}
        onClose={() => select(null)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <button className="fw-close" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X/></button>
        {item && (item.video ? <TheaterPlayer item={item}/> :
          <div className="fw-art">
            {/* eslint-disable-next-line @next/next/no-img-element -- full original poster */}
            <img src={item.poster} alt={item.title}/>
            {item.original && <a href={item.original}>Original post</a>}
            {item.detail && <Link href={item.detail}>Project story</Link>}
          </div>)}
      </dialog>
    </section>
  );
}
