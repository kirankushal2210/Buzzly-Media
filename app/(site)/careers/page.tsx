import type { Metadata } from "next";
import Link from "@/components/Link";
import { JsonLd } from "@/components/JsonLd";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { ApplyButton } from "@/components/careers/ApplyButton";
import { PageHero, SectionHead } from "@/components/site/blocks";
import { careerAreas, hiringSteps, openRoles, whyBuzzly } from "@/lib/careers";
import { breadcrumbs, jobPosting } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/careers" },
  title: "Careers",
  description: "Work at Buzzly Media in film and content, social and community, strategy, distribution or technology, on our own industry channels and the media ecosystems we build for clients.",
};

export default function Careers() {
  const hasRoles = openRoles.length > 0;
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Careers", path: "/careers" }]), ...openRoles.map(jobPosting)]} />
      <PageHero eyebrow="Careers" title={<>Build media houses <em>with us.</em></>} lede="We build our own industry channels and run whole media ecosystems for businesses. If you make content, run channels, shape strategy or build the technology behind it, we would like to hear from you.">
        <div className="bm-actions">
          <a className="bm-btn" href="#apply">Apply now</a>
          <a className="bm-btn is-white" href="#open-roles">{hasRoles ? "See open roles" : "Where you could fit"}</a>
        </div>
      </PageHero>

      <section className="bm-section is-white" aria-labelledby="why-title">
        <div className="bm-wrap">
          <SectionHead id="why-title" eyebrow="Why Buzzly" title={<>People who would rather build a brand <em>than talk about one.</em></>} />
          <div className="bm-grid is-3">
            {whyBuzzly.map(item => (
              <article key={item.title} className="bm-card bm-flat">
                <h3 className="bm-h3">{item.title}</h3>
                <p className="bm-body bm-gap-sm">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bm-section is-cream" id="open-roles" aria-labelledby="roles-title">
        <div className="bm-wrap">
          <SectionHead id="roles-title" eyebrow={hasRoles ? "Open roles" : "Where you could fit"} title={hasRoles ? <>{openRoles.length} open {openRoles.length === 1 ? "role" : "roles"}.</> : <>Nothing open right now. <em>We still read every application.</em></>} />
          {hasRoles && (
            <div className="bm-roles">
              {openRoles.map(role => (
                <article className="bm-card bm-role" key={role.slug} id={`role-${role.slug}`}>
                  <div>
                    <h3 className="bm-h3">{role.title}</h3>
                    <div className="bm-meta">{[role.team, role.location, role.type].map(item => <span key={item} className="bm-chip is-soft">{item}</span>)}</div>
                  </div>
                  <div>
                    <p className="bm-body">{role.summary}</p>
                    <h4>What you will do</h4>
                    <ul>{role.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
                    <h4>What we are looking for</h4>
                    <ul>{role.lookingFor.map(item => <li key={item}>{item}</li>)}</ul>
                    <div className="bm-actions"><ApplyButton role={role.title}>Apply for this role</ApplyButton></div>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className={`bm-grid is-3${hasRoles ? " bm-gap" : ""}`}>
            {careerAreas.map(area => (
              <article key={area.number} className="bm-card bm-engine">
                <span className="bm-num" aria-hidden="true">{area.number}</span>
                <h3 className="bm-h3">{area.title}</h3>
                <p>{area.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bm-section is-white" aria-labelledby="hiring-title">
        <div className="bm-wrap">
          <SectionHead id="hiring-title" eyebrow="How hiring works" title={<>Short, human, <em>and honest.</em></>} />
          <ol className="bm-steps">
            {hiringSteps.map(step => <li key={step.title} className="bm-step"><h3 className="bm-h3">{step.title}</h3><p>{step.copy}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="bm-section is-cream" id="apply" aria-labelledby="apply-title">
        <div className="bm-wrap bm-enquiry">
          <div>
            <p className="bm-eyebrow">Apply</p>
            <h2 className="bm-h2" id="apply-title">Make things <em>people want to watch.</em></h2>
            <p className="bm-lede bm-gap">Pick a role, or send an open application. Tell us what you make and link to work you are proud of.</p>
            <p className="bm-small bm-gap">We use these details only to consider your application. See our <Link href="/privacy">Privacy Policy</Link>.</p>
          </div>
          <div className="bm-formcard"><ApplicationForm roles={openRoles.map(role => role.title)} areas={careerAreas.map(area => area.title)} /></div>
        </div>
      </section>
    </>
  );
}
