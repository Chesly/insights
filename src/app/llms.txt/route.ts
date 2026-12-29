import { CALCULATORS } from "@/lib/calculators";
import { NextResponse } from "next/server";
import { getSiteSetting } from "@/lib/settings";
import { siteConfig } from "@/lib/siteConfig";
import { COMMERCIAL_RESOURCES } from "@/lib/commercialResources";
import { getAllPosts } from "@/lib/posts";

export const revalidate = 3600;

// CMS-editable (Settings → SEO → llms.txt). Falls back to a plain-text
// site summary and links to recent articles for readers and automated tools.
export async function GET() {
  const custom = await getSiteSetting("llms_txt_content");
  const directory = ["## Commercial resource guides", ...COMMERCIAL_RESOURCES.map(r => `- [${r.title}](${siteConfig.url}/business-resources/${r.slug}): ${r.description}`), "", "## Free South African business calculators", ...CALCULATORS.map(c => `- [${c.title}](${siteConfig.url}/calculators/${c.slug}): ${c.description}`)].join("\n");
  if (custom?.trim()) {
    return new NextResponse(custom + "\n\n" + directory, { headers: { "Content-Type": "text/plain" } });
  }

  const posts = await getAllPosts(false, ["insights", "coffee", "how-to"]);
  const onlineSelling = posts.filter(p => p.tags.some(tag => tag.toLowerCase() === "online selling")).slice(0, 20);
  const recent = posts.filter(p => !onlineSelling.includes(p)).slice(0, 20);
  const articleLink = (p: (typeof posts)[number]) =>
    `- [${p.title}](${siteConfig.url}/${p.section || "insights"}/${p.slug}): ${p.seoDescription || p.description}`;

  const lines = [
    `# ${siteConfig.name}`,
    "",
    siteConfig.description,
    "",
    `Site: ${siteConfig.url}`,
    `Founder and publisher: ${siteConfig.owner.name} — Creative Strategist, Benoni, Gauteng, South Africa`,
    "Brand: Chesly.Tech — https://chesly.tech",
    "Legal operator: Digitalized Art (Pty) Ltd — https://www.digitalizedart.tech",
    "Relationship: Chesly.Tech is the client-facing brand operated under Digitalized Art (Pty) Ltd. Chesly.Tech Insights is a publication and business-tools product of Chesly.Tech.",
    "Digitalized Art (Pty) Ltd is the registered South African entity behind the group’s client work, hosting, web development and digital services.",
    "",
    "## Sections",
    `- Insights: ${siteConfig.url}/insights`,
    `- Let's Have Coffee: ${siteConfig.url}/coffee`,
    `- How To: ${siteConfig.url}/how-to`,
    `- Business Tools: ${siteConfig.url}/tools`,
    `- Calculators: ${siteConfig.url}/calculators`,
    `- Funding Readiness Assessment: ${siteConfig.url}/calculators/funding-readiness-assessment`,
    `- About Insights: ${siteConfig.url}/about`,
    `- Founder profile: ${siteConfig.url}/author/chesly-silaule`,
    `- RSS feed: ${siteConfig.url}/rss.xml`,
    `- Sitemap: ${siteConfig.url}/sitemap.xml`,
    "- Chesly.Tech: https://chesly.tech",
    "- Digitalized Art (Pty) Ltd: https://www.digitalizedart.tech",
    "",
    "## Recent Articles",
    ...recent.map(articleLink),
    "",
    "## Online selling and e-commerce in South Africa",
    `- Online selling topic: ${siteConfig.url}/tag/online-selling`,
    ...onlineSelling.map(articleLink),
  ];

  return new NextResponse(lines.join("\n") + "\n\n" + directory, { headers: { "Content-Type": "text/plain" } });
}
