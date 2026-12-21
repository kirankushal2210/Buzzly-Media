"use client";

import { useState } from "react";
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

const stories = [
  { question: "Why does your biryani taste different?", series: "Inside the kitchen", subject: "The signature recipe", handle: "@yourrestaurant", words: ["Ingredients", "Craft", "Service"], destination: "A place in their weekend plans." },
  { question: "What should I ask before my first consultation?", series: "Ask your specialist", subject: "Your first visit, explained", handle: "@yourclinic", words: ["Questions", "Clarity", "Care"], destination: "A familiar voice before the first visit." },
  { question: "What should I look for on a site visit?", series: "Beyond the brochure", subject: "Walk the project", handle: "@yourpropertybrand", words: ["Location", "Materials", "Progress"], destination: "A project buyers can get to know." },
];

export function Positioning() {
  const [vertical, setVertical] = useState(0);
  const [index, setIndex] = useState(0);
  const [owned, setOwned] = useState(true);
  const story = stories[vertical];
  return (
    <section className={s.section} aria-labelledby="positioning-heading">
      <div className={s.inner}>
        <div className={s.header}>
          <h2 id="positioning-heading" className={s.title}>Your business becomes something <span>people follow.</span></h2>
          <p className={s.intro}>Buzzly develops recurring content around your expertise, then produces, publishes, and manages it on your business’s own social channels.</p>
        </div>
        <div className={s.toolbar}>
          <span>Follow an idea from question to channel.</span>
          <div className={s.switcher} role="group" aria-label="Choose an industry">
            {verticals.map((label, i) => <button type="button" key={label} aria-pressed={vertical === i} onClick={() => setVertical(i)}>{label}</button>)}
          </div>
        </div>
        <div className={s.story} key={vertical}>
          <div className={s.visual} data-active={index === 0}>
            <div className={s.question}>
              <span className={s.quoteMark} aria-hidden="true">“</span>
              <p>{story.question}</p>
              <span className={s.annotation}>A real buyer question</span>
            </div>
            <div className={s.notes} aria-hidden="true">{story.words.map(word => <span key={word}>{word}</span>)}</div>
            <span className={s.transfer} aria-hidden="true">→</span>
          </div>
          <div className={s.visual} data-active={index === 1}>
            <div className={s.publication}>
              <div className={s.edition}><span>A recurring series</span><span>Buzzly</span></div>
              <p>{story.series}</p>
              <div className={s.frame} aria-hidden="true"><span /><span /><span /></div>
              <span className={s.episode}>{story.subject}</span>
              <div className={s.formatLine}><span>Shows</span><span>Reels</span><span>Conversations</span></div>
            </div>
            <span className={s.transfer} aria-hidden="true">→</span>
          </div>
          <div className={s.visual} data-active={index === 2}>
            <div className={s.channel}>
              <span className={s.channelLabel}>Published on your own handle</span>
              <strong>{story.handle}</strong>
              <div className={s.library} aria-hidden="true">
                {["Your craft", "Your people", "Your story", "Your answers", "Your standards", "Your world"].map((text, i) => <span key={text} style={{ "--i": i } as React.CSSProperties}>{text}</span>)}
              </div>
              <p>{story.destination}</p>
            </div>
          </div>
        </div>
        <div className={s.stageTabs} role="tablist" aria-label="Explore the process">
          {stages.map((stage, i) => <button type="button" key={stage.label} role="tab" aria-selected={index === i}
            id={"positioning-tab-" + i} aria-controls="positioning-detail" tabIndex={index === i ? 0 : -1}
            onClick={() => setIndex(i)} onKeyDown={event => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (i + (event.key === "ArrowRight" ? 1 : 2)) % 3;
              setIndex(next);
              document.getElementById("positioning-tab-" + next)?.focus();
            }}>
            <span className={s.stepNumber}>0{i + 1}</span><span><span className={s.stageName}>{stage.label}</span><strong>{stage.title}</strong></span>
          </button>)}
        </div>
        <div id="positioning-detail" role="tabpanel" aria-labelledby={"positioning-tab-" + index} className={s.detail}>
          <div key={index} className={s.detailCopy}><h3>{stages[index].heading}</h3><p>{stages[index].body}</p></div>
          <a className={s.link} href={index === 2 ? "?vertical=" + encodeURIComponent(verticals[vertical]) + "&source=process_path#contact" : "#what-we-do"}>
            {stages[index].link} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className={s.footer}>
          <div className={s.ownership}>
            <div className={s.switcher} role="group" aria-label="Compare channel ownership">
              <button type="button" aria-pressed={owned} onClick={() => setOwned(true)}>Owned</button>
              <button type="button" aria-pressed={!owned} onClick={() => setOwned(false)}>Rented</button>
            </div>
            <p aria-live="polite">{owned ? "Your channel. Your content library. Your audience relationship." : "On someone else’s page, access to the audience depends on that publisher."}</p>
          </div>
          <a className={s.link} href={"?vertical=" + encodeURIComponent(verticals[vertical]) + "#contact"}>Talk about your business <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
