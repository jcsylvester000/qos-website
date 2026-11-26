/**
 * /llms.txt — a plain-text summary that helps AI assistants describe QOS accurately.
 * Generated at build time from the same content files as the pages.
 */
import { site } from "@/content/site";
import { services, industries, hrefFor, engagementModels } from "@/content/solutions";
import { articles } from "@/content/articles";

export const dynamic = "force-static";

export function GET() {
  const line = (s: (typeof services)[number]) => `- [${s.title}](${site.url}${hrefFor(s)}): ${s.summary}`;
  const body = [
    `# ${site.legalName}`,
    "",
    `> ${site.description}`,
    "",
    "QOS plans, designs, builds and supports software with one accountable team, using the QOS Method: Discover (a client discovery workflow before design), Apply (the mapped workflow built into the system) and Assure (quality assurance at every step). Security, privacy (Philippine Data Privacy Act, HIPAA safeguards for US health projects) and human oversight of AI are built in. Clients own their code and data.",
    "",
    "## Services",
    ...services.map(line),
    "",
    "## Industries",
    ...industries.map(line),
    "",
    "## Ways to work with QOS",
    ...engagementModels.map((m) => `- ${m.name}: ${m.text}`),
    "",
    "## Insights",
    ...articles.map((a) => `- [${a.title}](${site.url}/articles/${a.slug}): ${a.description}`),
    "",
    "## More",
    `- [How we work](${site.url}/how-we-work): process, deliverables, quality and security practices`,
    `- [About](${site.url}/about)`,
    `- [Contact](${site.url}/contact)`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
