"use client";

import { useRef, useState, type CSSProperties } from "react";
import Link from "@/components/Link";
import { ContactForm } from "@/components/ContactForm";
import { clientLogos } from "@/lib/clients";
import { LENS_SERVICES } from "@/lib/ecosystem";
import { brands, channels, lanes, questions, steps, ticker, work } from "./content";
import s from "./v4.module.css";

type Shown = { field?: string; title: string; copy?: string; poster: string; video?: string; href: string; link: string };

const nav = [["#verticals", "Channels"], ["#why", "Why Buzzly"], ["#business", "For businesses"], ["#founder", "Founder"]];

/** The reference page's logo lockup: gold hexagon mark, "buzzly" in white, "media" in gold. */
function Logo() {
  return (
    <a className={s.logo} href="#top" aria-label="Buzzly Media, back to top">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <defs><linearGradient id="v4-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#e09a1f" /></linearGradient></defs>
        <path d="M20 2.5l15.2 8.75v17.5L20 37.5 4.8 28.75v-17.5z" fill="url(#v4-gold)" />
        <rect x="12" y="10" width="4.6" height="20" rx="2.3" fill="#1b0829" />
        <circle cx="22.3" cy="23.2" r="6.8" fill="#1b0829" />
        <path d="M20.6 20.1l5 3.1-5 3.1z" fill="#f2b23a" />
      </svg>
      <span><b>buzzly</b><small>media</small></span>
    </a>
  );
}

/* eslint-disable @next/next/no-img-element -- supplied local artwork, sized in CSS */
export function V4Home() {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef(0);
  const [shown, show] = useState<Shown | null>(null);
  const [toast, setToast] = useState({ text: "", on: false });

  function open(item: Shown) {
    show(item);
    dialog.current?.showModal();
  }
  /** The channels have no YouTube links yet, so say when they arrive instead of going nowhere. */
  function soon(name: string) {
    setToast({ text: `${name} on YouTube opens at launch.`, on: true });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(last => ({ ...last, on: false })), 2600);
  }

  return (
    <div className={s.page} id="top">
      <div className={s.tick} aria-hidden="true">
        <div>{[...ticker, ...ticker, ...ticker, ...ticker].map((item, i) => <span key={i}>{item}</span>)}</div>
      </div>

      <div className={s.header} role="banner">
        <div className={s.wrap}>
          <Logo />
          <nav aria-label="Primary">
            {nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <a className={`${s.btn} ${s.fill}`} href="#contact">Feature your business</a>
          </nav>
        </div>
      </div>

      <main>
        <section className={s.hero}>
          {/* Mouse extra: the same kind of posters are in the Work row for keyboard and screen readers. */}
          <div className={s.wall} aria-hidden="true">
            {lanes.map((lane, i) => (
              <div className={s.lane} key={i}>
                {[...lane, ...lane].map((poster, j) => (
                  <button type="button" key={j} tabIndex={-1} onClick={() => open({ title: "Work", poster: poster.src, href: "/work", link: "View all work" })}>
                    <img src={poster.src} alt="" draggable={false} />
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className={s.story}>
            <span className={s.pre}>Food · Healthcare · Real estate</span>
            <h1>Telugu’s industry media <em>network.</em></h1>
            <p lang="te">ఆరోగ్యం, ఇల్లు, ఆహారం, డబ్బు. ప్రతి పరిశ్రమకు ఒక నమ్మకమైన తెలుగు ఛానల్.</p>
            <div className={s.cta}>
              <a className={`${s.btn} ${s.fill}`} href="#our-work">Explore Our Work</a>
              <a className={`${s.btn} ${s.outline}`} href="#contact">Book a Discovery Call</a>
            </div>
          </div>
        </section>

        <section className={s.network} aria-label="Channels on the Buzzly network">
          <div className={s.wrap}>
            <p>Where stories take shape</p>
            {channels.map(c => <a key={c.slug} href={`#channel-${c.slug}`}><i style={{ "--c": c.mark } as CSSProperties} />{c.name}</a>)}
            {[["Finance", "#ffd27a"], ["Tech", "#e8452c"]].map(([name, color]) => (
              <span key={name}><i style={{ "--c": color } as CSSProperties} />{name} <small>soon</small></span>
            ))}
          </div>
        </section>

        <section className={`${s.band} ${s.statement}`} id="what-we-do">
          <div className={s.wrap}>
            <h2>Content <em>ecosystem.</em></h2>
            <ol className={s.nums}>
              {LENS_SERVICES.map(service => (
                <li key={service.id}>
                  <b aria-hidden="true">{Number(service.id)}</b>
                  <strong>{service.shortLabel.replace("\n", " ")}</strong>
                  <span>{service.description}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={s.channels} id="verticals" aria-label="Our verticals">
          {channels.map(c => (
            <article className={s.channel} style={{ "--c": c.color, "--v": c.panel } as CSSProperties} id={`channel-${c.slug}`} key={c.slug}>
              <div className={s.info}>
                <span className={s.when}>{c.field}</span>
                <h3>{c.name}</h3>
                <p>{c.line}</p>
                <ul>{c.ideas.map(([format, example]) => <li key={format}><b>{format}</b><span>{example}</span></li>)}</ul>
                <button type="button" className={s.youtube} onClick={() => soon(c.name)}>Watch on YouTube</button>
                <Link href={`/contact?industry=${c.slug}#lead-form`}>Request a call →</Link>
              </div>
              <button type="button" className={s.cover} aria-label={`Play ${c.name}`} aria-haspopup="dialog"
                onClick={() => open({ field: c.badge, title: c.name, copy: c.caption, poster: c.poster, video: c.video, href: `/${c.slug}`, link: "Visit the channel" })}>
                <img src={c.poster} alt="" loading="lazy" />
                <small>{c.badge}</small>
                <span className={s.play} />
              </button>
            </article>
          ))}
          <div className={s.next}><h3>Next on the network</h3><span>Finance: coming soon</span><span>Tech: coming soon</span></div>
        </section>

        <section className={s.work} id="our-work">
          <div className={s.workhead}>
            <h2>Work</h2>
            <Link href="/work">View all work →</Link>
          </div>
          <div className={s.rail} tabIndex={0} role="group" aria-label="Work posters, scroll sideways">
            {work.map(item => (
              <button type="button" key={item.poster} aria-label={`Open ${item.title}`} aria-haspopup="dialog" onClick={() => open({ ...item, href: "/work", link: "View all work" })}>
                <img src={item.poster} alt="" loading="lazy" />
                <i>{item.field}</i>
                <b>{item.title}</b>
              </button>
            ))}
          </div>
        </section>

        <section className={`${s.band} ${s.why}`} id="why">
          <div className={s.wrap}>
            <div className={s.reason}>
              <h2>Why Buzzly?</h2>
              <p>People have questions long before they call you. We turn those questions into shows you host on your own channels.</p>
              <p>We film, edit and publish each episode. When viewers come back for the next one, they come back to you.</p>
              <Link href="/about">More about Buzzly</Link>
            </div>
            <div className={s.answers}>
              {questions.map(([field, question, answer]) => (
                <details key={field}>
                  <summary><b>{field}</b><strong>{question}</strong></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.band} ${s.business}`} id="business">
          <div className={s.wrap}>
            <h2>Your business becomes something <em>people follow.</em></h2>
            <p className={s.lead}>Buzzly develops recurring content around your expertise, then produces, publishes, and manages it on your business’s own social channels.</p>
            <div className={s.ways}>
              {steps.map(step => (
                <div key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                  <ul>{step.items.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.band} ${s.founder}`} id="founder">
          <div className={s.wrap}>
            <div className={s.photo}>
              <img src="/media/founder/WhatsApp%20Image%202026-12-15%20at%204.35.14%20PM.jpeg" alt="Aravind, founder of Buzzly Media, speaking into a microphone" loading="lazy" />
            </div>
            <div>
              <blockquote>“I grew my own restaurant brands through content. Now we build that same reach for business owners.”</blockquote>
              <p>Buzzly started inside real businesses, not an agency deck. Before building Buzzly Media, Aravind built and scaled Telugu Aromas, Pakka Telangana, and Telangana Dhaba organically through consistent, story-led content.</p>
              <cite>Aravind, Founder, Buzzly Media</cite>
              <div className={s.handles}>
                {brands.map(b => (
                  <a key={b.handle} href={`https://www.instagram.com/${b.handle}/`} target="_blank" rel="noopener noreferrer">
                    <b>{b.followers}</b><span>followers on Instagram</span><strong>{b.name}</strong>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`${s.band} ${s.clients}`}>
          <div className={s.wrap}>
            <h2>Brands that <em>we work with.</em></h2>
            <div className={s.logos}>{clientLogos.map(c => <div key={c.logo} style={{ background: c.background }}><img src={c.logo} alt={c.name} loading="lazy" /></div>)}</div>
          </div>
        </section>

        <section className={`${s.band} ${s.contact}`} id="contact">
          <div className={s.wrap}>
            <div>
              <h2>Let’s build your brand.</h2>
              <p className={s.lead}>Tell us about your business. Our team will follow up to discuss your channels and what you’d like to create.</p>
            </div>
            <div className={s.form}>
              <ContactForm />
              <p>We use your details to respond to your enquiry. <Link href="/privacy">Privacy policy</Link></p>
            </div>
          </div>
        </section>
      </main>

      <div className={s.footer} role="contentinfo">
        <div className={s.wrap}>
          <Logo />
          <span>A digital-first media company in Hyderabad.</span>
          <nav aria-label="Footer">
            <Link href="/about">About</Link><Link href="/insights">Insights</Link><Link href="/careers">Careers</Link>
            <Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link>
          </nav>
        </div>
      </div>

      <div className={s.toast} role="status" data-on={toast.on}>{toast.text}</div>

      <dialog ref={dialog} className={s.dialog} aria-label={shown?.title} onClose={() => show(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        {shown && (
          <div>
            <button type="button" className={s.close} aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
            <div className={s.screen}>
              {shown.video
                ? <video src={shown.video} poster={shown.poster} controls autoPlay playsInline aria-label={shown.title} />
                : <img src={shown.poster} alt={shown.title} />}
            </div>
            <div className={s.about}>
              {shown.field && <i>{shown.field}</i>}
              <h3>{shown.title}</h3>
              {shown.copy && <p>{shown.copy}</p>}
              <Link className={`${s.btn} ${shown.video ? s.outline : s.fill}`} href={shown.href}>{shown.link}</Link>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
