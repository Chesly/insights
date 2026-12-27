import { siteConfig } from "./siteConfig";
import { articleUrl } from "./article-identity";
import type { Post } from "./types";

function xml(value: string): string {
  return value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]!));
}

// RSS enclosures require a verified byte length, which the CMS does not store.
// Media RSS describes featured images without inventing a length.
function featuredImage(value: string): string {
  if (!value.trim()) return "";
  try {
    const url = new URL(value, siteConfig.url);
    if (!["http:", "https:"].includes(url.protocol)) return "";
    const ext = url.pathname.toLowerCase().split(".").pop() || "";
    const mime: Record<string, string> = {
      jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png",
      webp: "image/webp", gif: "image/gif", avif: "image/avif", svg: "image/svg+xml",
    };
    return `<media:content url="${xml(url.href)}" medium="image"${mime[ext] ? ` type="${mime[ext]}"` : ""} /><media:thumbnail url="${xml(url.href)}" />`;
  } catch {
    return "";
  }
}

/** Shared RSS 2.0 builder — used by the site-wide and per-category feeds. */
export function buildRssXml(
  posts: Post[],
  { title, description, selfUrl }: { title: string; description: string; selfUrl: string }
): string {
  const items = posts.map(p => {
    const url = xml(articleUrl(siteConfig.url, p));
    return `
    <item>
      <title>${xml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.publishedDate).toUTCString()}</pubDate>
      <dc:creator>${xml(p.author || siteConfig.owner.name)}</dc:creator>
      <description>${xml(p.description)}</description>
      <content:encoded>${xml(p.aiSummary || p.description)}</content:encoded>
      <category>${xml(p.category)}</category>
      ${p.tags.map(t => `<category>${xml(t)}</category>`).join("")}
      ${featuredImage(p.image)}
    </item>`;
  }).join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${xml(title)}</title>
    <link>${xml(siteConfig.url)}</link>
    <description>${xml(description)}</description>
    <language>${xml(siteConfig.language)}</language>
    <image>
      <url>${xml(siteConfig.branding.logoHeader)}</url>
      <title>${xml(title)}</title>
      <link>${xml(siteConfig.url)}</link>
    </image>
    <atom:link href="${xml(selfUrl)}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;
}
