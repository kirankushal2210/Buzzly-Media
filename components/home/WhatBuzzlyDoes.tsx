"use client";

import { useEffect, useRef, useState } from "react";
import { LENS_SERVICES, VERTICAL_FILTERS, type Vertical } from "@/lib/ecosystem";
import { LensDial } from "./LensDial";
import styles from "./ecosystemLensDial.module.css";

export function WhatBuzzlyDoes() {
  const section = useRef<HTMLElement>(null);
  const [index, select] = useState(0);
  const [vertical, setVertical] = useState<Vertical>("All");
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => {
      setVisible(inView && !document.hidden);
      setReduced(motion.matches);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(section.current!);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  function step(direction: number) {
    const count = LENS_SERVICES.length;
    select(current => (current + direction + count) % count);
  }

  return (
    <section ref={section} id="what-we-do" className={styles.section} aria-labelledby="lens-heading"
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }}>
      <div className={styles.header}>
        <div>
          <div className={styles.kicker}>WHAT WE DO</div>
          <h2 id="lens-heading" className={styles.headline}>CONTENT ECOSYSTEM</h2>
        </div>
        <div className={styles.filters} role="group" aria-label="Industry examples">
          {VERTICAL_FILTERS.map(item => (
            <button key={item} type="button" aria-pressed={item === vertical}
              onClick={() => setVertical(item)}>{item}</button>
          ))}
        </div>
      </div>

      <div className={styles.frame}>
        <div className={styles.finder} aria-hidden="true">
          <i /><i /><i /><i />
        </div>
        <LensDial activeIndex={index} vertical={vertical} onSelect={select}
          running={visible && !paused && !focused && !reduced} reduced={reduced} />
      </div>
      <button type="button" className={styles.toggle} aria-pressed={!paused && !reduced}
        aria-label="Automatic service rotation" disabled={reduced}
        onClick={event => {
          setPaused(!paused);
          if (event.detail) event.currentTarget.blur();
        }}>
        {paused || reduced ? "Paused" : "Auto"}
      </button>
    </section>
  );
}
