import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/Link";
import { JsonLd } from "@/components/JsonLd";
import { Arrow } from "@/components/site/Icons";
import { Enquiry, PageHero, SectionHead } from "@/components/site/blocks";
import { industries, industryBySlug, type IndustrySlug } from "@/lib/media";
import { breadcrumbs } from "@/lib/structured-data";

export const dynamicParams = false;
export function generateStaticParams() {
  return industries.map(industry => ({ slug: industry.slug }));
}

type Props = { params: Promise<{ slug: string }> };

/** Enquiry-form industry value for each channel. */
const formIndustry: Record<IndustrySlug, string> = { food: "food", homes: "real-estate", health: "healthcare" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = industryBySlug((await params).slug);
  if (!industry) return {};
  return {
    alternates: { canonical: `/industries/${industry.slug}` },
    title: `${industry.name}: content for ${industry.field.toLowerCase()} businesses`,
    description: `${industry.name} is Buzzly’s ${industry.field.toLowerCase()} channel: ${industry.publishes.charAt(0).toLowerCase()}${industry.publishes.slice(1)} ${industry.message}`,
  };
}

export default async function IndustryPage({ params }: Props) {
  const industry = industryBySlug((await params).slug);
  if (!industry) notFound();
  const others = industries.filter(other => other.slug !== industry.slug);
  const [first, ...rest] = industry.name.split(" ");
  const hasReach = industry.example.programs.some(program => program.reaches);
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Industries", path: "/industries" }, { name: industry.name, path: `/industries/${industry.slug}` }])} />
      <PageHero
        crumb={{ href: "/industries", label: "Industries" }}
        eyebrow={industry.status ? `${industry.field} · ${industry.status}` : industry.field}
        title={<>{first} <em>{rest.join(" ")}.</em></>}
        lede={industry.message}
        aside={
          <div className={`bm-tone-panel is-${industry.slug}`}>
            <h2>What the channel publishes</h2>
            <ul>{industry.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
          </div>
        }
      >
        <div className="bm-actions">
          <a className="bm-btn" href="#enquire">{industry.cta} <Arrow /></a>
          <a className="bm-btn is-white" href="#ecosystem">Your own media house</a>
        </div>
      </PageHero>

      <section className="bm-section is-white" id="ecosystem" aria-labelledby="eco-title">
        <div className="bm-wrap">
          <SectionHead id="eco-title" eyebrow="Example ecosystem" title={<>One shoot day. <em>Many programs.</em></>} copy={industry.example.intro} />
          <div className={`bm-programs${hasReach ? "" : " is-3col"}`} role="table" aria-label={`Example programs for ${industry.example.business}`}>
            <div className="bm-program is-head" role="row">
              <span role="columnheader"><span className="bm-sr">Number</span></span>
              <span role="columnheader">Program</span>
              <span role="columnheader">Format</span>
              {hasReach && <span role="columnheader">Who it reaches</span>}
            </div>
            {industry.example.programs.map((program, index) => (
              <div className="bm-program" role="row" key={program.name}>
                <span className="bm-program-i" role="cell">{String(index + 1).padStart(2, "0")}</span>
                <strong role="cell">{program.name}</strong>
                <span role="cell">{program.format}</span>
                {hasReach && <span role="cell">{program.reaches}</span>}
              </div>
            ))}
          </div>
          {industry.rules && <p className="bm-note">{industry.rules}</p>}
        </div>
      </section>

      <section className="bm-section is-cream is-tight" aria-labelledby="others-title">
        <div className="bm-wrap">
          <h2 className="bm-h3 bm-mb" id="others-title">The other channels</h2>
          <div className="bm-grid is-2">
            {others.map(other => (
              <Link key={other.slug} href={`/industries/${other.slug}`} className={`bm-industry is-${other.slug}`}>
                <div className="bm-industry-head"><h3 className="bm-h3">{other.name}</h3>{other.status && <span className="bm-chip">{other.status}</span>}</div>
                <p>{other.publishes}</p>
                <span className="bm-link">Visit {other.name} <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Enquiry industry={formIndustry[industry.slug]} need="distribution" title={<>{industry.cta} <em>on {industry.name}.</em></>} />
    </>
  );
}
