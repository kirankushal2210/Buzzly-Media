"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

interface PanelStat {
  target: number;
  suffix?: string;
  label: string;
  context: string;
}

interface StagePanel {
  id: string;
  step: string;
  tag: string;
  title: string;
  tone: "red" | "charcoal" | "cream" | "espresso";
  stats: readonly PanelStat[];
}

const PANELS: readonly StagePanel[] = [
  {
    id: "plan",
    step: "01",
    tag: "PLAN",
    title: "Strategy for business owners",
    tone: "red",
    stats: [
      {
        target: 3,
        label: "ACTIVE VERTICALS",
        context: "Food, Health, Properties",
      },
      {
        target: 2,
        label: "COMING SOON",
        context: "Finance & Tech",
      },
      {
        target: 100,
        suffix: "%",
        label: "BUSINESS-FIRST STRATEGY",
        context: "Built around your buyers",
      },
    ],
  },
  {
    id: "produce",
    step: "02",
    tag: "PRODUCE",
    title: "Multi-format production",
    tone: "charcoal",
    stats: [
      {
        target: 6,
        suffix: "+",
        label: "CONTENT FORMATS",
        context: "Reels, shows, interviews, short films, events, public interactions",
      },
      {
        target: 1,
        label: "DEDICATED TEAM",
        context: "Planning, shooting & editing under one roof",
      },
    ],
  },
  {
    id: "publish",
    step: "03",
    tag: "PUBLISH",
    title: "Managed distribution",
    tone: "cream",
    stats: [
      {
        target: 100,
        suffix: "%",
        label: "YOUR OWN CHANNELS",
        context: "Never rented agency pages",
      },
      {
        target: 1,
        label: "LIVE PLATFORM TODAY",
        context: "Instagram active · YouTube planned",
      },
    ],
  },
  {
    id: "own",
    step: "04",
    tag: "OWN",
    title: "Audience & customer interest",
    tone: "espresso",
    stats: [
      {
        target: 4,
        label: "END-TO-END STAGES",
        context: "Plan → Produce → Publish → Own",
      },
      {
        target: 100,
        suffix: "%",
        label: "AUDIENCE OWNERSHIP",
        context: "Turning attention into direct inquiries",
      },
    ],
  },
];

const COUNT_DURATION_MS = 480;
const STAGGER_MS = 60;

interface CountUpNumberProps {
  target: number;
  suffix?: string;
  active: boolean;
  cycle: number;
  delayMs: number;
  reducedMotion: boolean;
}

function CountUpNumber({
  target,
  suffix = "",
  active,
  cycle,
  delayMs,
  reducedMotion,
}: CountUpNumberProps) {
  const [anim, setAnim] = useState<{ cycle: number; value: number }>({
    cycle: 0,
    value: target,
  });

  useEffect(() => {
    if (!active || cycle === 0 || reducedMotion) {
      return;
    }

    let rafId = 0;
    const startTime = performance.now() + delayMs;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(elapsed / COUNT_DURATION_MS, 1);
      // Cubic ease-out matches the accordion expansion curve cleanly.
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnim({ cycle, value: Math.round(eased * target) });

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [active, cycle, delayMs, reducedMotion, target]);

  const displayValue =
    !active || cycle === 0 || reducedMotion
      ? target
      : anim.cycle === cycle
        ? anim.value
        : 0;

  return (
    <span className="v-acc-val">
      {displayValue}
      {suffix}
    </span>
  );
}

export function Positioning() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [cycle, setCycle] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCycle((current) => (current === 0 ? 1 : current));
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activatePanel = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    setCycle((current) => current + 1);
  };

  return (
    <section
      ref={sectionRef}
      className="v-stm"
      aria-labelledby="positioning-heading"
    >
      <div className="v-stm-inner">
        <header className="v-stm-header">
          <h2 id="positioning-heading">
            We plan, shoot, and manage. You own the audience.
          </h2>
          <p className="v-stm-hint">Hover or tap a stage to explore</p>
        </header>

        <div className="v-acc" role="region" aria-label="Four-stage content engine">
          {PANELS.map((panel, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={panel.id}
                type="button"
                className="v-acc-panel"
                data-tone={panel.tone}
                data-active={isActive ? "true" : "false"}
                aria-expanded={isActive}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    activatePanel(index);
                  }
                }}
                onClick={() => activatePanel(index)}
                onFocus={() => activatePanel(index)}
              >
                <span className="v-acc-collapsed" aria-hidden={isActive}>
                  <span className="v-acc-step">{panel.step}</span>
                  <span className="v-acc-tag-vertical">{panel.tag}</span>
                </span>

                <span className="v-acc-expand" aria-hidden={!isActive}>
                  <span className="v-acc-expand-inner">
                    <span className="v-acc-body">
                      <span className="v-acc-top">
                        <span className="v-acc-kicker">
                          {panel.step} &middot; {panel.tag}
                        </span>
                        <span className="v-acc-title">{panel.title}</span>
                      </span>

                      <span className="v-acc-stats">
                        {panel.stats.map((stat, statIndex) => (
                          <span
                            key={stat.label}
                            className="v-acc-stat"
                            style={{ "--i": statIndex } as CSSProperties}
                          >
                            <CountUpNumber
                              target={stat.target}
                              suffix={stat.suffix}
                              active={isActive}
                              cycle={cycle}
                              delayMs={statIndex * STAGGER_MS}
                              reducedMotion={reducedMotion}
                            />
                            <span className="v-acc-label">{stat.label}</span>
                            <span className="v-acc-context">{stat.context}</span>
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
