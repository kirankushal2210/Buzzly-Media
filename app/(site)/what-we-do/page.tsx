import type { Metadata } from "next";
import Link from "@/components/Link";
import { JsonLd } from "@/components/JsonLd";
import { Arrow } from "@/components/site/Icons";
import { Enquiry, PageHero, SectionHead, Steps } from "@/components/site/blocks";
import { comparison, engines, offers, oneLiner } from "@/lib/media";
import { breadcrumbs, serviceCatalog } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/what-we-do" },
  title: "What we do: content ecosystems, industry channels and founder brands",
  description: "Buzzly Media builds a company’s whole media house: podcasts, expert interviews, story series, explainers and live programs on your channels, plus features on Buzzly’s own industry channels and founder personal branding.",
};

export default function WhatWeDo() {
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "What we do", path: "/what-we-do" }]), serviceCatalog(offers.map(offer => ({ title: offer.title, copy: offer.gets })))]} />
      <PageHero
        eyebrow="What we do"
        title={<>Not posts. <em>Programs.</em></>}
        lede={<>{oneLiner} Buzzly plans and runs a company’s whole content ecosystem: podcasts, expert interviews, story series, explainers and live programs, on your own channels and on Buzzly’s industry channels.</>}
      >
        <div className="bm-actions">
          <Link className="bm-btn" href="/contact?need=ecosystem">Build my channels <Arrow /></Link>
          <a className="bm-btn is-white" href="#offers">See the offers</a>
        </div>
      </PageHero>

      <section className="bm-section is-white" aria-labelledby="gap-title">
        <div className="bm-wrap">
          <div className="bm-split is-top bm-mb-lg">
            <div>
              <p className="bm-eyebrow">The gap</p>
              <h2 className="bm-h2" id="gap-title">Agencies rent attention. <em>We build it.</em></h2>
            </div>
            <div className="bm-body bm-stackcol is-lg">
              <p>Businesses need a steady stream of content and an audience that trusts them. Marketing agencies sell campaigns and ad spend: when the budget stops, the attention stops. Entertainment media knows reach, but not how a hospital, a builder or a restaurant actually wins customers.</p>
              <p>In between sits business content: useful, trustworthy content from real businesses and their founders, published on channels they own, that turns attention into enquiries. That is the space Buzzly takes.</p>
            </div>
          </div>
          <table className="bm-compare">
            <caption className="bm-sr">How Buzzly Media compares with marketing agencies and entertainment media</caption>
            <thead>
              <tr><td /><th scope="col">{comparison.columns[0]}</th><th scope="col">{comparison.columns[1]}</th><th scope="col" className="is-ours">{comparison.columns[2]}</th></tr>
            </thead>
            <tbody>
              {comparison.rows.map(row => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => <td key={index} data-col={comparison.columns[index]} className={index === 2 ? "is-ours" : undefined}>{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bm-section is-cream" aria-labelledby="engines-title">
        <div className="bm-wrap">
          <SectionHead id="engines-title" eyebrow="Three engines" title={<>Three connected businesses, <em>one goal.</em></>} copy="The first gives Buzzly its own audience. The other two turn that know-how into services for you." />
          {engines.map(engine => (
            <article key={engine.id} id={engine.id === "media-ecosystems" ? "ecosystems" : engine.id} className="bm-engine-row">
              <span className="bm-num" aria-hidden="true">{engine.number}</span>
              <h3 className="bm-h2 is-small">{engine.title}</h3>
              <div className="bm-stackcol">
                <p className="bm-body">{engine.long}</p>
                <Link className="bm-link" href={engine.id === "media-ecosystems" ? "/industries/health#ecosystem" : engine.href}>
                  {engine.id === "industry-channels" ? "Meet the channels" : engine.id === "media-ecosystems" ? "See a hospital’s ecosystem" : "Founder branding"} <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bm-section is-plum" aria-labelledby="loop-title">
        <div className="bm-wrap">
          <SectionHead id="loop-title" eyebrow="How the engines feed each other" title={<>The advantage <em>no agency has.</em></>} copy="Buzzly owns audiences inside specific industries. Your work and our channels grow each other." />
          <ol className="bm-loop">
            <li>We build your programs and channels. Every shoot day creates stories worth telling.</li>
            <li>The best of those stories also run on Buzzly’s industry channels, in front of an audience that cares about your field.</li>
            <li>A bigger industry audience means more reach for every business featured on it, and wins the next client.</li>
          </ol>
        </div>
      </section>

      <section className="bm-section is-white" id="offers" aria-labelledby="offers-title">
        <div className="bm-wrap">
          <SectionHead id="offers-title" eyebrow="Four ways to start" title={<>Each one sells an outcome <em>you keep.</em></>} copy="Not a number of posts. We report on distribution: how much audience you own now compared with when you started." />
          <div className="bm-grid is-2">
            {offers.map(offer => (
              <article key={offer.title} className="bm-card bm-offer bm-flat">
                <div className="bm-offer-head">
                  <h3 className="bm-h3">{offer.title}</h3>
                  <span className="bm-chip is-soft">{offer.term}</span>
                </div>
                <dl>
                  <div><dt>Who it is for</dt><dd>{offer.who}</dd></div>
                  <div><dt>What you get</dt><dd>{offer.gets}</dd></div>
                  <div><dt>How we measure it</dt><dd>{offer.measured}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <p className="bm-small bm-gap-sm">Every engagement is scoped and priced with you on a call.</p>
        </div>
      </section>

      <Steps tone="cream" />
      <Enquiry need="ecosystem" />
    </>
  );
}
