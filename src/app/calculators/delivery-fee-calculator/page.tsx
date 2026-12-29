import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorExample, CalculatorReference } from "@/components/CalculatorContext";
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
  { question: "What is volumetric weight?", answer: "It estimates how much space a parcel takes up. For PostNet2PostNet, multiply packed length, width and height in centimetres and divide by 5,000; the larger of actual and volumetric weight determines the charge." },
  { question: "Can I offer free delivery?", answer: "Yes, but delivery still costs money. Select Free delivery to estimate how much to add to your product price so the delivery cost and percentage fees are covered." },
  { question: "Are these live courier prices?", answer: "No. Each option shows its source type and the date it was checked. Confirm the price with the courier before you send." },
];
export const metadata: Metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website", images: ["https://ik.imagekit.io/mkvu8hdr5/insights/delivery-fee-calculator.jpg"] } };

export default async function Page() {
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: siteConfig.url }, { name: "Calculators", url: siteConfig.url + "/calculators" }, { name: title, url }])) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema({ name: title, url, description, applicationCategory: "BusinessApplication", featureList: ["Parcel fit check", "Courier cost comparison", "Delivery fee", "Customer message"] })) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faq)) }} />
    <PageHero backgroundImage={calculatorImage("delivery-fee-calculator", await getAllSiteSettings())} title={title} subtitle="Find the option that fits your parcel, see the real cost and know what to charge." breadcrumbs={[{ label: "Home", href: "/" }, { label: "Calculators", href: "/calculators" }, { label: "Delivery Fee Calculator" }]} />
    <div className="container-page py-10">
      <section className="mb-6 space-y-3"><h2 className="text-xl font-bold">What does the delivery fee calculator do?</h2><p>Use this free South African delivery fee calculator to work out what to charge a customer for sending a parcel. Enter the dimensions and weight of your packed product, compare estimated courier options, then add packaging, your share of the drop-off trip, any surcharge and payment processing fees. The tool shows the estimated cost per order and how much to charge to cover it, earn a margin, share the cost or include delivery in the product price.</p><p>It is designed for shopping runners, WhatsApp and Facebook Marketplace sellers, resellers and small online shops. Enter your own courier quote if your service is not listed. Prices are estimates, not live bookings or guaranteed quotes.</p></section>
      <section className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-gold/30 bg-gold/5 p-4"><div className="max-w-lg"><h2 className="font-bold">Keep this calculator on your phone</h2><p className="mt-1 text-sm">Install the dedicated delivery calculator app and use it offline after its first online setup. Saved courier rates are estimates; confirm current rates before sending.</p></div><a href="/delivery-calculator/index.html" className="bg-gold px-4 py-3 font-semibold text-white">Open / install calculator app</a></section>
      <CalculatorExample slug="delivery-fee-calculator" />
      <DeliveryFeeCalculator />
      <CalculatorReference slug="delivery-fee-calculator" />
      <section className="mt-8 border-t border-navy/10 pt-6 dark:border-white/10"><h2 className="text-xl font-bold">Read next</h2><ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li><Link className="font-semibold text-gold" href="/how-to/calculate-delivery-fees-online-store-south-africa">How to calculate delivery fees for your online store</Link></li>
        <li><Link className="font-semibold text-gold" href="/how-to/quote-delivery-whatsapp-facebook-marketplace-south-africa">How to quote delivery on WhatsApp and Facebook Marketplace</Link></li>
        <li><Link className="font-semibold text-gold" href="/insights/cheapest-courier-south-africa-paxi-pudo-postnet-aramex">Compare affordable South African couriers</Link></li>
        <li><Link className="font-semibold text-gold" href="/calculators/reseller-profit-calculator">Reseller profit calculator</Link></li>
        <li><Link className="font-semibold text-gold" href="/calculators/reseller-monthly-profit-calculator">Monthly reseller profit calculator</Link></li>
        <li><Link className="font-semibold text-gold" href="/insights/accio-vs-sourcingai-product-sourcing-south-africa-2027">Compare AI product sourcing with Accio and SourcingAI</Link></li>
        <li><Link className="font-semibold text-gold" href="/insights/shopping-runner-fees-profit-south-africa">Shopping runner fees and real profit</Link></li>
        <li><Link className="font-semibold text-gold" href="/insights/pargo-pudo-courier-guy-delivery-options-south-africa-2027">Choose collection or door delivery</Link></li>
      </ul></section>
      <section className="mt-8"><h2 className="text-xl font-bold">Frequently asked questions</h2><div className="mt-4 space-y-3">{faq.map(x => <details className="border border-navy/10 p-4 dark:border-white/10" key={x.question}><summary className="cursor-pointer font-semibold">{x.question}</summary><p className="mt-3 text-sm leading-relaxed">{x.answer}</p></details>)}</div></section>
      <ResourceEcosystem kind="calculators" slug="delivery-fee-calculator" />
    </div>
  </div>;
}
