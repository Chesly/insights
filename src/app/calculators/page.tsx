import DirectoryIntro from "@/components/DirectoryIntro";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import PageHero from "@/components/PageHero";
import ProductsTeaser from "@/components/ProductsTeaser";
import { getAllSiteSettings } from "@/lib/settings";
import { CALCULATORS, calculatorImage } from "@/lib/calculators";
import { breadcrumbSchema, collectionPageSchema, itemListSchema } from "@/lib/schema";

const PAGE_URL = `${siteConfig.url}/calculators`;

export const metadata: Metadata = {
  title: "Free South African Business Calculators | VAT & Funding",
  description:
    "Calculate company tax, VAT, tender preference points, business loan repayments, funding readiness, import costs and retention with free South African business calculators.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Free South African Business Calculators | VAT & Funding",
    description:
      "Free calculators for South African tender decisions and preference points, funding, loan repayments, imports, VAT, and progress payments.",
    url: PAGE_URL,
    type: "website"
  },
  twitter: { card: "summary_large_image" }
};

export default async function CalculatorsHubPage() {
  const settings = await getAllSiteSettings();
  const crumbs = breadcrumbSchema([
    { name: "Home", url: siteConfig.url },
    { name: "Calculators", url: PAGE_URL }
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            collectionPageSchema(
              "Free South African Business Calculators | VAT & Funding",
              PAGE_URL,
              "Free, no-signup calculators built for South African small businesses."
            )
          )
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListSchema(
              CALCULATORS.map((c) => ({ name: c.title, url: `${siteConfig.url}/calculators/${c.slug}` }))
            )
          )
        }}
      />

      <PageHero
        title="Free Business Calculators"
        fullWidthSubtitle
        subtitle="Quick, practical tools for real South African business decisions. No signup, no upload — everything runs right here in your browser."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Calculators" }]}
      />

      <div className="container-page py-4 sm:py-5">
        <DirectoryIntro title="Choose the right calculator for your business">Preparing a government tender? Start with the tender bid and preference points calculators. Planning cash flow? Use the VAT, loan repayment or retention calculators. If you are applying for business funding, start with funding readiness. Results are planning estimates; check the applicable tender documents, tax rules and lender terms before making decisions.</DirectoryIntro>
        <div className="mb-5 border border-gold/20 p-4 text-sm leading-relaxed"><h2 className="font-semibold text-navy dark:text-white">How do I calculate business tax in South Africa?</h2><p className="mt-2">Start with taxable income, not total sales. Apply the tax rules for your business structure and year of assessment. Companies and qualifying Small Business Corporations use different rates; sole traders are taxed in their individual capacity. Estimate company income tax with the <Link href="/calculators/business-tax-calculator" className="font-semibold text-gold hover:underline">business tax calculator</Link>, or use the <Link href="/calculators/vat-calculator" className="font-semibold text-gold hover:underline">VAT calculator</Link> for a VAT-inclusive or exclusive price.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CALCULATORS.map((c) => (
            <Link
              key={c.slug}
              href={`/calculators/${c.slug}`}
              className="group flex flex-col border border-navy/10 p-6 transition-colors hover:border-gold dark:border-white/10"
            >
              <div className="-mx-6 -mt-6 h-[76px] overflow-hidden bg-gold/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={calculatorImage(c.slug, settings)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
              <h2 className="mt-4 font-semibold leading-snug text-navy group-hover:text-gold dark:text-white">
                {c.cardTitle}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/60 dark:text-white/60">
                {c.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-gold">
                Open Calculator <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="container-page"><ResourceEcosystem directory /></div>
      <ProductsTeaser />
    </div>
  );
}
