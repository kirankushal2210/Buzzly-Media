"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Link from "@/components/Link";
import { ContactForm } from "@/components/ContactForm";
import { clientLogos } from "@/lib/clients";
import { SiteFooter, TopBar } from "./Chrome";
import { aboutUs, answers, channels, founderBrands, lanes, numbers, ways, work } from "./content";
import s from "./v4.module.css";

function scrollToSection(id: string) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

type Shown = { field?: string; title: string; copy?: string; poster: string; video?: string; href: string; link: string };

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none" />
    </svg>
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
      <TopBar home />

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
            <span className={s.pre}>Food · Health · Real estate · Money · Tech</span>
            <h1>Telugu’s industry media <em>network.</em></h1>
            <p lang="te">ఆరోగ్యం, ఇల్లు, ఆహారం, డబ్బు. ప్రతి పరిశ్రమకు ఒక నమ్మకమైన తెలుగు ఛానల్.</p>
            <div className={s.cta}>
              <Link className={`${s.btn} ${s.fill}`} href="/work" onClick={scrollToSection("verticals")}>Watch the shows</Link>
              <Link className={`${s.btn} ${s.outline}`} href="/contact" onClick={scrollToSection("contact")}>Feature your business</Link>
            </div>
          </div>
        </section>

        <section className={s.network} aria-label="Channels on the Buzzly network">
          <div className={s.wrap}>
            <p>The network</p>
            {channels.map(c => <Link key={c.slug} href={`/${c.slug}`} onClick={scrollToSection(`channel-${c.slug}`)}><i style={{ "--c": c.mark } as CSSProperties} />{c.short}</Link>)}
            {[["Buzzly Money", "#ffd27a"], ["Buzzly Tech", "#e8452c"]].map(([name, color]) => (
              <span key={name}><i style={{ "--c": color } as CSSProperties} />{name} <small>soon</small></span>
            ))}
          </div>
        </section>

        <section className={`${s.band} ${s.aboutSection}`} id="about" aria-labelledby="about-heading">
          <div className={s.wrap}>
            <div className={s.aboutGrid}>
              <div className={s.aboutCopy}>
                <h2 id="about-heading">About <em>us.</em></h2>
                {aboutUs.paragraphs.map(text => <p key={text}>{text}</p>)}
                <div className={s.aboutActions}>
                  <Link className={`${s.btn} ${s.fill}`} href="/contact" onClick={scrollToSection("contact")}>Feature your business</Link>
                </div>
              </div>
              <div className={s.aboutCards}>
                {aboutUs.pillars.map(([title, copy]) => (
                  <div key={title}>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`${s.band} ${s.statement}`} id="what-we-do">
          <div className={s.wrap}>
            <h2>Every industry. <em>One trusted Telugu channel.</em></h2>
            <ul className={s.nums}>{numbers.map(([number, label]) => <li key={label}><b>{number}</b><span>{label}</span></li>)}</ul>
          </div>
        </section>

        <section className={s.channels} id="verticals" aria-label="Our verticals">
          {channels.map(c => (
            <article className={s.channel} style={{ "--c": c.color, "--v": c.panel } as CSSProperties} id={`channel-${c.slug}`} key={c.slug}>
              <div className={s.info}>
                <span className={s.when}>{c.when}</span>
                <h3>{c.name}</h3>
                <p>{c.line}</p>
                <ul>{c.shows.map(([show, about]) => <li key={show}><b>{show}</b><span>{about}</span></li>)}</ul>
                <button type="button" className={s.youtube} onClick={() => soon(c.name)}>Watch on YouTube</button>
                <Link href={`/contact?industry=${c.slug}`}>{c.action} →</Link>
              </div>
              <button type="button" className={s.cover} aria-label={`Play ${c.name}`} aria-haspopup="dialog"
                onClick={() => open({ field: c.badge, title: c.name, copy: c.caption, poster: c.poster, video: c.video, href: `/${c.slug}`, link: "Visit the channel" })}>
                <img src={c.poster} alt="" loading="lazy" />
                <small>{c.badge}</small>
                <span className={s.play} />
              </button>
            </article>
          ))}
          <div className={s.next}><h3>Next on the network</h3><span>Buzzly Money: savings, loans and taxes, explained by CAs</span><span>Buzzly Tech: gadgets, apps and careers</span></div>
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
              <h2>Real experts. Real answers. In Telugu.</h2>
              <p>Doctors, builders, chefs and CAs explain what matters before you decide: which hospital, which flat, where to put your money.</p>
            </div>
            <div className={s.answers}>{answers.map(([field, answer]) => <div key={field}><b>{field}</b><strong>{answer}</strong></div>)}</div>
          </div>
        </section>

        <section className={`${s.band} ${s.business}`} id="business">
          <div className={s.wrap}>
            <h2>Reach people <em>at the moment they decide.</em></h2>
            <p className={s.lead}>Someone watching a site visit is about to buy a flat. Someone watching a doctor explain knee pain is about to choose a hospital. Hospitals, builders and brands reach them right at that moment.</p>
            <div className={s.ways}>{ways.map(([title, copy]) => <div key={title}><h3>{title}</h3><p>{copy}</p></div>)}</div>
          </div>
        </section>

        <section className={`${s.band} ${s.founder}`} id="founder">
          <div className={s.wrap}>
            <div className={s.photo}>
              <img src="/media/founder/WhatsApp%20Image%202026-12-15%20at%204.35.14%20PM.jpeg" alt="Aravind, founder of Buzzly Media, speaking into a microphone" loading="lazy" />
            </div>
            <div className={s.founderCopy}>
              <blockquote>“I grew my restaurant brands through content. Now every Telugu expert gets that same reach.”</blockquote>
              <p>Buzzly started inside real restaurant brands — Telugu Aromas, Pakka Telangana, and Telangana Dhaba. Food Stories by Aravind is the network’s first program, and the proof that the playbook works.</p>
              <cite>Aravind, Founder, Buzzly Media</cite>
              <div className={s.founderBrands}>
                {founderBrands.map(({ name, followers, handle, avatar }) => (
                  <a key={handle} className={s.brandCard} href={`https://www.instagram.com/${handle}/`}
                    target="_blank" rel="noopener noreferrer">
                    <span className={s.brandAvatar} data-brand={handle} aria-hidden="true">
                      <img src={avatar} alt="" loading="lazy" />
                    </span>
                    <span className={s.brandProfile}>
                      <strong className={s.brandHandle}>@{handle}<span aria-hidden="true">↗</span></strong>
                      <span className={s.brandName}>{name}</span>
                      <span className={s.brandFollowers}><b>{followers}</b> followers</span>
                      <span className={s.brandIg}><InstagramIcon /> Instagram</span>
                    </span>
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
              <h2>Put your business in front of people about to decide.</h2>
              <p className={s.lead}>Hospitals, clinics, builders, restaurants and brands: tell us about your business, and we’ll come back with a plan within two working days.</p>
              <p className={s.office}><span>Office</span>Hyderabad</p>
            </div>
            <div className={s.form}>
              <ContactForm />
              <p>We use your details to respond to your enquiry. <Link href="/privacy">Privacy policy</Link></p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter home />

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
