import type { ReactNode } from "react";
import Link from "@/components/Link";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Arrow, PlatformIcon } from "@/components/site/Icons";
import { contrast, engines, founderDeliverables, industries, steps, type Industry } from "@/lib/media";
import { contactEmail, responsePromise, whatsappDisplay, whatsappLink } from "@/lib/site";

/** Eyebrow + heading + optional side copy. `title` may contain <em> for the amber italic accent. */
export function SectionHead({ eyebrow, title, copy, stack = false, id }: { eyebrow: string; title: ReactNode; copy?: ReactNode; stack?: boolean; id?: string }) {
  return (
    <div className={`bm-sectionhead${stack || !copy ? " is-stack" : ""}`}>
      <div>
        <p className="bm-eyebrow">{eyebrow}</p>
        <h2 className="bm-h2" id={id}>{title}</h2>
      </div>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, lede, children, aside, crumb, top = false }: { eyebrow: string; title: ReactNode; lede?: ReactNode; children?: ReactNode; aside?: ReactNode; crumb?: { href: string; label: string }; top?: boolean }) {
  return (
    <section className="bm-pagehero">
      <div className="bm-wrap">
        {crumb && <nav className="bm-crumb" aria-label="Breadcrumb"><Link href={crumb.href}>{crumb.label}</Link><span aria-hidden="true">/</span></nav>}
        <div className={aside ? `bm-pagehero-grid${top ? " is-top" : ""}` : undefined}>
          <div className="bm-hero-copy">
            <p className="bm-eyebrow">{eyebrow}</p>
            <h1 className="bm-h1">{title}</h1>
            {lede && <p className="bm-lede">{lede}</p>}
            {children}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

/** Hero visual: three reel cards, one per industry channel. Format examples, not published episodes. */
export function ReelStack() {
  const [food, homes, health] = industries;
  const card = (industry: Industry, index: 1 | 2 | 3, progress: string) => (
    <div className={`bm-reel is-${index}`} style={{ ["--p" as string]: progress }}>
      <div className="bm-reel-cover">
        {index === 3 ? <span className="bm-play" /> : <span className="bm-reel-tag">{industry.name}</span>}
      </div>
      <div className="bm-reel-body"><strong>{industry.reel}</strong><span>{index === 3 ? industry.name : industry.reelKind}</span></div>
    </div>
  );
  return (
    <figure className="bm-stack" aria-label="The kind of short videos Buzzly’s industry channels publish: a restaurant story, a home buyer’s guide and a doctor’s explainer.">
      {card(homes, 1, "62%")}
      {card(food, 2, "35%")}
      {card(health, 3, "48%")}
    </figure>
  );
}

export function Contrast() {
  return (
    <section className="bm-section is-white is-tight" aria-labelledby="contrast-title">
      <div className="bm-wrap bm-contrast">
        <h2 className="bm-h2 is-small" id="contrast-title">
          <span className="bm-line">Not an ad agency.</span>{" "}
          <span className="bm-line">Not a movie house.</span>{" "}
          <em>A business media company.</em>
        </h2>
        <div className="bm-grid is-3 is-keep">
          {contrast.map(item => (
            <div key={item.who} className={`bm-contrast-card${"ours" in item ? " is-ours" : ""}`}>
              <h3>{item.who}</h3>
              <p>{item.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Engines({ tone = "cream" }: { tone?: "cream" | "white" }) {
  return (
    <section className={`bm-section is-${tone}`} aria-labelledby="engines-title">
      <div className="bm-wrap">
        <SectionHead id="engines-title" eyebrow="What we do" title={<>Three engines, <em>one goal:</em> customers who already trust you.</>} />
        <div className="bm-grid is-3">
          {engines.map(engine => (
            <article key={engine.id} className="bm-card bm-engine bm-reveal">
              <span className="bm-num" aria-hidden="true">{engine.number}</span>
              <h3 className="bm-h3">{engine.title}</h3>
              <p>{engine.short}</p>
              {"platforms" in engine && (
                <div className="bm-platforms" aria-label={`On ${engine.platforms.join(", ")}`}>
                  {engine.platforms.map(platform => <PlatformIcon key={platform} name={platform} />)}
                </div>
              )}
              <Link className="bm-link" href={engine.href}>Learn more <Arrow /><span className="bm-sr"> about {engine.title.toLowerCase()}</span></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustryCards({ heading = true }: { heading?: boolean }) {
  return (
    <>
      {heading && <SectionHead eyebrow="Our industry channels" title={<>Media built for <em>your industry.</em></>} copy="Every channel publishes content its audience actually wants. Your business gets featured in front of them." />}
      <div className="bm-grid is-3">
        {industries.map(industry => (
          <Link key={industry.slug} href={`/industries/${industry.slug}`} className={`bm-industry is-${industry.slug} bm-reveal`}>
            <div className="bm-industry-head">
              <h3 className="bm-h3">{industry.name}</h3>
              {industry.status && <span className="bm-chip">{industry.status}</span>}
            </div>
            <p>{industry.publishes}</p>
            <span className="bm-link">{industry.cta} <Arrow /></span>
          </Link>
        ))}
      </div>
    </>
  );
}

export function Steps({ tone = "white" }: { tone?: "white" | "cream" }) {
  return (
    <section className={`bm-section is-${tone}`} id="how-it-works" aria-labelledby="steps-title">
      <div className="bm-wrap">
        <SectionHead id="steps-title" eyebrow="How it works" title={<>From zero to a channel <em>you own.</em></>} />
        <ol className="bm-steps">
          {steps.map(step => (
            <li key={step.title} className="bm-step">
              <h3 className="bm-h3">{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FounderBand({ cta = true }: { cta?: boolean }) {
  return (
    <section className="bm-section is-plum" aria-labelledby="founder-title">
      <div className="bm-wrap bm-split">
        <div>
          <p className="bm-eyebrow">Founder branding</p>
          <h2 className="bm-h2" id="founder-title">People buy from <em>people.</em></h2>
          <p className="bm-lede bm-gap">A known founder brings customers, partners, hires and investors. We help you tell your story, show up every week and grow a following that trusts you.</p>
          {cta && <div className="bm-actions"><Link className="bm-btn is-gold" href="/founders">Build my founder brand <Arrow /></Link></div>}
        </div>
        <ul className="bm-list-rows">
          {founderDeliverables.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </section>
  );
}

/**
 * "Our first story": the owner's own restaurant brand. Stat tiles stay hidden until
 * the owner supplies real numbers (CLAUDE.md: never fabricate numbers); the photo slot
 * shows a neutral panel until a real photo is added.
 */
export function FirstStory({ photo }: { photo?: string }) {
  return (
    <section className="bm-section is-cream" aria-labelledby="story-title">
      <div className="bm-wrap bm-split">
        <div className="bm-photo">
          {photo
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={photo} alt="Inside Buzzly’s first restaurant brand" loading="lazy" />
            : <div className="bm-photo-placeholder" aria-hidden="true"><span>Restaurant photo coming soon</span></div>}
        </div>
        <div>
          <p className="bm-eyebrow">Our first story</p>
          <h2 className="bm-h2 is-small" id="story-title">We built our own restaurant brand <em>first.</em></h2>
          <p className="bm-lede bm-gap">Buzzly started inside a successful restaurant brand. We use the same playbook for every client, and Buzzly Food launches with real stories from that kitchen.</p>
          <div className="bm-actions"><Link className="bm-btn is-white" href="/industries/food">See Buzzly Food <Arrow /></Link></div>
        </div>
      </div>
    </section>
  );
}

/** The enquiry section (mockup "Let’s build your audience."). */
export function Enquiry({ tone = "white", title, copy, industry, need }: { tone?: "white" | "cream"; title?: ReactNode; copy?: ReactNode; industry?: string; need?: string }) {
  const whatsapp = whatsappLink();
  return (
    <section className={`bm-section is-${tone}`} id="enquire" aria-labelledby="enquire-title">
      <div className="bm-wrap bm-enquiry">
        <div>
          <p className="bm-eyebrow">Start here</p>
          <h2 className="bm-h2" id="enquire-title">{title ?? <>Let’s build your <em>audience.</em></>}</h2>
          <p className="bm-lede">{copy ?? `Tell us about your business. We’ll come back with a plan for your channels within ${responsePromise}.`}</p>
          {(contactEmail || whatsapp) && (
            <div className="bm-contactlines">
              {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
              {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {whatsappDisplay}</a>}
            </div>
          )}
        </div>
        <div className="bm-formcard"><EnquiryForm industry={industry} need={need} /></div>
      </div>
    </section>
  );
}

export function CtaBand({ title, copy, href = "/contact", label = "Book a call" }: { title: ReactNode; copy?: string; href?: string; label?: string }) {
  return (
    <section className="bm-section is-cream is-tight">
      <div className="bm-wrap">
        <div className="bm-ctaband">
          <div>
            <h2 className="bm-h2 is-small">{title}</h2>
            {copy && <p className="bm-lede">{copy}</p>}
          </div>
          <Link className="bm-btn is-gold" href={href}>{label} <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}
