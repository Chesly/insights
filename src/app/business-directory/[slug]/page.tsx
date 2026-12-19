import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { DIRECTORY_ENTRIES, DIRECTORY_PATH, directoryUrl, getDirectoryEntry } from "@/lib/businessDirectory";
import { siteConfig } from "@/lib/siteConfig";

type Props = {params: Promise<{slug:string}>};
export function generateStaticParams() {return DIRECTORY_ENTRIES.map(e=>({slug:e.slug}));}
export const dynamicParams = false;
export async function generateMetadata({params}:Props): Promise<Metadata> {
  const entry = getDirectoryEntry((await params).slug);
  if (!entry) return {title:"Term not found",robots:{index:false,follow:true}};
  const title = "What is " + entry.term + "? " + (entry.fullName === entry.term ? "Meaning & Use" : entry.fullName) + " | South Africa";
  const url = siteConfig.url + directoryUrl(entry.slug);
  return {title:{absolute:title},description:entry.definition,alternates:{canonical:url}, openGraph:{title,description:entry.definition,url,type:"website"}};
}
export default async function DirectoryEntryPage({params}:Props){
  const entry=getDirectoryEntry((await params).slug);
  if(!entry) notFound();
  const url=siteConfig.url+directoryUrl(entry.slug);
  const related=entry.related.map(getDirectoryEntry).filter(e=>e!==undefined);
  const schemas=[{"@context":"https://schema.org","@type":"DefinedTerm",name:entry.term,alternateName:[entry.fullName,...entry.aliases],description:entry.definition,url,inDefinedTermSet:siteConfig.url+DIRECTORY_PATH},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{ "@type":"ListItem",position:1,name:"Home",item:siteConfig.url},{"@type":"ListItem",position:2,name:"Business Directory",item:siteConfig.url+DIRECTORY_PATH},{"@type":"ListItem",position:3,name:entry.term,item:url}]}];
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schemas).replace(/</g,"\\u003c")}}/>
    <PageHero title={"What is "+entry.term+"?"} subtitle={entry.fullName} breadcrumbs={[{label:"Home",href:"/"},{label:"Business Directory",href:DIRECTORY_PATH},{label:entry.term}]}/>
    <div className="container-page grid gap-6 py-7 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]">
      <article className="min-w-0 space-y-6 text-base leading-relaxed">
        <div className="border-l-4 border-gold bg-gold/5 px-4 py-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-wide text-gold">{entry.category}</p>
          <h2 className="mt-2 text-xl font-bold">What does {entry.term} mean?</h2>
          <p className="mt-2 font-semibold">{entry.fullName}</p>
          <p className="mt-2">{entry.definition}</p>
        </div>
        <section><h2 className="text-xl font-bold">When is it needed?</h2><p className="mt-2">{entry.when}</p></section>
        <section><h2 className="text-xl font-bold">Where do you get it or how do you use it?</h2><p className="mt-2">{entry.how}</p></section>
        <section className="border border-navy/15 p-4 dark:border-white/20"><h2 className="text-xl font-bold">Practical example</h2><p className="mt-2">{entry.example}</p></section>
        <section><h2 className="text-xl font-bold">What to watch out for</h2><p className="mt-2">{entry.caution}</p></section>
        {entry.sources.length>0 && <section className="border-t border-navy/15 pt-5 dark:border-white/20"><h2 className="text-lg font-bold">Reference sources</h2><ul className="mt-2 list-disc space-y-2 pl-5">{entry.sources.map(s=><li key={s.url}><a className="break-words text-gold underline" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul></section>}
        <p className="text-xs text-navy/60 dark:text-white/60">Reviewed: {new Intl.DateTimeFormat("en-ZA",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(entry.reviewed+"T00:00:00Z"))}. Educational reference; follow the actual tender, contract and official requirements.</p>
      </article>
      <aside className="min-w-0 self-start border border-navy/15 p-5 dark:border-white/20">
        <h2 className="text-lg font-bold">Related business terms</h2>
        <ul className="mt-3 divide-y divide-navy/10 dark:divide-white/10">{related.map(e=><li key={e.slug}><Link href={directoryUrl(e.slug)} className="block py-3 hover:text-gold"><span className="font-bold">{e.term}</span><span className="block text-sm text-navy/70 dark:text-white/70">{e.fullName}</span></Link></li>)}</ul>
        {entry.guide && <Link className="mt-4 block border-t border-navy/15 pt-4 text-sm font-semibold text-gold underline dark:border-white/20" href={entry.guide}>Read the related Insights guide</Link>}
        <Link className="mt-4 block bg-navy px-4 py-3 text-center text-sm font-semibold text-white dark:bg-gold" href={DIRECTORY_PATH}>Browse the Business Directory</Link>
      </aside>
    </div>
  </div>;
}
