import Link from "@/components/Link";
import type { Metadata } from "next";
import { Interior } from "@/components/Interior";
import { ContentReadinessAudit } from "@/components/ContentReadinessAudit";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, serviceCatalog } from "@/lib/structured-data";
import { services } from "@/lib/content";
import { playbooks } from "@/data/insights";

export const metadata: Metadata = { alternates: { canonical: "/services" }, title: "Social Media, Content & Distribution Services", description: "Strategy, short-form content, social media management, and distribution for businesses, plus a free content engine score for your brand." };

const steps = [
  { number: "01", title: "Find the idea.", copy: "We learn what the business wants to build, who it needs to reach, and what should make people care." },
  { number: "02", title: "Shape the story.", copy: "We turn that direction into a clear content plan: themes, scripts, formats, and a visual language for the brand." },
  { number: "03", title: "Make it visible.", copy: "Reels, films, images, and words give the brand a form people can see, understand, and remember." },
  { number: "04", title: "Help it travel.", copy: "Publishing, social channels, search-aware content, and planned campaigns help that work reach the right audience." },
  { number: "05", title: "Learn and build.", copy: "We look at what people respond to, refine the content, and keep building the brand’s distribution over time." },
];

export default function Services() {
  return (
    <Interior title="We know what moves brands." intro="Strategy, content, social media, and distribution work together to help brands earn attention and build lasting reach.">
      <JsonLd data={[breadcrumbs([{ name: "Services", path: "/services" }]), serviceCatalog(services)]} />
      <section className="services-banner" aria-label="Buzzly services"><span>CONTENT</span><span>SOCIAL</span><span>DISTRIBUTION</span></section>

      <section className="services-story">
        <div className="services-story-lead"><h2>From the first conversation to the next chapter.</h2><p>Every brand starts with a different challenge. This is how Buzzly turns an idea into content and helps it find an audience.</p><Link href="/contact">Start a Project ↗︎</Link></div>
        <div className="services-steps">{steps.map(step => <article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div>
      </section>

      <section className="services-reading" aria-labelledby="services-reading-title">
        <h2 id="services-reading-title">How we think about the work.</h2>
        <ul>
          {playbooks.map(playbook => (
            <li key={playbook.slug}><Link href={`/insights/${playbook.slug}`}>{playbook.title} ↗︎</Link><p>{playbook.subtitle}</p></li>
          ))}
        </ul>
      </section>

      <ContentReadinessAudit />
    </Interior>
  );
}
