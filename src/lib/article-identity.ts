/** The canonical section is shared by feeds and structured data. */
export function articleUrl(siteUrl: string, post: { section?: "insights" | "coffee" | "how-to"; slug: string }): string {
  return `${siteUrl}/${post.section || "insights"}/${post.slug}`;
}

/** Use the same ID for the founder across all three websites. */
export function authorEntityId(siteUrl: string, slug: string): string {
  return slug === "chesly-silaule"
    ? "https://chesly.tech/#chesly-silaule"
    : `${siteUrl}/author/${slug}/#person`;
}
