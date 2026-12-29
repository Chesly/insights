// Short, server-rendered examples and reference values for readers and search.
type Reference = { example: string; method?: string; table?: { caption: string; headers: string[]; rows: string[][] } };
const CONTENT: Record<string, Reference> = {
  "gauteng-invoice-checker": {
    "example": "A hypothetical invoice shows R1,000 excluding VAT, R150 VAT and R1,150 inclusive. The arithmetic balances; an invoice number longer than 13 characters would still be flagged.",
    "method": "Compare the net plus VAT with the gross total and check the invoice and PO formats, dates and receipt information. Passing these checks is not proof of acceptance or payment."
  },
  "business-tax-calculator": {
    "example": "At R350,000 taxable income, standard company tax is R94,500; a qualifying SBC pays an estimated R17,570 for a year ending 1 April 2026 to 31 March 2027."
  },
  "delivery-fee-calculator": {
    example: "Suppose a courier quote is R60, packaging is R10 and a R20 drop-off trip is shared between four parcels. Your estimated delivery cost is R75 per order. With a 3% payment fee on delivery, charging R80 (rounded up to R5) leaves R2.60 after that fee and delivery costs. All figures are illustrative.",
    method: "Delivery cost = courier quote + cover + applicable surcharge + packaging + shared trip cost + loss/return allowance. Break-even charge = cost ÷ (1 − payment fee rate), rounded up to the next R5. A delivery margin uses cost ÷ (1 − payment fee rate − desired margin rate). Enter rates as percentages. Confirm current courier charges and any other fees before quoting.",
    table: { caption: "Illustrative per-order delivery cost of R75 with a 3% payment fee", headers: ["Approach", "Charge customer", "Remaining after delivery cost and fee"], rows: [["Break even (rounded up)", "R80", "R2.60"], ["20% margin (rounded up)", "R100", "R22"], ["Customer pays R60", "R60", "−R16.80"]] }
  },
  "reseller-profit-calculator": {
    "example": "Sell an item for R250, pay R150 for stock, R15 for sourcing, R10 for packaging and R59.95 delivery. Profit is R15.05 before any other fees or tax.",
    "method": "Order contribution = sales and delivery income minus stock, packaging, sourcing, courier, payment, platform and other variable costs. Margin = contribution ÷ order revenue × 100.",
    "table": {
      "caption": "Illustrative R250 sale, R150 stock, R15 sourcing and R10 packaging; no other fees",
      "headers": [
        "Courier paid by seller",
        "Contribution"
      ],
      "rows": [
        [
          "R30",
          "R45"
        ],
        [
          "R45",
          "R30"
        ],
        [
          "R59.95",
          "R15.05"
        ]
      ]
    }
  },
  "reseller-monthly-profit-calculator": {
    "example": "100 orders at R75 contribution per order, less R2,000 monthly overhead, yield R5,500 operating profit before tax; 27 completed orders cover the overhead.",
    "table": {
      "caption": "Illustrative R75 contribution/order and R2,000 monthly overhead",
      "headers": [
        "Orders",
        "Contribution",
        "Operating profit"
      ],
      "rows": [
        [
          "25",
          "R1,875",
          "−R125"
        ],
        [
          "50",
          "R3,750",
          "R1,750"
        ],
        [
          "100",
          "R7,500",
          "R5,500"
        ]
      ]
    }
  },
  "marketplace-seller-calculator": {
    "example": "For a R250 sale with R150 stock and R10 packaging, R30 in channel fees leaves R60 contribution; R45 in fees leaves R45. Other costs are assumed zero.",
    "method": "Contribution = sales and delivery income minus product, packaging, fulfilment, marketplace, payment and other variable costs. Use the actual fee schedule from each seller account, not a universal rate.",
    "table": {
      "caption": "Illustrative R250 sale, R150 stock and R10 packaging; other costs zero",
      "headers": [
        "Channel fees",
        "Contribution",
        "Margin"
      ],
      "rows": [
        [
          "R30",
          "R60",
          "24%"
        ],
        [
          "R45",
          "R45",
          "18%"
        ],
        [
          "R60",
          "R30",
          "12%"
        ]
      ]
    }
  },
  "business-loan-calculator": {
    "example": "A R100,000 reducing-balance loan at 15% nominal annual interest over 36 months costs approximately R3466.53 per month, before fees.",
    "table": {
      "caption": "Illustrative R100,000 loan over 36 months (excluding fees)",
      "headers": [
        "Annual nominal rate",
        "Monthly payment",
        "Total repayment"
      ],
      "rows": [
        [
          "10%",
          "R3226.72",
          "R116161.87"
        ],
        [
          "15%",
          "R3466.53",
          "R124795.18"
        ],
        [
          "20%",
          "R3716.36",
          "R133788.90"
        ],
        [
          "25%",
          "R3975.98",
          "R143135.37"
        ]
      ]
    }
  },
  "tender-bid-no-bid": {
    "example": "A hypothetical R2,000,000 tender costing R1,819,650 including contingency leaves R180,350 profit (9.0% margin). If your minimum is 15%, review the price or decline."
  },
  "funding-readiness-assessment": {
    "example": "A business with current registration but no recent financial records or bank statements can identify those gaps before applying. The result measures preparation, not approval odds.",
    "method": "The assessment weights relevant checks; a partial answer receives partial credit and not-applicable checks are excluded where allowed. Critical missing evidence is highlighted in the action plan."
  },
  "import-landed-cost-profit": {
    "example": "If 100 sellable units cost R10,000 in total after all import and clearing costs, landed cost is R100 each. Selling at R150 yields R50 gross profit per unit before other selling costs.",
    "method": "Landed cost per unit = total goods, freight, insurance, duty, import VAT, clearing and local delivery costs ÷ units. Treat recoverable import VAT separately in your accounting and verify duties for your tariff code.",
    "table": {
      "caption": "Illustrative landed-cost scenarios for 100 units sold at R150 each",
      "headers": [
        "Total landed cost",
        "Cost per unit",
        "Gross profit per unit"
      ],
      "rows": [
        [
          "R8,000",
          "R80",
          "R70"
        ],
        [
          "R10,000",
          "R100",
          "R50"
        ],
        [
          "R12,000",
          "R120",
          "R30"
        ]
      ]
    }
  },
  "vat-calculator": {
    "example": "At the standard 15% rate, R1,000 excluding VAT becomes R1,150 including VAT. Removing VAT from R1,150 returns R1,000 and a VAT portion of R150.",
    "table": {
      "caption": "Standard 15% VAT — reference amounts",
      "headers": [
        "Excluding VAT",
        "VAT",
        "Including VAT"
      ],
      "rows": [
        [
          "R500",
          "R75",
          "R575"
        ],
        [
          "R1,000",
          "R150",
          "R1,150"
        ],
        [
          "R5,000",
          "R750",
          "R5,750"
        ],
        [
          "R10,000",
          "R1,500",
          "R11,500"
        ]
      ]
    }
  },
  "retention-calculator": {
    "example": "A R100,000 claim before VAT and 5% retention, with enough cap remaining, leaves R95,000 before VAT and R5,000 retained. Releases and VAT depend on the contract and applicable tax rules.",
    "method": "Retention this claim = the lower of claim × retention rate and unused contract retention cap. Net before VAT = certified claim minus retention. The VAT result is an illustrative estimate on that net amount, not a determination of tax timing.",
    "table": {
      "caption": "Illustrative R100,000 certified claim before VAT, with cap remaining",
      "headers": [
        "Retention rate",
        "Retained",
        "Net before VAT"
      ],
      "rows": [
        [
          "2.5%",
          "R2,500",
          "R97,500"
        ],
        [
          "5%",
          "R5,000",
          "R95,000"
        ],
        [
          "10%",
          "R10,000",
          "R90,000"
        ]
      ]
    }
  },
  "tender-preference-points": {
    "example": "Under 80/20, a R110,000 goods or services bid against the lowest acceptable R100,000 bid scores 72 price points. Add 15 verified specific-goal points for 87 out of 100.",
    "method": "For goods and services: price points = maximum price points × (1 − (bid price − lowest acceptable bid) ÷ lowest acceptable bid). For income-generating tenders, compare the price against the highest acceptable bid using the applicable regulation. Add only verified specific-goal points.",
    "table": {
      "caption": "2022 regulations: points available under each system",
      "headers": [
        "System",
        "Price points",
        "Specific-goal points"
      ],
      "rows": [
        [
          "80/20",
          "80",
          "20"
        ],
        [
          "90/10",
          "90",
          "10"
        ]
      ]
    }
  }
};

export function CalculatorExample({ slug }: { slug: string }) {
  const item = CONTENT[slug];
  if (!item) return null;
  return <div className="mb-5 border-l-4 border-gold bg-gold/5 px-4 py-3">
    <h2 className="text-sm font-semibold text-navy dark:text-white">Quick example</h2>
    <p className="mt-1 text-sm leading-relaxed text-navy/75 dark:text-white/75">{item.example}</p>
  </div>;
}

export function CalculatorReference({ slug }: { slug: string }) {
  const item = CONTENT[slug];
  if (!item?.method && !item?.table) return null;
  return <section className="mt-8 space-y-3 border-t border-navy/10 pt-6 dark:border-white/10">
    <h2 className="text-xl font-bold text-navy dark:text-white">Calculation reference</h2>
    {item.method && <p className="text-sm leading-relaxed text-navy/75 dark:text-white/75">{item.method}</p>}
    {item.table && <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <caption className="py-2 text-left font-semibold">{item.table.caption}</caption>
        <thead><tr>{item.table.headers.map(h => <th scope="col" key={h} className="border border-gold/20 bg-gold/5 p-2 text-left">{h}</th>)}</tr></thead>
        <tbody>{item.table.rows.map((row,i) => <tr key={i}>{row.map((cell,j) => <td key={j} className="border border-gold/20 p-2">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>}
  </section>;
}
