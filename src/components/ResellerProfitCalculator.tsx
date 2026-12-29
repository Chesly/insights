"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { resellerProfit, type ResellerInputs } from "@/lib/reseller-profit";
import { trackAnalytics } from "@/lib/analytics-events";
const initial={units:1,orders:1,cost:150,price:250,sourcing:15,packaging:10,courier:59.95,shippingCharged:0,platform:0,payment:0,fixedFee:0,returns:0,overhead:0,target:20};
type K=keyof typeof initial;
const money=(v:number)=>v.toLocaleString("en-ZA",{style:"currency",currency:"ZAR"});
const ceilCent=(n:number)=>Math.ceil((n-1e-9)*100)/100;
const fields:{key:K;label:string;hint?:string}[]=[
 {key:"cost",label:"Wholesale / purchase cost per item (R)"},
 {key:"price",label:"Selling price per item (R)"},
 {key:"units",label:"Items per order"},
 {key:"sourcing",label:"Inbound delivery / travel per item (R)"},
 {key:"packaging",label:"Packaging per order (R)"},
 {key:"courier",label:"Actual outbound courier per order (R)"},
 {key:"shippingCharged",label:"Delivery charged to customer (R)",hint:"Enter zero if delivery is included in the selling price."},
 {key:"platform",label:"Marketplace commission (%)",hint:"Use your actual category fee; no platform rate is assumed."},
 {key:"payment",label:"Payment processing (%)"},
 {key:"fixedFee",label:"Other fixed fees per order (R)",hint:"Include fulfilment, fixed payment fees or marketplace handling not counted elsewhere."},
 {key:"returns",label:"Expected returns, damage and loss cost per order (R)",hint:"Use an average allowance based on your own experience."},
 {key:"target",label:"Target order profit margin (%)"}
];
export default function ResellerProfitCalculator(){
 const [values,setValues]=useState<Record<K,string>>(()=>Object.fromEntries(Object.entries(initial).map(([k,v])=>[k,String(v)])) as Record<K,string>);
 const [shippingCommission,setShippingCommission]=useState(false);
 const [paymentShipping,setPaymentShipping]=useState(true);
 const [result,setResult]=useState<ReturnType<typeof resellerProfit>>(null);
 const [error,setError]=useState(false);
 const [started,setStarted]=useState(false);
 const [deliveryPriceAdd,setDeliveryPriceAdd]=useState<number|null>(null);
 // Prefill from the delivery fee calculator. Only known, non-negative numbers are accepted.
 useEffect(()=>{const params=new URLSearchParams(window.location.search);const next:Partial<Record<K,string>>={};
 for(const k of Object.keys(initial) as K[]){const v=params.get(k);if(v!==null&&v.trim()!==""&&Number.isFinite(Number(v))&&Number(v)>=0)next[k]=v;}
 if(Object.keys(next).length)setValues(prev=>({...prev,...next}));const add=params.get("deliveryPriceAdd");if(add!==null&&add.trim()!==""&&Number.isFinite(Number(add))&&Number(add)>=0)setDeliveryPriceAdd(Number(add));},[]);
 function set(k:K,v:string){setValues(prev=>({...prev,[k]:v}));setResult(null);setError(false);if(!started){setStarted(true);trackAnalytics("calculator_started",{calculator:"reseller-profit-calculator"});}}
 function calculate(e:React.FormEvent){e.preventDefault();const parsed=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,v.trim()===""?NaN:Number(v)])) as unknown as Omit<ResellerInputs,"platformOnShipping">;
 const next=resellerProfit({...parsed,platformOnShipping:shippingCommission,paymentOnShipping:paymentShipping});setResult(next);setError(!next);if(next)trackAnalytics("calculator_completed",{calculator:"reseller-profit-calculator"});}
 return <form onSubmit={calculate} className="space-y-6 border border-navy/15 p-5 sm:p-7 dark:border-white/15">
 <div><h2 className="text-xl font-bold">Price your product or order</h2><p className="mt-2 text-sm text-navy/70 dark:text-white/70">Illustrative figures are prefilled. Replace them with your actual quote and charges. Enter all amounts consistently excluding recoverable VAT, or including VAT if it is a real cost to you.</p></div>
 {deliveryPriceAdd!==null&&<p className="border-l-4 border-gold bg-gold/5 p-3 text-sm">For free delivery, add R{deliveryPriceAdd.toFixed(2)} to your actual product selling price, then enter the total below. Delivery expenses have been prefilled.</p>}
 <div className="grid gap-4 sm:grid-cols-2">{fields.map(f=><label key={f.key} className="block text-sm font-semibold">{f.label}<input className="mt-1 block w-full border border-gold/30 bg-transparent p-3" type="number" min={f.key==="units"||f.key==="orders"?1:0} max={["platform","payment","target"].includes(f.key)?99.99:undefined} step={f.key==="units"||f.key==="orders"?"1":"0.01"} required value={values[f.key]} onChange={e=>set(f.key,e.target.value)}/>{f.hint&&<span className="mt-1 block text-xs font-normal opacity-70">{f.hint}</span>}</label>)}</div>
 <div className="border border-gold/30 p-4"><label className="block text-sm font-semibold">Quick courier reference (optional)
 <select className="mt-2 block w-full border border-gold/30 bg-transparent p-3" defaultValue="" onChange={e=>{if(e.target.value)set("courier",e.target.value);}}>
 <option value="">Enter your own courier quote above</option><option value="60">The Courier Guy XS locker – R60</option><option value="59.95">PAXI standard economy – R59.95</option><option value="109.95">PAXI standard faster – R109.95</option><option value="89.99">Aramex selected stores – R89.99</option><option value="109">PostNet2PostNet base – R109</option></select></label><p className="mt-2 text-xs opacity-70">Reference prices checked 29 Dec 2026; not live rates. Verify size, restrictions, extra fees and actual quote. You can edit the courier field after choosing. <Link className="font-semibold underline" href="/calculators/delivery-fee-calculator">Work out your delivery cost and fee first</Link>.</p></div>
 <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={shippingCommission} onChange={e=>{setShippingCommission(e.target.checked);setResult(null);}}/>Marketplace commission also applies to customer delivery charges.</label><label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={paymentShipping} onChange={e=>{setPaymentShipping(e.target.checked);setResult(null);}}/>Payment percentage also applies to customer delivery charges.</label>
 <div className="flex flex-wrap gap-3"><button className="bg-gold px-6 py-3 font-bold text-navy" type="submit">Calculate profit</button><button type="button" className="border border-gold/40 px-5 py-3 font-semibold" onClick={()=>{setValues(Object.fromEntries(Object.entries(initial).map(([k,v])=>[k,String(v)])) as Record<K,string>);setShippingCommission(false);setPaymentShipping(true);setDeliveryPriceAdd(null);setResult(null);setError(false);}}>Reset example</button></div>
 <div aria-live="polite">{error&&<p className="text-red-600">Enter valid non-negative values, whole item counts, and combined percentage fees below 100%.</p>}
 {result&&<section className="space-y-4 border-t border-gold/30 pt-5"><h2 className="text-xl font-bold">Your estimated results</h2>
 <div className="grid gap-3 sm:grid-cols-2">{[
 ["Profit per order before tax",money(result.net)],["Profit per item",money(result.net/Number(values.units))],["Order profit margin",result.margin===null?"Not applicable":result.margin.toFixed(1)+"%"],["Break-even selling price per item",money(ceilCent(result.breakEvenPrice))]
 ].map(([label,value])=><div className="bg-gold/10 p-4" key={label}><p className="text-sm">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>)}</div>
 <dl className="grid gap-2 text-sm sm:grid-cols-2">{[
 ["Revenue per order",money(result.revenue)],["Product and sourcing cost",money(result.stock)],["Percentage fees per order",money(result.fees)],["Other per-order costs",money(result.other)],["Contribution before overhead",money(result.contribution)],["Maximum purchase price per item at target margin",money((result.net+Number(values.cost)*Number(values.units)-result.revenue*Number(values.target)/100)/Number(values.units))],["Profit if price falls 10%",money(resellerProfit({...Object.fromEntries(Object.entries(values).map(([k,v])=>[k,Number(v)])),price:Number(values.price)*0.9,platformOnShipping:shippingCommission,paymentOnShipping:paymentShipping} as ResellerInputs)?.net??0)],["Profit if price rises 10%",money(resellerProfit({...Object.fromEntries(Object.entries(values).map(([k,v])=>[k,Number(v)])),price:Number(values.price)*1.1,platformOnShipping:shippingCommission,paymentOnShipping:paymentShipping} as ResellerInputs)?.net??0)],["Recommended price per item for target margin",result.targetPrice===null?"Target not achievable with these fee rates":money(ceilCent(result.targetPrice))]
 ].map(([label,value])=><div className="border-b border-navy/10 py-2 dark:border-white/10" key={label}><dt>{label}</dt><dd className="font-bold">{value}</dd></div>)}</dl>
 <p className="text-sm font-semibold">{result.net<0?"At these inputs, you lose money on this order. Review selling price, delivery, fees and sourcing.":"Your estimate is positive or break-even; check actual demand, payment terms, refunds and tax before buying stock."}</p></section>}</div>
 <p className="text-xs opacity-70">Planning estimate only, before income tax. No signup or saving of your input figures. Monthly overhead is excluded; use the monthly business calculator for operating profit. Do not count the same fee twice.</p>
 </form>;
}
