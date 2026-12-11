import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Enquiry, IndustryCards, PageHero, SectionHead } from "@/components/site/blocks";
import { engines } from "@/lib/media";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/industries" },
  title: "Industry channels: Buzzly Food, Buzzly Homes and Buzzly Health",
  description: "Buzzly’s own media channels for food, real estate and healthcare. Get your business featured, launch on a channel or sponsor a series in front of an audience that already cares about your industry.",
};

const ways = [
  { title: "Get featured", copy: "Your restaurant, project or clinic appears in content the channel’s audience already watches." },
  { title: "Launch on it", copy: "Open, launch or announce something new in front of people who follow your industry." },
  { title: "Sponsor a series", copy: "Put your name on a run of episodes, so your audience meets you again and again." },
];

export default function Industries() {
  const owned = engines[0];
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Industries", path: "/industries" }])} />
      <PageHero eyebrow="Our industry channels" title={<>Media built for <em>your industry.</em></>} lede={owned.long} />
      <section className="bm-section is-cream is-flush-top" aria-label="The channels">
        <div className="bm-wrap"><IndustryCards heading={false} /></div>
      </section>
      <section className="bm-section is-white" aria-labelledby="ways-title">
        <div className="bm-wrap">
          <SectionHead id="ways-title" eyebrow="Industry distribution" title={<>Three ways to reach <em>an audience that cares.</em></>} copy="We report on reach and views delivered, and on the enquiries they bring." />
          <div className="bm-grid is-3">
            {ways.map((way, index) => (
              <article key={way.title} className="bm-card bm-engine bm-flat">
                <span className="bm-num" aria-hidden="true">0{index + 1}</span>
                <h3 className="bm-h3">{way.title}</h3>
                <p>{way.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bm-section is-plum is-tight" aria-labelledby="order-title">
        <div className="bm-wrap bm-split">
          <h2 className="bm-h2 is-small" id="order-title">One industry at a time, <em>done properly.</em></h2>
          <p className="bm-lede">Buzzly Food launches first, with real stories from our own restaurant brand. Buzzly Homes and Buzzly Health follow. Tell us your industry now and we’ll keep you posted on when its channel opens.</p>
        </div>
      </section>
      <Enquiry need="distribution" title={<>Put your business <em>in front of them.</em></>} />
    </>
  );
}
