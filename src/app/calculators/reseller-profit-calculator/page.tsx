import { CalculatorExample, CalculatorReference } from "@/components/CalculatorContext";
import { getAllSiteSettings } from "@/lib/settings";
import { calculatorImage } from "@/lib/calculators";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ResellerProfitCalculator from "@/components/ResellerProfitCalculator";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema, faqSchema, webApplicationSchema } from "@/lib/schema";
const title="Reseller Profit Calculator South Africa";
const description="Calculate real reseller profit, courier costs, marketplace fees, break-even price and order margin for Facebook Marketplace, Takealot and Makro sellers.";
const url=siteConfig.url+"/calculators/reseller-profit-calculator";
const faq=[
{question:"How do I calculate reseller profit?",answer:"Subtract product cost, sourcing, packaging, outbound delivery, platform and payment fees, expected returns from the total amount collected from the customer."},
{question:"Can I use this for Takealot or Makro?",answer:"Yes. Enter your current category commission and other actual fulfilment, subscription, payment and handling fees. The calculator does not assume a universal marketplace fee."},
{question:"What if the customer pays for courier delivery?",answer:"Enter the amount charged to the customer and the actual outbound courier expense separately. Any difference changes profit, and percentage payment fees may apply to the delivery charge."},
{question:"Does this calculate VAT and income tax?",answer:"No. Enter costs and revenue on a consistent basis, excluding VAT you can recover or including VAT where it is a real cost to you. This is a pre-income-tax estimate; consult a qualified adviser if needed."},
{question:"What is break-even selling price?",answer:"It is the minimum price per item needed to cover modelled costs, percentage fees and shipping charge."},
{question:"Can shopping runners use the calculator?",answer:"Yes, enter the customer's total product selling price including the runner fee and the real sourcing cost. Alternatively use the runner fee guide for a purchase-on-request service model."},
{question:"Are the courier prices live?",answer:"No. The optional reference prices were checked on 16 December 2026. Use your actual quotation, and confirm packaging restrictions and current delivery terms."}
];
export const metadata:Metadata={title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"website"}};
export default async function Page(){return <div>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema([{name:"Home",url:siteConfig.url},{name:"Calculators",url:siteConfig.url+"/calculators"},{name:title,url}]))}}/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(webApplicationSchema({name:title,url,description,applicationCategory:"BusinessApplication",featureList:["Courier cost","Marketplace and payment fees","Net contribution and margin","Break-even price","Target price"]}))}}/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema(faq))}}/>
<PageHero backgroundImage={calculatorImage("reseller-profit-calculator", await getAllSiteSettings())} title={"Reseller Profit Calculator South Africa"} subtitle={"Calculate profit per order, margin and break-even selling price after sourcing, courier, packaging, platform and payment costs."} breadcrumbs={[{label:"Home",href:"/"},{label:"Calculators",href:"/calculators"},{label:"Reseller Profit Calculator"}]}/>
<main className="container-page py-10"><div className="mx-auto max-w-3xl"><CalculatorExample slug="reseller-profit-calculator" />
          <ResellerProfitCalculator/>
          <CalculatorReference slug="reseller-profit-calculator" />
<section className="mt-10"><h2 className="text-xl font-bold">From wholesale price to actual profit</h2><p className="mt-3">A product bought for R150 and sold for R250 appears to leave R100. Add R15 sourcing, R10 packaging and R59.95 delivery paid by you, and only R15.05 remains before other fees. Use the calculator to decide what you can afford to spend on delivery or fees, and what selling price you need.</p><p className="mt-3">This is for domestic reselling, including Facebook Marketplace, WhatsApp selling, Takealot, Makro and independent online shops. For overseas sourcing use our <Link className="font-semibold text-gold" href="/calculators/import-landed-cost-profit">import landed cost calculator</Link> first.</p></section>
<section className="mt-8 border-t border-navy/10 pt-6 dark:border-white/10"><h2 className="text-xl font-bold">Learn more about selling and shipping</h2><ul className="mt-3 space-y-2">{[
["Estimate monthly reseller operating profit","/calculators/reseller-monthly-profit-calculator"],["Compare marketplace selling costs","/calculators/marketplace-seller-calculator"],["Compare affordable South African couriers","/insights/cheapest-courier-south-africa-paxi-pudo-postnet-aramex"],["Shopping runner fees and profit","/insights/shopping-runner-fees-profit-south-africa"],["Start a Facebook Marketplace business","/how-to/start-facebook-marketplace-business-south-africa"],["Social commerce and reselling guides","/category/social-commerce-reselling"]].map(([label,href])=><li key={href}><Link className="font-semibold text-gold" href={href}>{label}</Link></li>)}</ul></section>
<section className="mt-8"><h2 className="text-xl font-bold">Frequently asked questions</h2><div className="mt-4 space-y-3">{faq.map(x=><details className="border border-navy/10 p-4 dark:border-white/10" key={x.question}><summary className="cursor-pointer font-semibold">{x.question}</summary><p className="mt-3 text-sm leading-relaxed">{x.answer}</p></details>)}</div></section><ResourceEcosystem kind="calculators" slug="reseller-profit-calculator"/></div></main></div>}
