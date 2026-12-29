import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { getAllPosts, getAllCategories, getPopularTags } from "@/lib/posts";
import { getAllAuthors } from "@/lib/authors";
import { getAllDownloads } from "@/lib/downloads";
import { getAllFacts } from "@/lib/facts";
import { slugify } from "@/lib/types";
import { COMMERCIAL_RESOURCES } from "@/lib/commercialResources";
import { CALCULATORS } from "@/lib/calculators";
import { DIRECTORY_ENTRIES, DIRECTORY_PATH, directoryUrl } from "@/lib/businessDirectory";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories, tags, authors, downloads, facts] = await Promise.all([
    getAllPosts(false, ["insights", "coffee", "how-to"]),
    getAllCategories(["insights", "coffee", "how-to"]),
    getPopularTags(1000, ["insights", "coffee", "how-to"]),
    getAllAuthors(),
    getAllDownloads(),
    getAllFacts(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "daily", priority: 1 },
    { url: `${siteConfig.url}/coffee`, changeFrequency: "daily", priority: 0.8 },
    { url: `${siteConfig.url}/insights`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteConfig.url}/how-to`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/how-to/how-to-submit-gauteng-government-invoice-online`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/tools/government-budget-opportunity-watch`, lastModified: "2026-12-28", changeFrequency: "weekly", priority: 0.8 },
    { url: siteConfig.url + DIRECTORY_PATH, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/business-resources`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/tools`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/calculators`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/guides/south-africa-tender-preference-points`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteConfig.url}/facts`, changeFrequency: "daily", priority: 0.6 },
    { url: `${siteConfig.url}/spaza-support`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteConfig.url}/category`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteConfig.url}/author`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/about`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteConfig.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteConfig.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteConfig.url}/disclaimer`, changeFrequency: "yearly", priority: 0.2 }
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${siteConfig.url}/category/${slugify(c)}`,
    changeFrequency: "weekly",
    priority: 0.6
  }));

  // Keep thin one-article tag archives out of the sitemap. They add little search value.
  const tagRoutes: MetadataRoute.Sitemap = tags.filter((t) => t.count >= 2).map((t) => ({
    url: `${siteConfig.url}/tag/${slugify(t.tag)}`,
    changeFrequency: "weekly",
    priority: 0.4
  }));

  const authorRoutes: MetadataRoute.Sitemap = authors.map((a) => ({
    url: `${siteConfig.url}/author/${a.slug}`,
    changeFrequency: "monthly",
    priority: 0.5
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${siteConfig.url}/${p.section || "insights"}/${p.slug}`,
    lastModified: p.modifiedDate || p.publishedDate,
    changeFrequency: "monthly",
    priority: 0.8
  }));

  // The CMS Budget Watch product declares the interactive calendar as canonical.
  const toolRoutes: MetadataRoute.Sitemap = downloads.filter((d) => d.slug !== "government-budget-opportunity-watch-2027").map((d) => ({
    url: `${siteConfig.url}/tools/${d.slug}`,
    changeFrequency: "monthly",
    priority: 0.7
  }));

  const calculatorRoutes: MetadataRoute.Sitemap = CALCULATORS.map((c) => ({
    url: `${siteConfig.url}/calculators/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.6
  }));

  const factRoutes: MetadataRoute.Sitemap = facts.map((f) => ({
    url: `${siteConfig.url}/facts/${f.slug}`,
    lastModified: f.updated_at,
    changeFrequency: "yearly",
    priority: 0.5
  }));

  const directoryRoutes: MetadataRoute.Sitemap = DIRECTORY_ENTRIES.map(e => ({url:siteConfig.url+directoryUrl(e.slug),lastModified:e.reviewed,changeFrequency:"monthly",priority:0.6}));
  return [...staticRoutes, ...directoryRoutes, ...categoryRoutes, ...tagRoutes, ...authorRoutes, ...postRoutes, ...toolRoutes, ...calculatorRoutes, ...COMMERCIAL_RESOURCES.map(r => ({url: siteConfig.url+"/business-resources/"+r.slug,changeFrequency:"monthly" as const})), ...factRoutes];
}
