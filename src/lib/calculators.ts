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
  {slug:"gauteng-invoice-checker",image:"https://ik.imagekit.io/mkvu8hdr5/insights/gauteng-invoice-checker.jpg",icon:"🧾",title:"Gauteng Government Invoice Checker",cardTitle:"Gauteng Invoice Checker (Free)",description:"Check invoice numbers, purchase orders, dates, VAT, totals and goods receipts before Gauteng IMS submission."},
  {slug:"business-tax-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/business-tax-calculator_page.jpg",icon:"🧾",title:"South African Business Tax Calculator 2026/27",cardTitle:"Business Tax Calculator (Company & SBC)",description:"Estimate company income tax on taxable income using standard corporate or qualifying Small Business Corporation rates for 2026/27."},
  {slug:"reseller-profit-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/calculators_reseller-profit-calculator.jpg",icon:"📦",title:"Reseller Profit Calculator South Africa",cardTitle:"SA Reseller, Runner & Online Seller Calculator",description:"Calculate profit after product sourcing, shipping, marketplace fees, packaging, returns and monthly overhead. Find your break-even selling price."},
  {slug:"reseller-monthly-profit-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/reseller-monthly-profit-calculator.jpg",icon:"📈",title:"Reseller, Runner & Dropshipper Monthly Profit Calculator",cardTitle:"Monthly Reseller Profit Calculator",description:"Estimate monthly revenue, costs, overhead and net profit."},
  {slug:"marketplace-seller-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/marketplace-seller-calculator.jpg",icon:"🛒",title:"Online Marketplace Seller Calculator South Africa",cardTitle:"Marketplace Seller Calculator",description:"Model Takealot, Amazon SA, Makro and Bob Shop fees and profit."},
  {slug:"business-loan-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/business-loan-calculator.jpg",icon:"💳",title:"Business Loan Repayment Calculator South Africa",cardTitle:"Business Loan Repayment Calculator",description:"Estimate monthly repayments, total interest and total repayment in rand using your own loan terms."},
  {
    slug: "tender-bid-no-bid",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/tender-bid-no-bid.jpg",
    icon: "📋",
    title: "Tender Bid/No-Bid Calculator",
    cardTitle: "Tender Bid/No-Bid Calculator",
    description: "Score a South African tender before you commit resources, test profitability and cash exposure, and create a shareable decision record."
  },
  {
    slug: "funding-readiness-assessment",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/funding-readiness-assessment.jpg",
    icon: "💼",
    title: "South African Business Funding Readiness Calculator",
    cardTitle: "Funding Readiness Calculator",
    description: "Check how prepared your business is to approach a funder, identify the biggest gaps, and get a practical action plan before you apply."
  },
  {
    slug: "import-landed-cost-profit",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/import-landed-cost-profit.jpg",
    icon: "🚢",
    title: "South Africa Import Cost & Profit Calculator",
    cardTitle: "Import Cost & Profit Calculator",
    description: "Buying from China or overseas? Calculate MOQ, shipping, customs, import VAT, landed cost per unit and profit before you place the order."
  },
  {
    slug: "vat-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/vat_calculter.jpg",
    icon: "🧮",
    title: "South African VAT Calculator",
    cardTitle: "VAT Calculator",
    description: "Add or remove South African VAT from an amount, see the VAT portion and keep a clear calculation record."
  },
  {
    slug: "retention-calculator",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/retention-calculator.jpg",
    icon: "🏗️",
    title: "Retention & Progress Payment Calculator",
    cardTitle: "Retention & Progress Payment Calculator",
    description: "Model retention withheld, net progress payments, VAT, payment exposure and expected retention releases using your contract terms."
  },
  {
    slug: "tender-preference-points",
    image: "https://ik.imagekit.io/mkvu8hdr5/insights/tender-preference-points.jpg",
    icon: "🏆",
    title: "South African Tender Preference Points Calculator",
    cardTitle: "Tender Preference Points Calculator",
    description: "Compare tender price and specific-goal points under South Africa’s 80/20 and 90/10 systems."
  }
];

export function calculatorImage(slug: string, settings: Record<string, string> = {}) {
  const value = settings[`calculator_image_${slug}`];
  return value?.startsWith("https://ik.imagekit.io/mkvu8hdr5/") ? value : CALCULATORS.find(c => c.slug === slug)?.image;
}
