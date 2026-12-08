import Link from "next/link";
import { COMMERCIAL_RESOURCES } from "@/lib/commercialResources";
import { CALCULATORS } from "@/lib/calculators";
import { getAllDownloads } from "@/lib/downloads";
import { getAllFacts } from "@/lib/facts";
import { getAllPosts } from "@/lib/posts";
import { RESOURCE_CLUSTERS, clustersFor, type ResourceKind } from "@/lib/resourceClusters";

type Resource = { href: string; title: string; label: string };

// Server-rendered contextual links. No client-side fetch, tracking dependency,
// or guessed CMS URLs; unpublished or removed resources are omitted.
export default async function ResourceEcosystem({
  kind, slug, directory = false, topic,
}: { kind?: ResourceKind; slug?: string; directory?: boolean; topic?: string }) {
  const clusters = directory ? RESOURCE_CLUSTERS : topic ? RESOURCE_CLUSTERS.filter(c => c.title === topic) : kind && slug ? clustersFor(kind, slug) : [];
  if (!clusters.length) return null;
  const [posts, products, facts] = await Promise.all([
    getAllPosts(false, ["insights", "how-to", "coffee"]),
    getAllDownloads(),
    getAllFacts()
  ]);
  const postBySlug = new Map(posts.map(p => [p.slug.toLowerCase(), p]));
  const productBySlug = new Map(products.map(p => [p.slug, p]));
  const factBySlug = new Map(facts.map(f => [f.slug, f]));
  const seen = new Set<string>();
  const groups = clusters.map(c => {
    if (directory) seen.clear();
    const links: Resource[] = [
      ...COMMERCIAL_RESOURCES.filter(r => (r.topics as readonly string[]).includes(c.title) && !topic).map(r => ({href: "/business-resources/"+r.slug,title:r.title,label:"Buying guide"})),
      ...c.calculators.filter(s => !(kind === "calculators" && s === slug)).slice(0, 2).flatMap(s => {
        const item = CALCULATORS.find(x => x.slug === s);
        return item ? [{href: "/calculators/" + s, title: item.cardTitle, label: "Free calculator"}] : [];
      }),
      ...c.products.filter(s => !(kind === "products" && s === slug)).flatMap(s => {
        const item = productBySlug.get(s);
        return item ? [{href: "/tools/" + item.slug, title: item.name, label: "Business tool"}] : [];
      }).slice(0, 2),
      ...(c.guides || []).map(g => ({...g, label: "Guide"})),
      ...c.articles.filter(s => !(kind === "articles" && s === slug?.toLowerCase())).flatMap(s => {
        const item = postBySlug.get(s);
        return item ? [{href: "/" + (item.section || "insights") + "/" + item.slug, title: item.title, label: "Article"}] : [];
      }).slice(0, 2),
      ...c.facts.filter(s => !(kind === "facts" && s === slug)).flatMap(s => {
        const item = factBySlug.get(s);
        return item ? [{href: "/facts/" + item.slug, title: item.headline, label: "Did you know?"}] : [];
      }).slice(0, 1)
    ].filter(link => {
      if (seen.has(link.href)) return false;
      seen.add(link.href);
      return true;
    });
    return { ...c, links };
  }).filter(c => c.links.length);
  if (!groups.length) return null;
  return (
    <section className="my-8 border border-gold/20 bg-gold/5 p-5 sm:p-7">
      <h2 className="text-xl font-bold text-navy dark:text-white">
        {directory ? "Explore practical South African business resources" : "Put this into practice"}
      </h2>
      <p className="mt-2 text-sm text-navy/70 dark:text-white/70">
        {directory ? "Find the guides, calculators and business tools for the decision you need to make." : "Take the next step with relevant calculators, business tools and practical guides."}
      </p>
      {groups.map(group => (
        <div key={group.title} className="mt-6">
          <h3 className="font-semibold text-navy dark:text-white">{group.title}</h3>
          <p className="mt-1 text-sm text-navy/70 dark:text-white/70">{group.description}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {group.links.map(link => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false} className="block border border-gold/20 p-3 hover:border-gold focus-visible:outline-2 focus-visible:outline-gold">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-gold">{link.label}</span>
                  <span className="mt-1 block text-sm font-semibold text-navy dark:text-white">{link.title} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
