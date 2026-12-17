"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import s from "./statsSection.module.css";

const stages = [
  {
    label: "Business",
    title: "What you know",
    copy: "Your expertise and the questions customers bring to you.",
    heading: "Start with buyer questions, not trends.",
    body: "Before a camera rolls, we sit with founders and operators to map what customers genuinely ask, hesitate over, and trust.",
    items: [
      "Founder discovery sessions",
      "Audience objection & topic research",
      "Structured episode scripts and hooks"
    ],
    link: "See how we plan formats",
    examples: [
      "What goes into your signature recipe, and what happens during peak kitchen prep? We shape those everyday answers into scripted hooks before shoot day.",
      "What fears stop patients from booking a first consultation? We turn common clinic questions into calm, accurate doctor-led topics.",
      "What makes buyers trust location, build quality, and handover timelines? We map real site objections into structured walkthrough guides."
    ]
  },
  {
    label: "Content",
    title: "A reason to return",
    copy: "Recognizable series that give people a reason to watch again.",
    heading: "One production day builds a recurring show.",
    body: "Our crew films inside your actual space and turns every shoot into recognizable series viewers come back for week after week.",
    items: [
      "On-site shoots, podcasts, and founder interviews",
      "Live brand events and documentary short films",
      "Editing, sound design, captions, and vertical cuts"
    ],
    link: "Explore all 10 media formats",
    examples: [
      "Live kitchen atmosphere, dish craft, chef conversations, and tasting night coverage edited into flagship stories and vertical reels.",
      "Quiet clinic filming, specialist Q&As, and multi-camera medical podcasts built to earn patient trust before their first visit.",
      "Architecture walkthroughs, developer interviews, and project launch events cut into cohesive series across Instagram and YouTube."
    ]
  },
  {
    label: "Owned channel",
    title: "An audience you keep",
    copy: "Published on your handles, where the relationship keeps growing.",
    heading: "Consistent publishing on handles you own.",
    body: "Dedicated channel managers schedule, package, and grow the library directly on your business accounts so attention compounds over time.",
    items: [
      "Managed publishing schedule on your own handles",
      "Audience feedback looped into future scripts",
      "Direct route from discovery to real inquiries"
    ],
    link: "Start a conversation",
    examples: [
      "Local diners follow your kitchen directly, turning recurring watch-time into repeat visits and weekend table bookings.",
      "Families save and share your doctors' explanations, building calm recall that leads directly to clinic consultation requests.",
      "Prospective buyers keep seeing progress and guidance on your own handle, moving gradually toward scheduled site visits."
    ]
  }
];

const verticals = ["Food", "Healthcare", "Real Estate"];
const narrow = "(max-width: 767px)";
function watchWidth(update: () => void) {
  const media = matchMedia(narrow);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function jump(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const { hash, href } = event.currentTarget;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  event.preventDefault();
  history.pushState(null, "", href);
  target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

function Switcher({ label, choices, value, select }: {
  label: string;
  choices: string[];
  value: number;
  select: (index: number) => void;
}) {
  return (
    <div className={s.switcher} role="group" aria-label={label}>
      {choices.map((choice, index) => (
        <button type="button" key={choice} aria-pressed={value === index} onClick={() => select(index)}>
          {choice}
        </button>
      ))}
    </div>
  );
}

export function Positioning() {
  const [index, setIndex] = useState(0);
  const [vertical, setVertical] = useState(0);
  const [reach, setReach] = useState(0);
  const mobile = useSyncExternalStore(watchWidth, () => matchMedia(narrow).matches, () => false);
  const rail = useRef<HTMLDivElement>(null);
  const active = stages[index];
  const query = "?vertical=" + encodeURIComponent(verticals[vertical]);

  useEffect(() => {
    const element = rail.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;
    let observer: IntersectionObserver | undefined;
    function reveal() {
      element.dataset.reveal = "visible";
      observer?.disconnect();
    }
    observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .25) reveal();
    }, { threshold: .25 });
    element.dataset.reveal = "waiting";
    observer.observe(element);
    motion.addEventListener("change", reveal);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", reveal);
      delete element.dataset.reveal;
    };
  }, []);

  const foldout = (
    <div id="process-details" className={s.foldout} role={mobile ? "region" : "tabpanel"}
      aria-labelledby={"process-stage-" + index}>
      <div className={s.reveal} key={active.label}>
        <h3 className={s.heading}>{active.heading}</h3>
        <p className={s.body}>{active.body}</p>
        <ol className={s.steps}>
          {active.items.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}
        </ol>
        <a className={s.contact} onClick={jump}
          href={index === 2 ? query + "&source=process_path#contact" : "#what-we-do"}>
          {active.link} <span aria-hidden="true">→</span>
        </a>
      </div>
      <div>
        <Switcher label="Industry example" choices={verticals} value={vertical} select={setVertical} />
        <div aria-live="polite" aria-atomic="true" className={s.example}>
          <p className={s.reveal} key={active.label + vertical}>“{active.examples[vertical]}”</p>
        </div>
        {index === 2 && <p className={s.note}>Active verticals: Food, Healthcare, and Real Estate. Expanding next into Finance and Tech.</p>}
      </div>
    </div>
  );

  return (
    <section className={s.section} aria-labelledby="positioning-heading">
      <div className={s.inner}>
        <div className={s.header}>
          <h2 id="positioning-heading" className={s.title}>
            Your business becomes something <span>people follow.</span>
          </h2>
          <p className={s.intro}>
            Buzzly develops recurring content around your expertise, then produces, publishes,
            and manages it on your business’s own social channels.
          </p>
        </div>

        <div className={s.sequence} ref={rail} role={mobile ? "group" : "tablist"}
          aria-label="From your expertise to your own audience">
          {stages.map((stage, i) => (
            <Fragment key={stage.label}>
              <button type="button" className={s.stage} id={"process-stage-" + i}
                role={mobile ? undefined : "tab"} aria-selected={mobile ? undefined : index === i}
                aria-expanded={mobile ? index === i : undefined}
                aria-controls={mobile && index !== i ? undefined : "process-details"}
                tabIndex={mobile || index === i ? 0 : -1}
                data-filled={i <= index} data-active={i === index}
                onClick={event => {
                  const button = event.currentTarget;
                  setIndex(i);
                  if (mobile && index !== i) requestAnimationFrame(() => {
                    button.scrollIntoView({ block: "nearest" });
                  });
                }}
                onKeyDown={event => {
                  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                  event.preventDefault();
                  const next = (i + (event.key === "ArrowRight" ? 1 : -1) + stages.length) % stages.length;
                  setIndex(next);
                  requestAnimationFrame(() => document.getElementById("process-stage-" + next)?.focus());
                }}>
                <span className={s.connector} aria-hidden="true"><span /></span>
                <span className={s.label}>0{i + 1} {stage.label}</span>
                <span className={s.stageTitle}>{stage.title}</span>
                <span className={s.description}>{stage.copy}</span>
              </button>
              {mobile && index === i && foldout}
            </Fragment>
          ))}
        </div>
        {!mobile && foldout}

        <div className={s.close}>
          <div>
            <Switcher label="Compare reach" choices={["Owned", "Rented"]} value={reach} select={setReach} />
            <div className={s.mask} aria-live="polite">
              <p key={reach} className={s.reveal}>
                {reach === 0 ? <>The work lives on your channels.<br />The audience relationship stays with your business.</>
                  : <>When a post lives on someone else’s page,<br />attention fades the moment the campaign stops.</>}
              </p>
            </div>
          </div>
          <a className={s.contact} href={query + "#contact"} onClick={jump}>
            Talk about your business <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
