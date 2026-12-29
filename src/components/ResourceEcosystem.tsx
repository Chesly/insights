import Link from "next/link";
import RelatedServiceLink from "./RelatedServiceLink";
import { COMMERCIAL_RESOURCES, solutionsFor, solutionUrl, publicToolUrl } from "@/lib/commercialResources";
import { CALCULATORS } from "@/lib/calculators";
import { getAllDownloads } from "@/lib/downloads";
import { getAllFacts } from "@/lib/facts";
import { getAllPosts } from "@/lib/posts";
import { RESOURCE_CLUSTERS, clustersFor, type ResourceKind } from "@/lib/resourceClusters";

// Hand-reviewed source-to-service matches; no keyword replacement or sitewide promotion.
const RELATED_SERVICES: Record<string, { href: string; before: string; label: string; after: string }> = {
  "articles:ai-is-becoming-a-practical-business-tool-for-south-african-entrepreneurs": { href: "https://chesly.tech/services/ai-business/", before: "If you want to turn repetitive customer follow-ups into a working system, explore", label: "WhatsApp and workflow automation", after: "." },
  "articles:why-your-website-should-exist-before-business-ready": { href: "https://chesly.tech/services/starter-website/", before: "If you are preparing to launch, Chesly.tech offers", label: "starter websites for small businesses", after: " with contact forms and search-friendly foundations." },
  "articles:what-if-kfc-rebranded-2026": { href: "https://chesly.tech/services/brand-identity/", before: "If you are considering a visual refresh for your own business, explore", label: "logo and brand identity design", after: "." },
  "articles:copyright-trademark-patent-trade-secret-four-types-of-intellectual-property": { href: "https://chesly.tech/services/brand-identity/", before: "When you are ready to develop your own visual assets, explore", label: "professional logo and brand identity design", after: ". Design is separate from legal IP registration." },
  "articles:how-to-register-on-the-cidb-and-start-winning-construction-tender": { href: "https://chesly.tech/services/company-profile-design/", before: "To present your real capabilities and completed projects to prospective clients, consider", label: "company profile and capability statement design", after: ". This does not replace CIDB registration or compulsory tender documents." },
  "articles:best-online-marketplaces-sell-products-south-africa": { href: "https://chesly.tech/services/ecommerce-website-design/", before: "If you are comparing marketplaces with an independent sales channel, explore", label: "building your own online store", after: " and budget for its operating costs." },
  "articles:takealot-vs-bob-shop-vs-facebook-marketplace": { href: "https://chesly.tech/services/ecommerce-website-design/", before: "If you want to compare these platforms with a store you manage independently, explore", label: "e-commerce website design", after: "." },
  "articles:start-facebook-marketplace-business-south-africa": { href: "https://chesly.tech/services/ecommerce-website-design/", before: "Once you have tested demand and are ready to operate your own catalogue and checkout, explore", label: "online store development", after: "." },
  "facts:company-name-vs-brand-name-different": { href: "https://chesly.tech/services/brand-identity/", before: "If you have chosen a trading name and need a consistent visual identity, explore", label: "logo and branding packages", after: "." },
  "facts:trademark-protects-brand-identity": { href: "https://chesly.tech/services/brand-identity/", before: "If you need original visual assets for your business, explore", label: "brand identity design", after: ". Trademark registration is a separate legal process." },
  "facts:google-doesnt-automatically-know-your-website": { href: "https://chesly.tech/services/starter-website/", before: "If you are building a new business site, explore", label: "website design with SEO foundations", after: ". No website package guarantees rankings or indexing." },
  "facts:ai-small-business-bigger-team-effect": { href: "https://chesly.tech/services/ai-business/", before: "For repetitive customer enquiries and lead capture, explore", label: "business workflow automation", after: "." },
  "facts:agentic-ai-explained-plain-terms": { href: "https://chesly.tech/services/ai-business/", before: "If your business is evaluating practical automated workflows, explore", label: "AI-assisted customer enquiry and workflow solutions", after: "." },
  "facts:website-more-than-online-business-card": { href: "https://chesly.tech/services/starter-website/", before: "If you need a site that can collect customer enquiries, explore", label: "small business website design", after: "." },
  "calculators:reseller-profit-calculator": { href: "https://chesly.tech/services/ecommerce-website-design/", before: "If you are considering selling through your own site, get a quote for", label: "an e-commerce website", after: " and include the costs in your profit estimates." },
  "calculators:reseller-monthly-profit-calculator": { href: "https://chesly.tech/services/ecommerce-website-design/", before: "When your monthly sales justify assessing a dedicated store, explore", label: "online store design", after: " and factor hosting, support and marketing into your budget." },
  "calculators:marketplace-seller-calculator": { href: "https://chesly.tech/services/ecommerce-website-design/", before: "For a comparison against selling directly, explore", label: "e-commerce website development", after: " and model your own store's payment, delivery and operating costs too." },
};

// On pages without an existing practical resource, recommend a useful free
// Insights tool before mentioning a commercial service. Other pages keep
// their already-curated calculators, downloads and related guides.
const READER_RESOURCES: Record<string, { href: string; before: string; label: string; after: string }> = {
  "facts:ai-small-business-bigger-team-effect": {
    href: "/tools/50-ai-prompts-for-south-african-entrepreneurs",
    before: "Start by identifying repetitive tasks and trying the",
    label: "free AI prompts for South African entrepreneurs", after: "."
  },
  "facts:agentic-ai-explained-plain-terms": {
    href: "/tools/50-ai-prompts-for-south-african-entrepreneurs",
    before: "If you are still getting comfortable with AI assistants before automating tasks, try the",
    label: "free business AI prompt guide", after: "."
  },
  "facts:website-more-than-online-business-card": {
    href: "/calculators/reseller-profit-calculator",
    before: "If your website will sell physical products, use the",
    label: "reseller profit calculator", after: " to estimate per-order profitability before committing to stock."
  }
};

type Resource = { href: string; title: string; label: string };

// Individual calculator-to-guide matches based on the reader's task.
// Keep delivery's existing dedicated Read next grid rather than repeating it.
const CALCULATOR_GUIDES: Record<string, string[]> = {
  "gauteng-invoice-checker": [
    "gauteng-ims-invoice-rejected-errors",
    "gauteng-ims-no-grv-goods-receipt-error",
    "how-to-submit-invoice-gauteng-ims"
  ],
  "business-tax-calculator": [
    "how-much-company-tax-south-africa-2027",
    "business-turnover-vs-taxable-profit-south-africa",
    "vat-tax-basics-online-sellers-south-africa-2027"
  ],
  "reseller-profit-calculator": [
    "how-to-calculate-reseller-profit-south-africa",
    "how-much-should-i-mark-up-a-product",
    "live-shopping-profit-margins-south-africa"
  ],
  "reseller-monthly-profit-calculator": [
    "how-many-products-sell-to-make-r10000-month-south-africa",
    "how-to-calculate-reseller-profit-south-africa",
    "live-shopping-profit-margins-south-africa"
  ],
  "marketplace-seller-calculator": [
    "calculate-marketplace-selling-fees-profit-south-africa",
    "takealot-amazon-makro-seller-comparison-south-africa-2027",
    "best-online-marketplaces-sell-products-south-africa"
  ],
  "delivery-fee-calculator": [
    "calculate-delivery-fees-online-store-south-africa",
    "quote-delivery-whatsapp-facebook-marketplace-south-africa"
  ],
  "business-loan-calculator": [
    "business-loan-monthly-repayments-south-africa",
    "purchase-order-funding-vs-business-loans"
  ],
  "tender-bid-no-bid": [
    "how-to-decide-government-tender-worth-bidding-south-africa",
    "government-rfq-submission-checklist-south-africa",
    "purchase-order-funding-vs-business-loans"
  ],
  "funding-readiness-assessment": [
    "how-to-prepare-business-purchase-order-funding",
    "how-to-qualify-purchase-order-funding-south-africa",
    "purchase-order-funding-rejected"
  ],
  "import-landed-cost-profit": [
    "calculate-alibaba-import-landed-cost-south-africa",
    "accio-vs-sourcingai-product-sourcing-south-africa-2027",
    "common-import-export-mistakes-south-africa"
  ],
  "vat-calculator": [
    "how-to-add-remove-vat-south-africa",
    "vat-tax-basics-online-sellers-south-africa-2027",
    "how-to-submit-invoice-gauteng-ims"
  ],
  "retention-calculator": [
    "calculate-construction-retention-progress-payment-south-africa",
    "construction-retention-cash-flow-release-south-africa",
    "how-to-register-on-the-cidb-and-start-winning-construction-tender"
  ],
  "tender-preference-points": [
    "how-to-calculate-80-20-90-10-tender-points-south-africa",
    "how-to-decide-government-tender-worth-bidding-south-africa"
  ]
};

// Server-rendered contextual links. No client-side fetch, tracking dependency,
// or guessed CMS URLs; unpublished or removed resources are omitted.
export default async function ResourceEcosystem({
  kind, slug, directory = false, topic,
}: { kind?: ResourceKind; slug?: string; directory?: boolean; topic?: string }) {
  const clusters = directory ? RESOURCE_CLUSTERS : topic ? RESOURCE_CLUSTERS.filter(c => c.title === topic) : kind && slug ? clustersFor(kind, slug) : [];
  const service = !directory && !topic && kind && slug ? RELATED_SERVICES[kind + ":" + slug] : undefined;
  const resource = !directory && !topic && kind && slug ? READER_RESOURCES[kind + ":" + slug] : undefined;
  const serviceLink = service ? (
    <>
      {resource && <p className="mt-6 text-sm leading-relaxed text-navy/80 dark:text-white/80">
        {resource.before}{" "}<Link href={resource.href} className="font-semibold text-gold underline underline-offset-2">{resource.label}</Link>{resource.after}
      </p>}
      <RelatedServiceLink {...service} />
    </>
  ) : null;
  const guideSlugs = !directory && !topic && kind === "calculators" && slug && slug !== "delivery-fee-calculator" ? CALCULATOR_GUIDES[slug] || [] : [];
  const hubs = !directory && !topic && kind && slug ? solutionsFor(kind, slug) : [];
  const solutionLinks = hubs.length > 0 ? <section className="my-6 border-t border-gold/20 pt-4">
    <h2 className="text-base font-bold text-navy dark:text-white">Explore the complete solution</h2>
    <ul className="mt-2 flex flex-wrap gap-3">{hubs.map(hub=><li key={hub.slug}><Link className="text-sm font-semibold text-gold hover:underline" href={solutionUrl(hub.slug)}>{hub.label} →</Link></li>)}</ul>
  </section> : null;
  if (!clusters.length && !guideSlugs.length) return <>{serviceLink}{solutionLinks}</>;
  const [posts, products, facts] = await Promise.all([
    getAllPosts(false, ["insights", "how-to", "coffee"]),
    getAllDownloads(),
    getAllFacts()
  ]);
  const postBySlug = new Map(posts.map(p => [p.slug.toLowerCase(), p]));
  const productBySlug = new Map(products.map(p => [p.slug, p]));
  const factBySlug = new Map(facts.map(f => [f.slug, f]));
  const guides: Resource[] = guideSlugs.flatMap(s => {
    const item = postBySlug.get(s);
    return item ? [{ href: "/" + (item.section || "insights") + "/" + item.slug, title: item.title, label: "Practical guide" }] : [];
  });
  const seen = new Set<string>([...guides.map(g => g.href), ...hubs.map(h=>solutionUrl(h.slug))]);
  const groups = clusters.map(c => {
    if (directory) seen.clear();
    const links: Resource[] = [
      ...COMMERCIAL_RESOURCES.filter(r => (r.topics as readonly string[]).includes(c.title) && !topic).map(r => ({href: "/business-resources/"+r.slug,title:r.title,label:"Solution hub"})),
      ...c.calculators.filter(s => !(kind === "calculators" && s === slug)).slice(0, 3).flatMap(s => {
        const item = CALCULATORS.find(x => x.slug === s);
        return item ? [{href: "/calculators/" + s, title: item.cardTitle, label: "Free calculator"}] : [];
      }),
      ...c.products.filter(s => !(kind === "products" && s === slug)).flatMap(s => {
        const item = productBySlug.get(s);
        return item ? [{href: publicToolUrl(item.slug), title: item.name, label: "Business tool"}] : [];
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
  if (!groups.length && !guides.length) return <>{serviceLink}{solutionLinks}</>;
  return (
    <>
    {serviceLink}
    {solutionLinks}
    {guides.length > 0 && <section className="my-8 border-t border-gold/20 pt-6">
      <h2 className="text-xl font-bold text-navy dark:text-white">Practical guides for this calculator</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map(guide => <li key={guide.href}>
          <Link href={guide.href} prefetch={false} className="block h-full border border-gold/20 p-4 text-sm font-semibold text-navy hover:border-gold focus-visible:outline-2 focus-visible:outline-gold dark:text-white">{guide.title} <span className="text-gold">→</span></Link>
        </li>)}
      </ul>
    </section>}
    {groups.length > 0 && <section className="my-8 border border-gold/20 bg-gold/5 p-5 sm:p-7">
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
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {group.links.map(link => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false} className="block h-full border border-gold/20 p-3 hover:border-gold focus-visible:outline-2 focus-visible:outline-gold">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-gold">{link.label}</span>
                  <span className="mt-1 block text-sm font-semibold text-navy dark:text-white">{link.title} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>}
    </>
  );
}
