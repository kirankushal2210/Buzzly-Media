import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/Link";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/site/blocks";
import { formatPlaybookDate, playbookBySlug, playbooks } from "@/data/insights";
import { article, breadcrumbs } from "@/lib/structured-data";

export const dynamicParams = false;
export function generateStaticParams() {
  return playbooks.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const playbook = playbookBySlug((await params).slug);
  if (!playbook) return {};
  return {
    title: playbook.seoTitle,
    description: playbook.subtitle,
    alternates: { canonical: `/insights/${playbook.slug}` },
    openGraph: { type: "article", title: playbook.title, description: playbook.subtitle, publishedTime: playbook.publishedAt },
  };
}

export default async function PlaybookPage({ params }: Props) {
  const playbook = playbookBySlug((await params).slug);
  if (!playbook) notFound();
  const others = playbooks.filter(item => item.slug !== playbook.slug);
  return (
    <>
      <JsonLd data={[article(playbook), breadcrumbs([{ name: "Insights", path: "/insights" }, { name: playbook.title, path: `/insights/${playbook.slug}` }])]} />
      <PageHero crumb={{ href: "/insights", label: "Insights" }} eyebrow={`${playbook.category} · ${playbook.readTime}`} title={playbook.title} lede={playbook.subtitle}>
        <p className="bm-small bm-gap">Published <time dateTime={playbook.publishedAt}>{formatPlaybookDate(playbook.publishedAt)}</time></p>
      </PageHero>
      <section className="bm-section is-white">
        <div className="bm-wrap bm-legal">
          <aside className="bm-toc" aria-labelledby="takeaways-title">
            <h2 id="takeaways-title">Key takeaways</h2>
            <ol>{playbook.keyTakeaways.map(item => <li key={item} className="bm-body">{item}</li>)}</ol>
          </aside>
          <article className="bm-prose">
            {playbook.sections.map(section => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map(paragraph => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
                {section.callout && <blockquote>{section.callout}</blockquote>}
              </section>
            ))}
            {others.length > 0 && (
              <nav aria-labelledby="more-title">
                <h2 id="more-title">More playbooks</h2>
                <ul>{others.map(item => <li key={item.slug}><Link href={`/insights/${item.slug}`}>{item.title}</Link></li>)}</ul>
              </nav>
            )}
          </article>
        </div>
      </section>
      <CtaBand title={<>Want this run <em>for your business?</em></>} copy="Tell us where your channels are today. We’ll come back with a plan." />
    </>
  );
}
