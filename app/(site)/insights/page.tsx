import type { Metadata } from "next";
import Link from "@/components/Link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/site/blocks";
import { formatPlaybookDate, playbooks } from "@/data/insights";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/insights" },
  title: "Insights: content and distribution playbooks",
  description: "Playbooks from Buzzly on scripting, distribution and turning business content into enquiries.",
};

export default function Insights() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Insights", path: "/insights" }])} />
      <PageHero eyebrow="Insights" title={<>How we build <em>distribution.</em></>} lede="How we script, distribute and convert content, written down so you can use it." />
      <section className="bm-section is-cream is-flush-top" aria-label="Playbooks">
        <div className="bm-wrap bm-posts">
          {playbooks.map(playbook => (
            <Link key={playbook.slug} href={`/insights/${playbook.slug}`} className="bm-card bm-post">
              <span className="bm-chip is-soft">{playbook.category}</span>
              <h2 className="bm-h3">{playbook.title}</h2>
              <p>{playbook.subtitle}</p>
              <p className="bm-small">{playbook.readTime} · <time dateTime={playbook.publishedAt}>{formatPlaybookDate(playbook.publishedAt)}</time></p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
