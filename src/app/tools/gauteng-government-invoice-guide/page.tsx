import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { siteConfig } from "@/lib/siteConfig";

export const metadata:Metadata={
 title:"Free Gauteng Government Invoice Guide – PDF & PowerPoint",
 description:"Download a free Gauteng Invoice Management System training guide in PDF or PowerPoint format. Learn how to register, submit, check and track invoices.",
 alternates:{canonical:`${siteConfig.url}/tools/gauteng-government-invoice-submission-guide`}
};
const pdf="https://ik.imagekit.io/mkvu8hdr5/insights/Gauteng_Invoice_Guide.pdf";
const ppt="https://ik.imagekit.io/mkvu8hdr5/insights/Gauteng_Invoice_Guide.pptx";
export default function Page(){return <main>
 <PageHero title="Free Gauteng Government Invoice Training Guide" subtitle="Download our independently prepared, practical Gauteng IMS submission guide. Choose PDF or editable PowerPoint — both free." breadcrumbs={[{label:"Home",href:"/"},{label:"Business Tools",href:"/tools"},{label:"Invoice Guide"}]}/>
 <div className="container-page py-10"><p className="mb-6 text-sm">For the full guide, features and frequently asked questions, <Link href="/tools/gauteng-government-invoice-submission-guide" className="font-semibold text-gold underline">visit the main Gauteng Invoice Guide page</Link>.</p>
 <div className="grid gap-5 sm:grid-cols-2">
 <a href={pdf} target="_blank" rel="noopener noreferrer" className="block border border-gold/30 p-7 hover:border-gold"><span className="text-3xl">📄</span><h2 className="mt-3 text-xl font-bold">Download the PDF guide</h2><p className="mt-2 text-sm">Read, save or print the step-by-step training slides. No registration or payment.</p><span className="mt-5 inline-block bg-gold px-4 py-3 font-bold text-navy">Open free PDF</span></a>
 <a href={ppt} target="_blank" rel="noopener noreferrer" className="block border border-gold/30 p-7 hover:border-gold"><span className="text-3xl">📊</span><h2 className="mt-3 text-xl font-bold">Download the PowerPoint</h2><p className="mt-2 text-sm">Use the presentation for your own learning or internal supplier training.</p><span className="mt-5 inline-block bg-gold px-4 py-3 font-bold text-navy">Get free PowerPoint</span></a>
 </div>
 <section className="mt-10 space-y-4 leading-relaxed"><h2 className="text-2xl font-bold">What you will learn</h2>
 <p>How to prepare your vendor details, register for Gauteng IMS, submit an invoice, check amounts and documents, understand processing statuses and follow up on overdue payments.</p>
 <h2 className="text-xl font-bold">Use the guide with our free checker</h2><p>Before you submit, <Link className="font-semibold text-gold underline" href="/calculators/gauteng-invoice-checker">check your invoice details online</Link>. For instructions, read <Link className="font-semibold text-gold underline" href="/how-to/how-to-submit-gauteng-government-invoice-online">how to submit a Gauteng government invoice step by step</Link>.</p>
 <h2 className="text-xl font-bold">Frequently asked questions</h2>
 <h3 className="font-bold">Is this guide free?</h3><p>Yes. Both downloads are free, with no compulsory sign-up.</p>
 <h3 className="font-bold">Is this an official government publication?</h3><p>No. It is an independently produced educational guide from Chesly.Tech Insights, not a government-issued publication. Confirm operational details on the live Gauteng IMS portal.</p>
 <h3 className="font-bold">Can the guide submit invoices for me?</h3><p>No. Submit through the official Gauteng IMS portal or other channels accepted by the relevant department.</p>
 <p className="text-sm opacity-70">Information based on Gauteng IMS supplier guidance issued in March 2025. Portal procedures may change.</p>
 </section></div>
 </main>}
