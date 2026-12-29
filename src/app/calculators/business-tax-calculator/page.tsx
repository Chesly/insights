import { CalculatorExample } from "@/components/CalculatorContext";
import { getAllSiteSettings } from "@/lib/settings";
import { calculatorImage } from "@/lib/calculators";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CompanyTaxCalculator from "@/components/CompanyTaxCalculator";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema, webApplicationSchema, faqSchema } from "@/lib/schema";

const title = "Business Tax Calculator South Africa 2026/27";
const description = "Estimate company income tax in rand using the standard 27% rate or qualifying Small Business Corporation tax brackets for 2026/27.";
const url = siteConfig.url + "/calculators/business-tax-calculator";
const sars = "https://www.sars.gov.za/tax-rates/income-tax/companies-trusts-and-small-business-corporations-sbc/";
const ADDITIONAL_FAQS = [{"question":"Is the business tax calculation based on turnover?","answer":"No. It uses annual taxable income, which may differ from turnover or accounting profit."},{"question":"Can every small company use the SBC rates?","answer":"No. The company must meet all section 12E qualification rules. Confirm eligibility with SARS before selecting SBC."}];
export const metadata: Metadata = {title:{absolute:title},description,alternates:{canonical:url}};
export default async function BusinessTaxPage() {
 return <div>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema([{name:"Home",url:siteConfig.url},{name:"Calculators",url:siteConfig.url+"/calculators"},{name:title,url}]))}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(webApplicationSchema({name:title,url,description,applicationCategory:"FinanceApplication",featureList:["Standard company income tax","Qualifying SBC income tax","Effective tax rate in rand"]}))}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema(ADDITIONAL_FAQS))}} />
<PageHero backgroundImage={calculatorImage("business-tax-calculator", await getAllSiteSettings())} title={"Business Tax Calculator South Africa 2026/27"} subtitle={"Estimate annual company income tax, income after tax and effective tax rate using the standard or qualifying SBC rates for 2026/27."} breadcrumbs={[{label:"Home",href:"/"},{label:"Calculators",href:"/calculators"},{label:"Business Tax Calculator"}]}/>
  <main className="container-page py-8"><div className="w-full space-y-6">
   <CalculatorExample slug="business-tax-calculator" />
          <CompanyTaxCalculator/>
   <section className="space-y-3"><h2 className="text-xl font-bold">How to calculate business tax in South Africa</h2><p>For a standard company, multiply taxable income by 27% for assessment years ending 1 April 2026 to 31 March 2027. Companies that qualify as Small Business Corporations (SBCs) apply the progressive rates below. For example, on R350,000 taxable income, standard company tax is R94,500; a qualifying SBC estimate is R17,570.</p>
   <div className="overflow-x-auto"><table className="w-full border-collapse text-sm"><caption className="text-left font-semibold py-2">SBC rates for the applicable 2026/27 year of assessment</caption><thead><tr><th className="border border-gold/20 p-2 text-left">Taxable income (R)</th><th className="border border-gold/20 p-2 text-left">Tax</th></tr></thead><tbody>{[["0–99,000","0%"],["99,001–365,000","7% above R99,000"],["365,001–550,000","R18,620 + 21% above R365,000"],["Over 550,000","R57,470 + 27% above R550,000"]].map(([band,rate])=><tr key={band}><td className="border border-gold/20 p-2">{band}</td><td className="border border-gold/20 p-2">{rate}</td></tr>)}</tbody></table></div>
   <p>Source: <a className="text-gold underline" href={sars}>SARS company and SBC income tax rates</a>. SBC eligibility is subject to all statutory conditions, not merely business size. Confirm under section 12E with SARS or a registered tax practitioner.</p></section>
   <section className="space-y-3"><h2 className="text-xl font-bold">What if I am a sole proprietor?</h2><p>A sole proprietor reports business income in their individual income tax return. This company calculator does not cover personal income tax, turnover tax, special rates, assessed loss rules or tax credits. See our <Link className="text-gold underline" href="/facts/sole-proprietor-vs-company-personal-liability">guide to business structures</Link> and <Link className="text-gold underline" href="/facts/tax-number-vs-vat-number-different">tax number versus VAT number</Link>.</p><p>For general planning only; check taxable income and the applicable year with your tax practitioner. The calculation is not a tax return or SARS assessment.</p></section>
   <section className="mt-8 space-y-3"><h2 className="text-xl font-bold">Frequently asked questions</h2>{ADDITIONAL_FAQS.map(f=><details key={f.question} className="border border-gold/20 p-3"><summary className="font-semibold cursor-pointer">{f.question}</summary><p className="mt-2 text-sm">{f.answer}</p></details>)}</section>
      <ResourceEcosystem kind="calculators" slug="business-tax-calculator"/>
  </div></main>
 </div>;
}
