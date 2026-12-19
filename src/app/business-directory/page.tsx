import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import BusinessDirectorySearch from "@/components/BusinessDirectorySearch";
import { DIRECTORY_PATH, DIRECTORY_ENTRIES, directoryUrl } from "@/lib/businessDirectory";
import { siteConfig } from "@/lib/siteConfig";

const title = "South African Business Directory: Terms, Forms & Documents";
const description = "Find meanings, practical uses and examples of South African business terms, registration, tenders, funding, accounting, employment, licences, standards, contracts and trade documents.";
const url = siteConfig.url + DIRECTORY_PATH;
export const metadata: Metadata = { title, description, alternates:{canonical:url}, openGraph:{title,description,url,type:"website"} };

export default function BusinessDirectoryPage() {
  const schema = {"@context":"https://schema.org","@type":"DefinedTermSet",name:"South African Business Directory",description,url,hasDefinedTerm:DIRECTORY_ENTRIES.map(e=>({"@type":"DefinedTerm",name:e.term,description:e.definition,url:siteConfig.url+directoryUrl(e.slug)}))};
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <PageHero title="Business Directory" subtitle="South African business terms, documents and institutions explained." breadcrumbs={[{label:"Home",href:"/"},{label:"Business Tools",href:"/tools"},{label:"Business Directory"}]}/>
    <div className="container-page py-6 sm:py-8">
      <p className="mb-5 text-base leading-relaxed">Not sure what a business abbreviation means, who issues a purchase order, or when a tax return is needed? Search our practical South African reference, covering registration, procurement, funding, bookkeeping, tax, payroll, employment, licences, standards, contracts and logistics.</p>
      <BusinessDirectorySearch/>
      <details className="mt-8 border border-navy/15 p-4 dark:border-white/20 sm:p-5">
        <summary className="cursor-pointer font-semibold text-gold">Complete A–Z index ({DIRECTORY_ENTRIES.length} terms)</summary>
        <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {[...DIRECTORY_ENTRIES].sort((a,b)=>a.term.localeCompare(b.term,"en-ZA",{numeric:true})).map(e=><li key={e.slug}><Link prefetch={false} className="block text-navy hover:text-gold hover:underline dark:text-white" href={directoryUrl(e.slug)}>{e.term}{e.term !== e.fullName ? " — " + e.fullName : ""}</Link></li>)}
        </ul>
      </details>
      <section className="mt-10 border-t border-navy/15 pt-6 dark:border-white/20">
        <h2 className="text-xl font-bold">Need more practical help?</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link className="border border-gold/30 px-4 py-3 text-sm font-semibold text-gold" href="/insights/tender-rfq-po-guide">Tender, RFQ and PO guide</Link>
          <Link className="border border-gold/30 px-4 py-3 text-sm font-semibold text-gold" href="/insights/sbd-forms-and-local-content-annexures-south-africa">SBD forms and local content guide</Link>
          <Link className="border border-gold/30 px-4 py-3 text-sm font-semibold text-gold" href="/tools">Business tools and templates</Link>
          <Link className="border border-gold/30 px-4 py-3 text-sm font-semibold text-gold" href="/calculators">Free calculators</Link>
        </div>
        <p className="mt-5 text-sm text-navy/65 dark:text-white/65">This is an educational reference, not a listing of individual businesses. Always verify requirements in your own tender, contract or applicable official guidance.</p>
      </section>
    </div>
  </div>;
}
