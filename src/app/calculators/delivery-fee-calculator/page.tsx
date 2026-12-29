import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import DeliveryFeeCalculator from "@/components/DeliveryFeeCalculator";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import { getAllSiteSettings } from "@/lib/settings";
import { calculatorImage } from "@/lib/calculators";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema, faqSchema, webApplicationSchema } from "@/lib/schema";

const title = "Delivery Fee Calculator South Africa";
const description = "Work out what to charge for delivery. Compare PAXI, Courier Guy lockers, PostNet and Aramex, add packaging and travel, and copy a message for your customer.";
const url = siteConfig.url + "/calculators/delivery-fee-calculator";
const faq = [
  { question: "How much should I charge for delivery?", answer: "At least the courier price plus packaging, your share of the trip to drop off, and any payment fee on the delivery charge. Round up, not down." },
  { question: "Why does a slightly smaller parcel cost less?", answer: "Lockers and bags are priced by size. Losing a few centimetres can move a parcel into a cheaper size." },
  { question: "Are these live courier prices?", answer: "No. Each option shows its source type and the date it was checked. Confirm the price with the courier before you send." },
];
export const metadata: Metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } };

export default async function Page() {
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: siteConfig.url }, { name: "Calculators", url: siteConfig.url + "/calculators" }, { name: title, url }])) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema({ name: title, url, description, applicationCategory: "BusinessApplication", featureList: ["Parcel fit check", "Courier cost comparison", "Delivery fee", "Customer message"] })) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faq)) }} />
    <PageHero backgroundImage={calculatorImage("delivery-fee-calculator", await getAllSiteSettings())} title={title} subtitle="Find the option that fits your parcel, see the real cost and know what to charge." breadcrumbs={[{ label: "Home", href: "/" }, { label: "Calculators", href: "/calculators" }, { label: "Delivery Fee Calculator" }]} />
    <div className="container-page py-10"><div className="mx-auto max-w-3xl">
      <DeliveryFeeCalculator />
      <section className="mt-8 border-t border-navy/10 pt-6 dark:border-white/10"><h2 className="text-xl font-bold">Read next</h2><ul className="mt-3 space-y-2">
        <li><Link className="font-semibold text-gold" href="/insights/cheapest-courier-south-africa-paxi-pudo-postnet-aramex">Compare affordable South African couriers</Link></li>
        <li><Link className="font-semibold text-gold" href="/calculators/reseller-profit-calculator">Reseller profit calculator</Link></li>
      </ul></section>
      <section className="mt-8"><h2 className="text-xl font-bold">Frequently asked questions</h2><div className="mt-4 space-y-3">{faq.map(x => <details className="border border-navy/10 p-4 dark:border-white/10" key={x.question}><summary className="cursor-pointer font-semibold">{x.question}</summary><p className="mt-3 text-sm leading-relaxed">{x.answer}</p></details>)}</div></section>
      <ResourceEcosystem kind="calculators" slug="delivery-fee-calculator" />
    </div></div>
  </div>;
}
