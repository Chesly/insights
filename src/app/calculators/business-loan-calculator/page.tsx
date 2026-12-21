import { getAllSiteSettings } from "@/lib/settings";
import { calculatorImage } from "@/lib/calculators";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BusinessLoanCalculator from "@/components/BusinessLoanCalculator";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import { siteConfig } from "@/lib/siteConfig";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/schema";
const title = "Business Loan Repayment Calculator South Africa";
const description = "Estimate monthly business loan repayments, total interest and total repayment in rand with this free South African business loan calculator. No signup.";
const url = siteConfig.url + "/calculators/business-loan-calculator";
export const metadata: Metadata = {title,description,alternates:{canonical:url}};
export default async function LoanPage(){
  return <div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(webApplicationSchema({name:title,url,description,applicationCategory:"BusinessApplication",featureList:["Monthly repayment estimate","Total repayment","Total interest"]}))}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema([{name:"Home",url:siteConfig.url},{name:"Calculators",url:siteConfig.url+"/calculators"},{name:title,url}]))}} />
    <PageHero backgroundImage={calculatorImage("business-loan-calculator", await getAllSiteSettings())} title={title} subtitle={description} breadcrumbs={[{label:"Home",href:"/"},{label:"Calculators",href:"/calculators"},{label:"Business Loan Calculator"}]} />
    <div className="container-page py-8"><div className="mx-auto max-w-2xl">
      <p className="mb-5">Enter the loan amount, interest rate and repayment term supplied by your lender. Compare different terms before deciding whether repayment fits your business cash flow.</p>
      <BusinessLoanCalculator />
      <h2 className="mt-8 text-xl font-bold">How is the repayment calculated?</h2>
      <p className="mt-3">For a standard reducing-balance loan with equal monthly payments, monthly repayment = P × r ÷ (1 − (1 + r)⁻ⁿ), where P is principal in rand, r is the nominal annual rate divided by 1,200, and n is the number of months. At zero interest, repayment is principal divided by months.</p>
      <h2 className="mt-6 text-xl font-bold">Does the estimate include lender fees?</h2>
      <p className="mt-3">No. Setup fees, monthly service fees, insurance, variable rates and other charges can change the actual repayment. Request a written quotation from your lender. This calculator is not a loan offer, eligibility assessment or financial advice.</p>
      <ResourceEcosystem kind="calculators" slug="business-loan-calculator" />
    </div></div>
  </div>;
}
