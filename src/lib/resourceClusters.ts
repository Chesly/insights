// Curated South African business search-intent clusters. Stable slugs, not locations.
// CMS resources are resolved against published records before links are rendered.
export type ResourceCluster = {
  title: string;
  description: string;
  calculators: string[];
  products: string[];
  articles: string[];
  facts: string[];
  guides?: { href: string; title: string }[];
};
export const RESOURCE_CLUSTERS: ResourceCluster[] = [
  {
    title: "Company structure & business tax",
    description: "Understand the business structure, personal liability and how company income tax differs from VAT.",
    calculators: ["business-tax-calculator", "vat-calculator"],
    products: ["income-expense-tracker-south-african-edition"],
    articles: [],
    facts: ["sole-proprietor-vs-company-personal-liability", "tax-number-vs-vat-number-different", "directors-vs-shareholders-different-roles", "company-continuity-despite-shareholder-change", "company-registration-without-name-reservation"]
  },
  {
    title: "Rental income & deposits",
    description: "Keep rental income, allowable expenses and refundable deposits distinct.",
    calculators: [],
    products: [],
    articles: [],
    facts: ["refundable-rental-deposit-not-automatic-income", "rental-income-taxable-deductible-expenses", "sectional-title-ownership-body-corporate"]
  },
  {
    title: "Supplier compliance & tender preparation",
    description: "Check supplier registration, bank verification and proof of good standing before bidding.",
    calculators: ["tender-bid-no-bid", "funding-readiness-assessment"],
    products: ["south-african-tender-toolkit"],
    articles: ["why-register-on-csd", "national-etender-portal-registration"],
    facts: ["csd-banking-details-verification", "coida-letter-of-good-standing-vs-registration"]
  },
  {
    title: "Spaza shop stock & funding preparation",
    description: "Choose stock, prepare funding paperwork and assess an additional income stream.",
    calculators: ["funding-readiness-assessment"],
    products: ["spaza-shop-informal-trader-stock-cash-up-toolkit"],
    articles: ["50-products-every-south-african-spaza-shop-should-stock", "everything-you-need-before-applying-for-spaza-shop-funding", "10-small-businesses-you-can-start-alongside-spaza-shop"],
    facts: []
  },
  {
    title: "Borrowing & funding decisions",
    description: "Compare loan repayments with purchase order funding and check your cash flow.",
    calculators: ["business-loan-calculator", "funding-readiness-assessment"],
    products: ["purchase-order-funding-toolkit-south-african-edition"],
    articles: ["purchase-order-funding-vs-business-loans", "purchase-order-funding-cost-south-africa"],
    facts: ["simple-vs-compound-interest-loan-difference"]
  },
  {
    title: "Practical AI & business automation",
    description: "Build useful AI skills and choose automation tools around real business problems.",
    calculators: [],
    products: ["ai-business-starter-kit-50-ai-prompts-for-south-african-entrepreneurs"],
    articles: ["5-ai-automation-tools-every-south-african-business-should-know-about", "7-ai-skills-that-will-make-you-more-valuable-in-the-next-five-years"],
    facts: []
  },
  {
    title: "Social commerce & reselling",
    description: "Evaluate personal shopping, compare runner fees, source stock responsibly and build a sales process that does not depend on unsupported platform features.",
    calculators: ["delivery-fee-calculator","reseller-profit-calculator","reseller-monthly-profit-calculator","marketplace-seller-calculator","import-landed-cost-profit", "vat-calculator"],
    products: ["income-expense-tracker-south-african-edition"],
    articles: ["why-cheap-courier-delivery-can-cost-resellers-more","best-online-marketplaces-sell-products-south-africa","takealot-vs-bob-shop-vs-facebook-marketplace","how-to-calculate-reseller-profit-south-africa","how-much-should-i-mark-up-a-product","how-to-start-a-reselling-business-south-africa","cheapest-courier-south-africa-paxi-pudo-postnet-aramex","what-is-a-shopping-runner-south-africa", "how-to-start-shopping-runner-business-south-africa", "shopping-runner-fees-profit-south-africa", "how-to-spot-fake-shopping-runner-south-africa", "shopping-runner-vs-facebook-marketplace-seller", "start-facebook-marketplace-business-south-africa", "facebook-instagram-shops-south-africa-southern-africa", "free-invoices-zoho-books-south-africa", "free-quotations-zoho-books-south-africa"],
    facts: ["courier-prices-south-africa"],
    guides: [{href: "/category/social-commerce-reselling", title: "Social Commerce & Reselling guides"}]
  },
  {
    title: "Government tenders & procurement",
    description: "Assess a bid, compare preference points and prepare your tender submission.",
    calculators: ["tender-bid-no-bid", "tender-preference-points", "retention-calculator"],
    products: ["south-african-tender-toolkit"],
    articles: ["tender-rfq-po-guide", "national-etender-portal-registration", "what-is-the-gauteng-pcard-system", "what-is-the-gauteng-pcard-system-a-guide-for-small-businesses", "how-to-register-on-csd", "transnet-tender-portal", "what-is-cidb", "how-to-register-on-the-cidb-and-start-winning-construction-tender", "why-register-on-csd"],
    facts: ["csd-banking-details-verification", "coida-letter-of-good-standing-vs-registration", "tender-scoring-80-20-90-10-system", "tender-price-evaluation-taxes-included", "cheapest-supplier-does-not-guarantee-tender-win", "tender-too-big-operational-capacity", "csd-registration-no-guarantee-government-work", "cidb-classes-of-construction-work", "cidb-gb-ce-dominate-register"],
    guides: [{href: "/guides/south-africa-tender-preference-points", title: "South African tender preference points guide"}]
  },
  {
    title: "Purchase orders, funding & cash flow",
    description: "Prepare for funding, assess cash-flow exposure and manage government supplier payments.",
    calculators: ["funding-readiness-assessment", "business-loan-calculator", "retention-calculator", "tender-bid-no-bid"],
    products: ["purchase-order-funding-toolkit-south-african-edition", "income-expense-tracker-south-african-edition"],
    articles: ["selling-to-gauteng-government-what-vendors-need-to-know-about-the-new-invoice-system", "why-government-suppliers-need-to-understand-their-invoice-status", "what-is-the-gauteng-pcard-system", "what-is-the-gauteng-pcard-system-a-guide-for-small-businesses", "ultimate-guide-purchase-order-funding", "what-is-purchase-order-funding", "purchase-order-funding-vs-business-loans", "purchase-order-funding-providers-south-africa", "purchase-order-funding-cost-south-africa", "how-to-qualify-purchase-order-funding-south-africa", "how-to-prepare-business-purchase-order-funding", "how-to-improve-your-chances-getting-purchase-order-funding", "documents-required-purchase-order-funding", "can-startups-purchase-order-funding", "how-long-does-purchase-order-funding-take-south-africa", "how-much-does-purchase-order-funding-cost", "purchase-order-funding-rejected", "fake-government-purchase-order"],
    facts: ["po-funding-alternative-financing", "payment-terms-30-days-invoice-clock", "small-business-failure-cash-flow", "assets-vs-solvency-cash-flow-distinction", "invoice-is-a-business-record"]
  },
  {
    title: "VAT & bookkeeping",
    description: "Calculate VAT, organise your income and expenses, and explore practical business records.",
    calculators: ["vat-calculator", "business-tax-calculator", "retention-calculator"],
    products: ["vat-toolkit-premium-2027", "income-expense-tracker-south-african-edition", "south-african-tax-return-toolkit-2027-edition"],
    articles: ["how-to-set-up-zoho-invoice-south-africa", "zoho-books-free-accounting-software-south-africa", "free-invoices-zoho-books-south-africa", "free-quotations-zoho-books-south-africa", "how-to-create-delivery-notes-packing-slips-zoho-invoice", "selling-to-gauteng-government-what-vendors-need-to-know-about-the-new-invoice-system", "why-government-suppliers-need-to-understand-their-invoice-status"],
    facts: ["tax-number-vs-vat-number-different", "vat-invoice-legal-requirements", "vat-registration-threshold-raised-r2-3-million", "invoice-is-a-business-record"]
  },
  {
    title: "Payroll & employer administration",
    description: "Organise payroll records and compare starter and premium payroll tools for South African employers.",
    calculators: [],
    products: ["payroll-manager-starter-2027", "payroll-control-premium-2027", "income-expense-tracker-south-african-edition"],
    articles: [],
    facts: ["skills-development-levy-employer-payroll-tax"]
  },
  {
    title: "Fleet & operating costs",
    description: "Track business running costs and vehicle expenditure alongside your business accounts.",
    calculators: [],
    products: ["business-fleet-cost-tracker-south-african-edition", "income-expense-tracker-south-african-edition"],
    articles: ["n1-n3-festive-season-delivery-logistics-south-africa"],
    facts: ["fleet-hidden-costs-depreciation-downtime", "n1-highway-cape-town-to-zimbabwe"]
  },
  {
    title: "Importing, landed cost & profit",
    description: "Plan overseas purchases and estimate the total landed cost and profit before ordering stock.",
    calculators: ["import-landed-cost-profit", "vat-calculator"],
    products: ["income-expense-tracker-south-african-edition"],
    articles: ["n1-n3-festive-season-delivery-logistics-south-africa", "common-import-export-mistakes-south-africa", "how-get-import-export-code-south-africa", "what-can-you-import-and-export-south-africa"],
    facts: ["container-shipping-rates-import-prices", "n1-highway-cape-town-to-zimbabwe"]
  },
  {
    title: "Spaza shops & informal retail",
    description: "Manage everyday trading, stock, cash-up and prepare your business for funding.",
    calculators: ["funding-readiness-assessment", "import-landed-cost-profit"],
    products: ["spaza-shop-informal-trader-stock-cash-up-toolkit", "income-expense-tracker-south-african-edition"],
    articles: ["how-to-apply-for-spaza-shop-funding-in-south-africa", "50-products-every-south-african-spaza-shop-should-stock", "everything-you-need-before-applying-for-spaza-shop-funding", "10-small-businesses-you-can-start-alongside-spaza-shop"],
    facts: ["small-business-failure-cash-flow"],
    guides: [{href: "/spaza-support", title: "Spaza shop support and practical guides"}]
  }
];

export type ResourceKind = "calculators" | "products" | "articles" | "facts";
export function clustersFor(kind: ResourceKind, slug: string) {
  return RESOURCE_CLUSTERS.filter(c => c[kind].includes(slug.toLowerCase()));
}
