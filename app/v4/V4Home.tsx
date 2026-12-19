"use client";

import { useRef, useState } from "react";
import Link from "@/components/Link";
import { BuzzlyLogo } from "@/components/BuzzlyLogo";
import { ContactForm } from "@/components/ContactForm";
import { ThemeCord } from "@/components/ThemeCord";
import { clientLogos } from "@/lib/clients";
import { LENS_SERVICES } from "@/lib/ecosystem";
import { brands, channels, lanes, questions, steps, ticker, work } from "./content";
import s from "./v4.module.css";

type Shown = { field: string; title: string; copy?: string; poster: string; video?: string; href?: string };

const nav = [["#channels", "Channels"], ["#why", "Why Buzzly"], ["#business", "For businesses"], ["#founder", "Founder"]];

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
        <div className={s.bar}>
          <a className={s.logo} href="#top" aria-label="Buzzly Media, back to top"><BuzzlyLogo variant="horizontal" size="md" /></a>
          <nav className={s.nav} aria-label="Primary">{nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
          <ThemeCord className={s.cord} />
          <a className={`${s.btn} ${s.fill}`} href="#contact">Feature your business</a>
        </div>
      </div>

      <main>
        <section className={s.hero}>
          <div className={s.wall} aria-hidden="true">
            {lanes.map((lane, i) => (
              <div className={s.lane} key={i}>
                {[...lane, ...lane].map((poster, j) => (
                  <img key={j} src={poster.src} alt="" style={{ aspectRatio: poster.ratio }} draggable={false} />
                ))}
              </div>
            ))}
          </div>
          <div className={s.story}>
            <span className={s.pre}>Food · Healthcare · Real estate</span>
            <h1>We build brands through <em>content.</em></h1>
            <p>Ours and everyone else’s</p>
            <div className={s.cta}>
              <a className={`${s.btn} ${s.fill}`} href="#our-work">Explore Our Work</a>
              <a className={`${s.btn} ${s.outline}`} href="#contact">Book a Discovery Call</a>
            </div>
          </div>
        </section>

        <section className={s.network} aria-label="Channels on the Buzzly network">
          <div className={s.wrap}>
            <p>Where stories take shape</p>
            {channels.map(c => <a key={c.slug} href={`#channel-${c.slug}`}><i />{c.name}</a>)}
            {["Finance", "Tech"].map(name => <span key={name}><i />{name} <small>Coming soon</small></span>)}
          </div>
        </section>

        <section className={s.band} id="what-we-do">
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

        <section className={s.channels} id="channels" aria-label="Our verticals">
          {channels.map(c => (
            <article className={s.channel} data-tone={c.tone} id={`channel-${c.slug}`} key={c.slug}>
              <div className={s.info}>
                <span className={s.when}>{c.field}</span>
                <h3>{c.name}</h3>
                <p>{c.line}</p>
                <ul>{c.ideas.map(([format, example]) => <li key={format}><b>{format}</b><span>{example}</span></li>)}</ul>
                <button type="button" className={s.youtube} onClick={() => soon(c.name)}>Watch on YouTube</button>
                <Link href={`/contact?industry=${c.slug}#lead-form`}>Request a call <span aria-hidden="true">→</span></Link>
              </div>
              <button type="button" className={s.cover} aria-label={`Play ${c.name}`} aria-haspopup="dialog"
                onClick={() => open({ field: c.badge, title: c.name, copy: c.caption, poster: c.poster, video: c.video, href: `/${c.slug}` })}>
                <img src={c.poster} alt="" loading="lazy" />
                <small>{c.badge}</small>
                <span className={s.play} />
              </button>
            </article>
          ))}
          <div className={s.next}><h3>Next on the network</h3><span>Finance</span><span>Tech</span><small>Coming soon</small></div>
        </section>

        <section className={s.work} id="our-work">
          <div className={s.workhead}>
            <h2>Work</h2>
            <Link href="/work">View all work <span aria-hidden="true">→</span></Link>
          </div>
          <div className={s.rail} tabIndex={0} role="group" aria-label="Work posters, scroll sideways">
            {work.map(item => (
              <button type="button" key={item.poster} aria-label={`Open ${item.title}`} aria-haspopup="dialog" onClick={() => open(item)}>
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
              {questions.map(([field, question, answer], i) => (
                <details key={field} open={i === 0}>
                  <summary><b>{field}</b><strong>{question}</strong></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={s.band} id="business">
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
              <h2>Let’s build <em>your brand.</em></h2>
              <p className={s.lead}>Tell us about your business. Our team will follow up to discuss your channels and what you’d like to create.</p>
            </div>
            <div className={s.form}>
              <h3>Request a discovery call</h3>
              <ContactForm />
              <p>We use your details to respond to your enquiry. <Link href="/privacy">Privacy policy</Link></p>
            </div>
          </div>
        </section>
      </main>

      <div className={s.footer} role="contentinfo">
        <div className={s.wrap}>
          <a className={s.logo} href="#top" aria-label="Buzzly Media, back to top"><BuzzlyLogo variant="horizontal" size="md" /></a>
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
              <i>{shown.field}</i>
              <h3>{shown.title}</h3>
              {shown.copy && <p>{shown.copy}</p>}
              {shown.href && <Link className={`${s.btn} ${s.outline}`} href={shown.href}>Visit the channel</Link>}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
