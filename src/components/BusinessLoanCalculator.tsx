"use client";
import { useState, useRef } from "react";
import { loanRepayment } from "@/lib/loan";
import { trackAnalytics } from "@/lib/analytics-events";
const money = (n:number) => n.toLocaleString("en-ZA",{style:"currency",currency:"ZAR"});
export default function BusinessLoanCalculator() {
  const [amount,setAmount] = useState("");
  const [rate,setRate] = useState("");
  const [months,setMonths] = useState("");
  const [result,setResult] = useState<ReturnType<typeof loanRepayment>>(null);
  const [error,setError] = useState(false);
  const started = useRef(false);
  function change(setter:(v:string)=>void, value:string) {
    setter(value); setResult(null); setError(false);
    if (!started.current) {started.current=true; trackAnalytics("calculator_started",{calculator:"business-loan-calculator"});}
  }
  return <form className="space-y-4 border border-gold/30 p-5" onSubmit={e=>{
    e.preventDefault();
    const next = amount && rate && months ? loanRepayment(Number(amount),Number(rate),Number(months)) : null;
    setResult(next);setError(!next);
    if(next) trackAnalytics("calculator_completed",{calculator:"business-loan-calculator"});
  }}>
    <label className="block">Loan amount (R)<input className="mt-1 block w-full border border-gold/30 bg-transparent p-3" type="number" min="0.01" step="0.01" required value={amount} onChange={e=>change(setAmount,e.target.value)} /></label>
    <label className="block">Nominal annual interest rate (%)<input className="mt-1 block w-full border border-gold/30 bg-transparent p-3" type="number" min="0" max="100" step="any" required value={rate} onChange={e=>change(setRate,e.target.value)} /></label>
    <label className="block">Repayment term (months)<input className="mt-1 block w-full border border-gold/30 bg-transparent p-3" type="number" min="1" max="600" step="1" required value={months} onChange={e=>change(setMonths,e.target.value)} /></label>
    <button className="bg-gold px-6 py-3 font-bold text-navy" type="submit">Calculate repayment</button>
    <div aria-live="polite">{error && <p>Enter a valid positive amount, rate from 0 to 100%, and whole number of months.</p>}
    {result && <dl className="grid gap-3 border-t border-gold/30 pt-4">
      <div><dt>Estimated monthly repayment</dt><dd className="text-2xl font-bold">{money(result.monthly)}</dd></div>
      <div><dt>Total estimated repayment</dt><dd className="font-bold">{money(result.total)}</dd></div>
      <div><dt>Total estimated interest</dt><dd className="font-bold">{money(result.interest)}</dd></div>
    </dl>}</div>
    <p className="text-sm">Estimate only. Assumes fixed interest, monthly repayments and no fees, insurance or balloon payment. All calculations run in your browser.</p>
  </form>;
}
