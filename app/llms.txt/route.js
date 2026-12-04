// /llms.txt: a plain-text summary of the site for AI assistants and answer engines.
// Generated from lib/content.js so it always matches the website.
import { brand, email, phone, serviceGroups, commitments, steps, faqs, demos } from "@/lib/content";
import { siteUrl, description } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${brand}`,
    "",
    `> ${description}`,
    "",
    `Website: ${siteUrl}`,
    `Book a free 30-minute call: ${siteUrl}/contact`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    "",
    "## Services",
    ...serviceGroups.flatMap((g) => ["", `### ${g.title}`, g.text, ...g.items.map((i) => `- ${i.title}: ${i.text}`)]),
    "",
    "## Example projects (demos with sample data)",
    ...demos.map((d) => `- ${d.title}: Problem: ${d.problem} Solution: ${d.text}`),
    "",
    "## Commitments",
    ...commitments.map((c) => `- ${c.title}: ${c.text}`),
    "",
    "## How a project works",
    ...steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`),
    "",
    "## FAQ",
    ...faqs.flatMap((f) => ["", `### ${f.q}`, f.a]),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
