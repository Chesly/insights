import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SolutionDirectory from "@/components/SolutionDirectory";
import { COMMERCIAL_RESOURCES, solutionUrl } from "@/lib/commercialResources";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema, collectionPageSchema, itemListSchema } from "@/lib/schema";

const title = "Business Solutions & Practical Resources South Africa";
const description = "Find South African guides, calculators and downloadable tools organised by the business or financial problem you need to solve.";
const url = siteConfig.url + "/business-resources";
export const metadata: Metadata = {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"website"}};
export default function BusinessSolutionsPage() {
  const list = itemListSchema(COMMERCIAL_RESOURCES.map(hub => ({name:hub.title,url:siteConfig.url+solutionUrl(hub.slug)})));
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({...collectionPageSchema(title,url,description), "@id":url+"#webpage",mainEntity:{"@id":url+"#solutions"}})}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({...list,"@id":url+"#solutions"})}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema([{name:"Home",url:siteConfig.url},{name:"Business Solutions",url}]))}}/>
    <PageHero title={title} subtitle={description} breadcrumbs={[{label:"Home",href:"/"},{label:"Business Solutions"}]}/>
    <main className="container-page py-8">
      <p className="leading-relaxed">Chesly.Tech Insights brings business research, practical guides, free calculators and downloadable tools together for South African entrepreneurs, small businesses and people managing their own finances. Choose a topic to learn how to approach the problem, run the numbers and select an appropriate tool.</p>
      <SolutionDirectory/>
      <p className="mt-6 text-sm">Prefer browsing by resource type? Explore all <Link href="/calculators" className="text-gold underline">free calculators</Link>, <Link href="/tools" className="text-gold underline">business tools</Link> or <Link href="/how-to" className="text-gold underline">how-to guides</Link>.</p>
    </main>
  </div>;
}
