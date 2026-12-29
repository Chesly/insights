import Link from "next/link";
import {
  getAllPosts,
} from "@/lib/posts";
import { siteConfig } from "@/lib/siteConfig";
import { collectionPageSchema, itemListSchema } from "@/lib/schema";
import Carousel from "@/components/Carousel";
import ArticleRow from "@/components/ArticleRow";
import Newsletter from "@/components/Newsletter";
import ProductsTeaser from "@/components/ProductsTeaser";
import CalculatorsTeaser from "@/components/CalculatorsTeaser";
import SolutionDirectory from "@/components/SolutionDirectory";
import DidYouKnowCard from "@/components/DidYouKnowCard";
import HomeHowToFeature from "@/components/HomeHowToFeature";
import { getTodaysFact } from "@/lib/facts";
import { getAllSiteSettings } from "@/lib/settings";

export const revalidate = 3600;

export default async function HomePage() {
  // Single blended fetch — Insights and Let's Have Coffee together, so the
  // homepage reads like a magazine front page ("what's the next valuable
  // thing to read") rather than two separate silos. Every row below is
  // derived from this one array instead of separate DB calls, keeping the
  // whole homepage consistent and fast.
  const [posts, todaysFact, settings] = await Promise.all([
    getAllPosts(false, ["insights", "coffee", "how-to"]),
    getTodaysFact(),
    getAllSiteSettings(),
  ]);

  // Insights is an established publication: an empty archive is a failed
  // homepage build, not a valid version of the magazine front page.
  if (posts.length === 0) throw new Error("Homepage article archive is empty");

  const howToPosts = posts.filter((post) =>
    post.section === "how-to"
  );
  const howToSlugs = new Set(howToPosts.map((post) => post.slug));
  const editorialPosts = posts.filter((post) => !howToSlugs.has(post.slug));
  const newest = [...posts].sort((a,b)=>Date.parse(b.publishedDate)-Date.parse(a.publishedDate));
  const candidates = [newest[0], ...["insights","coffee","how-to"].map(section=>newest.find(p=>p.section===section)), newest.find(p=>p.slug==="free-invoices-zoho-books-south-africa"), ...newest];
  const carouselSource = candidates.filter((p): p is NonNullable<typeof p> => Boolean(p)).filter((p,i,all)=>all.findIndex(x=>x.slug===p.slug)===i);
  const carouselSlides = carouselSource.slice(0, 5).map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    category: p.category,
    image: p.image,
    section: p.section
  }));

  const featuredSlugs = new Set(carouselSlides.map((s) => s.slug));
  const remaining = editorialPosts.filter((p) => !featuredSlugs.has(p.slug));

  // "Most Read" — for now, a placeholder ranking (marked trending, or just
  // the newest) rather than real analytics. This is intentional: once
  // page-view tracking exists, swap this one line for an ORDER BY
  // view_count query — nothing else on the page needs to change.
  const trendingFlagged = remaining.filter((p) => p.trending);
  const mostRead = [...newest.filter(p => !featuredSlugs.has(p.slug) && p.section !== "how-to").slice(0, 2), ...trendingFlagged, ...remaining].filter((p,i,all)=>all.findIndex(x=>x.slug===p.slug)===i).slice(0, 5);

  const latest = remaining.slice(0, 4);
  const editorsPickFlagged = remaining.filter((p) => p.editorsPick);
  const popular = (editorsPickFlagged.length > 0 ? editorsPickFlagged : remaining.slice(4, 8));

  const listSchema = itemListSchema(
    latest.map((p) => ({
      name: p.title,
      url: `${siteConfig.url}/${p.section || "insights"}/${p.slug}`,
    }))
  );

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            collectionPageSchema(siteConfig.name, siteConfig.url, siteConfig.description)
          )
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />

      {/* White background from the nav down to the Newsletter section */}
      <div className="bg-white dark:bg-navy">
        <div className="container-page py-5 sm:py-6">
          {/* Hero heading — a stronger, more inviting headline than a
              plain tagline restate. Kept compact so it still doesn't
              push real content below the fold. */}
          <section className="mb-5 pt-2 text-center sm:mb-6">
            <h1 className="mx-auto max-w-2xl text-xl font-bold leading-snug tracking-tight text-navy dark:text-white sm:text-2xl lg:max-w-none lg:whitespace-nowrap">
              South African business guides, calculators and practical tools.
            </h1>
          </section>

          {/* Featured Story + Most Read */}
          <section className="mb-4 flex flex-col items-stretch gap-5 sm:mb-5 lg:flex-row">
            <div className="min-w-0 flex-1 lg:max-w-[830px]">
              <Carousel slides={carouselSlides} />
            </div>
            {mostRead.length > 0 && (
              <aside
                className="flex w-full shrink-0 flex-col overflow-hidden border border-navy/10 dark:border-white/10 lg:w-[330px]"
                aria-label="Most read"
              >
                <h2 className="bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wide text-white dark:bg-white/10">
                  Trending Articles
                </h2>
                <ol className="flex flex-1 flex-col divide-y divide-navy/10 dark:divide-white/10">
                  {mostRead.map((post, i) => (
                    <li key={post.slug}>
                      <Link
                        href={`/${post.section || "insights"}/${post.slug}`}
                        className="group flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-gold/5"
                      >
                        <span className="pt-0.5 text-lg font-bold text-gold/60">{i + 1}</span>
                        <p className="line-clamp-3 text-sm font-medium leading-snug text-navy/85 group-hover:text-gold dark:text-white/85">
                          {post.title}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ol>
              </aside>
            )}
          </section>

          {/* No "Latest" heading — flows straight from hero into content.
              Kept in the same container-page block as the hero/carousel
              above (rather than a second wrapper with its own top padding)
              so the grid below sits close enough to peek above the fold —
              a visual cue that there's more to scroll to. */}
          <ArticleRow heading="Recently Published" posts={latest} />

          {/* Did You Know — its own full-width banner, not squeezed into
              a post grid cell (broke on mobile — see DidYouKnowCard).
              Sits between "Latest" and "Popular" per explicit placement
              request, not above the grid. */}
          {todaysFact && <DidYouKnowCard fact={todaysFact} backgroundImage={settings.facts_widget_bg_image} />}

          <SolutionDirectory compact />
          <ArticleRow heading="Popular" posts={popular} />
          <HomeHowToFeature posts={howToPosts} />
        </div>
      </div>

      <div className="container-page pb-5"><Link href="/business-directory" className="group flex flex-col justify-between gap-3 border border-navy/15 p-4 hover:border-gold dark:border-white/20 sm:flex-row sm:items-center"><div><h2 className="text-lg font-bold text-navy group-hover:text-gold dark:text-white">Business Directory</h2><p className="mt-1 text-sm text-navy/70 dark:text-white/70">Look up business terms, institutions and essential documents — from CIDB to purchase orders and proof of payment.</p></div><span className="shrink-0 text-sm font-semibold text-gold">Explore the directory →</span></Link></div>
      <CalculatorsTeaser />

      <ProductsTeaser />

      <Newsletter />
    </div>
  );
}
