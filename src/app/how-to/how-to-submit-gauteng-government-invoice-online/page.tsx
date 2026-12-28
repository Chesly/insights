import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { siteConfig } from "@/lib/siteConfig";

export const metadata:Metadata={
 title:"How to Submit a Gauteng Government Invoice Online (2027 Guide)",
 description:"Step-by-step guide for Gauteng government suppliers: register on IMS, prepare a PO and invoice, upload, check status and follow up on late payment.",
 alternates:{canonical:`${siteConfig.url}/how-to/how-to-submit-gauteng-government-invoice-online`}
};
const steps=[
 ["Prepare your supplier details","Have your registered vendor email address, Gauteng Treasury Vendor ID, purchase order number and original invoice PDF or TIFF ready. Check that your tax, VAT and bank details are current."],
 ["Register or sign in","Open the Gauteng Invoice Management System vendor portal. New users choose the account registration option, enter the email linked to their vendor record, complete email verification and set a password."],
 ["Start a new invoice submission","After signing in, choose the option to submit a new invoice. Upload your original PDF or TIFF invoice, then check the extracted details carefully."],
 ["Check your invoice details","Verify the PO, invoice number, invoice date, net amount, VAT and gross total. Match applicable goods receipts where available. If no receipt has been captured, the department may need to verify the invoice."],
 ["Submit and save your records","Submit the invoice through the portal. Keep the invoice, PO, submission date, reference details and any confirmation emails together."],
 ["Track its processing status","Use the invoice-status search and enter the invoice number exactly as submitted. Common statuses include Requires review, Ready for allocations, Pending approval, Ready for posting, Posted and Cleared for payment."],
 ["Follow up if payment is delayed","Check the status, confirm that the department has captured the goods receipt, and contact the relevant department. Keep a dated record of follow-ups. The general 30-day payment rule does not mean every invoice will be paid on time."]
];
export default function Page(){const url=`${siteConfig.url}/how-to/how-to-submit-gauteng-government-invoice-online`;return <main>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"HowTo",name:"How to submit a Gauteng government invoice online",url,step:steps.map(([name,text],i)=>({"@type":"HowToStep",position:i+1,name,text}))})}}/>
 <PageHero title="How to Submit a Gauteng Government Invoice Online" subtitle="A practical step-by-step supplier guide for Gauteng's Invoice Management System (IMS), with free downloads and a pre-submission checker." breadcrumbs={[{label:"Home",href:"/"},{label:"How To"},{label:"Gauteng Invoice Submission"}]}/>
 <article className="container-page max-w-4xl py-10 text-navy dark:text-white">
 <p className="text-lg leading-relaxed">To submit a Gauteng government invoice online, register or sign in to the IMS vendor portal, prepare your purchase order and original invoice, verify the details, submit and track the status. This independent guide explains each step.</p>
 <div className="my-8 grid gap-3 sm:grid-cols-2"><Link href="/calculators/gauteng-invoice-checker" className="bg-gold p-4 font-bold text-navy">Check your invoice for free →</Link><Link href="/tools/gauteng-government-invoice-guide" className="border border-gold p-4 font-bold text-gold">Download the free PDF and PowerPoint →</Link></div>
 <h2 className="text-2xl font-bold">Step-by-step Gauteng IMS submission</h2>
 <ol className="mt-5 space-y-6">{steps.map(([name,description],i)=><li key={name} className="border-l-4 border-gold pl-5"><h3 className="text-lg font-bold">Step {i+1}: {name}</h3><p className="mt-2 leading-relaxed opacity-85">{description}</p></li>)}</ol>
 <section className="mt-10 space-y-4"><h2 className="text-2xl font-bold">Did you know?</h2>
 <div className="border border-gold/30 p-5"><h3 className="text-lg font-bold">Did you know #1: invoice numbers have a character limit?</h3><p className="mt-2">The March 2025 Gauteng IMS supplier guidance specifies a maximum of 13 characters for an invoice number. The number must also be unique. A number that is too long or reused can cause submission problems. <Link className="text-gold underline" href="/calculators/gauteng-invoice-checker">Check your invoice number</Link>.</p></div>
 <div className="border border-gold/30 p-5"><h3 className="text-lg font-bold">Did you know #2: you may submit without a goods receipt?</h3><p className="mt-2">The guidance allows invoice submission even when a goods receipt has not yet been captured, but the department may still need to verify the goods or services. Submission is not the same as approval or payment. <Link className="text-gold underline" href="/tools/gauteng-government-invoice-guide">Get the free training guide</Link>.</p></div>
 <h2 className="text-2xl font-bold">What do invoice statuses mean?</h2><p><strong>Requires review:</strong> Finance review is needed. <strong>Ready for allocations:</strong> account allocation is needed. <strong>Pending approval:</strong> approval is outstanding. <strong>Ready for posting:</strong> validated for posting. <strong>Posted:</strong> awaiting payment run. <strong>Cleared for payment:</strong> included in a payment run.</p>
 <h2 className="text-2xl font-bold">Frequently asked questions</h2><h3 className="font-bold">What format should my invoice be?</h3><p>The guidance accepts PDF and TIFF files, and requires the original invoice.</p>
 <h3 className="font-bold">What if my supplier details are wrong?</h3><p>Update the Central Supplier Database first and follow the Gauteng vendor-record update process before retrying.</p>
 <h3 className="font-bold">How long does payment take?</h3><p>The general government payment requirement is 30 days from receipt of a valid invoice, subject to applicable rules and contract terms. Actual payments can be delayed; keep records and follow up.</p>
 <h3 className="font-bold">Where can I submit my invoice?</h3><p>Use the <a className="text-gold underline" href="https://gautenginvoice.co.za/vendors" target="_blank" rel="noopener noreferrer">Gauteng IMS vendor portal</a>. The March 2025 guidance also describes email and XML submission channels where applicable.</p>
 <p className="border-t border-gold/20 pt-5 text-sm opacity-70">Independent educational resource by Chesly.Tech Insights. Not affiliated with Gauteng Provincial Government. Based on the March 2025 supplier guide; check current requirements on the official portal. Updated 28 December 2026.</p>
 </section></article></main>}
