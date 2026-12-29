"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import data from "@/lib/tariffs.json";
import { dispatchCost, findOptions, quote, rand, type Banned, type Mode, type Option, type Service } from "@/lib/delivery-fee";
import { trackAnalytics } from "@/lib/analytics-events";

const services = data.services as Service[];
const NAME = "delivery-fee-calculator";

const PRESETS = [
  { id: "tshirt", label: "T-shirt (folded)", size: [30, 25, 4], weight: 0.25, contains: [] as Banned[] },
  { id: "hoodie", label: "Hoodie (folded)", size: [35, 30, 8], weight: 0.7, contains: [] as Banned[] },
  { id: "shoes", label: "Shoes in box", size: [35, 22, 13], weight: 1.2, contains: [] as Banned[] },
  { id: "kit", label: "Running kit", size: [35, 28, 6], weight: 0.6, contains: [] as Banned[] },
  { id: "phone", label: "Phone (boxed)", size: [18, 10, 6], weight: 0.4, contains: ["electronics"] as Banned[] },
];

const START = {
  length: "35", width: "30", height: "8", weight: "0.7", value: "400",
  packaging: "10", trip: "20", parcels: "1", allowance: "0", surcharge: "0", basePrice: "",
  payment: "0", margin: "20", buyerPays: "60", orders: "30",
  ownName: "", ownPrice: "", ownDays: "",
};
type Key = keyof typeof START;

const box = "mt-1 block w-full border border-gold/30 bg-transparent p-3 text-base";
const card = "space-y-4 border border-navy/15 p-5 sm:p-7 dark:border-white/15";
const chip = (on: boolean) => `border px-3 py-2 text-sm font-semibold ${on ? "border-gold bg-gold text-white" : "border-gold/40"}`;

export default function DeliveryFeeCalculator() {
  const [v, setV] = useState(START);
  const [preset, setPreset] = useState("hoodie");
  const [contains, setContains] = useState<Banned[]>([]);
  const [doorOnly, setDoorOnly] = useState(false);
  const [mode, setMode] = useState<Mode>("breakeven");
  const [chosen, setChosen] = useState("");
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const [started, setStarted] = useState(false);
  const [stale, setStale] = useState(false);

  useEffect(() => {
    setStale((Date.now() - Date.parse(data.checked)) / 86400000 > data.staleAfterDays);
  }, []);

  function touch() {
    setCopied("");
    if (!started) { setStarted(true); trackAnalytics("calculator_started", { calculator: NAME }); }
  }
  const set = (k: Key, value: string) => { setV(prev => ({ ...prev, [k]: value })); touch(); };
  const n = (k: Key) => (v[k].trim() === "" ? NaN : Number(v[k]));

  function applyPreset(id: string) {
    const p = PRESETS.find(x => x.id === id);
    setPreset(id);
    if (p) {
      setV(prev => ({ ...prev, length: String(p.size[0]), width: String(p.size[1]), height: String(p.size[2]), weight: String(p.weight) }));
      setContains(p.contains);
    }
    touch();
  }

  const parcel = { length: n("length"), width: n("width"), height: n("height"), weight: n("weight"), contains, doorOnly };
  const valid = [parcel.length, parcel.width, parcel.height, parcel.weight].every(x => Number.isFinite(x) && x > 0) && Number.isFinite(n("value")) && n("value") >= 0;
  const found = valid ? findOptions(services, parcel, n("value")) : { options: [] as Option[], blocked: [] };

  const options = [...found.options];
  if (valid && Number.isFinite(n("ownPrice")) && n("ownPrice") >= 0) {
    options.push({
      service: { id: "own", group: "own", courier: v.ownName || "My own quote", service: "Your quote", size: "", to: "door", fit: "weight", dims: null, maxKg: null, priceCents: Math.round(n("ownPrice") * 100), days: v.ownDays, source: "", official: false, checked: "", banned: [], note: "" },
      priceCents: Math.round(n("ownPrice") * 100), insuranceCents: 0, warnings: [],
    });
  }

  const costs = { packaging: n("packaging"), trip: n("trip"), parcelsPerTrip: n("parcels"), allowance: n("allowance"), surcharge: n("surcharge") };
  const rows = options
    .map(o => ({ o, cost: dispatchCost(o, costs) }))
    .filter((r): r is { o: Option; cost: number } => r.cost !== null)
    .sort((a, b) => a.cost - b.cost);
  const pick = rows.find(r => r.o.service.id === chosen) ?? rows[0];
  const result = pick ? quote(pick.cost, { mode, paymentRate: n("payment"), margin: n("margin"), buyerPays: n("buyerPays") }) : null;

  const label = pick ? `${pick.o.service.courier} ${pick.o.service.service.toLowerCase()}` : "";
  const message = pick && result
    ? `${result.fee > 0 ? `Delivery: ${rand(result.fee)}` : "Free delivery"} via ${label}${pick.o.service.days ? `, ${pick.o.service.days}` : ""}.`
    : "";

  const profitLink = pick && result
    ? "/calculators/reseller-profit-calculator?" + new URLSearchParams({
        courier: ((pick.o.priceCents + pick.o.insuranceCents + (pick.o.service.surcharge ? Math.round(n("surcharge") * 100) : 0)) / 100).toFixed(2),
        packaging: v.packaging,
        fixedFee: (Math.ceil((n("trip") * 100) / n("parcels")) / 100).toFixed(2),
        returns: v.allowance,
        shippingCharged: (result.fee / 100).toFixed(2),
        payment: v.payment,
        ...(mode === "free" && Number.isFinite(n("basePrice")) && n("basePrice") >= 0 ? { price: (n("basePrice") + result.priceAdd / 100).toFixed(2) } : mode === "free" ? { deliveryPriceAdd: (result.priceAdd / 100).toFixed(2) } : {}),
      }).toString()
    : "";

  async function copy() {
    try { await navigator.clipboard.writeText(message); setCopied("ok"); }
    catch { setCopied("fail"); }
    trackAnalytics("calculator_completed", { calculator: NAME, action: "copy_message" });
  }

  const num = (k: Key, text: string, hint?: string, step = "0.01") => (
    <label className="block text-sm font-semibold">{text}
      <input className={box} type="number" inputMode="decimal" min="0" step={step} value={v[k]} onChange={e => set(k, e.target.value)} />
      {hint && <span className="mt-1 block text-xs font-normal opacity-70">{hint}</span>}
    </label>
  );

  return (
    <div className="space-y-6">
      <section className={card}>
        <h2 className="text-xl font-bold">1. What are you sending?</h2>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map(p => <button type="button" key={p.id} aria-pressed={preset === p.id} className={chip(preset === p.id)} onClick={() => applyPreset(p.id)}>{p.label}</button>)}
          <button type="button" aria-pressed={preset === "custom"} className={chip(preset === "custom")} onClick={() => applyPreset("custom")}>Custom</button>
        </div>
        <p className="text-xs opacity-70">Preset sizes are estimates. Measure your packed parcel.</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {num("length", "Length (cm)")}{num("width", "Width (cm)")}{num("height", "Height (cm)")}{num("weight", "Weight (kg)")}
        </div>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:items-center">
          {num("value", "Item value (R)", "Used to check courier cover.")}
          <div className="grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]" role="group" aria-label="Parcel contents and delivery requirements">
            {([["electronics", "Phone, tablet or laptop"], ["fragile", "Fragile"]] as [Banned, string][]).map(([id, text]) => (
              <label key={id} className="flex items-center gap-2"><input className="h-4 w-4 shrink-0 accent-gold" type="checkbox" checked={contains.includes(id)} onChange={e => { setContains(e.target.checked ? [...contains, id] : contains.filter(x => x !== id)); touch(); }} />{text}</label>
            ))}
            <label className="flex items-center gap-2"><input className="h-4 w-4 shrink-0 accent-gold" type="checkbox" checked={doorOnly} onChange={e => { setDoorOnly(e.target.checked); touch(); }} />Buyer needs door delivery</label>
            <label className="flex items-center gap-2"><input className="h-4 w-4 shrink-0 accent-gold" type="checkbox" checked={contains.includes("liquid")} onChange={e => { setContains(e.target.checked ? [...contains, "liquid"] : contains.filter(x => x !== "liquid")); touch(); }} />Liquid</label>
          </div>
        </div>
      </section>

      <section className={card}>
        <h2 className="text-xl font-bold">2. Your costs and options</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {num("packaging", "Packaging (R)")}
          {num("trip", "Drop-off trip cost (R)")}
          {num("parcels", "Parcels per trip", undefined, "1")}
          {num("allowance", "Loss / return allowance (R)")}
          {num("surcharge", "Door surcharge (R)", "Fuel surcharge on locker-to-door.")}
        </div>
        <details className="text-sm"><summary className="cursor-pointer font-semibold">I have my own quote</summary>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <label className="block font-semibold">Courier<input className={box} value={v.ownName} onChange={e => set("ownName", e.target.value)} /></label>
            {num("ownPrice", "Price (R)")}
            <label className="block font-semibold">Delivery time<input className={box} value={v.ownDays} onChange={e => set("ownDays", e.target.value)} /></label>
          </div>
        </details>
        {stale && <p className="text-sm font-semibold text-red-600">These rates were last checked more than {data.staleAfterDays} days ago. Confirm them with the courier.</p>}
        {!valid && <p className="text-sm text-red-600">Enter a size and weight above zero, and an item value of zero or more.</p>}
        {valid && rows.length === 0 && <p className="text-sm text-red-600">No listed service takes this parcel, or a cost field is empty. Check your figures or add your own quote.</p>}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ o, cost }, i) => {
            const on = pick?.o.service.id === o.service.id;
            return (
              <li key={o.service.id} className="flex min-w-0 flex-col">
                <button type="button" aria-pressed={on} onClick={() => { setChosen(o.service.id); touch(); trackAnalytics("calculator_completed", { calculator: NAME, option: o.service.group }); }} className={`w-full flex-1 border p-4 text-left ${on ? "border-gold bg-gold/10" : "border-navy/15 dark:border-white/15"}`}>
                  <span className="flex items-start justify-between gap-3">
                    <span><strong>{o.service.courier}</strong>{i === 0 && <span className="ml-2 bg-gold px-2 py-0.5 text-xs font-bold text-white">Cheapest</span>}<span className="block text-sm">{[o.service.service, o.service.size, o.service.days].filter(Boolean).join(" · ")}</span></span>
                    <span className="text-right"><strong className="text-xl">{rand(cost)}</strong><span className="block text-xs opacity-70">courier {rand(o.priceCents)}</span></span>
                  </span>
                  {[o.service.note, ...o.warnings].filter(Boolean).map(w => <span key={w} className="mt-1 block text-xs">{w}</span>)}
                  {o.service.id !== "own" && <span className="mt-1 block text-xs opacity-70">{o.service.official ? "Courier's published rate" : "Third-party rate, confirm with courier"}, checked {o.service.checked}</span>}
                </button>
                {o.service.source && <a className="mt-1 inline-block text-xs font-semibold underline" href={o.service.source} target="_blank" rel="noopener noreferrer">Rate source</a>}
              </li>
            );
          })}
        </ul>
        {found.blocked.length > 0 && <details className="text-sm"><summary className="cursor-pointer font-semibold">Why some couriers are missing ({found.blocked.length})</summary>
          <ul className="mt-2 space-y-1">{found.blocked.map(b => <li key={b.courier + b.service}>{b.courier} {b.service.toLowerCase()}: {b.reason}</li>)}</ul></details>}
      </section>

      <section className={card}>
        <h2 className="text-xl font-bold">3. What to charge</h2>
        <div className="flex flex-wrap gap-2">
          {([["breakeven", "Break even"], ["margin", "Make a margin"], ["split", "Split it"], ["free", "Free delivery"]] as [Mode, string][]).map(([id, text]) => <button type="button" key={id} aria-pressed={mode === id} className={chip(mode === id)} onClick={() => { setMode(id); touch(); }}>{text}</button>)}
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {num("payment", "Payment fee (%)", "0 if paid by EFT or cash.")}
          {mode === "margin" && num("margin", "Margin on delivery (%)")}
          {mode === "free" && num("margin", "Margin on added price (%)")}
          {mode === "free" && num("basePrice", "Current product price (R, optional)", "Enter your actual price before adding delivery to pass the new total to the profit calculator.")}
          {mode === "split" && num("buyerPays", "Buyer pays (R)")}
        </div>
        <div aria-live="polite" className="space-y-3">
          {pick && !result && <p className="text-sm text-red-600">Enter valid figures. Payment fee plus margin must be below 100%.</p>}
          {pick && result && <>
            <div className="bg-gold/10 p-5">
              <p className="text-sm">{mode === "free" ? "Add to your item price" : "Charge your customer"}</p>
              <p className="text-4xl font-bold">{rand(mode === "free" ? result.priceAdd : result.fee)}</p>
              {mode === "free" && Number.isFinite(n("basePrice")) && n("basePrice") >= 0 && <p className="mt-1 text-sm">New product price: <strong>{rand(Math.round(n("basePrice") * 100) + result.priceAdd)}</strong></p>}
              <p className="mt-1 text-sm">Real cost per order {rand(pick.cost)}. {result.left >= 0 ? `You keep ${rand(result.left)}.` : `You pay ${rand(-result.left)} yourself.`}</p>
            </div>
            <p className="border border-dashed border-gold/40 p-3 text-sm">{message}</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="bg-gold px-5 py-3 font-bold text-white" onClick={copy}>{copied === "ok" ? "Copied" : "Copy customer message"}</button>
              <Link className="border border-gold/40 px-5 py-3 font-semibold" href={profitLink} onClick={() => trackAnalytics("calculator_completed", { calculator: NAME, action: "to_profit" })}>Check my profit</Link>
            </div>
            {copied === "fail" && <p className="text-sm">Copying is blocked here. Select the message above and copy it.</p>}
            <div className="grid grid-cols-2 items-end gap-3">
              {num("orders", "Orders per month", undefined, "1")}
              {Number.isInteger(n("orders")) && n("orders") >= 0 && <p className="pb-3 text-sm">Delivery costs you <strong>{rand(pick.cost * n("orders"))}</strong> a month.{rows[0].o.service.id !== pick.o.service.id && <> {rows[0].o.service.courier} would save <strong>{rand((pick.cost - rows[0].cost) * n("orders"))}</strong>.</>}</p>}
            </div>
          </>}
        </div>
      </section>
      <p className="text-xs opacity-70">Published rates and estimates, not live quotes. Confirm price, size rules and banned items with the courier. No signup, and your figures stay in your browser unless you open the profit calculator, which receives them in the page address.</p>
    </div>
  );
}
