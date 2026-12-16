const BASE_ARCHIVE_TOPICS: Record<string, { title: string; description: string; topic: string; intro?: string; links?: { title: string; href: string }[] }> = {
  "government-tenders": { title: "South African Government Tenders & Procurement Guides", description: "Understand supplier registration, RFQs, tender evaluation and bid preparation. Find guides and practical calculators to help decide which opportunities to pursue.", topic: "Government tenders & procurement" },
  procurement: { title: "Procurement & Supplier Guides for South African Businesses", description: "Explore how RFQs, purchase orders and tender decisions fit together, with practical resources for suppliers preparing to bid.", topic: "Government tenders & procurement" },
  cidb: { title: "CIDB Registration, Grading & Construction Tenders", description: "Read guides on registering with the CIDB, understanding contractor grades and preparing for construction tender opportunities in South Africa.", topic: "Government tenders & procurement" },
  csd: { title: "CSD Registration & Government Supplier Guides", description: "Explore Central Supplier Database registration and the practical steps a business can take before pursuing public procurement opportunities.", topic: "Government tenders & procurement" },
  rfq: { title: "RFQ and Tender Guides for South African Suppliers", description: "Learn to read a request for quotation, prepare a bid and evaluate the risks before committing your business to a government contract.", topic: "Government tenders & procurement" },
  funding: { title: "Business Funding & Cash Flow Guides for South African SMEs", description: "Explore funding options, purchase order finance and the records a small business can prepare before approaching funders. Use the funding readiness calculator to assess gaps.", topic: "Purchase orders, funding & cash flow" },
  "purchase-order-funding": { title: "Purchase Order Funding in South Africa: Practical Guides", description: "Compare purchase order funding options, documents, costs and timing. Explore how to prepare a funding application and assess cash-flow exposure before accepting an order.", topic: "Purchase orders, funding & cash flow" },
  "purchase-orders": { title: "Purchase Orders, Funding & Supplier Payments", description: "Follow the business process from purchase order to delivery and payment. Explore related funding and cash-flow tools for South African suppliers.", topic: "Purchase orders, funding & cash flow" },
  "import-export": { title: "Import & Export Guides for South African Businesses", description: "Explore registration, sourcing and common importing mistakes. Use the landed-cost calculator to work through shipping, customs and profit before ordering stock.", topic: "Importing, landed cost & profit" },
  "landed-cost": { title: "Import Landed Cost & Profit Guides for South Africa", description: "Understand the costs of importing stock, from shipping and customs to import VAT. Explore practical guides and the free landed-cost calculator.", topic: "Importing, landed cost & profit" },
  customs: { title: "Customs & Import Cost Guides for South African Businesses", description: "Explore customs and import costs, sourcing considerations and practical calculation tools before placing an overseas order.", topic: "Importing, landed cost & profit" },
  "spaza-shop": { title: "South African Spaza Shop & Informal Retail Guides", description: "Find practical resources for stock planning, daily cash-up and business funding readiness, including tools for informal traders and spaza shop owners.", topic: "Spaza shops & informal retail" },
};

export const ARCHIVE_TOPICS = { ...BASE_ARCHIVE_TOPICS, ...{
  "social-commerce-reselling": {
    title: "Shopping Runners & Social Commerce in South Africa",
    description: "Learn how shopping runners, personal shoppers and Facebook Marketplace resellers operate in South Africa. Compare fees, delivery, safety and Meta regional restrictions.",
    topic: "Social commerce & reselling",
    intro: "Start with the runner business model, compare your actual costs and decide whether sourcing on request or buying stock suits you. Understand Meta's separate commerce features before choosing a sales channel. These guides connect practical business steps with payment, delivery and customer protection.",
    links: [
      { title: "Start a shopping runner business", href: "/how-to/how-to-start-shopping-runner-business-south-africa" },
      { title: "Calculate runner fees and profit", href: "/insights/shopping-runner-fees-profit-south-africa" },
      { title: "Meta Shops regional restrictions", href: "/insights/facebook-instagram-shops-south-africa-southern-africa" },
      { title: "Start selling on Facebook Marketplace", href: "/how-to/start-facebook-marketplace-business-south-africa" }
    ]
  },
  "business": {
    "title": "South African Small Business Guides & Tools",
    "description": "Practical guidance on business funding, tenders, bookkeeping, stock management and delivery for South African SMEs.",
    "topic": "Purchase orders, funding & cash flow",
    "intro": "If you are starting or growing a business, identify your immediate decision first: find revenue, cost an order, organise invoices or prepare for funding. Start with the calculators and guides below, then explore the relevant articles.",
    "links": [
      {
        "title": "Free South African business calculators",
        "href": "/calculators"
      },
      {
        "title": "Business tools and templates",
        "href": "/tools"
      },
      {
        "title": "N1 & N3 festive delivery logistics",
        "href": "/insights/n1-n3-festive-season-delivery-logistics-south-africa"
      }
    ]
  },
  "government-tenders": {
    "title": "South Africa Government Tenders: RFQs, CSD & Bid Tools",
    "description": "South African government tender guides, supplier registration, RFQs, preference points and tender bid preparation tools.",
    "topic": "Government tenders & procurement",
    "intro": "Before quoting, check the submission deadline and mandatory requirements, verify the issuing organisation, calculate the margin and assess whether your business can deliver. A request for quotation is not a confirmed purchase order.",
    "links": [
      {
        "title": "Tender preference points calculator",
        "href": "/calculators/tender-preference-points"
      },
      {
        "title": "Tender bid/no-bid calculator",
        "href": "/calculators/tender-bid-no-bid"
      },
      {
        "title": "Government tenders, RFQs and purchase orders",
        "href": "/insights/tender-rfq-po-guide"
      }
    ]
  },
  "finance": {
    "title": "Small Business Finance & Bookkeeping South Africa",
    "description": "Free invoice, quotation and bookkeeping guides for South African SMEs, plus VAT, funding and cash-flow tools.",
    "topic": "VAT & bookkeeping",
    "intro": "Keep invoices, payments, costs and stock records separate from personal spending. If you need a practical starting point, build a simple recordkeeping system and check whether an invoicing or accounting tool suits your business.",
    "links": [
      {
        "title": "Free Zoho Books invoices",
        "href": "/how-to/free-invoices-zoho-books-south-africa"
      },
      {
        "title": "Small business bookkeeping tools",
        "href": "/business-resources/small-business-bookkeeping-tools-south-africa"
      },
      {
        "title": "VAT calculator",
        "href": "/calculators/vat-calculator"
      }
    ]
  },
  "funding": {
    "title": "Business Funding & Cash Flow Guides South Africa",
    "description": "Compare funding preparation, purchase order finance, loan repayments and business cash-flow guides for South African SMEs.",
    "topic": "Purchase orders, funding & cash flow",
    "intro": "Before applying for finance, identify the actual amount needed and the purpose of the funds. Verify your orders, collect supplier quotes and compare fees and payment terms. Funding approval depends on the provider's eligibility and assessment.",
    "links": [
      {
        "title": "Funding readiness assessment",
        "href": "/calculators/funding-readiness-assessment"
      },
      {
        "title": "Compare purchase order finance providers",
        "href": "/insights/purchase-order-funding-providers-south-africa"
      },
      {
        "title": "Business loan repayment calculator",
        "href": "/calculators/business-loan-calculator"
      }
    ]
  },
  "import-export": {
    "title": "Import, Export & Logistics Guides for South African Businesses",
    "description": "Learn to source stock, plan shipping and customs, calculate landed cost and manage local delivery in South Africa.",
    "topic": "Importing, landed cost & profit",
    "intro": "A profitable import depends on the complete landed cost, not just the supplier price. Budget for shipping, customs, local delivery, handling and contingencies, and confirm documentation and delivery cut-offs before making commitments.",
    "links": [
      {
        "title": "Import landed cost & profit calculator",
        "href": "/calculators/import-landed-cost-profit"
      },
      {
        "title": "N1 & N3 festive delivery logistics",
        "href": "/insights/n1-n3-festive-season-delivery-logistics-south-africa"
      },
      {
        "title": "Common import and export mistakes",
        "href": "/insights/common-import-export-mistakes-south-africa"
      }
    ]
  },
  "procurement": {
    "title": "Procurement & Supplier Guides South Africa",
    "description": "Explore RFQs, supplier readiness, purchase orders, government invoices and practical tools for South African businesses.",
    "topic": "Government tenders & procurement",
    "intro": "Organise the steps from request for quotation to confirmed order, delivery, invoicing and payment. Verify the purchaser and contract terms independently before committing cash to the order.",
    "links": [
      {
        "title": "Gauteng PCard supplier process",
        "href": "/insights/what-is-the-gauteng-pcard-system"
      },
      {
        "title": "Gauteng supplier invoice guide",
        "href": "/insights/selling-to-gauteng-government-what-vendors-need-to-know-about-the-new-invoice-system"
      },
      {
        "title": "Tender preparation tools",
        "href": "/business-resources/tender-preparation-tools-south-africa"
      }
    ]
  },
  "gauteng": {
    "title": "Gauteng Business, PCard & Government Supplier Guides",
    "description": "Practical guides for Gauteng small businesses: PCard procurement, RFQs, invoice submission and managing supplier payments.",
    "topic": "Government tenders & procurement",
    "intro": "If you supply government departments in Gauteng, prepare your vendor details and check the procurement instructions for every order. Keep delivery evidence and invoice references available for follow-up.",
    "links": [
      {
        "title": "Gauteng PCard system",
        "href": "/insights/what-is-the-gauteng-pcard-system"
      },
      {
        "title": "Gauteng PCard supplier readiness checklist",
        "href": "/insights/what-is-the-gauteng-pcard-system-a-guide-for-small-businesses"
      },
      {
        "title": "Gauteng invoice portal",
        "href": "/insights/selling-to-gauteng-government-what-vendors-need-to-know-about-the-new-invoice-system"
      }
    ]
  },
  "purchase-orders": {
    "title": "Purchase Orders, Funding & Supplier Payment Guides",
    "description": "Understand purchase orders, delivery, invoicing, finance and supplier payment processes for South African businesses.",
    "topic": "Purchase orders, funding & cash flow",
    "intro": "An approved purchase order starts the fulfilment process. Verify its authenticity, calculate supplier and transport costs, retain proof of delivery and track your invoice. Compare financing options if cash is needed to supply the order.",
    "links": [
      {
        "title": "Purchase order funding explained",
        "href": "/insights/what-is-purchase-order-funding"
      },
      {
        "title": "Funding providers comparison",
        "href": "/insights/purchase-order-funding-providers-south-africa"
      },
      {
        "title": "Supplier invoice status",
        "href": "/insights/why-government-suppliers-need-to-understand-their-invoice-status"
      }
    ]
  },
  "business-registration": {
    "title": "South Africa Business Registration & Supplier Readiness",
    "description": "Business registration, supplier preparation, compliance documents and practical guidance for South African entrepreneurs.",
    "topic": "Government tenders & procurement",
    "intro": "Different business activities and procurement opportunities can require different registrations and evidence. Check the relevant official registration requirements before choosing a structure, and keep your records organised.",
    "links": [
      {
        "title": "Government tender guides",
        "href": "/category/government-tenders"
      },
      {
        "title": "Business funding readiness",
        "href": "/calculators/funding-readiness-assessment"
      },
      {
        "title": "Free business tools",
        "href": "/tools"
      }
    ]
  },
  "cidb": {
    "title": "CIDB Registration & Grading for South African Contractors",
    "description": "Learn about CIDB registration, grading and construction tender preparation, with practical calculators for contractors.",
    "topic": "Government tenders & procurement",
    "intro": "A construction contractor needs to understand the relevant grade and class of works, check each tender's eligibility requirements and plan cash flow for progress claims and retention. Confirm current CIDB requirements directly.",
    "links": [
      {
        "title": "What is CIDB?",
        "href": "/insights/what-is-cidb"
      },
      {
        "title": "Tender bid/no-bid calculator",
        "href": "/calculators/tender-bid-no-bid"
      },
      {
        "title": "Retention and progress payment calculator",
        "href": "/calculators/retention-calculator"
      }
    ]
  },
  "spaza-shop": {
    "title": "Spaza Shop Business Guides & Funding South Africa",
    "description": "Practical South African spaza shop resources for stock, daily cash-up, funding readiness and small retail operations.",
    "topic": "Spaza shops & informal retail",
    "intro": "Start with stock control, a daily cash-up process and accurate cost calculations. Separate money for replenishing stock from operating expenses and check the current requirements of any funding programme.",
    "links": [
      {
        "title": "Spaza shop support",
        "href": "/spaza-support"
      },
      {
        "title": "Funding readiness calculator",
        "href": "/calculators/funding-readiness-assessment"
      },
      {
        "title": "Business tools",
        "href": "/tools"
      }
    ]
  }
} } as Record<string, { title: string; description: string; topic: string; intro?: string; links?: { title: string; href: string }[] }>;
