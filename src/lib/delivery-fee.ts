// Pure delivery maths. No React, no data imports, so a future app can reuse it.
export type Banned = "electronics" | "fragile" | "liquid";

export interface Service {
  id: string; group: string; courier: string; service: string; size: string;
  to: "collect" | "door"; fit: "box" | "bag" | "weight"; dims: number[] | null;
  maxKg: number | null; priceCents: number; includedKg?: number; extraKgCents?: number; volumetricDivisor?: number;
  days: string; source: string; official: boolean; checked: string;
  banned: string[]; note: string; surcharge?: boolean; cover?: string;
}

export interface Parcel {
  length: number; width: number; height: number; weight: number;
  contains: Banned[]; doorOnly: boolean;
}

export interface Option {
  service: Service; priceCents: number; insuranceCents: number;
  warnings: string[];
}
export interface Blocked { courier: string; service: string; reason: string }

const sorted = (values: number[]) => [...values].sort((a, b) => a - b);
const cm = (n: number) => String(Math.round(n * 10) / 10);

export function billableWeight(s: Service, p: Parcel) {
  return s.volumetricDivisor ? Math.max(p.weight, p.length * p.width * p.height / s.volumetricDivisor) : p.weight;
}

/** Returns null when the parcel fits, otherwise why it does not. */
export function misfit(s: Service, p: Parcel): string | null {
  if (s.maxKg !== null && billableWeight(s, p) > s.maxKg) return `Over the ${s.maxKg} kg ${s.volumetricDivisor ? "actual or volumetric " : ""}limit`;
  const item = sorted([p.length, p.width, p.height]);
  if (s.fit === "box" && s.dims) {
    const box = sorted(s.dims);
    const over = Math.max(...item.map((side, i) => side - box[i]));
    if (over > 0) return `${cm(over)} cm too big`;
  }
  if (s.fit === "bag" && s.dims) {
    // Estimate: a flat bag must wrap around the item's thickness.
    const [thin, mid, long] = item;
    const [bagShort, bagLong] = sorted(s.dims);
    const over = Math.max(thin + mid - bagShort, thin + long - bagLong);
    if (over > 0) return `About ${cm(over)} cm too big for the bag`;
  }
  return null;
}

function insurance(s: Service, itemValue: number): { cents: number; warning?: string } {
  if (s.cover === "paxi") {
    if (itemValue <= 500) return { cents: 0 };
    if (itemValue <= 2500) return { cents: 1000 };
    if (itemValue <= 5000) return { cents: 2000 };
    return { cents: 2000, warning: "Item is worth more than the R5,000 maximum cover." };
  }
  if (s.cover === "aramex") {
    return itemValue > 1000 ? { cents: 0, warning: "Item is worth more than the R1,000 included cover." } : { cents: 0 };
  }
  return { cents: 0, warning: itemValue > 0 ? "Check the courier's cover for this item value." : undefined };
}

/** One row per service group: the cheapest size that fits, or the reason none does. */
export function findOptions(services: Service[], p: Parcel, itemValue: number) {
  const options: Option[] = [];
  const blocked: Blocked[] = [];
  const groups = new Map<string, Service[]>();
  for (const s of services) groups.set(s.group, [...(groups.get(s.group) ?? []), s]);

  for (const sizes of groups.values()) {
    const first = sizes[0];
    const fail = (reason: string) => blocked.push({ courier: first.courier, service: first.service, reason });
    if (p.doorOnly && first.to !== "door") { fail("Buyer needs delivery to the door"); continue; }
    const banned = p.contains.find(item => first.banned.includes(item));
    if (banned) { fail(`Does not accept ${banned === "electronics" ? "phones, tablets or laptops" : banned === "liquid" ? "liquids" : "fragile items"}`); continue; }
    const bySize = [...sizes].sort((a, b) => a.priceCents - b.priceCents);
    const fits = bySize.find(s => !misfit(s, p));
    if (!fits) { fail(misfit(bySize[bySize.length - 1], p)!); continue; }

    let priceCents = fits.priceCents;
    if (fits.includedKg && fits.extraKgCents) priceCents += Math.max(0, Math.ceil(billableWeight(fits, p) - fits.includedKg)) * fits.extraKgCents;
    const cover = insurance(fits, itemValue);
    const warnings = cover.warning ? [cover.warning] : [];

    // "Squash it" tip: the next size down is a few centimetres away.
    const smaller = bySize[bySize.indexOf(fits) - 1];
    if (smaller && smaller.fit === "box" && smaller.dims && (smaller.maxKg === null || p.weight <= smaller.maxKg)) {
      const box = sorted(smaller.dims);
      const excess = sorted([p.length, p.width, p.height]).map((side, i) => side - box[i]);
      const tight = excess.filter(x => x > 0);
      if (tight.length === 1 && tight[0] <= 3) warnings.push(`Lose ${cm(tight[0])} cm and it fits size ${smaller.size}, saving R${(fits.priceCents - smaller.priceCents) / 100}.`);
    }
    options.push({ service: fits, priceCents, insuranceCents: cover.cents, warnings });
  }
  return { options, blocked };
}

export interface Costs {
  packaging: number; trip: number; parcelsPerTrip: number; allowance: number; surcharge: number;
}
export type Mode = "breakeven" | "margin" | "split" | "free";
export interface Pricing { mode: Mode; paymentRate: number; margin: number; buyerPays: number }

const cents = (rand: number) => Math.round(rand * 100);
const nonNegative = (values: number[]) => values.every(v => Number.isFinite(v) && v >= 0);

/** True cost of dispatching one order, in cents. */
export function dispatchCost(o: Option, c: Costs): number | null {
  if (!nonNegative([c.packaging, c.trip, c.allowance, c.surcharge]) || !(Number.isInteger(c.parcelsPerTrip) && c.parcelsPerTrip >= 1)) return null;
  return o.priceCents + o.insuranceCents + (o.service.surcharge ? cents(c.surcharge) : 0)
    + cents(c.packaging) + Math.ceil(cents(c.trip) / c.parcelsPerTrip) + cents(c.allowance);
}

const roundUp = (value: number, step: number) => Math.ceil((value - 1e-6) / step) * step;

/** fee: charged to the buyer as delivery. priceAdd: added to the item price instead. */
export function quote(costCents: number, x: Pricing) {
  if (!nonNegative([x.paymentRate, x.margin, x.buyerPays])) return null;
  const p = x.paymentRate / 100;
  const m = x.mode === "margin" || x.mode === "free" ? x.margin / 100 : 0;
  if (p + m >= 1) return null;
  const afterFees = (rand: number) => Math.round(cents(rand) * (1 - p));
  if (x.mode === "free") {
    const priceAdd = roundUp(costCents / (1 - p - m), 100);
    return { fee: 0, priceAdd, left: Math.round(priceAdd * (1 - p)) - costCents };
  }
  if (x.mode === "split") {
    return { fee: cents(x.buyerPays), priceAdd: 0, left: afterFees(x.buyerPays) - costCents };
  }
  const fee = roundUp(costCents / (1 - p - m), 500);
  return { fee, priceAdd: 0, left: Math.round(fee * (1 - p)) - costCents };
}

export const rand = (c: number) => {
  const sign = c < 0 ? "-" : "";
  const [whole, part] = (Math.abs(c) / 100).toFixed(2).split(".");
  return `${sign}R${whole.replace(/\B(?=(\d{3})+(?!\d))/g, " ")}${part === "00" ? "" : "." + part}`;
};
