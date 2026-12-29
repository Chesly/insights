// Central registry for the /calculators hub. Add an entry here and the
// card shows up on the hub automatically — the hub page and sitemap both
// read from this list rather than hardcoding it a second time.
export interface CalculatorMeta {
  slug: string;
  icon: string;
  // Optional custom icon artwork (square image URL) — when set, this
  // replaces the emoji `icon` on cards. Left blank until real artwork is
  // supplied; fill in per-calculator as images become available.
  image?: string;
  title: string;
  cardTitle: string;
  description: string;
}

export const CALCULATORS: CalculatorMeta[] = [
  {slug:"gauteng-invoice-checker",image:"https://ik.imagekit.io/mkvu8hdr5/insights/gauteng-invoice-checker.jpg",icon:"🧾",title:"Gauteng Government Invoice Checker",cardTitle:"Gauteng Invoice Checker (Free)",description:"Check a Gauteng government supplier invoice for number, PO, date, VAT, total and receipt issues before IMS submission. It flags possible errors; it cannot check government payment status."},
  {slug:"business-tax-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/business-tax-calculator_page.jpg",icon:"🧾",title:"Business Tax Calculator South Africa 2026/27",cardTitle:"Business Tax Calculator (Company & SBC)",description:"Estimate annual company income tax, income after tax and effective tax rate using the standard or qualifying SBC rates for 2026/27."},
  {slug:"reseller-profit-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/calculators_reseller-profit-calculator.jpg",icon:"📦",title:"Reseller Profit Calculator South Africa",cardTitle:"SA Reseller, Runner & Online Seller Calculator",description:"Calculate profit per order, margin and break-even selling price after sourcing, courier, packaging, platform and payment costs."},
  {slug:"reseller-monthly-profit-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/reseller-monthly-profit-calculator.jpg",icon:"📈",title:"Monthly Reseller Profit Calculator South Africa",cardTitle:"Monthly Reseller Profit Calculator",description:"Estimate monthly operating profit, break-even orders and sales targets for resellers, shopping runners and dropshippers."},
  {slug:"marketplace-seller-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/marketplace-seller-calculator.jpg",icon:"🛒",title:"Marketplace Seller Profit Calculator South Africa",cardTitle:"Marketplace Seller Calculator",description:"Compare estimated profit, fees and minimum viable prices for Takealot, Amazon SA, Makro and Bob Shop using your own seller costs."},
  {slug:"delivery-fee-calculator",image:"https://ik.imagekit.io/mkvu8hdr5/insights/delivery-fee-calculator.jpg",icon:"🚚",title:"Delivery Fee Calculator South Africa",cardTitle:"Delivery Fee Calculator",description:"Find the courier option that fits your parcel, add packaging and travel, and see what to charge your customer for delivery."},
  {slug:"business-loan-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/business-loan-calculator.jpg",icon:"💳",title:"Business Loan Repayment Calculator South Africa",cardTitle:"Business Loan Repayment Calculator",description:"Enter a loan amount, annual interest rate and term to estimate monthly repayments, interest and total repayment in rand, excluding lender fees."},
  {
    slug: "tender-bid-no-bid",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/tender-bid-no-bid.jpg",
    icon: "📋",
    title: "Tender Bid/No-Bid Calculator South Africa",
    cardTitle: "Tender Bid/No-Bid Calculator",
    description: "Score a South African tender against twelve commercial and compliance criteria, model profit and cash exposure, and get a printable bid decision record."
  },
  {
    slug: "funding-readiness-assessment",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/funding-readiness-assessment.jpg",
    icon: "💼",
    title: "Business Funding Readiness Calculator South Africa",
    cardTitle: "Funding Readiness Calculator",
    description: "Assess your South African business documents, compliance, financial records and funding case to get a readiness score and prioritised action plan."
  },
  {
    slug: "import-landed-cost-profit",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/import-landed-cost-profit.jpg",
    icon: "🚢",
    title: "Import Landed Cost & Profit Calculator South Africa",
    cardTitle: "Import Cost & Profit Calculator",
    description: "Estimate total import costs, landed cost per unit, break-even price and potential gross profit using your supplier quote, exchange rate, duty, VAT and freight."
  },
  {
    slug: "vat-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/vat_calculter.jpg",
    icon: "🧮",
    title: "South African VAT Calculator",
    cardTitle: "VAT Calculator",
    description: "Add or remove South African VAT to find the inclusive price, exclusive price and VAT portion, with a visible calculation record."
  },
  {
    slug: "retention-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/retention-calculator.jpg",
    icon: "🏗️",
    title: "Retention & Progress Payment Calculator South Africa",
    cardTitle: "Retention & Progress Payment Calculator",
    description: "Calculate retention withheld, progress payments, the available retention cap and estimated release amounts under your construction contract."
  },
  {
    slug: "tender-preference-points",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/tender-preference-points.jpg",
    icon: "🏆",
    title: "Tender Preference Points Calculator South Africa",
    cardTitle: "Tender Preference Points Calculator",
    description: "Compare bid prices and specific-goal points under the South African 80/20 or 90/10 preference system specified in your tender documents."
  }
];

export function calculatorImage(slug: string, settings: Record<string, string> = {}) {
  const value = settings[`calculator_image_${slug}`];
  return value?.startsWith("https://ik.imagekit.io/mkvu8hdr5/") ? value : CALCULATORS.find(c => c.slug === slug)?.image;
}
