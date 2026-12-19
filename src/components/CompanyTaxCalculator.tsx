"use client";
import { useState } from "react";
import { calculateCompanyTax, type CompanyTaxRegime } from "@/lib/company-tax";
const money = (v: number) => new Intl.NumberFormat("en-ZA", {style:"currency",currency:"ZAR"}).format(v);
export default function CompanyTaxCalculator() {
  const [income, setIncome] = useState("350000");
  const [regime, setRegime] = useState<CompanyTaxRegime>("standard");
  const [eligible, setEligible] = useState(false);
  const amount = Number(income);
  const valid = income.trim() !== "" && Number.isFinite(amount) && amount >= 0 && amount <= 1e12;
  const tax = valid && (regime !== "sbc" || eligible) ? calculateCompanyTax(amount, regime) : null;
  return <div className="border border-gold/20 p-5 sm:p-7">
    <p className="text-sm font-semibold text-navy dark:text-white">2026/27 • Company year-end: 1 April 2026–31 March 2027</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <label className="block text-sm font-semibold">Annual taxable income (R)
        <input className="mt-2 block w-full rounded border border-navy/20 bg-transparent p-3 dark:border-white/20" type="number" min="0" max="1000000000000" step="0.01" value={income} onChange={e=>setIncome(e.target.value)} aria-invalid={!valid}/>
      </label>
      <label className="block text-sm font-semibold">Company tax regime
        <select className="mt-2 block w-full rounded border border-navy/20 bg-transparent p-3 dark:border-white/20" value={regime} onChange={e=>{setRegime(e.target.value as CompanyTaxRegime);setEligible(false);}}>
          <option value="standard">Standard company (27%)</option>
          <option value="sbc">Qualifying small business corporation</option>
        </select>
      </label>
    </div>
    {regime === "sbc" && <label className="mt-4 flex items-start gap-2 text-sm"><input type="checkbox" checked={eligible} onChange={e=>setEligible(e.target.checked)} className="mt-1"/><span>I have checked the SARS qualification requirements and am modelling a company eligible for section 12E SBC rates.</span></label>}
    {!valid && <p role="alert" className="mt-4 text-sm text-red-600">Enter a non-negative taxable income of up to R1 trillion.</p>}
    {tax !== null ? <dl aria-live="polite" className="mt-6 grid gap-4 border-t border-gold/20 pt-5 sm:grid-cols-3">
      <div><dt className="text-sm">Estimated income tax</dt><dd className="mt-1 text-xl font-bold text-gold">{money(tax)}</dd></div>
      <div><dt className="text-sm">Taxable income less tax</dt><dd className="mt-1 text-xl font-bold">{money(amount-tax)}</dd></div>
      <div><dt className="text-sm">Effective tax rate</dt><dd className="mt-1 text-xl font-bold">{amount > 0 ? (100*tax/amount).toFixed(2) : "0.00"}%</dd></div>
    </dl>: <p aria-live="polite" className="mt-5 text-sm">An estimate appears once the inputs and applicable regime are confirmed.</p>}
    <p className="mt-5 text-xs text-navy/70 dark:text-white/70">Enter taxable income after applicable adjustments, not turnover or accounting profit. This models normal company income tax only; it does not determine eligibility, tax payable after credits, provisional tax, VAT or dividends tax.</p>
  </div>;
}
