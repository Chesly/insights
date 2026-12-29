import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { COMMERCIAL_RESOURCES, solutionUrl, publicToolUrl } from "@/lib/commercialResources";
import { CALCULATORS } from "@/lib/calculators";
import { getAllDownloads, pricing } from "@/lib/downloads";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema, collectionPageSchema, itemListSchema } from "@/lib/schema";
export const revalidate = 3600;
export function generateStaticParams() { return COMMERCIAL_RESOURCES.map(hub => ({slug:hub.slug})); }
export async function generateMetadata({params}: {params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug} = await params; const hub = COMMERCIAL_RESOURCES.find(h=>h.slug===slug);
  if (!hub) return {};
  const url=siteConfig.url+solutionUrl(slug);
  return {title:hub.title,description:hub.description,alternates:{canonical:url},openGraph:{title:hub.title,description:hub.description,url,type:"website"}};
}
export default async function SolutionHubPage({params}: {params:Promise<{slug:string}>}) {
  const {slug} = await params; const hub = COMMERCIAL_RESOURCES.find(h=>h.slug===slug);
  if (!hub) notFound();
  const url=siteConfig.url+solutionUrl(slug);
  const [posts,downloads] = await Promise.all([getAllPosts(false,["insights","how-to","coffee"]),getAllDownloads()]);
  const articleMap=new Map(posts.map(x=>[x.slug,x]));
  const productMap=new Map(downloads.map(x=>[x.slug,x]));
  const articles=hub.articles.flatMap(s=>{ const x=articleMap.get(s); return x?[x]:[]; });
  const products=hub.products.flatMap(s=>{ const x=productMap.get(s); return x?[x]:[]; });
  const calculators=hub.calculators.flatMap(s=>{const x=CALCULATORS.find(c=>c.slug===s);return x?[x]:[];});
  const resources=[...articles.map(x=>({name:x.title,url:siteConfig.url+"/"+(x.section||"insights")+"/"+x.slug})),...calculators.map(x=>({name:x.title,url:siteConfig.url+"/calculators/"+x.slug})),...products.map(x=>({name:x.name,url:siteConfig.url+publicToolUrl(x.slug)}))];
  const directory=siteConfig.url+"/business-resources";
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({...collectionPageSchema(hub.title,url,hub.description),"@id":url+"#webpage",about:{"@type":"Thing",name:hub.label},mainEntity:{"@id":url+"#resources"}})}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({...itemListSchema(resources),"@id":url+"#resources"})}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema([{name:"Home",url:siteConfig.url},{name:"Business Solutions",url:directory},{name:hub.label,url}]))}}/>
    <PageHero title={hub.title} subtitle={hub.description} breadcrumbs={[{label:"Home",href:"/"},{label:"Business Solutions",href:"/business-resources"},{label:hub.label}]}/>
    <main className="container-page py-8 space-y-8">
      <section><p className="leading-relaxed">{hub.intro}</p><h2 className="mt-5 text-xl font-bold">How to get started</h2><ol className="mt-3 list-decimal space-y-2 pl-6">{hub.steps.map(step=><li key={step}>{step}</li>)}</ol></section>
      {articles.length>0&&<section><h2 className="text-xl font-bold">Learn: practical guides</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{articles.map(x=><li key={x.slug}><Link href={"/"+(x.section||"insights")+"/"+x.slug} prefetch={false} className="block h-full border border-gold/25 p-4 hover:border-gold"><span className="font-semibold">{x.title}</span><span className="ml-2 text-gold">→</span></Link></li>)}</ul></section>}
      {calculators.length>0&&<section><h2 className="text-xl font-bold">Calculate: free online tools</h2><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{calculators.map(x=><article key={x.slug} className="border border-gold/25 p-4"><h3 className="font-bold"><Link href={"/calculators/"+x.slug} className="hover:text-gold">{x.cardTitle}</Link></h3><p className="mt-2 text-sm leading-relaxed opacity-80">{x.description}</p><Link href={"/calculators/"+x.slug} className="mt-3 inline-block text-sm font-semibold text-gold">Open calculator →</Link></article>)}</div></section>}
      {products.length>0&&<section><h2 className="text-xl font-bold">Put it into practice: downloadable tools</h2><div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{products.map(x=><article key={x.slug} className="border border-gold/25 p-4">
        {x.thumbnailUrl&&<Link href={publicToolUrl(x.slug)} prefetch={false} className="block aspect-video overflow-hidden bg-gold/5"><img src={x.thumbnailUrl} alt={x.name} loading="lazy" className="h-full w-full object-cover"/></Link>}
        <h3 className="mt-3 font-bold"><Link href={publicToolUrl(x.slug)} className="hover:text-gold">{x.name}</Link></h3>
        <p className="mt-2 text-sm leading-relaxed line-clamp-4">{x.description}</p>
        <p className="mt-3 text-sm font-semibold">{pricing(x).label}</p><Link href={publicToolUrl(x.slug)} className="mt-3 inline-block text-sm font-semibold text-gold">View tool and download options →</Link>
      </article>)}</div></section>}
      <section className="border-t border-gold/20 pt-5"><h2 className="text-xl font-bold">Explore other solutions</h2><ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{COMMERCIAL_RESOURCES.filter(h=>h.slug!==hub.slug).map(h=><li key={h.slug}><Link href={solutionUrl(h.slug)} className="text-sm font-semibold text-gold hover:underline">{h.label}</Link></li>)}</ul><Link href="/business-resources" className="mt-4 inline-block text-sm font-semibold underline">All business solutions</Link></section>
    </main>
  </div>;
}
