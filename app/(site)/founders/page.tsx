import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Arrow } from "@/components/site/Icons";
import { Enquiry, PageHero, SectionHead } from "@/components/site/blocks";
import { engines, founderDeliverables, offers } from "@/lib/media";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/founders" },
  title: "Founder brands: become the trusted face of your industry",
  description: "Buzzly turns founders, doctors, builders and restaurant owners into trusted voices: a clear story, a monthly shoot day, LinkedIn, Instagram and YouTube posted for you, plus podcast and stage bookings.",
};

const who = [
  { title: "Founders", copy: "The person whose story explains why the company exists." },
  { title: "Doctors", copy: "Specialists patients want to understand before they need them." },
  { title: "Builders", copy: "The name buyers want to trust before they commit." },
  { title: "Restaurant owners", copy: "The face behind the kitchen that regulars come back for." },
];

const brings = ["Customers", "Partners", "Hires", "Investors"];

export default function Founders() {
  const program = offers[2];
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Founders", path: "/founders" }])} />
      <PageHero
        eyebrow="Founder branding"
        title={<>People buy from <em>people.</em></>}
        lede="We make you the trusted face of your industry: a clear story, a monthly shoot day, and LinkedIn, Instagram and YouTube posted for you."
        aside={<ul className="bm-list-rows is-light">{founderDeliverables.map(item => <li key={item}>{item}</li>)}</ul>}
      >
        <div className="bm-actions"><a className="bm-btn" href="#enquire">Build my founder brand <Arrow /></a></div>
      </PageHero>

      <section className="bm-section is-plum" aria-labelledby="why-title">
        <div className="bm-wrap bm-split">
          <div>
            <p className="bm-eyebrow">Why it matters</p>
            <h2 className="bm-h2" id="why-title">A known founder brings <em>the company with them.</em></h2>
          </div>
          <div>
            <p className="bm-lede">{engines[2].long}</p>
            <div className="bm-meta bm-gap">{brings.map(item => <span key={item} className="bm-chip is-gold">{item}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="bm-section is-white" aria-labelledby="who-title">
        <div className="bm-wrap">
          <SectionHead id="who-title" eyebrow="Who it is for" title={<>The people <em>your customers</em> want to hear from.</>} />
          <div className="bm-grid is-4 is-keep">
            {who.map(item => (
              <article key={item.title} className="bm-card bm-flat">
                <h3 className="bm-h3">{item.title}</h3>
                <p className="bm-body bm-gap-sm">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bm-section is-cream" aria-labelledby="program-title">
        <div className="bm-wrap bm-split is-top">
          <div>
            <p className="bm-eyebrow">{program.title}</p>
            <h2 className="bm-h2 is-small" id="program-title">Your story, <em>every week.</em></h2>
          </div>
          <article className="bm-card bm-offer">
            <dl>
              <div><dt>What you get</dt><dd>{program.gets}</dd></div>
              <div><dt>How we measure it</dt><dd>{program.measured}</dd></div>
            </dl>
          </article>
        </div>
      </section>

      <Enquiry need="founder" title={<>Become the face <em>of your industry.</em></>} />
    </>
  );
}
