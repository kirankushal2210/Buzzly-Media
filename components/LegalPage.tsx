import Link from "@/components/Link";
import { PageHero } from "@/components/site/blocks";
import { legal } from "@/lib/legal";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

/** Shared layout for /privacy and /terms: sticky table of contents and readable long-form text. */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lede={intro} />
      <section className="bm-section is-white">
        <div className="bm-wrap bm-legal">
          <nav className="bm-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
            <p>Last updated {legal.lastUpdated}</p>
          </nav>
          <div className="bm-prose">
            {sections.map(section => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                {section.body}
              </section>
            ))}
            <p>Questions? {legal.privacyEmail ? <a href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a> : <Link href="/contact">Contact us</Link>}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
