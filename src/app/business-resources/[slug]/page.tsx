import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import { COMMERCIAL_RESOURCES } from "@/lib/commercialResources";
import { RESOURCE_CLUSTERS } from "@/lib/resourceClusters";
import { getAllDownloads, pricing } from "@/lib/downloads";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema, collectionPageSchema } from "@/lib/schema";

export const revalidate = 3600;
export function generateStaticParams() { return COMMERCIAL_RESOURCES.map(x => ({ slug: x.slug })); }
export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const resource = COMMERCIAL_RESOURCES.find(x => x.slug === slug);
  if (!resource) return {};
  return {title: resource.title, description: resource.description, alternates: {canonical: siteConfig.url + "/business-resources/" + slug}};
}
export default async function CommercialResourcePage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const page = COMMERCIAL_RESOURCES.find(x => x.slug === slug);
  if (!page) notFound();
  const url = siteConfig.url + "/business-resources/" + slug;
  const topics: readonly string[] = page.topics;
  const productSlugs = new Set(RESOURCE_CLUSTERS.filter(c => topics.includes(c.title)).flatMap(c => c.products));
  const products = (await getAllDownloads()).filter(p => productSlugs.has(p.slug));
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(collectionPageSchema(page.title, url, page.description))}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbSchema([{name:"Home",url:siteConfig.url},{name:"Business Tools",url:siteConfig.url+"/tools"},{name:page.title,url}]))}} />
    <PageHero title={page.title} subtitle={page.description} breadcrumbs={[{label:"Home",href:"/"},{label:"Business Tools",href:"/tools"},{label:page.title}]} />
    <div className="container-page py-10">
      <p className="max-w-3xl leading-relaxed">{page.intro}</p>
      <h2 className="mt-8 text-xl font-bold">Choose the right downloadable tool</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(p => <article key={p.slug} className="border border-gold/30 p-5">
          <h3 className="font-bold">{p.name}</h3><p className="mt-2 text-sm">{p.description}</p>
          <p className="mt-3 font-semibold">{pricing(p).label}</p>
          <Link className="mt-4 inline-block font-semibold text-gold" href={"/tools/"+p.slug}>View tool and download options →</Link>
        </article>)}
      </div>
      <h2 className="mt-9 text-xl font-bold">How to get started</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6">{page.steps.map(s => <li key={s}>{s}</li>)}</ol>
      {page.topics.map(topic => <ResourceEcosystem key={topic} topic={topic}/>)}
      <p className="mt-8">Explore all <Link className="text-gold underline" href="/calculators">free business calculators</Link> or <Link className="text-gold underline" href="/tools">business tools</Link>.</p>
    </div>
  </div>;
}
