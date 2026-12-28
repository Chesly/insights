import DirectoryIntro from "@/components/DirectoryIntro";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import PageHero from "@/components/PageHero";
import { getAllDownloads, pricing } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Business Tools & Excel Templates for South African SMEs",
  description: "Explore practical South African business tools and Excel templates for tenders, invoices, VAT, funding, payroll, stock and fleet costs.",
  alternates: { canonical: `${siteConfig.url}/tools` }
};

export const revalidate = 3600;

export default async function DownloadsPage() {
  const downloads = await getAllDownloads();

  return (
    <div>
      <PageHero
        title={siteConfig.pages.downloads.title}
        subtitle={siteConfig.pages.downloads.intro}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Business Tools" }]}
        backgroundImage="https://ik.imagekit.io/mkvu8hdr5/downloads_page.jpg"
      />
      <div className="container-page py-4 sm:py-5">
        <DirectoryIntro title="Find the right business tool">Prepare quotations, organise financial records, manage stock and track business running costs with practical South African templates. Compare free and paid products below. For quick figures, use the free calculators before downloading a toolkit.</DirectoryIntro>
          <div className="mb-6 grid items-stretch gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/tools/gauteng-government-invoice-guide" className="group flex flex-col">
              <h2 className="line-clamp-2 min-h-[2.75rem] font-semibold leading-snug text-navy group-hover:text-gold dark:text-white">Gauteng Government Invoice Submission Guide</h2>
              <div className="relative mt-3 aspect-[68/35] overflow-hidden bg-navy">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy via-[#213b64] to-[#86651c]">
                  <div className="flex items-center gap-3 border border-gold/60 bg-navy/60 px-5 py-3 text-white">
                    <span aria-hidden="true" className="text-4xl">🧾</span>
                    <div><span className="block text-xs font-bold uppercase tracking-widest text-gold">Gauteng IMS</span><span className="block text-sm font-semibold">Invoice Guide</span></div>
                  </div>
                </div>
                <span className="absolute left-2 top-2 bg-green-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-green-700">Free</span>
              </div>
              <p className="mt-3 line-clamp-3 min-h-[4rem] text-sm leading-relaxed text-navy/60 dark:text-white/60">Free PDF and PowerPoint training materials to help Gauteng government suppliers prepare, submit and track invoices.</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-gold">View Free Guide <span aria-hidden="true">→</span></span>
            </Link>
            <Link href="/tools/government-budget-opportunity-watch" className="group flex flex-col">
              <h2 className="line-clamp-2 min-h-[2.75rem] font-semibold leading-snug text-navy group-hover:text-gold dark:text-white">2027 Government Budget &amp; Opportunity Watch</h2>
              <div className="relative mt-3 aspect-[68/35] overflow-hidden bg-navy">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://ik.imagekit.io/mkvu8hdr5/images/South_African_government_procurement_office_-e-stHMozS.jpg" alt="South African government procurement office" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="pointer-events-none absolute inset-0 bg-navy/25" />
                <span className="absolute left-2 top-2 bg-green-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-green-700">Free</span>
              </div>
              <p className="mt-3 line-clamp-3 min-h-[4rem] text-sm leading-relaxed text-navy/60 dark:text-white/60">Follow key 2027 Budget dates, download the free calendar and research South African government spending opportunities.</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-gold">View Free Calendar <span aria-hidden="true">→</span></span>
            </Link>
          </div>
          <div className="mb-4 flex flex-wrap gap-3">
            <Link href="/business-directory" className="border border-gold/30 px-3 py-2 text-sm font-semibold text-gold">Business Directory — terms and documents</Link>
            <Link href="/calculators" className="border border-gold/30 px-3 py-2 text-sm font-semibold text-gold">Free business calculators</Link>
            <Link href="/business-resources/tender-preparation-tools-south-africa" className="border border-gold/30 px-3 py-2 text-sm font-semibold text-gold">Tender preparation tools</Link>
            <Link href="/business-resources/small-business-bookkeeping-tools-south-africa" className="border border-gold/30 px-3 py-2 text-sm font-semibold text-gold">Bookkeeping and payroll tools</Link>
          </div>
        {downloads.length === 0 ? (
          <p className="text-center text-navy/50 dark:text-white/50">
            No tools published yet — check back soon.
          </p>
        ) : (
          // Card order is deliberate: title first, then the standardized
          // featured photo (with the price/tier badge overlaid on it, not
          // competing for space above it), then description, then CTA.
          // line-clamp + min-height on title/description keep every card
          // the same height regardless of actual copy length, so a 4-up
          // grid stays uncluttered instead of degrading into a ragged
          // masonry look — see PRODUCT_CARD in ProductsTeaser too if this
          // ever needs to be shared.
          <div className="grid items-stretch gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {downloads.map((item) => {
              const p = pricing(item);
              return (
                <Link
                  key={item.id}
                  href={`/tools/${item.slug}`}
                  className="group flex flex-col"
                >
                  {/* Title first */}
                  <h2 className="line-clamp-2 min-h-[2.75rem] font-semibold leading-snug text-navy group-hover:text-gold dark:text-white">
                    {item.name}
                  </h2>

                  {/* Standardized featured photo with the price/tier badge overlaid */}
                  <div className="relative mt-3 aspect-[68/35] overflow-hidden bg-gold/5">
                    {item.thumbnailUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnailUrl}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-3xl">📄</div>
                    )}
                    <span
                      className={`absolute left-2 top-2 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                        p.state === "free"
                          ? "bg-green-50 text-green-700"
                          : p.state === "sale"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {p.state === "sale" ? (
                        <>
                          On Sale — R{p.price}{" "}
                          <span className="text-navy/30 line-through">R{p.compareAtPrice}</span>
                        </>
                      ) : (
                        p.label
                      )}
                    </span>
                  </div>

                  {/* Description — no heading label, standardized length */}
                  <p className="mt-3 line-clamp-3 min-h-[4rem] text-sm leading-relaxed text-navy/60 dark:text-white/60">
                    {item.description}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-gold">
                    View Product <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
      <div className="container-page"><ResourceEcosystem directory /></div>
    </div>
  );
}
