import { industries } from "@/lib/industries";
import { playbooks } from "@/data/insights";
import { siteDescription, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-Markdown summary of Buzzly for AI assistants and answer
 * engines (https://llmstxt.org). Built from the same data as the pages, so it
 * never says anything the site doesn't. Sample client stories are left out.
 */
export function GET() {
  const url = (path: string) => `${siteUrl}${path}`;
  const lines = [
    "# Buzzly (Buzzly Media)",
    "",
    `> ${siteDescription} Based in Hyderabad, Telangana, India.`,
    "",
    "## Our verticals",
    ...industries.map(item => "- [" + item.name + "](" + url("/" + item.slug) + ") " + item.intro),
    "## Insights",
    ...playbooks.map(playbook => `- [${playbook.title}](${url(`/insights/${playbook.slug}`)}): ${playbook.subtitle}`),
    "",
    "## Key pages",
    `- [Home](${url("")}): what Buzzly does and how it works`,
    `- [Services](${url("/services")})`,
    `- [Work](${url("/work")})`,
    `- [About](${url("/about")})`,
    `- [Team](${url("/team")})`,
    `- [Careers](${url("/careers")}): open roles and applications`,
    `- [Contact](${url("/contact")}): start a project`,
    "",
    "## Contact",
    `Start a project through the form at ${url("/contact")}. A person from the team replies to every inquiry.`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
