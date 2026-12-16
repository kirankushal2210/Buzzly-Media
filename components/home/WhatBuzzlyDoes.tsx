"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STORY_BEATS, VERTICAL_TABS } from "@/lib/ecosystem";
import styles from "./ecosystemStory.module.css";

const production = STORY_BEATS[1];
const storyLength = STORY_BEATS[STORY_BEATS.length - 1].endTime;

function scrubDuration(video: HTMLVideoElement) {
  const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : storyLength;
  return duration - 0.05;
}

export function WhatBuzzlyDoes() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [vertical, setVertical] = useState<string>(VERTICAL_TABS[0]);
  const [beatIndex, setBeatIndex] = useState(-1);
  const [opening, setOpening] = useState(true);

  useLayoutEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!video || !section || !stage) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      all: "all",
    }, context => {
      if (!context.conditions?.desktop) {
        setOpening(true);
        setBeatIndex(-1);
        video.loop = true;
        video.autoplay = true;
        void video.play().catch(() => {});
        return () => {
          video.pause();
          video.loop = false;
          video.autoplay = false;
        };
      }

      video.pause();
      let disposed = false;
      let frame = 0;
      let targetTime = 0;
      let lastBeat = -1;
      let wasOpening = true;

      const syncText = () => {
        const time = video.currentTime;
        const showHeader = time <= scrubDuration(video) * 0.14;
        if (showHeader !== wasOpening) {
          wasOpening = showHeader;
          setOpening(showHeader);
        }
        const index = STORY_BEATS.findIndex(beat => time >= beat.startTime && time < beat.endTime);
        if (index !== lastBeat) {
          lastBeat = index;
          setBeatIndex(index);
        }
      };

      // Wait for the decoder before issuing another seek, including on reverse scroll.
      const scrub = () => {
        frame = 0;
        if (disposed || video.readyState < 2 || video.seeking) return;
        const delta = targetTime - video.currentTime;
        if (Math.abs(delta) < 0.001) return;
        video.currentTime = Math.abs(delta) < 0.035 ? targetTime : video.currentTime + delta * 0.22;
      };

      const schedule = () => {
        if (!disposed && !frame) frame = requestAnimationFrame(scrub);
      };

      const onFrameReady = () => {
        syncText();
        schedule();
      };

      const updateTarget = (self: ScrollTrigger) => {
        targetTime = self.progress * scrubDuration(video);
        schedule();
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        pin: stage,
        start: "top top",
        end: "+=4500",
        scrub: 0.35,
        anticipatePin: 1,
        onUpdate: updateTarget,
        onRefresh: updateTarget,
      });
      triggerRef.current = trigger;
      const onMetadata = () => updateTarget(trigger);
      onMetadata();
      syncText();

      let unlocking = false;
      const removeUnlock = () => {
        window.removeEventListener("pointerdown", unlock);
        window.removeEventListener("scroll", unlock);
      };
      const unlock = () => {
        if (unlocking) return;
        unlocking = true;
        void video.play().then(() => {
          if (disposed) return;
          video.pause();
          removeUnlock();
          schedule();
        }).catch(() => {
          // A scroll alone may not grant playback permission. Retry on a gesture.
          window.removeEventListener("scroll", unlock);
          unlocking = false;
        });
      };

      window.addEventListener("pointerdown", unlock, { passive: true });
      window.addEventListener("scroll", unlock, { passive: true });
      video.addEventListener("loadedmetadata", onMetadata);
      video.addEventListener("canplay", onFrameReady);
      video.addEventListener("seeked", onFrameReady);

      return () => {
        disposed = true;
        triggerRef.current = null;
        cancelAnimationFrame(frame);
        removeUnlock();
        video.pause();
        video.removeEventListener("loadedmetadata", onMetadata);
        video.removeEventListener("canplay", onFrameReady);
        video.removeEventListener("seeked", onFrameReady);
      };
    });
    return () => media.revert();
  }, []);

  function showProduction(tab: string) {
    setVertical(tab);
    const video = videoRef.current;
    if (!video) return;
    const trigger = triggerRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduced ? "instant" : "smooth";
    if (trigger) {
      const fraction = production.startTime / scrubDuration(video);
      window.scrollTo({
        top: Math.ceil(trigger.start + fraction * (trigger.end - trigger.start)) + 1,
        behavior,
      });
    } else {
      video.currentTime = production.startTime;
      void video.play().catch(() => {});
      video.scrollIntoView({ block: "center", behavior });
    }
  }

  return (
    <section id="what-we-do" ref={sectionRef} className={styles.section} aria-label="What we do">
      <div className={styles.stage} ref={stageRef} data-opening={opening} data-caption={beatIndex >= 0}>
        <div className={styles.intro} inert={!opening}>
          <div className={styles.copy}>
            <div className={styles.eyebrow}>WHAT WE DO</div>
            <h2 className={styles.headline}>CONTENT &amp; DISTRIBUTION SYSTEMS</h2>
            <p className={styles.subcopy}>
              End-to-end media production and channel growth for Food, Healthcare, and Real Estate.
            </p>
          </div>
          <div className={styles.tabs} role="group" aria-label="See on-site production by industry">
            {VERTICAL_TABS.map(tab => (
              <button type="button" key={tab} className={styles.tab}
                aria-pressed={vertical === tab} onClick={() => showProduction(tab)}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        <video ref={videoRef} className={styles.video} src="/videos/buzzly-what-we-do.mp4"
          aria-label="Buzzly media production and distribution" muted playsInline preload="auto" />
        <div className={styles.scenes}>
          <div className={styles.beats}>
            {STORY_BEATS.map((beat, index) => (
              <div className={styles.beat} key={beat.id} data-active={index === beatIndex}>
                <div className={styles.tag}>{beat.eyebrow}</div>
                <h3 className={styles.title}>{beat.title}</h3>
                <p className={styles.summary}>{beat.summary}</p>
              </div>
            ))}
          </div>
          <a className={styles.contact} href="#contact">LET&apos;S TALK <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
