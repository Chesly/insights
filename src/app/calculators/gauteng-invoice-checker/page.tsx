import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { siteConfig } from "@/lib/siteConfig";
import InvoiceChecker from "./InvoiceChecker";
import { getAllSiteSettings } from "@/lib/settings";
import { calculatorImage } from "@/lib/calculators";

export const metadata: Metadata = {
  title: "Gauteng Government Invoice Checker – Free Online Tool",
  description: "Check Gauteng government invoice numbers, PO numbers, VAT totals, dates and goods receipts before submitting to the Invoice Management System.",
  alternates: { canonical: `${siteConfig.url}/calculators/gauteng-invoice-checker` }
};
export default async function Page() {
  return <main>
    <PageHero backgroundImage={calculatorImage("gauteng-invoice-checker", await getAllSiteSettings())} title="Free Gauteng Government Invoice Checker" subtitle="Check your invoice details before submitting to Gauteng's Invoice Management System. Free, private and no registration required." breadcrumbs={[{label:"Home",href:"/"},{label:"Calculators",href:"/calculators"},{label:"Invoice Checker"}]}/>
    <div className="container-page py-8">
      <InvoiceChecker/>
      <section className="mt-10 space-y-4 text-sm leading-relaxed text-navy/75 dark:text-white/75">
        <h2 className="text-xl font-bold text-navy dark:text-white">What this checker can and cannot do</h2>
        <p>It checks the details you enter against published Gauteng IMS guidance dated March 2025. It cannot access government records, check your tax compliance, verify a purchase order or guarantee acceptance or payment. Verify the latest rules on the official portal before submitting.</p>
        <p>All checks run in your browser. This page does not upload or save the information you enter. Avoid entering bank details, identity numbers or confidential invoice content.</p>
        <h2 className="text-xl font-bold text-navy dark:text-white">More free Gauteng invoice resources</h2>
        <p><Link className="text-gold underline" href="/tools/gauteng-government-invoice-guide">Download the PDF and PowerPoint training guide</Link> or <Link className="text-gold underline" href="/how-to/how-to-submit-gauteng-government-invoice-online">read the step-by-step invoice submission guide</Link>.</p>
        <p>Official portal: <a className="text-gold underline" href="https://gautenginvoice.co.za/vendors" target="_blank" rel="noopener noreferrer">Gauteng Invoice Management System</a>.</p>
      </section>
    </div>
  </main>;
}
