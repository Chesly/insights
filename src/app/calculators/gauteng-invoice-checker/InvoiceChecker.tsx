"use client";
import { useState } from "react";

type Issue = { level: "error" | "warning" | "ok"; text: string };
const money = (n: number) => new Intl.NumberFormat("en-ZA",{style:"currency",currency:"ZAR"}).format(n);
export default function InvoiceChecker() {
 const [f,setF]=useState({po:"",invoice:"",date:"",net:"",vat:"",gross:"",budget:"",receipts:"",submitted:"",email:false,bank:false,tax:false,unique:false,original:false});
 const [result,setResult]=useState<Issue[]|null>(null);
 const update=(k:keyof typeof f,v:string|boolean)=>{setF(s=>({...s,[k]:v}));setResult(null)};
 const input=(key:keyof typeof f,label:string,kind="text",placeholder="")=><label className="block text-sm font-medium">{label}<input className="mt-1 w-full rounded border border-navy/20 bg-white p-3 text-navy" type={kind} min={kind==="number"?"0":undefined} step={kind==="number"?"0.01":undefined} placeholder={placeholder} value={String(f[key])} onChange={e=>update(key,e.target.value)}/></label>;
 const check=()=>{
  const issues:Issue[]=[];
  const add=(level:Issue["level"],text:string)=>issues.push({level,text});
  const po=f.po.trim(), inv=f.invoice.trim();
  if(!/^(425|455)\d+$/.test(po)) add("error","The PO number should start with 425 or 455 and contain only digits. Confirm the exact number on your purchase order.");
  else add("ok","PO number has the expected prefix and numeric format. This does not verify that the PO exists.");
  if(!inv) add("error","Enter your invoice number.");
  else if(inv.length>13) add("error","Invoice number is longer than 13 characters.");
  else add("ok","Invoice number is within the 13-character limit.");
  const date=f.date?new Date(f.date+"T12:00:00"):null;
  const submit=f.submitted?new Date(f.submitted+"T12:00:00"):new Date();
  submit.setHours(12,0,0,0);
  if(!date || Number.isNaN(date.getTime())) add("error","Enter the invoice date.");
  else if(date>submit) add("error","Invoice date is after the submission date.");
  else {const yearAgo=new Date(submit);yearAgo.setFullYear(yearAgo.getFullYear()-1);if(date<yearAgo)add("error","Invoice is more than one year old at submission.");else add("ok","Invoice date is within the expected range.");}
  const validAmount=(s:string)=>s.trim()!=="" && Number.isFinite(Number(s)) && Number(s)>=0;
  if(![f.net,f.vat,f.gross].every(validAmount))add("error","Enter valid, non-negative net, VAT and gross amounts.");
  else {const net=Number(f.net),vat=Number(f.vat),gross=Number(f.gross);if(Math.abs(net+vat-gross)>0.01)add("error",`Net plus VAT is ${money(net+vat)}, which does not equal gross ${money(gross)}.`);else add("ok","Net plus VAT matches gross.");if(gross<=0)add("error","Gross amount must be greater than zero.");}
  if(f.budget.trim()){if(!validAmount(f.budget))add("error","Remaining PO budget must be a non-negative amount.");else if(validAmount(f.gross)&&Number(f.gross)>Number(f.budget))add("error","Gross invoice amount exceeds the remaining PO budget.");else add("ok","Gross amount is within the budget you entered.");}
  if(f.receipts.trim()){if(!validAmount(f.receipts))add("error","Goods receipts total must be a non-negative amount.");else if(validAmount(f.gross)){const difference=Number(f.gross)-Number(f.receipts);if(difference>50.005||difference< -200.005)add("warning",`Difference from goods receipts is ${money(difference)}. Published matching tolerance is R200 below to R50 above the selected receipts total. Check the receipts with the department.`);else add("ok","Invoice amount is within the published goods receipt matching tolerance.");}}
  else add("warning","No goods receipt total supplied. The guidance permits submission without a receipt, but departmental verification may be needed.");
  const confirmations:[keyof typeof f,string][]=[["email","Vendor email and ID"],["bank","Bank and VAT details"],["tax","Tax compliance on vendor record"],["unique","Invoice number not previously used"],["original","Original PDF or TIFF invoice"]];
  confirmations.forEach(([k,label])=>add(f[k]?"ok":"warning",f[k]?`${label}: confirmed by you (not independently verified).`:`${label}: not yet confirmed.`));
  setResult(issues);
 };
 const errors=result?.filter(x=>x.level==="error").length||0, warnings=result?.filter(x=>x.level==="warning").length||0;
 return <section className="border border-gold/25 bg-white p-5 text-navy shadow-sm dark:bg-navy dark:text-white sm:p-8">
  <h2 className="text-xl font-bold">Pre-submission checks</h2><p className="mt-2 text-sm opacity-75">Enter only the details required for these checks. Nothing is sent to Insights.</p>
  <div className="mt-6 grid gap-4 sm:grid-cols-2">{input("po","Purchase order (PO) number","text","425... or 455...")}{input("invoice","Invoice number")}{input("date","Invoice date","date")}{input("submitted","Planned submission date (optional)","date")}{input("net","Net amount (R)","number")}{input("vat","VAT amount (R; 0 if not applicable)","number")}{input("gross","Gross amount (R)","number")}{input("budget","Remaining PO budget (R; optional)","number")}{input("receipts","Selected goods receipts total (R; optional)","number")}</div>
  <fieldset className="mt-6 space-y-3"><legend className="font-bold">Confirm what you have checked yourself</legend>{([["email","My vendor email and Vendor ID match government records"],["bank","My bank and VAT details match the vendor record"],["tax","My tax compliance details on record are current"],["unique","I have never used this invoice number before"],["original","I have the original invoice as a PDF or TIFF"]] as const).map(([k,label])=><label key={k} className="flex items-start gap-3 text-sm"><input type="checkbox" checked={f[k]} onChange={e=>update(k,e.target.checked)} className="mt-1 accent-amber-600"/>{label}</label>)}</fieldset>
  <div className="mt-7 flex flex-wrap gap-3"><button onClick={check} className="bg-gold px-6 py-3 font-bold text-navy">Check my invoice</button><button onClick={()=>{setF({po:"",invoice:"",date:"",net:"",vat:"",gross:"",budget:"",receipts:"",submitted:"",email:false,bank:false,tax:false,unique:false,original:false});setResult(null)}} className="border border-gold px-5 py-3">Clear</button></div>
  {result&&<div aria-live="polite" className="mt-8 border-t border-gold/25 pt-6"><h3 className="text-lg font-bold">{errors?`${errors} potential issue(s) to fix`:warnings?`No automatic errors; ${warnings} item(s) need attention`:"No issues detected in the supplied details"}</h3><p className="mt-2 text-sm">This is a preliminary self-check, not an IMS approval or payment confirmation.</p><ul className="mt-4 space-y-2">{result.map((x,i)=><li key={i} className={`border-l-4 p-3 text-sm ${x.level==="error"?"border-red-600 bg-red-50 text-red-900":x.level==="warning"?"border-amber-500 bg-amber-50 text-amber-950":"border-green-600 bg-green-50 text-green-900"}`}>{x.level==="error"?"Fix: ":x.level==="warning"?"Review: ":"Pass: "}{x.text}</li>)}</ul><button onClick={()=>window.print()} className="mt-5 border border-gold px-5 py-2 text-sm font-semibold">Print results</button></div>}
 </section>;
}
