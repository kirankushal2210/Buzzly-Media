import { engines, industries, offers, oneLiner, tagline } from "@/lib/media";
import { playbooks } from "@/data/insights";
import { siteDescription, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-Markdown summary of Buzzly Media for AI assistants and answer
 * engines (https://llmstxt.org). Built from the same data as the pages (lib/media.ts),
 * so it never says anything the site doesn't.
 */
export function GET() {
  const url = (path: string) => `${siteUrl}${path}`;
  const lines = [
    "# Buzzly Media",
    "",
    `> ${siteDescription} Based in Hyderabad, Telangana, India.`,
    "",
    `${oneLiner} ${tagline} Buzzly is a content ecosystem company for businesses, not an ad agency and not entertainment media: it builds audiences a business owns and keeps when the contract ends.`,
    "",
    "## Three engines",
    ...engines.map(engine => `- **${engine.title}:** ${engine.long}`),
    "",
    "## Industry channels (owned by Buzzly)",
    ...industries.map(industry => `- [${industry.name}](${url(`/industries/${industry.slug}`)})${industry.status ? ` (${industry.status.toLowerCase()})` : ""}: ${industry.publishes}`),
    "",
    "## Offers",
    ...offers.map(offer => `- **${offer.title} (${offer.term.toLowerCase()}):** for ${offer.who.charAt(0).toLowerCase()}${offer.who.slice(1)} ${offer.gets}`),
    "",
    "## Insights",
    ...playbooks.map(playbook => `- [${playbook.title}](${url(`/insights/${playbook.slug}`)}): ${playbook.subtitle}`),
    "",
    "## Key pages",
    `- [Home](${url("")})`,
    `- [What we do](${url("/what-we-do")})`,
    `- [Industries](${url("/industries")})`,
    `- [Founders](${url("/founders")})`,
    `- [Work](${url("/work")})`,
    `- [Careers](${url("/careers")})`,
    `- [Book a call](${url("/contact")})`,
    "",
    "## Contact",
    `Send an enquiry through the form at ${url("/contact")}. A person from the team replies within two working days.`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
