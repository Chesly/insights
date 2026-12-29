import { CalculatorExample, CalculatorReference } from "@/components/CalculatorContext";
import { getAllSiteSettings } from "@/lib/settings";
import { calculatorImage } from "@/lib/calculators";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BusinessLoanCalculator from "@/components/BusinessLoanCalculator";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema, webApplicationSchema, faqSchema } from "@/lib/schema";
const title = "Business Loan Repayment Calculator South Africa";
const description = "Estimate monthly business loan repayments, total interest and total repayment in rand with this free South African business loan calculator. No signup.";
const url = siteConfig.url + "/calculators/business-loan-calculator";
const ADDITIONAL_FAQS = [{"question":"Does this estimate include lender fees or insurance?","answer":"No. The equal-payment estimate excludes setup fees, service fees, insurance and rate changes."},{"question":"Can I compare a longer repayment term?","answer":"Yes. Enter a different term in months, then compare monthly repayment and total interest. Check the lender's written quotation."}];
export const metadata: Metadata = {title,description,alternates:{canonical:url}};
export default async function LoanPage(){
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(webApplicationSchema({name:title,url,description,applicationCategory:"BusinessApplication",featureList:["Monthly repayment estimate","Total repayment","Total interest"]}))}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema([{name:"Home",url:siteConfig.url},{name:"Calculators",url:siteConfig.url+"/calculators"},{name:title,url}]))}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema(ADDITIONAL_FAQS))}} />
<PageHero backgroundImage={calculatorImage("business-loan-calculator", await getAllSiteSettings())} title={"Business Loan Repayment Calculator South Africa"} subtitle={"Enter a loan amount, annual interest rate and term to estimate monthly repayments, interest and total repayment in rand, excluding lender fees."} breadcrumbs={[{label:"Home",href:"/"},{label:"Calculators",href:"/calculators"},{label:"Business Loan Calculator"}]} />
    <div className="container-page py-8"><div className="mx-auto max-w-2xl">
      <CalculatorExample slug="business-loan-calculator" />
          <BusinessLoanCalculator />
          <CalculatorReference slug="business-loan-calculator" />
      <h2 className="mt-8 text-xl font-bold">How is the repayment calculated?</h2>
      <p className="mt-3">For a standard reducing-balance loan with equal monthly payments, monthly repayment = P × r ÷ (1 − (1 + r)⁻ⁿ), where P is principal in rand, r is the nominal annual rate divided by 1,200, and n is the number of months. At zero interest, repayment is principal divided by months.</p>
      <p className="mt-3 text-sm">This calculator is not a loan offer, eligibility assessment or financial advice. Request a written quotation from your lender.</p>
      <section className="mt-8 space-y-3"><h2 className="text-xl font-bold">Frequently asked questions</h2>{ADDITIONAL_FAQS.map(f=><details key={f.question} className="border border-gold/20 p-3"><summary className="font-semibold cursor-pointer">{f.question}</summary><p className="mt-2 text-sm">{f.answer}</p></details>)}</section>
      <ResourceEcosystem kind="calculators" slug="business-loan-calculator" />
    </div></div>
  </div>;
}
