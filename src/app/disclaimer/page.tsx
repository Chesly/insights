import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPageBySlug } from "@/lib/pages";
import { siteConfig } from "@/lib/siteConfig";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug("disclaimer");
  return {
    title: page?.seo_title || page?.title || "Disclaimer",
    description: page?.meta_description?.trim() || "Understand the limitations of information, calculators and business resources published by Chesly.Tech Insights before relying on them.",
    alternates: { canonical: `${siteConfig.url}/disclaimer` },
  };
}

export default async function DisclaimerPage() {
  const page = await getPageBySlug("disclaimer");
  if (!page) notFound();

  return (
    <div className="container-page prose prose-lg mx-auto max-w-3xl py-16 dark:prose-invert">
      <h1>{page.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.body || "" }} />
    </div>
  );
}
