import { breadcrumbSchema, webApplicationSchema, faqSchema } from "@/lib/schema";
import { CalculatorExample, CalculatorReference } from "@/components/CalculatorContext";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ResourceEcosystem from "@/components/ResourceEcosystem";
import { siteConfig } from "@/lib/siteConfig";
import InvoiceChecker from "./InvoiceChecker";
import { getAllSiteSettings } from "@/lib/settings";
import { calculatorImage } from "@/lib/calculators";

const ADDITIONAL_FAQS = [{"question":"Can I check my Gauteng invoice payment status here?","answer":"No. This tool checks details you enter; use the official Gauteng IMS vendor portal to view actual status."},{"question":"Does the checker upload my invoice?","answer":"No. The checks run in your browser. Do not enter confidential invoice or banking information."},{"question":"Does passing the checks guarantee acceptance?","answer":"No. Verify current IMS instructions and the purchase order before submitting."}];
export const metadata: Metadata = {
  title: "Gauteng Government Invoice Checker – Free Online Tool",
  description: "Check invoice numbers, PO numbers, VAT, totals, dates and receipts before submitting to Gauteng IMS. Free checker; not a payment-status lookup.",
  alternates: { canonical: `${siteConfig.url}/calculators/gauteng-invoice-checker` }
};
export default async function Page() {
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(webApplicationSchema({name:"Gauteng Government Invoice Checker",url:siteConfig.url+"/calculators/gauteng-invoice-checker",description:"Check a Gauteng government supplier invoice for number, PO, date, VAT, total and receipt issues before IMS submission. It flags possible errors; it cannot check government payment status.",applicationCategory:"BusinessApplication",featureList:["Invoice and PO format checks","Invoice dates","VAT and total checks","Goods receipt checks"]}))}} />
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema([{name:"Home",url:siteConfig.url},{name:"Calculators",url:siteConfig.url+"/calculators"},{name:"Gauteng Government Invoice Checker",url:siteConfig.url+"/calculators/gauteng-invoice-checker"}]))}} />
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema(ADDITIONAL_FAQS))}} />
<PageHero backgroundImage={calculatorImage("gauteng-invoice-checker", await getAllSiteSettings())} title={"Gauteng Government Invoice Checker"} subtitle={"Check a Gauteng government supplier invoice for number, PO, date, VAT, total and receipt issues before IMS submission. It flags possible errors; it cannot check government payment status."} breadcrumbs={[{label:"Home",href:"/"},{label:"Calculators",href:"/calculators"},{label:"Invoice Checker"}]}/>
    <div className="container-page py-8">
      <CalculatorExample slug="gauteng-invoice-checker" />
          <InvoiceChecker/>
          <CalculatorReference slug="gauteng-invoice-checker" />
      <section className="mt-10 space-y-4 text-sm leading-relaxed text-navy/75 dark:text-white/75">
        <h2 className="text-xl font-bold text-navy dark:text-white">What this checker can and cannot do</h2>
        <p>It checks the details you enter against published Gauteng IMS guidance dated March 2025. It cannot access government records, check your tax compliance, verify a purchase order or guarantee acceptance or payment. Verify the latest rules on the official portal before submitting.</p>
        <p>All checks run in your browser. This page does not upload or save the information you enter. Avoid entering bank details, identity numbers or confidential invoice content.</p>
        <h2 className="text-xl font-bold text-navy dark:text-white">More free Gauteng invoice resources</h2>
        <p><Link className="text-gold underline" href="/tools/gauteng-government-invoice-submission-guide">Download the PDF and PowerPoint training guide</Link> or <Link className="text-gold underline" href="/how-to/how-to-submit-invoice-gauteng-ims">read the step-by-step invoice submission guide</Link>.</p>
        <p>Official portal: <a className="text-gold underline" href="https://gautenginvoice.co.za/vendors" target="_blank" rel="noopener noreferrer">Gauteng Invoice Management System</a>.</p>
      </section>
      <section className="mt-8 space-y-3"><h2 className="text-xl font-bold">Frequently asked questions</h2>{ADDITIONAL_FAQS.map(f=><details key={f.question} className="border border-gold/20 p-3"><summary className="font-semibold cursor-pointer">{f.question}</summary><p className="mt-2 text-sm">{f.answer}</p></details>)}</section>
      <ResourceEcosystem kind="calculators" slug="gauteng-invoice-checker" />
    </div>
  </main>;
}
