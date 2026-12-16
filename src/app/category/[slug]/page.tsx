import ResourceEcosystem from "@/components/ResourceEcosystem";
import { ARCHIVE_TOPICS } from "@/lib/archiveTopics";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { getPostsByCategory } from "@/lib/posts";
import { slugify } from "@/lib/types";
import { collectionPageSchema, itemListSchema, breadcrumbSchema } from "@/lib/schema";
import PageHero from "@/components/PageHero";

export function generateStaticParams() {
  return siteConfig.categories.map((c) => ({ slug: slugify(c) }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = siteConfig.categories.find((c) => slugify(c) === slug) || slug;
  const posts = await getPostsByCategory(name);
  if (posts.length === 0 || /^uncategori[sz]ed$/i.test(slug)) {
    return { title: "Not Found", robots: { index: false, follow: false } };
  }
  return {
    title: ARCHIVE_TOPICS[slug]?.title || `${name} Articles`,
    description: ARCHIVE_TOPICS[slug]?.description || `All ${name} articles from ${siteConfig.shortName}.`,
    alternates: {
      canonical: `${siteConfig.url}/category/${slug}`,
      types: { "application/rss+xml": `${siteConfig.url}/category/${slug}/rss.xml` }
    }
  };
}

export default async function CategoryPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = siteConfig.categories.find((c) => slugify(c) === slug) || slug;
  const posts = await getPostsByCategory(name);
  if (posts.length === 0 || /^uncategori[sz]ed$/i.test(slug)) notFound();
  const url = `${siteConfig.url}/category/${slug}`;

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            collectionPageSchema(ARCHIVE_TOPICS[slug]?.title || `${name} Articles`, url, ARCHIVE_TOPICS[slug]?.description || `All ${name} articles from ${siteConfig.shortName}.`)
          )
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListSchema(posts.map((p) => ({ name: p.title, url: `${siteConfig.url}/${p.section || "insights"}/${p.slug}` })))
          )
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: siteConfig.url },
              { name: "Categories", url: `${siteConfig.url}/category` },
              { name, url }
            ])
          )
        }}
      />

      <PageHero
        title={name}
        subtitle={ARCHIVE_TOPICS[slug]?.description || `${posts.length} article${posts.length === 1 ? "" : "s"}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/category" },
          { label: name }
        ]}
      />

      <div className="container-page py-12">
        {ARCHIVE_TOPICS[slug]?.intro && (
          <section className="mb-8 max-w-3xl">
            <h2 className="text-xl font-bold text-navy dark:text-white">Start here</h2>
            <p className="mt-3 leading-relaxed text-navy/75 dark:text-white/75">{ARCHIVE_TOPICS[slug].intro}</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {ARCHIVE_TOPICS[slug].links?.map(link => (
                <li key={link.href}><Link href={link.href} className="inline-block border border-gold/30 px-3 py-2 text-sm font-semibold text-gold hover:border-gold">{link.title}</Link></li>
              ))}
            </ul>
          </section>
        )}
        <div className="mb-6 flex justify-end">
          <Link
            href={`/category/${slug}/rss.xml`}
            className="text-xs font-semibold uppercase tracking-wide text-gold hover:underline"
          >
            Subscribe via RSS
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/${post.section || "insights"}/${post.slug}`}
              className="group overflow-hidden border border-gold/10 shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-video">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h2 className="font-semibold text-navy group-hover:text-gold dark:text-white">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-navy/60 dark:text-white/60">
                  {post.description}
                </p>
              </div>
            </Link>
          ))}
          {posts.length === 0 && (
            <p className="text-navy/50 dark:text-white/50">No articles in this category yet.</p>
          )}
        </div>
      </div>
      {ARCHIVE_TOPICS[slug] && <div className="container-page"><ResourceEcosystem topic={ARCHIVE_TOPICS[slug].topic} /></div>}
    </div>
  );
}
