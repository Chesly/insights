export type DirectoryEntry = {
  slug: string; term: string; fullName: string; category: string;
  definition: string; when: string; how: string; example: string; caution: string;
  aliases: string[]; related: string[]; sources: {label:string;url:string}[];
  reviewed: string; guide?: string;
};
export const DIRECTORY_PATH = "/business-directory";
export const DIRECTORY_ENTRIES: DirectoryEntry[] = [
  {
    "slug": "cipc",
    "term": "CIPC",
    "fullName": "Companies and Intellectual Property Commission",
    "category": "Registration & compliance",
    "definition": "South Africa's company and intellectual property registration authority. It maintains company records and provides services such as incorporation, name reservations and annual returns.",
    "when": "When establishing a registered company, updating its records or when a client, lender or tender requires proof of registration.",
    "how": "Use BizPortal or CIPC eServices; the company can retrieve its registration documents and maintain its records there.",
    "example": "A new private company registers with CIPC and supplies its registration certificate when a buyer onboards it.",
    "caution": "Registration is not the same as SARS tax compliance or CIDB registration. A CIPC name or company registration also does not replace trade mark registration or applicable municipal licences.",
    "aliases": [
      "bizportal",
      "company registration",
      "co reg"
    ],
    "related": [
      "csd",
      "sars",
      "cidb",
      "moi",
      "beneficial-ownership",
      "annual-returns",
      "npc",
      "cor14-3",
      "bizportal",
      "trade-mark",
      "business-licence"
    ],
    "sources": [
      {
        "label": "CIPC BizPortal",
        "url": "https://www.bizportal.gov.za/about_bizportal.aspx"
      }
    ],
    "guide": "/facts/cipc-registration-not-same-as-tax-registration",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cidb",
    "term": "CIDB",
    "fullName": "Construction Industry Development Board",
    "category": "Registration & compliance",
    "definition": "The South African construction-sector body that registers and grades contractors according to works and financial capability for public construction procurement.",
    "when": "When bidding for public-sector construction works requiring a class of works and grade. Ordinary goods-only tenders do not automatically require CIDB.",
    "how": "Register through CIDB's contractor registration portal and check the required class and grade in the tender.",
    "example": "A building contractor sees a required CIDB grade in an infrastructure tender and checks whether its registration meets it.",
    "caution": "A company registration certificate or CSD number does not replace a CIDB grade.",
    "aliases": [
      "contractor grading",
      "construction"
    ],
    "related": [
      "cipc",
      "csd",
      "rfq",
      "boq",
      "gcc",
      "nhbrc",
      "joint-venture",
      "ohsa"
    ],
    "sources": [
      {
        "label": "CIDB — Register of Contractors",
        "url": "https://www.cidb.org.za/contractors/register-of-contractors/overview/"
      }
    ],
    "guide": "/insights/what-is-cidb",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "csd",
    "term": "CSD",
    "fullName": "Central Supplier Database",
    "category": "Registration & compliance",
    "definition": "National Treasury's supplier registration system for businesses seeking government procurement opportunities. It holds supplier details and supports verification.",
    "when": "Usually requested when applying for government supplier onboarding, submitting bids or completing supplier checks before award.",
    "how": "Register and maintain your profile at the official CSD portal; provide the requested supplier number or report.",
    "example": "An SME submits its CSD supplier number along with the requested RFQ forms.",
    "caution": "Being registered does not guarantee an invitation or contract; keep relevant information current.",
    "aliases": [
      "MAAA",
      "supplier database",
      "CSD report"
    ],
    "related": [
      "cipc",
      "tcs-pin",
      "rfq",
      "bank-confirmation",
      "scm",
      "etender",
      "restricted-suppliers",
      "cor14-3",
      "psira"
    ],
    "sources": [
      {
        "label": "National Treasury — Central Supplier Database",
        "url": "https://secure.csd.gov.za/"
      }
    ],
    "guide": "/insights/why-register-on-csd",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sars",
    "term": "SARS",
    "fullName": "South African Revenue Service",
    "category": "Registration & compliance",
    "definition": "The national tax authority responsible for administering and collecting taxes. Businesses interact with SARS for registration, returns and compliance.",
    "when": "When starting a taxable business, filing tax returns, registering for applicable tax types, or providing evidence of compliance.",
    "how": "Use SARS eFiling or the appropriate SARS service for your tax type.",
    "example": "A supplier requests a tax compliance PIN for a procurement check.",
    "caution": "CIPC business registration and tax compliance are different; VAT registration is also a separate status.",
    "aliases": [
      "tax authority",
      "efiling"
    ],
    "related": [
      "tcs-pin",
      "vat",
      "paye",
      "itr14",
      "vat201",
      "irp6",
      "efiling",
      "tax-number",
      "cit",
      "itr12"
    ],
    "sources": [
      {
        "label": "SARS — Tax Compliance Status",
        "url": "https://www.sars.gov.za/individuals/manage-your-tax-compliance-status/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "tcs-pin",
    "term": "TCS PIN",
    "fullName": "Tax Compliance Status PIN",
    "category": "Registration & compliance",
    "definition": "An access PIN that lets an authorised third party verify a taxpayer’s current compliance status through SARS.",
    "when": "When a government buyer, lender or other organisation needs to check tax compliance. It may be requested with a tender or before an award.",
    "how": "Request Good Standing through SARS eFiling or the SARS Online Query Service and share the PIN only with an authorised party.",
    "example": "A supplier provides its tax reference and TCS PIN to the legitimate procurement officer.",
    "caution": "It is not a permanent guarantee of compliance; the result reflects the status at the time of checking. Older tax clearance certificates are historical proof; use SARS's current TCS verification route when current compliance is required.",
    "aliases": [
      "tax clearance",
      "tax pin",
      "SBD 2",
      "good standing",
      "TCC",
      "tax clearance certificate"
    ],
    "related": [
      "sars",
      "csd",
      "sbd-2",
      "itr14",
      "vat201",
      "efiling",
      "tax-number",
      "cor14-3",
      "tax-practitioner"
    ],
    "sources": [
      {
        "label": "SARS — Tax Compliance Status",
        "url": "https://www.sars.gov.za/individuals/manage-your-tax-compliance-status/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "b-bbee",
    "term": "B-BBEE",
    "fullName": "Broad-Based Black Economic Empowerment",
    "category": "Registration & compliance",
    "definition": "South Africa's framework for broadening economic participation. A business may need appropriate evidence of its B-BBEE status for supplier evaluation.",
    "when": "When a customer, procurement process or relevant programme requests a B-BBEE certificate or sworn affidavit.",
    "how": "Use the evidence allowed for your enterprise size and applicable sector code; eligible firms can use a suitable sworn affidavit or CIPC certificate where permitted.",
    "example": "A small supplier checks whether the bid accepts its sector-appropriate sworn affidavit.",
    "caution": "B-BBEE evidence is not automatically the same as all specific-goal evidence required under a tender.",
    "aliases": [
      "BBBEE",
      "BEE certificate",
      "sworn affidavit",
      "EME",
      "QSE"
    ],
    "related": [
      "cipc",
      "sbd-6-1",
      "rfq",
      "nef",
      "eme",
      "qse",
      "bbbee-affidavit",
      "preference-points"
    ],
    "sources": [
      {
        "label": "B-BBEE Commission — Proof of B-BBEE status",
        "url": "https://www.bbbeecommission.co.za/frequently-asked-questions/how-can-a-measured-entity-obtain-a-b-bbee-certificate/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "coida",
    "term": "COIDA",
    "fullName": "Compensation for Occupational Injuries and Diseases Act",
    "category": "Registration & compliance",
    "definition": "The legal framework governing compensation for eligible occupational injuries and diseases. The Compensation Fund administers employer registration and assessments under the framework.",
    "when": "When employing workers subject to the Act. Contractors may need to demonstrate compliance before performing work or entering a site.",
    "how": "Register with the Compensation Fund or applicable licensed compensation insurer, file required returns and meet assessment obligations.",
    "example": "A cleaning contractor is requested to provide its compensation registration and good-standing evidence.",
    "caution": "COIDA is the Act, not the same thing as a Letter of Good Standing.",
    "aliases": [
      "COID",
      "work injury",
      "compensation fund"
    ],
    "related": [
      "logs",
      "uif",
      "cidb",
      "ui19",
      "roe",
      "ohsa",
      "iso-45001",
      "was2"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — Compensation Fund",
        "url": "https://www.labour.gov.za/DocumentCenter/Pages/Compensation-Fund--obligations-of-the-employer-.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "logs",
    "term": "LOGS",
    "fullName": "Letter of Good Standing",
    "category": "Registration & compliance",
    "definition": "In a compensation context, a document confirming that a registered employer meets the applicable compensation fund good-standing requirements.",
    "when": "Often requested before a contractor begins work, as part of tender compliance or for site access where the buyer needs compensation evidence.",
    "how": "Generate or request it through the relevant compensation provider after meeting its requirements; verify the certificate details.",
    "example": "A maintenance contractor supplies a current Compensation Fund letter before mobilising.",
    "caution": "A compensation Letter of Good Standing is not the SARS Tax Compliance Status PIN; check which letter is requested.",
    "aliases": [
      "letter of good standing",
      "COIDA certificate",
      "compensation"
    ],
    "related": [
      "coida",
      "tcs-pin",
      "cidb",
      "roe",
      "ohsa",
      "nhbrc",
      "psira",
      "was2"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — Compensation Fund",
        "url": "https://www.labour.gov.za/DocumentCenter/Pages/Compensation-Fund--obligations-of-the-employer-.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "po",
    "term": "PO",
    "fullName": "Purchase Order",
    "category": "Business documents",
    "definition": "A buyer-issued document authorising an order for specified goods or services, usually with quantities, prices, delivery details and a reference number.",
    "when": "Usually after a quotation is accepted or a procurement award is approved, before supply begins. Some buyers require a valid PO before processing invoices.",
    "how": "Obtain it from the authorised buyer or its purchasing system. Confirm the order number, scope, delivery address and agreed terms before acting.",
    "example": "A client accepts your R7,500 chair quotation and sends a purchase order. You deliver the agreed chair and reference the PO on the invoice.",
    "caution": "A PO is not proof of payment or an automatic promise of funding. Verify unusual orders through known official contact details.",
    "aliases": [
      "purchase order",
      "order number",
      "order confirmation"
    ],
    "related": [
      "rfq",
      "quotation",
      "invoice",
      "delivery-note",
      "pop",
      "po-funding",
      "grn",
      "letter-of-award",
      "terms-and-conditions"
    ],
    "sources": [
      {
        "label": "City of Cape Town — Supplier invoice guidelines (example of buyer requirements)",
        "url": "https://resource.capetown.gov.za/documentcentre/Documents/Procedures%2C%20guidelines%20and%20regulations/Supplier-guidelines-for-submitting-statements-and-invoices.pdf"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "pop",
    "term": "POP",
    "fullName": "Proof of Payment",
    "category": "Business documents",
    "definition": "A payment confirmation, often generated by a bank, showing that a payer initiated or made a payment. It can include the amount, date and reference.",
    "when": "After a deposit or invoice payment, when confirming an EFT with a supplier, reconciling accounts or responding to a request for payment evidence.",
    "how": "Retrieve the payment confirmation from your bank or payment system and send it only to the intended recipient.",
    "example": "A customer sends a POP after paying a deposit; the seller matches it to the invoice and checks the bank account.",
    "caution": "Do not release goods solely because a screenshot or PDF says paid. Verify cleared funds or the actual transaction in your account.",
    "aliases": [
      "proof of payment",
      "EFT confirmation",
      "payment receipt"
    ],
    "related": [
      "po",
      "invoice",
      "delivery-note",
      "bank-reconciliation",
      "bank-confirmation",
      "eft",
      "payshap",
      "debicheck"
    ],
    "sources": [
      {
        "label": "Standard Bank — Proof of payment",
        "url": "https://www.standardbank.co.za/southafrica/personal/products-and-services/ways-to-bank/help-centre/send-proof-of-payment"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "quotation",
    "term": "Quotation",
    "fullName": "Quotation / quote",
    "category": "Business documents",
    "definition": "A supplier's offer stating the price, scope, quantity, validity period and commercial terms for a proposed sale.",
    "when": "Before a customer orders goods or services, or when responding to an RFQ. It helps the buyer compare offers or approve spending.",
    "how": "Prepare it using your accounting software or a quotation template; follow any required RFQ pricing schedule.",
    "example": "A designer quotes R3,500 for a website with clearly listed deliverables and payment terms.",
    "caution": "A quotation is not an invoice and is not itself confirmation that a buyer has ordered.",
    "aliases": [
      "quote",
      "estimate",
      "pricing"
    ],
    "related": [
      "rfq",
      "po",
      "invoice",
      "pro-forma-invoice",
      "bid-validity",
      "cpa",
      "terms-and-conditions"
    ],
    "sources": [
      {
        "label": "National Treasury — opportunities and quotation documents",
        "url": "https://www.etenders.gov.za/Home/Opportunities"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "invoice",
    "term": "Invoice",
    "fullName": "Invoice / tax invoice",
    "category": "Business documents",
    "definition": "A supplier-issued record of goods or services charged, showing amounts due and payment details. A VAT tax invoice has additional legal requirements.",
    "when": "When billing after the agreed order, milestone or delivery, according to contract terms and applicable tax-invoice rules.",
    "how": "Create an invoice in bookkeeping software. If VAT-registered, ensure tax invoices meet SARS requirements; otherwise do not charge VAT.",
    "example": "A supplier bills for delivered goods, includes the PO reference and attaches the signed delivery note.",
    "caution": "An invoice requests payment; it is not evidence that payment has cleared. If an input VAT deduction is sought, check the document meets the applicable SARS evidence and tax invoice requirements.",
    "aliases": [
      "tax invoice",
      "bill",
      "billing"
    ],
    "related": [
      "po",
      "pop",
      "delivery-note",
      "vat",
      "credit-note",
      "debit-note",
      "invoice-discounting",
      "input-tax",
      "output-tax"
    ],
    "sources": [
      {
        "label": "SARS — Tax invoices",
        "url": "https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/"
      }
    ],
    "guide": "/insights/free-invoices-zoho-books-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "delivery-note",
    "term": "Delivery Note",
    "fullName": "Delivery note",
    "category": "Business documents",
    "definition": "A record of goods delivered, typically listing the order number, items, quantities and delivery details. The recipient may acknowledge receipt on it.",
    "when": "When delivering supplied goods. It can support invoicing, order reconciliation and disputes about what was received.",
    "how": "Prepare it before delivery and retain the customer acknowledgement, following the buyer's receiving process.",
    "example": "A supplier delivers ten chairs and the receiving official signs for ten units against the purchase order.",
    "caution": "A signed delivery note is not necessarily proof of full acceptance, payment or satisfactory quality.",
    "aliases": [
      "DN",
      "goods received"
    ],
    "related": [
      "po",
      "invoice",
      "pop",
      "grn",
      "pod",
      "waybill"
    ],
    "sources": [
      {
        "label": "City of Cape Town — Supplier invoice guidelines (example of buyer requirements)",
        "url": "https://resource.capetown.gov.za/documentcentre/Documents/Procedures%2C%20guidelines%20and%20regulations/Supplier-guidelines-for-submitting-statements-and-invoices.pdf"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "rfq",
    "term": "RFQ",
    "fullName": "Request for Quotation",
    "category": "Procurement & tenders",
    "definition": "A buyer's invitation to suppliers to quote on a specified requirement, often with a closing date, conditions and compulsory attachments.",
    "when": "When a buyer seeks pricing and terms from potential suppliers before choosing an offer.",
    "how": "Find RFQs from legitimate buyer portals or verified invitations, read all conditions and submit the requested forms and quotation.",
    "example": "A department requests prices for office chairs with delivery and supporting documents.",
    "caution": "An RFQ is not a purchase order, award or guaranteed sale.",
    "aliases": [
      "request for quotation",
      "request for quote",
      "quotation request"
    ],
    "related": [
      "quotation",
      "po",
      "sbd-1",
      "csd",
      "mbd",
      "scm",
      "bid-validity",
      "etender",
      "preference-points"
    ],
    "sources": [
      {
        "label": "National Treasury — eTender opportunities",
        "url": "https://www.etenders.gov.za/Home/Opportunities"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "rfp",
    "term": "RFP",
    "fullName": "Request for Proposal",
    "category": "Procurement & tenders",
    "definition": "An invitation to propose a solution, methodology, delivery model and commercial offer for a defined problem or project.",
    "when": "When the buyer needs to assess more than price, such as technical approach, experience and planned deliverables.",
    "how": "Read the issued RFP, prepare the technical and financial response, and supply evidence requested in the pack.",
    "example": "A municipality requests proposals for a website overhaul, including maintenance and project methodology.",
    "caution": "Use the specific evaluation and submission requirements; RFPs vary by buyer.",
    "aliases": [
      "request for proposal",
      "technical proposal"
    ],
    "related": [
      "rfq",
      "rfi",
      "rfb",
      "sbd-3",
      "eoi",
      "sla"
    ],
    "sources": [
      {
        "label": "National Treasury — eTender opportunities",
        "url": "https://www.etenders.gov.za/Home/Opportunities"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "rfi",
    "term": "RFI",
    "fullName": "Request for Information",
    "category": "Procurement & tenders",
    "definition": "A request for market, capability or product information that helps a buyer understand available options before a procurement decision.",
    "when": "Often during research or market engagement, before a formal solicitation.",
    "how": "Respond to the named buyer's RFI with the requested information; distinguish indicative estimates from firm offers.",
    "example": "An organisation asks suppliers about available fleet tracking systems before preparing a specification.",
    "caution": "An RFI is not normally an order or guarantee of a later opportunity.",
    "aliases": [
      "request for information",
      "market research"
    ],
    "related": [
      "rfp",
      "rfq",
      "rfb"
    ],
    "sources": [
      {
        "label": "National Treasury — eTender opportunities",
        "url": "https://www.etenders.gov.za/Home/Opportunities"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "rfb",
    "term": "RFB",
    "fullName": "Request for Bid",
    "category": "Procurement & tenders",
    "definition": "An invitation for suppliers to submit a formal bid against requirements and evaluation conditions.",
    "when": "When an institution publishes or issues a competitive bidding opportunity.",
    "how": "Download the complete bid pack and amendments from the buyer's official channel. Submit using the specified method by closing.",
    "example": "A department advertises an RFB for signage installation with mandatory site information and pricing forms.",
    "caution": "Check the bid conditions, compulsory briefings and award criteria. A bid is not an award.",
    "aliases": [
      "tender",
      "invitation to bid",
      "request for bid"
    ],
    "related": [
      "rfq",
      "rfp",
      "sbd-1",
      "sbd-4",
      "letter-of-award",
      "bid-validity",
      "etender"
    ],
    "sources": [
      {
        "label": "National Treasury — eTender opportunities",
        "url": "https://www.etenders.gov.za/Home/Opportunities"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-1",
    "term": "SBD 1",
    "fullName": "Invitation to Bid",
    "category": "Procurement & tenders",
    "definition": "A standard government bidding form recording the invitation and bidder information, including relevant supplier identification and declarations.",
    "when": "When the public institution includes SBD 1 in the tender or RFQ pack; complete the required fields and sign as instructed.",
    "how": "Use the buyer-issued version and confirm the advertised closing details.",
    "example": "A supplier enters its entity information, CSD number and requested tax details before submitting the bid.",
    "caution": "Do not reuse an old SBD 1 without checking the current pack.",
    "aliases": [
      "SBD1",
      "standard bidding document 1",
      "invitation to bid"
    ],
    "related": [
      "csd",
      "tcs-pin",
      "sbd-4",
      "mbd",
      "spd",
      "sbd"
    ],
    "sources": [
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-2",
    "term": "SBD 2",
    "fullName": "Tax clearance application (historical)",
    "category": "Procurement & tenders",
    "definition": "An older standard bidding document for paper-based tax clearance. SARS replaced paper clearance with its electronic Tax Compliance Status system.",
    "when": "You may encounter SBD 2 in older tender packs or references; current tenders may request TCS verification instead.",
    "how": "Read the buyer's current instructions and obtain the applicable SARS Good Standing PIN through official channels.",
    "example": "A supplier sees a historical tax clearance reference and asks the procurement officer whether the TCS PIN meets it.",
    "caution": "Do not assume obsolete forms are mandatory in every current tender.",
    "aliases": [
      "SBD2",
      "historical tax clearance certificate"
    ],
    "related": [
      "tcs-pin",
      "sbd-1",
      "sars"
    ],
    "sources": [
      {
        "label": "National Treasury — Historical standard bidding documents",
        "url": "https://ocpo.treasury.gov.za/Legislation/Instruction%20Notes/SCM-PracNote%2003%201.pdf"
      },
      {
        "label": "SARS — Tax Compliance Status",
        "url": "https://www.sars.gov.za/individuals/manage-your-tax-compliance-status/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-3",
    "term": "SBD 3",
    "fullName": "Pricing schedules",
    "category": "Procurement & tenders",
    "definition": "A set of standard price schedules: variants include firm prices, non-firm prices and professional services. The buyer specifies the appropriate one.",
    "when": "When the tender pack provides a pricing schedule for goods or services.",
    "how": "Complete the supplied schedule, including applicable VAT treatment, quantities, rates and any required breakdown.",
    "example": "A bidder fills in the prescribed firm-pricing schedule for a specified quantity of products.",
    "caution": "A standalone quote may not replace a mandatory pricing schedule; follow the bid instructions.",
    "aliases": [
      "SBD3",
      "SBD 3.1",
      "SBD 3.2",
      "SBD 3.3"
    ],
    "related": [
      "quotation",
      "sbd-1",
      "vat",
      "boq"
    ],
    "sources": [
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      },
      {
        "label": "National Treasury — Historical standard bidding documents",
        "url": "https://ocpo.treasury.gov.za/Legislation/Instruction%20Notes/SCM-PracNote%2003%201.pdf"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-4",
    "term": "SBD 4",
    "fullName": "Bidder's Disclosure",
    "category": "Procurement & tenders",
    "definition": "A standard declaration used to disclose relevant relationships, interests and other matters required by the tender process.",
    "when": "When SBD 4 is included in the bidding pack, usually at submission. Answer all questions accurately.",
    "how": "Use the procurement institution's issued form. National Treasury's revised version under PFMA SCM Instruction 14 takes effect 1 February 2027 for institutions in scope.",
    "example": "A bidder discloses a relevant relationship instead of leaving the question blank.",
    "caution": "Never substitute a previous version or conceal a relationship. Verify the applicable instruction and tender pack.",
    "aliases": [
      "SBD4",
      "declaration of interest",
      "bidder disclosure",
      "conflict of interest"
    ],
    "related": [
      "sbd-1",
      "sbd-6-1",
      "rfb",
      "spd",
      "sbd",
      "commissioner-of-oaths",
      "restricted-suppliers"
    ],
    "sources": [
      {
        "label": "National Treasury — SCM instruction notes",
        "url": "https://ocpo.treasury.gov.za/legislation/Instruction%20Notes/default.aspx"
      },
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-5",
    "term": "SBD 5",
    "fullName": "National Industrial Participation Programme",
    "category": "Procurement & tenders",
    "definition": "A bidding document concerning the National Industrial Participation Programme where qualifying procurement involves imported content and associated obligations.",
    "when": "When a buyer includes SBD 5 and the procurement falls within the programme requirements. Not every small RFQ will require it.",
    "how": "Review the included form and consult the relevant procurement contact or dtic guidance where necessary.",
    "example": "A supplier of major imported industrial equipment checks whether the tender triggers NIP obligations.",
    "caution": "Do not confuse NIP commitments with the separate calculation of local content.",
    "aliases": [
      "SBD5",
      "NIP",
      "industrial participation"
    ],
    "related": [
      "sbd-6-2",
      "annexure-c"
    ],
    "sources": [
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      },
      {
        "label": "Department of Trade, Industry and Competition — Industrial procurement",
        "url": "https://www.thedtic.gov.za/sectors-and-services-2/industrial-development/industrial-procurement/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-6-1",
    "term": "SBD 6.1",
    "fullName": "Preference points claim form",
    "category": "Procurement & tenders",
    "definition": "The standard document for claiming preference points linked to the specific goals in the applicable procurement framework and tender.",
    "when": "When the buyer provides it as part of a quotation or bid; submit the requested supporting proof.",
    "how": "Complete the form according to the stated points and evidence requirements of the opportunity.",
    "example": "A bidder claims only points for goals it can substantiate with requested documents.",
    "caution": "Do not assume a goal or B-BBEE document is automatically accepted for every tender.",
    "aliases": [
      "SBD6.1",
      "preference points"
    ],
    "related": [
      "b-bbee",
      "sbd-4",
      "sbd-6-2",
      "preference-points",
      "pppfa",
      "sbd",
      "bbbee-affidavit"
    ],
    "sources": [
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      },
      {
        "label": "National Treasury — 2022 Preferential Procurement Regulations implementation guide",
        "url": "https://ocpo.treasury.gov.za/Legislation/guidelines/IMPLEMENTATION%20GUIDE%20PPR%202022%20-%20MARCH%202023%20VERSION%201.pdf"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-6-2",
    "term": "SBD 6.2",
    "fullName": "Local production and content (historical form)",
    "category": "Procurement & tenders",
    "definition": "The older standard local-content declaration form under the previous designated-sector procurement framework.",
    "when": "Relevant when interpreting older documents or when a buyer expressly requests local-content information under an applicable procurement condition.",
    "how": "Treasury's 2022 implementation guide withdrew SBD 6.2 as an active standard form. Confirm the buyer's legal basis and instructions if an older form is included.",
    "example": "A supplier checks an old SBD 6.2 reference against the actual current tender requirements before calculating local content.",
    "caution": "It is not a universal mandatory form under the 2022 regulations; do not invent a local-content percentage. The 2017 regulations were repealed by the 2022 regulations. Check the current tender's stated legal and contractual basis rather than presuming the old blanket designations apply.",
    "aliases": [
      "SBD6.2",
      "local content",
      "local production",
      "local content designation",
      "PPR 2017 local content"
    ],
    "related": [
      "annexure-c",
      "annexure-d",
      "annexure-e",
      "sbd-6-1",
      "sbd-5",
      "pppfa",
      "public-procurement-act"
    ],
    "sources": [
      {
        "label": "National Treasury — 2022 Preferential Procurement Regulations implementation guide",
        "url": "https://ocpo.treasury.gov.za/Legislation/guidelines/IMPLEMENTATION%20GUIDE%20PPR%202022%20-%20MARCH%202023%20VERSION%201.pdf"
      },
      {
        "label": "Department of Trade, Industry and Competition — Industrial procurement",
        "url": "https://www.thedtic.gov.za/sectors-and-services-2/industrial-development/industrial-procurement/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "annexure-c",
    "term": "Annexure C",
    "fullName": "Local content declaration — summary schedule",
    "category": "Procurement & tenders",
    "definition": "A summary of the declared local and imported content of specified products, supported by the detailed schedules.",
    "when": "When an applicable tender requires local-content evidence following the specified calculation methodology.",
    "how": "Use the buyer's schedules and the dtic guidance; compile supplier and manufacturer cost evidence before completing the summary.",
    "example": "A chair supplier summarises the imported components and eligible local costs in the declaration.",
    "caution": "The C, D and E labels in this directory refer to the local-content schedules; other tenders may use those labels for unrelated documents.",
    "aliases": [
      "local content summary",
      "Annex C",
      "SANS 1286"
    ],
    "related": [
      "annexure-d",
      "annexure-e",
      "sbd-6-2"
    ],
    "sources": [
      {
        "label": "Department of Trade, Industry and Competition — Industrial procurement",
        "url": "https://www.thedtic.gov.za/sectors-and-services-2/industrial-development/industrial-procurement/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "annexure-d",
    "term": "Annexure D",
    "fullName": "Imported content supporting schedule",
    "category": "Procurement & tenders",
    "definition": "The local-content supporting document used to itemise relevant imported inputs and costs for the summary declaration.",
    "when": "When the applicable local-content tender requires the imported-cost breakdown.",
    "how": "Collect manufacturer or supplier substantiation and use the prescribed calculation and exchange-rate treatment where applicable.",
    "example": "A local chair manufacturer accounts for imported castors and other imported components in the schedule.",
    "caution": "Locally purchased goods are not automatically locally manufactured; verify origin and imported input costs.",
    "aliases": [
      "Annex D",
      "imported content",
      "imports"
    ],
    "related": [
      "annexure-c",
      "annexure-e"
    ],
    "sources": [
      {
        "label": "Department of Trade, Industry and Competition — Industrial procurement",
        "url": "https://www.thedtic.gov.za/sectors-and-services-2/industrial-development/industrial-procurement/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "annexure-e",
    "term": "Annexure E",
    "fullName": "Local content supporting schedule",
    "category": "Procurement & tenders",
    "definition": "The local-content supporting document used to detail eligible locally produced content and support Annexure C.",
    "when": "When a tender specifically requires local-content declarations using the associated schedules.",
    "how": "Record substantiated local inputs and relevant costs in accordance with the specified methodology.",
    "example": "A manufacturer records supported local inputs used to produce an item for the bid.",
    "caution": "A reseller's South African address is not proof of local manufacture or a 100% local-content claim.",
    "aliases": [
      "Annex E",
      "local inputs",
      "local manufacture"
    ],
    "related": [
      "annexure-c",
      "annexure-d"
    ],
    "sources": [
      {
        "label": "Department of Trade, Industry and Competition — Industrial procurement",
        "url": "https://www.thedtic.gov.za/sectors-and-services-2/industrial-development/industrial-procurement/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-7",
    "term": "SBD 7",
    "fullName": "Contract forms",
    "category": "Procurement & tenders",
    "definition": "Standard contract forms for purchases, services or sales, with forms selected according to the transaction.",
    "when": "Typically when an award is formalised with the successful bidder or as directed in the tender pack.",
    "how": "Use the issuing institution's contract form, confirm the price, scope and obligations and obtain authorised signatures.",
    "example": "After a service bid is awarded, the contracting parties formalise the agreed service obligations.",
    "caution": "Review the contract and special conditions before signing; do not assume the award notice alone contains every term.",
    "aliases": [
      "SBD7",
      "SBD 7.1",
      "SBD 7.2",
      "SBD 7.3"
    ],
    "related": [
      "po",
      "sbd-1",
      "rfb",
      "gcc",
      "scc"
    ],
    "sources": [
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      },
      {
        "label": "National Treasury — Historical standard bidding documents",
        "url": "https://ocpo.treasury.gov.za/Legislation/Instruction%20Notes/SCM-PracNote%2003%201.pdf"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-8",
    "term": "SBD 8",
    "fullName": "Declaration of past supply chain management practices (historical)",
    "category": "Procurement & tenders",
    "definition": "An older bidding declaration concerning a supplier's previous supply-chain management conduct and related matters.",
    "when": "When interpreting older bid packs or if the issuing institution requires a specific related declaration.",
    "how": "Check current bidder disclosure and buyer instructions instead of relying on historic form templates.",
    "example": "A bidder checks whether a legacy declaration has been replaced by the current SBD 4 wording.",
    "caution": "Not a universal standalone current requirement. Answer the specific forms supplied.",
    "aliases": [
      "SBD8",
      "past SCM practices"
    ],
    "related": [
      "sbd-4",
      "sbd-9",
      "restricted-suppliers"
    ],
    "sources": [
      {
        "label": "National Treasury — SCM instruction notes",
        "url": "https://ocpo.treasury.gov.za/legislation/Instruction%20Notes/default.aspx"
      },
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd-9",
    "term": "SBD 9",
    "fullName": "Certificate of Independent Bid Determination (historical)",
    "category": "Procurement & tenders",
    "definition": "An older certificate relating to independent preparation of bids and prevention of collusive bidding.",
    "when": "When required by the procurement pack or when interpreting older bid requirements.",
    "how": "Use the current issued declarations. If a separate certificate is requested, complete it truthfully.",
    "example": "A bidder prices its quotation independently rather than coordinating with competing bidders.",
    "caution": "Collusion is not permitted; the form label or absence of a standalone historic form does not remove legal obligations.",
    "aliases": [
      "SBD9",
      "independent bid",
      "collusive bidding"
    ],
    "related": [
      "sbd-4",
      "sbd-8"
    ],
    "sources": [
      {
        "label": "National Treasury — SCM instruction notes",
        "url": "https://ocpo.treasury.gov.za/legislation/Instruction%20Notes/default.aspx"
      },
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "vat",
    "term": "VAT",
    "fullName": "Value-Added Tax",
    "category": "Tax & payroll",
    "definition": "An indirect tax on taxable supplies of goods and services, administered by SARS. Vendors have obligations for charging, reporting and accounting for VAT.",
    "when": "When a business must or chooses to register under the applicable VAT rules, and when preparing quotes or invoices for taxable supplies.",
    "how": "Check VAT registration eligibility and rules with SARS; use its registration and return processes where applicable.",
    "example": "A VAT vendor shows VAT separately on an invoice and accounts for it in its VAT return.",
    "caution": "A normal income-tax reference number does not mean a business is VAT registered; non-vendors must not charge VAT.",
    "aliases": [
      "VAT number",
      "value added tax",
      "tax invoice"
    ],
    "related": [
      "sars",
      "invoice",
      "quotation",
      "vat201",
      "credit-note",
      "input-tax",
      "output-tax",
      "zero-rated",
      "exempt-supply",
      "import-vat"
    ],
    "sources": [
      {
        "label": "SARS — Value-Added Tax",
        "url": "https://www.sars.gov.za/types-of-tax/value-added-tax/"
      },
      {
        "label": "SARS — Tax invoices",
        "url": "https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/"
      }
    ],
    "guide": "/facts/tax-number-vs-vat-number-different",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "paye",
    "term": "PAYE",
    "fullName": "Pay-As-You-Earn",
    "category": "Tax & payroll",
    "definition": "Employees' tax withheld by an employer from taxable remuneration and paid to SARS under the applicable rules.",
    "when": "When employing staff and the employer has a PAYE registration or withholding obligation.",
    "how": "Register for employees' tax as applicable and submit employer declarations through SARS.",
    "example": "An employer calculates employees' tax on payroll and includes the withholding in the monthly declaration.",
    "caution": "PAYE is different from the company's own income tax.",
    "aliases": [
      "employees tax",
      "pay as you earn",
      "payroll tax"
    ],
    "related": [
      "sars",
      "uif",
      "sdl",
      "emp201",
      "emp501",
      "irp5",
      "bcea",
      "nmw",
      "seta"
    ],
    "sources": [
      {
        "label": "SARS — PAYE",
        "url": "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "uif",
    "term": "UIF",
    "fullName": "Unemployment Insurance Fund",
    "category": "Tax & payroll",
    "definition": "A fund providing qualifying workers with temporary benefits for unemployment or certain interruptions to work.",
    "when": "When an employer and employee fall within the UIF registration and contribution rules.",
    "how": "Register and make applicable contributions through SARS or UIF, depending on the employer's circumstances.",
    "example": "A qualifying worker's employer deducts and remits contributions as part of the payroll process.",
    "caution": "Being registered with CIPC does not necessarily mean all employer obligations are up to date.",
    "aliases": [
      "unemployment insurance",
      "payroll"
    ],
    "related": [
      "paye",
      "sdl",
      "coida",
      "ui19",
      "ufiling",
      "bcea",
      "nmw",
      "ui8"
    ],
    "sources": [
      {
        "label": "SARS — Employing staff",
        "url": "https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/employing-staff/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sdl",
    "term": "SDL",
    "fullName": "Skills Development Levy",
    "category": "Tax & payroll",
    "definition": "A payroll-related levy that supports skills development under applicable South African rules.",
    "when": "When an employer meets the statutory liability conditions for SDL; there are exemptions.",
    "how": "Check whether the business is liable and complete the applicable SARS employer declaration.",
    "example": "A qualifying employer includes SDL in its monthly payroll declaration.",
    "caution": "SDL is not automatically payable by every employer; check current eligibility and exemptions.",
    "aliases": [
      "skills levy",
      "SETA",
      "payroll levy"
    ],
    "related": [
      "paye",
      "uif",
      "sars",
      "emp201",
      "seta"
    ],
    "sources": [
      {
        "label": "SARS — Employing staff",
        "url": "https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/employing-staff/"
      },
      {
        "label": "SARS — PAYE",
        "url": "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "mbd",
    "term": "MBD",
    "fullName": "Municipal Bidding Document",
    "category": "Procurement & tenders",
    "definition": "Standard bidding forms used in municipal procurement. Forms collect supplier details, declarations, price information or preference claims, depending on the number and version.",
    "when": "When responding to a municipality's RFQ or tender that includes these forms.",
    "how": "Download the municipality's complete bid pack, use its issued versions and compare the headings rather than assuming they exactly match SBD numbers.",
    "example": "A local supplier completes MBD 1 and the specific preference claim form in a municipal quotation request.",
    "caution": "Municipal forms and department SBDs are not automatically interchangeable.",
    "aliases": [
      "MBD1",
      "municipal bid",
      "municipality"
    ],
    "related": [
      "sbd-1",
      "sbd-6-1",
      "scm",
      "sbd",
      "mfma"
    ],
    "sources": [
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "spd",
    "term": "SPD",
    "fullName": "Standard Procurement Document (context-dependent)",
    "category": "Procurement & tenders",
    "definition": "SPD is used in some procurement frameworks to mean Standard Procurement Document. Individual buying organisations may use similarly labelled forms for bidder, supplier or other declarations, so the exact title and purpose must come from the issuer's pack.",
    "when": "When a procurement pack includes an SPD form, often alongside pricing or supplier declarations.",
    "how": "Read the title on the buyer-issued document and complete the actual questions, signatures and supporting evidence.",
    "example": "A public entity issues SPD 4 for a declaration rather than attaching the standard Treasury form verbatim.",
    "caution": "SPD is not one universal form or expansion. Do not assume an SPD number always means the same as an SBD number.",
    "aliases": [
      "SPD4",
      "standard procurement document",
      "procurement form"
    ],
    "related": [
      "sbd-4",
      "sbd-1",
      "mbd",
      "sbd"
    ],
    "sources": [
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      },
      {
        "label": "World Bank — standard procurement document terminology",
        "url": "https://documents1.worldbank.org/curated/en/099235011182219257/pdf/P1679330af035007e0829505bcfd724025b.pdf"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "scm",
    "term": "SCM",
    "fullName": "Supply Chain Management",
    "category": "Procurement & tenders",
    "definition": "The functions and processes used to plan, acquire, receive and manage goods, services and contracts. In government it also includes procurement governance and financial controls.",
    "when": "When interacting with procurement officers, responding to bids, delivering orders or reconciling supplier payments.",
    "how": "Follow the institution's advertised procurement procedure and use its official SCM contact channels.",
    "example": "A supplier emails an RFQ response to the stated SCM mailbox and later delivers against an authorised PO.",
    "caution": "An SCM contact does not personally guarantee an award or payment; verify formal authorisations.",
    "aliases": [
      "procurement",
      "supply chain",
      "SCM officer"
    ],
    "related": [
      "rfq",
      "po",
      "mbd",
      "pfma",
      "mfma",
      "pppfa"
    ],
    "sources": [
      {
        "label": "National Treasury — Standard bidding forms",
        "url": "https://ocpo.treasury.gov.za/Buyers_Area/Standard-Bidding-Forms/"
      },
      {
        "label": "National Treasury — eTender Portal",
        "url": "https://www.etenders.gov.za/Home/Opportunities"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "gcc",
    "term": "GCC",
    "fullName": "General Conditions of Contract",
    "category": "Procurement & tenders",
    "definition": "A set of general contract terms covering obligations and issues such as delivery, payment, inspection and breach. Different contracting frameworks use their own GCC documents.",
    "when": "When a tender or proposed contract incorporates general conditions.",
    "how": "Read the version named in the bid pack together with any special terms and clarify a conflict before accepting.",
    "example": "A supplier examines how the contract handles late delivery and acceptance of goods.",
    "caution": "Do not treat the GCC as background reading; incorporated terms can bind the supplier.",
    "aliases": [
      "general conditions",
      "contract terms"
    ],
    "related": [
      "scc",
      "sla",
      "sbd-7"
    ],
    "sources": [
      {
        "label": "National Treasury — General Conditions of Contract",
        "url": "https://www.treasury.gov.za/divisions/ocpo/sc/generalconditions/General%20Conditions%20of%20Contract-%20Inclusion%20of%20par%2034%20CIBD.pdf"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "scc",
    "term": "SCC",
    "fullName": "Special Conditions of Contract",
    "category": "Procurement & tenders",
    "definition": "Contract conditions tailored to a particular procurement, supplementing the general conditions and potentially specifying exceptions or priorities.",
    "when": "When a buyer adds project-specific delivery, security, payment or performance conditions to a tender.",
    "how": "Review the SCC with the GCC, contract data and specifications; apply the contract's order of precedence.",
    "example": "A tender's SCC specifies several delivery locations and an inspection requirement.",
    "caution": "Do not assume standard commercial terms override special conditions. Review the actual contract.",
    "aliases": [
      "special conditions",
      "specific terms"
    ],
    "related": [
      "gcc",
      "sla",
      "sbd-7"
    ],
    "sources": [
      {
        "label": "National Treasury — General Conditions of Contract",
        "url": "https://www.treasury.gov.za/divisions/ocpo/sc/generalconditions/General%20Conditions%20of%20Contract-%20Inclusion%20of%20par%2034%20CIBD.pdf"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "eoi",
    "term": "EOI",
    "fullName": "Expression of Interest",
    "category": "Procurement & tenders",
    "definition": "A preliminary invitation asking organisations to indicate interest or demonstrate relevant capability for a potential project.",
    "when": "Often before shortlisting, market screening or further procurement stages.",
    "how": "Respond on the buyer's official channel with the requested credentials and capability information.",
    "example": "A supplier submits a company profile and examples of past work for an EOI before a later bid stage.",
    "caution": "An EOI does not itself create an award or entitlement to submit a later bid.",
    "aliases": [
      "expression of interest",
      "EOI tender"
    ],
    "related": [
      "rfi",
      "rfp",
      "rfb"
    ],
    "sources": [
      {
        "label": "National Treasury — eTender Portal",
        "url": "https://www.etenders.gov.za/Home/Opportunities"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sla",
    "term": "SLA",
    "fullName": "Service Level Agreement",
    "category": "Procurement & tenders",
    "definition": "An agreement defining expected service standards, measurement, reporting and remedies for service performance.",
    "when": "When a customer outsources ongoing services such as IT, maintenance, cleaning or support.",
    "how": "Agree measurable deliverables, response times, exclusions and reporting in the contract before work begins.",
    "example": "A website support contract specifies how quickly faults must be acknowledged and how availability is measured.",
    "caution": "Vague promises such as 'fast support' are hard to measure; distinguish response time from resolution time.",
    "aliases": [
      "service level",
      "service standards"
    ],
    "related": [
      "gcc",
      "scc",
      "rfp",
      "terms-and-conditions",
      "nda",
      "joint-venture"
    ],
    "sources": [
      {
        "label": "Western Cape Provincial Treasury — Public entity governance guidance",
        "url": "https://www.westerncape.gov.za/treasury/files/wcg-blob-files?file=2025-01%2Fpublic-entity-governance-guideline-annexure-a.pdf&type=file"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "boq",
    "term": "BOQ",
    "fullName": "Bill of Quantities",
    "category": "Procurement & tenders",
    "definition": "An itemised schedule of measured construction or project work, with descriptions, quantities and spaces for rates or prices.",
    "when": "When a construction or installation tender calls for pricing against measured items.",
    "how": "Price the buyer's schedule using the supplied units, drawings, specifications and calculation rules.",
    "example": "A signage installation BOQ lists five signs, posts and installation work as separate pricing items.",
    "caution": "Do not change quantities or omit required lines without the buyer's written instructions; check measurement and pricing basis.",
    "aliases": [
      "bill of quantities",
      "quantity schedule",
      "construction pricing"
    ],
    "related": [
      "cidb",
      "sbd-3",
      "quotation"
    ],
    "sources": [
      {
        "label": "National Treasury — Built environment contracting guidance",
        "url": "https://idmsbok.treasury.gov.za/3rdPartyContent/Annexure%2024-18%20Links%20to%20Built%20Environment%20Guideline_v3.pdf"
      }
    ],
    "guide": "/insights/sbd-forms-and-local-content-annexures-south-africa",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "bid-validity",
    "term": "Bid Validity",
    "fullName": "Bid validity period",
    "category": "Procurement & tenders",
    "definition": "The period for which an offer is intended to remain open under the issued bid conditions, usually measured from a specified date.",
    "when": "When submitting a bid that must remain open during evaluation or when asked to extend the validity period.",
    "how": "Read the exact validity clause, price on that basis and consider any requested extension before agreeing.",
    "example": "A supplier submits a price that must remain valid for the period stated in a tender pack.",
    "caution": "Bid validity is not necessarily the same as delivery lead time or the duration of the awarded contract.",
    "aliases": [
      "validity period",
      "quotation validity",
      "offer validity"
    ],
    "related": [
      "rfb",
      "quotation",
      "letter-of-award"
    ],
    "sources": [
      {
        "label": "National Treasury — Example municipal supply chain management policy",
        "url": "https://lg.treasury.gov.za/supportingdocs/LIM368/LIM368_Supply%20Chain%20Management%20Policy%20Final_2024_Y_20230607T150902Z_mokasew.pdf"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "pro-forma-invoice",
    "term": "Pro Forma Invoice",
    "fullName": "Pro forma invoice",
    "category": "Business documents",
    "definition": "A preliminary commercial document showing expected goods, services and prices before final billing; it is commonly used to communicate payment or order details.",
    "when": "When a buyer needs an order estimate, deposit request or preliminary documentation before a confirmed supply.",
    "how": "Generate it with an accounting system and clearly label it as pro forma; issue the correct final invoice when required.",
    "example": "A supplier prepares a pro forma invoice for goods awaiting a customer's order approval.",
    "caution": "A pro forma invoice is not automatically a valid VAT tax invoice or proof of a completed sale.",
    "aliases": [
      "proforma",
      "preliminary invoice",
      "deposit request"
    ],
    "related": [
      "quotation",
      "invoice",
      "po"
    ],
    "sources": [
      {
        "label": "SARS — Tax invoices",
        "url": "https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "credit-note",
    "term": "Credit Note",
    "fullName": "Credit note",
    "category": "Business documents",
    "definition": "A supplier document that adjusts a prior invoice downward, for example after an agreed return, overcharge or discount.",
    "when": "When an invoiced amount needs a valid reduction or VAT adjustment.",
    "how": "Issue a linked credit note through the accounting system; VAT vendors must follow SARS requirements where applicable.",
    "example": "A supplier invoices R1,000 but accepts a R200 return and issues a R200 credit note.",
    "caution": "Do not simply delete or rewrite the original invoice; preserve the audit trail and consider applicable VAT.",
    "aliases": [
      "credit memo",
      "invoice adjustment",
      "refund note"
    ],
    "related": [
      "invoice",
      "debit-note",
      "statement-of-account",
      "nca",
      "output-tax",
      "business-rescue"
    ],
    "sources": [
      {
        "label": "SARS — VAT 404 guide for vendors",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT02-VAT-404-Guide-for-Vendors.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "debit-note",
    "term": "Debit Note",
    "fullName": "Debit note",
    "category": "Business documents",
    "definition": "A document recording an upward adjustment of a previously invoiced amount or other debit adjustment, depending on the accounting context.",
    "when": "When a prior invoice legitimately needs an additional charge or adjustment supported by agreement and records.",
    "how": "Reference the original transaction, reason and adjustment. Follow VAT rules where a VAT debit note is required.",
    "example": "A supplier corrects a genuine undercharge with a linked debit note after confirming the agreed charge.",
    "caution": "A debit note is not permission to invent a charge; retain proof and use the correct VAT treatment.",
    "aliases": [
      "debit memo",
      "additional charge",
      "invoice correction"
    ],
    "related": [
      "invoice",
      "credit-note",
      "vat201"
    ],
    "sources": [
      {
        "label": "SARS — VAT 404 guide for vendors",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT02-VAT-404-Guide-for-Vendors.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "statement-of-account",
    "term": "Statement of Account",
    "fullName": "Customer or supplier account statement",
    "category": "Business documents",
    "definition": "A summary of transactions and outstanding balances over a period, including invoices, credits and payments.",
    "when": "When reconciling balances, following up on overdue invoices or checking what remains payable.",
    "how": "Generate a statement from the customer or supplier ledger and reconcile it against invoices, credits and cleared receipts.",
    "example": "A supplier sends a monthly account statement showing three invoices, two payments and the unpaid balance.",
    "caution": "A statement is not necessarily a replacement for the underlying invoices or payment evidence.",
    "aliases": [
      "account statement",
      "customer statement",
      "supplier statement"
    ],
    "related": [
      "invoice",
      "pop",
      "accounts-receivable"
    ],
    "sources": [
      {
        "label": "SARS — Small business tax information and record keeping",
        "url": "https://www.sars.gov.za/wp-content/uploads/Docs/SmallBusiness/Small-business-leaflet-English-2026_updated-13-April-2026.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "grn",
    "term": "GRN",
    "fullName": "Goods Received Note",
    "category": "Business documents",
    "definition": "A receiving record used by a buyer to document items and quantities received against an order.",
    "when": "When goods arrive at a warehouse, business or government receiving point, and when records are matched for payment.",
    "how": "The receiving organisation records the quantities accepted, discrepancies and corresponding PO and delivery details.",
    "example": "A warehouse receives eight rather than ten boxes and records the shortage on the GRN.",
    "caution": "A GRN differs from the supplier's delivery note and does not by itself prove payment or acceptance of every contractual requirement.",
    "aliases": [
      "goods received note",
      "goods receipt",
      "receiving note"
    ],
    "related": [
      "po",
      "delivery-note",
      "pod"
    ],
    "sources": [
      {
        "label": "Municipal SCM policy — example receiving and invoice process",
        "url": "https://www.moroka.gov.za/wp-content/uploads/2022/05/Supply-Chain-Management-Policy-2021-2022.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "pod",
    "term": "POD",
    "fullName": "Proof of Delivery",
    "category": "Business documents",
    "definition": "Evidence that a consignment or service was delivered, often a signed receipt, delivery scan or digital acknowledgement.",
    "when": "When a customer disputes delivery, a courier closes a shipment or a supplier needs evidence supporting its invoice.",
    "how": "Retrieve the signed or electronic delivery evidence from the courier or receiving party; match its reference and date.",
    "example": "A courier obtains a recipient signature and the seller keeps the delivery confirmation for the order.",
    "caution": "A delivery scan can support delivery but is not proof of payment or necessarily proof that contents were correct.",
    "aliases": [
      "proof of delivery",
      "signed delivery",
      "delivery confirmation"
    ],
    "related": [
      "delivery-note",
      "grn",
      "waybill"
    ],
    "sources": [
      {
        "label": "Municipal SCM policy — example receiving and invoice process",
        "url": "https://www.moroka.gov.za/wp-content/uploads/2022/05/Supply-Chain-Management-Policy-2021-2022.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "letter-of-award",
    "term": "LOA",
    "fullName": "Letter of Award",
    "category": "Business documents",
    "definition": "A formal communication notifying a successful bidder or supplier that a procurement decision has been made, subject to its stated conditions.",
    "when": "After evaluation, when the buyer communicates an award and the next contracting steps.",
    "how": "Obtain it from the issuing authority, independently verify it and review all conditions before mobilising.",
    "example": "A supplier receives an award letter and waits for the required contract and purchase order before buying stock.",
    "caution": "An award letter may be conditional, forged or incomplete; it is not proof of available funds, a signed contract or a PO. LOA can also mean an NRCS Letter of Authority; the context determines which document is requested.",
    "aliases": [
      "award letter",
      "appointment letter",
      "letter of acceptance"
    ],
    "related": [
      "po",
      "sbd-7",
      "bid-validity",
      "nrcs-loa"
    ],
    "sources": [
      {
        "label": "National Treasury — eTender Portal",
        "url": "https://www.etenders.gov.za/Home/Opportunities"
      }
    ],
    "guide": "/insights/tender-rfq-po-guide",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "bank-confirmation",
    "term": "Bank Confirmation Letter",
    "fullName": "Bank account confirmation / proof of banking",
    "category": "Business documents",
    "definition": "A bank-generated document confirming account details, typically used to establish the intended payment recipient.",
    "when": "When being onboarded as a supplier, applying for funding or verifying payment details.",
    "how": "Request an account confirmation letter through your bank's authorised app, portal or branch and share it securely.",
    "example": "A new government supplier attaches a recent confirmation letter matching its registered entity name.",
    "caution": "It is not a bank statement or proof of payment; independently verify unexpected changes to beneficiary details.",
    "aliases": [
      "proof of banking",
      "account confirmation",
      "bank letter"
    ],
    "related": [
      "csd",
      "pop",
      "cdd",
      "debicheck",
      "eft"
    ],
    "sources": [
      {
        "label": "Standard Bank — Bank account documents",
        "url": "https://www.standardbank.co.za/southafrica/personal/products-and-services/ways-to-bank/help-centre/bank-account-documents"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "moi",
    "term": "MOI",
    "fullName": "Memorandum of Incorporation",
    "category": "Registration & compliance",
    "definition": "A company's foundational governance document setting out rules and rights under the Companies Act and the company's chosen structure.",
    "when": "When registering a company, changing governance arrangements, or supplying company constitutional documents to a verifier.",
    "how": "Obtain the registered MOI from incorporation records or CIPC and use the applicable process for amendments. CoR15.1A is the standard private-company short-form MOI used in relevant incorporation processes; check which registered MOI applies to yours.",
    "example": "An investor requests an SME's MOI to understand share rights and governance before a transaction.",
    "caution": "An MOI is not the company's registration certificate or a shareholders' agreement. Obtain legal advice for changes with material consequences.",
    "aliases": [
      "memorandum",
      "company constitution",
      "CoR forms",
      "CoR15.1A",
      "CoR 15.1A",
      "standard MOI"
    ],
    "related": [
      "cipc",
      "pty-ltd",
      "beneficial-ownership",
      "shareholders-agreement",
      "cor14-3",
      "npo",
      "trust",
      "cor39",
      "pis"
    ],
    "sources": [
      {
        "label": "CIPC — Private company with a standard MOI",
        "url": "https://www.cipc.co.za/?page_id=1148"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "beneficial-ownership",
    "term": "BO",
    "fullName": "Beneficial Ownership",
    "category": "Registration & compliance",
    "definition": "Information about the natural persons who ultimately own or control a legal entity, even if ownership or control is through other entities.",
    "when": "When filing applicable CIPC declarations, updating control details, completing KYC checks or providing ownership information to a funder.",
    "how": "Identify the actual ownership and control chain and submit accurate information through the relevant official CIPC process.",
    "example": "A company's shares are held through another company, so it traces ownership to the individuals who ultimately control it.",
    "caution": "Registered directors and beneficial owners may be different; follow the current filing rules and keep private ownership information secure.",
    "aliases": [
      "BO declaration",
      "ultimate beneficial owner",
      "UBO"
    ],
    "related": [
      "cipc",
      "annual-returns",
      "cdd",
      "trust",
      "cor39",
      "shareholders-agreement"
    ],
    "sources": [
      {
        "label": "CIPC — Annual return and beneficial ownership filings",
        "url": "https://www.cipc.co.za/?p=21067"
      },
      {
        "label": "Financial Intelligence Centre — Guidance Note 7B",
        "url": "https://www.fic.gov.za/wp-content/uploads/2026/08/Guidance-Note-7B-%E2%80%93-Implementation-of-various-aspects-of-the-FIC-Act.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "annual-returns",
    "term": "Annual Returns",
    "fullName": "CIPC annual returns",
    "category": "Registration & compliance",
    "definition": "A periodic company or close corporation filing with CIPC that confirms prescribed corporate information and supports continued registration.",
    "when": "When the registered entity reaches its annual filing cycle, accompanied by applicable beneficial ownership and financial information.",
    "how": "Check the CIPC annual returns portal for the company's anniversary, outstanding returns and required declarations.",
    "example": "A private company completes its annual return and checks that its BO information is up to date.",
    "caution": "CIPC annual returns are separate from SARS income-tax returns; completing one does not satisfy the other.",
    "aliases": [
      "annual return",
      "CIPC AR",
      "company renewal",
      "AR annual return",
      "AR"
    ],
    "related": [
      "cipc",
      "beneficial-ownership",
      "itr14",
      "cor14-3",
      "pis",
      "close-corporation",
      "bizportal"
    ],
    "sources": [
      {
        "label": "CIPC — Annual return and beneficial ownership filings",
        "url": "https://www.cipc.co.za/?p=21067"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "pty-ltd",
    "term": "(Pty) Ltd",
    "fullName": "Proprietary Limited / private company",
    "category": "Registration & compliance",
    "definition": "A South African registered private company, with restrictions on offering and transferring shares. It is generally a legal entity distinct from its owners.",
    "when": "When choosing an appropriate formal business structure or confirming the legal entity on contracts and accounts.",
    "how": "Register the private company with CIPC through an authorised process, maintain corporate records and meet applicable obligations.",
    "example": "A designer registers a private company and issues invoices using its registered name rather than only a personal trading name.",
    "caution": "Limited liability does not remove all personal risk, such as personal surety or misconduct; obtain advice for your circumstances.",
    "aliases": [
      "PTY LTD",
      "private company",
      "proprietary limited"
    ],
    "related": [
      "cipc",
      "moi",
      "annual-returns",
      "sole-proprietor",
      "shareholders-agreement",
      "cor14-3",
      "suretyship",
      "close-corporation",
      "sbc"
    ],
    "sources": [
      {
        "label": "CIPC — Private company with a standard MOI",
        "url": "https://www.cipc.co.za/?page_id=1148"
      }
    ],
    "guide": "/facts/sole-proprietor-vs-company-personal-liability",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "npc",
    "term": "NPC",
    "fullName": "Non-Profit Company",
    "category": "Registration & compliance",
    "definition": "A registered company formed for a qualifying non-profit or public-benefit objective, with restrictions on distributing income or property to insiders.",
    "when": "When organising an activity that will pursue a qualifying purpose under a suitable non-profit corporate structure.",
    "how": "Register through CIPC with an appropriate MOI and separately investigate any tax-exemption or NPO-related status you need.",
    "example": "A community organisation registers an NPC to pursue its defined public-benefit objective.",
    "caution": "NPC registration does not automatically confer SARS tax exemption, donor deductibility or NPO registration.",
    "aliases": [
      "non profit company",
      "nonprofit"
    ],
    "related": [
      "cipc",
      "moi",
      "sars",
      "npo",
      "pbo"
    ],
    "sources": [
      {
        "label": "CIPC — Non-profit company",
        "url": "https://www.cipc.co.za/?page_id=2132"
      },
      {
        "label": "SARS — NPO, NPC and PBO distinctions",
        "url": "https://www.sars.gov.za/faq/faq-what-is-the-difference-between-an-npo-an-npc-and-a-pbo/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "popia",
    "term": "POPIA",
    "fullName": "Protection of Personal Information Act",
    "category": "Registration & compliance",
    "definition": "South Africa's legislation regulating the lawful processing and protection of personal information, with duties for responsible parties and rights for data subjects.",
    "when": "When collecting customer, employee, supplier or website user information in business operations.",
    "how": "Identify applicable duties, minimise data collection, protect access, use an appropriate lawful basis and consult the Information Regulator's resources.",
    "example": "An online shop secures order details and limits employee access to information needed for fulfilment.",
    "caution": "A privacy policy alone is not compliance. Do not share identity documents unnecessarily or assume consent is always the appropriate basis.",
    "aliases": [
      "POPI Act",
      "privacy law",
      "personal information"
    ],
    "related": [
      "paia",
      "cdd",
      "fica",
      "information-officer",
      "nda"
    ],
    "sources": [
      {
        "label": "Information Regulator — POPIA resources",
        "url": "https://inforegulator.org.za/popia/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "paia",
    "term": "PAIA",
    "fullName": "Promotion of Access to Information Act",
    "category": "Registration & compliance",
    "definition": "South African legislation establishing rights and procedures for access to certain information held by public and private bodies.",
    "when": "When responding to an access request or preparing information-access procedures and a manual where applicable.",
    "how": "Consult the Information Regulator's guidance and templates, assess applicable obligations and handle requests under the prescribed procedure.",
    "example": "A business receives a formal information request and assesses it using its PAIA process rather than releasing files informally.",
    "caution": "PAIA and POPIA are related but distinct; access rights do not mean all confidential personal information may be disclosed.",
    "aliases": [
      "access to information",
      "PAIA manual"
    ],
    "related": [
      "popia",
      "cipc",
      "cdd",
      "information-officer"
    ],
    "sources": [
      {
        "label": "Information Regulator — PAIA manuals",
        "url": "https://eservices.inforegulator.org.za/paiamanuals/"
      },
      {
        "label": "Information Regulator — POPIA resources",
        "url": "https://inforegulator.org.za/popia/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "fica",
    "term": "FICA",
    "fullName": "Financial Intelligence Centre Act",
    "category": "Registration & compliance",
    "definition": "Common shorthand for the Financial Intelligence Centre Act, which forms part of the South African framework for combating financial crime. A bank's 'FICA documents' are often customer-verification records.",
    "when": "When opening or maintaining a business bank or other regulated financial relationship, or where an accountable institution needs to conduct due diligence.",
    "how": "Use the verified institution's secure process to provide the documents needed for its risk-based checks.",
    "example": "A business opening an account supplies company and beneficial-owner information for verification.",
    "caution": "There is no single universal FICA document or certificate for all situations. Check the exact legitimate request.",
    "aliases": [
      "FIC Act",
      "FICA documents",
      "bank verification"
    ],
    "related": [
      "cdd",
      "beneficial-ownership",
      "bank-confirmation"
    ],
    "sources": [
      {
        "label": "Financial Intelligence Centre — Guidance Note 7B",
        "url": "https://www.fic.gov.za/wp-content/uploads/2026/08/Guidance-Note-7B-%E2%80%93-Implementation-of-various-aspects-of-the-FIC-Act.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cdd",
    "term": "CDD / KYC",
    "fullName": "Customer Due Diligence / Know Your Customer",
    "category": "Registration & compliance",
    "definition": "Related customer-verification concepts: an institution identifies and understands its customers and their ownership, business activity and risk using relevant information.",
    "when": "When opening accounts, dealing with a regulated provider or updating information following a change in ownership or risk.",
    "how": "Provide accurate requested documents through the verified institution's secure channels; the institution applies its risk-based process.",
    "example": "A lender asks for company records, identity documents and information about the beneficial owners before processing an application.",
    "caution": "KYC is not blanket permission to send personal documents to unverified people; requirements differ by institution and circumstances.",
    "aliases": [
      "KYC",
      "know your customer",
      "customer due diligence",
      "verification"
    ],
    "related": [
      "fica",
      "beneficial-ownership",
      "bank-confirmation",
      "trust",
      "information-officer",
      "debicheck"
    ],
    "sources": [
      {
        "label": "Financial Intelligence Centre — Guidance Note 7B",
        "url": "https://www.fic.gov.za/wp-content/uploads/2026/08/Guidance-Note-7B-%E2%80%93-Implementation-of-various-aspects-of-the-FIC-Act.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "emp201",
    "term": "EMP201",
    "fullName": "Monthly Employer Declaration",
    "category": "Tax & payroll",
    "definition": "The SARS return used by employers to declare applicable monthly payroll tax liabilities, including PAYE, UIF, SDL and relevant ETI adjustments.",
    "when": "When an employer is responsible for filing its monthly payroll declarations and paying the relevant amounts.",
    "how": "Complete and submit the return using the appropriate SARS channel and match payments with the correct reference.",
    "example": "A small employer reconciles the payroll totals before declaring the month's PAYE and other relevant amounts.",
    "caution": "Submitting a return is distinct from making payment; keep proof and reconcile against the payroll records.",
    "aliases": [
      "monthly employer declaration",
      "EMP 201"
    ],
    "related": [
      "paye",
      "emp501",
      "eti",
      "ufiling"
    ],
    "sources": [
      {
        "label": "SARS — Employer declarations",
        "url": "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/completing-and-submitting-employer-declarations/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "emp501",
    "term": "EMP501",
    "fullName": "Employer Reconciliation Declaration",
    "category": "Tax & payroll",
    "definition": "The employer reconciliation return used to reconcile declared payroll liabilities, payments and employee tax certificates for a relevant period.",
    "when": "During SARS interim and annual employer reconciliation periods, subject to the applicable deadlines.",
    "how": "Prepare the payroll records, reconcile EMP201 figures and payments and submit certificates through the prescribed channel.",
    "example": "A business identifies a difference between payroll certificates and its monthly declarations during reconciliation.",
    "caution": "The EMP501 does not replace monthly EMP201 obligations; reconcile errors rather than merely forcing totals to match.",
    "aliases": [
      "EMP 501",
      "employer reconciliation",
      "employer recon"
    ],
    "related": [
      "emp201",
      "irp5",
      "paye",
      "roe"
    ],
    "sources": [
      {
        "label": "SARS — Employer declarations",
        "url": "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/completing-and-submitting-employer-declarations/"
      },
      {
        "label": "SARS — Employer reconciliation guide",
        "url": "https://www.sars.gov.za/guide-to-the-employer-reconciliation-process/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "irp5",
    "term": "IRP5 / IT3(a)",
    "fullName": "Employee tax certificate",
    "category": "Tax & payroll",
    "definition": "An employer-issued tax certificate detailing employee remuneration and relevant withholding or other information for the tax period.",
    "when": "When employers issue annual or applicable employment-period certificates and employees prepare individual income-tax returns.",
    "how": "Employers use payroll records and SARS reconciliation processes to issue the correct certificates; employees obtain them from their employer.",
    "example": "A worker checks their annual IRP5 against salary records and the prepopulated SARS return.",
    "caution": "An IRP5 is not a payslip. If information is wrong, contact the employer for correction rather than changing supporting records.",
    "aliases": [
      "IRP 5",
      "IT3a",
      "employee tax certificate"
    ],
    "related": [
      "emp501",
      "paye",
      "emp201"
    ],
    "sources": [
      {
        "label": "SARS — Employer declarations",
        "url": "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/completing-and-submitting-employer-declarations/"
      },
      {
        "label": "SARS — Employer reconciliation guide",
        "url": "https://www.sars.gov.za/guide-to-the-employer-reconciliation-process/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "itr14",
    "term": "ITR14",
    "fullName": "Company Income Tax Return",
    "category": "Tax & payroll",
    "definition": "The income-tax return used to declare relevant information and taxable results for a company.",
    "when": "When a company has an applicable annual income-tax return obligation, including when its activity or tax position needs to be reported.",
    "how": "Prepare the necessary financial and tax records and submit through the applicable SARS channel by the correct deadline.",
    "example": "A private company submits its ITR14 using its financial statements and tax adjustments.",
    "caution": "CIPC annual returns, provisional tax declarations and the ITR14 are separate obligations.",
    "aliases": [
      "ITR 14",
      "company tax return",
      "corporate income tax"
    ],
    "related": [
      "sars",
      "afs",
      "irp6",
      "efiling",
      "itr12",
      "cit",
      "sbc",
      "dividends-tax",
      "cgt"
    ],
    "sources": [
      {
        "label": "SARS — Completing an ITR14",
        "url": "https://www.sars.gov.za/types-of-tax/corporate-income-tax/completing-an-itr14/"
      }
    ],
    "guide": "/calculators/business-tax-calculator",
    "reviewed": "2026-12-19"
  },
  {
    "slug": "irp6",
    "term": "IRP6",
    "fullName": "Provisional Tax Return",
    "category": "Tax & payroll",
    "definition": "A return through which qualifying provisional taxpayers estimate taxable income and calculate provisional-tax payments during the relevant tax year.",
    "when": "When a business or individual is a provisional taxpayer and the applicable period's obligation arises.",
    "how": "Use SARS provisional tax guidance and adequate forecasts; ask a registered tax practitioner if uncertainty is material.",
    "example": "A company estimates its taxable profit for a provisional-tax period before its final annual return.",
    "caution": "Provisional tax is a method of paying income tax in advance, not a separate tax or replacement for the final return.",
    "aliases": [
      "IRP 6",
      "provisional tax",
      "estimated tax"
    ],
    "related": [
      "itr14",
      "sars",
      "cash-flow",
      "itr12",
      "cit"
    ],
    "sources": [
      {
        "label": "SARS — Provisional tax guide",
        "url": "https://www.sars.gov.za/guide-to-provisional-tax/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "vat201",
    "term": "VAT201",
    "fullName": "Value-Added Tax Return",
    "category": "Tax & payroll",
    "definition": "The return used by VAT vendors to declare applicable output tax, deductible input tax and other VAT adjustments for a tax period.",
    "when": "When a registered vendor's assigned VAT submission cycle requires a return.",
    "how": "Reconcile sales, purchases and relevant notes and submit the VAT201 using the applicable SARS process.",
    "example": "A VAT vendor uses its supported sales and purchase records to calculate the period's VAT position.",
    "caution": "Do not claim deductions based on unsupported expenditure or assume every VAT vendor has the same return cycle.",
    "aliases": [
      "VAT 201",
      "VAT return",
      "vendor return"
    ],
    "related": [
      "vat",
      "invoice",
      "credit-note",
      "input-tax",
      "output-tax"
    ],
    "sources": [
      {
        "label": "SARS — Guide to completing VAT201",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/GEN-ELEC-04-G01-Guide-for-completing-the-Value-Added-Tax-VAT201-Declaration-External-Guide.pdf"
      },
      {
        "label": "SARS — VAT 404 guide for vendors",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT02-VAT-404-Guide-for-Vendors.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "ui19",
    "term": "UI-19",
    "fullName": "Employer's declaration of employees",
    "category": "Tax & payroll",
    "definition": "An employer declaration used by the Unemployment Insurance Fund to collect relevant employee and employment details.",
    "when": "When submitting or updating employee information under UIF requirements, or when the applicable benefit process calls for confirmation.",
    "how": "Use the official UIF form or applicable electronic reporting process. Keep employment dates and status accurate.",
    "example": "An employee leaves a business; the employer reports the relevant details correctly for UIF records.",
    "caution": "A UI-19 does not guarantee benefit approval and is not a substitute for the employee's application.",
    "aliases": [
      "UI19",
      "UIF declaration",
      "employment termination"
    ],
    "related": [
      "uif",
      "paye",
      "irp5",
      "ufiling",
      "ui8"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — UI-19 form",
        "url": "https://www.labour.gov.za/DocumentCenter/Forms/Unemployment%20Insurance%20Fund/UI-19%20-%20Gazetted%204%20November%202019.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "eti",
    "term": "ETI",
    "fullName": "Employment Tax Incentive",
    "category": "Tax & payroll",
    "definition": "An incentive administered through SARS that may reduce qualifying employers' employees' tax liability for eligible employees, subject to statutory conditions.",
    "when": "When checking payroll incentives and determining whether employer and employee requirements are met.",
    "how": "Consult SARS's current eligibility and calculation guidance and include qualifying amounts in the employer declaration.",
    "example": "A qualifying employer assesses a new worker's eligibility and records the correctly calculated incentive in payroll.",
    "caution": "ETI is conditional; do not claim it for all young workers automatically or treat it as money payable to the employee.",
    "aliases": [
      "employment incentive",
      "youth employment tax incentive"
    ],
    "related": [
      "emp201",
      "emp501",
      "paye",
      "seta"
    ],
    "sources": [
      {
        "label": "SARS — Employment Tax Incentive",
        "url": "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/employment-tax-incentive-eti/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "afs",
    "term": "AFS",
    "fullName": "Annual Financial Statements",
    "category": "Accounting & bookkeeping",
    "definition": "Formal financial statements for a financial year, prepared under the applicable reporting framework. They describe financial position, performance and other required information.",
    "when": "When meeting applicable company reporting or tax requirements, applying for finance or providing financial information to stakeholders.",
    "how": "Have the business's accounts closed and statements prepared appropriately; determine whether review, audit or other requirements apply.",
    "example": "A company applying for working capital submits its latest financial statements and current management accounts.",
    "caution": "An internal spreadsheet of sales is not necessarily compliant financial statements; reporting and assurance requirements vary.",
    "aliases": [
      "annual accounts",
      "financial statements",
      "year-end accounts"
    ],
    "related": [
      "profit-and-loss",
      "balance-sheet",
      "itr14",
      "management-accounts",
      "business-plan",
      "pis"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Financial statement presentation",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements.html/"
      },
      {
        "label": "SARS — Completing an ITR14",
        "url": "https://www.sars.gov.za/types-of-tax/corporate-income-tax/completing-an-itr14/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "profit-and-loss",
    "term": "P&L",
    "fullName": "Profit and Loss Statement",
    "category": "Accounting & bookkeeping",
    "definition": "A statement of financial performance showing revenue, expenses and the resulting profit or loss for a specified period.",
    "when": "When reviewing business performance, preparing financial statements, estimating tax or supplying management accounts.",
    "how": "Record revenue and related expenses under the applicable accounting basis, classify them consistently and review the result.",
    "example": "A printing business earns R50,000 in sales and incurs R40,000 of recognised costs and expenses; profit before any further adjustments is R10,000.",
    "caution": "Profit is not the same as cash in the bank; unpaid sales and non-cash expenses affect the result.",
    "aliases": [
      "income statement",
      "profit and loss",
      "P and L"
    ],
    "related": [
      "net-profit",
      "cash-flow",
      "balance-sheet"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Financial statement presentation",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements.html/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "balance-sheet",
    "term": "Balance Sheet",
    "fullName": "Statement of financial position",
    "category": "Accounting & bookkeeping",
    "definition": "A snapshot of a business's assets, liabilities and equity at a specific date, rather than its income and expenses across a period.",
    "when": "When preparing accounts, assessing the business's financial position or providing financial information to a funder.",
    "how": "Reconcile accounts and balances at the reporting date; prepare the statement under the applicable framework.",
    "example": "A business lists equipment, stock and bank balances alongside loans, unpaid suppliers and owners' equity.",
    "caution": "Balance sheet figures are not necessarily market values, and a positive asset balance does not guarantee available cash.",
    "aliases": [
      "financial position",
      "assets liabilities equity"
    ],
    "related": [
      "afs",
      "profit-and-loss",
      "working-capital"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Financial statement presentation",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements.html/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cash-flow",
    "term": "Cash Flow",
    "fullName": "Money moving into and out of a business",
    "category": "Accounting & bookkeeping",
    "definition": "The movement of cash receipts and payments over time. Cash-flow forecasts estimate when cash will actually arrive or leave.",
    "when": "When managing bills, payroll and stock purchases, assessing the timing impact of a PO, or forecasting a funding gap.",
    "how": "Forecast expected payment dates, supplier terms, costs and opening cash. Compare projections against actual bank records. For a forecast, list dated inflows and outflows by week or month, including expected invoice collection and tax or payroll dates; flag any period where closing cash becomes negative.",
    "example": "A company bills R20,000 this month but receives cash next month; it still needs money to pay suppliers today.",
    "caution": "A sale or accounting profit is not the same as cash received. Use realistic payment timing and stress-test delays.",
    "aliases": [
      "cashflow",
      "cash flow forecast",
      "cash budget"
    ],
    "related": [
      "working-capital",
      "po-funding",
      "profit-and-loss",
      "business-plan",
      "business-rescue",
      "land-bank"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Statement of cash flows",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows.html/"
      },
      {
        "label": "Standard Bank — Documents for business finance",
        "url": "https://www.standardbank.co.za/southafrica/business/products-and-services/borrow-for-your-needs/understanding-your-risk-profile/what-you%E2%80%99ll-need-to-apply-for-loans-or-finance"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cogs",
    "term": "COGS",
    "fullName": "Cost of Goods Sold",
    "category": "Accounting & bookkeeping",
    "definition": "The recognised cost of products sold during a period, distinct from costs of stock still held and other operating expenses.",
    "when": "When calculating gross profit, preparing accounts, pricing products or reviewing the profitability of resale or production.",
    "how": "Match the applicable inventory cost to items sold; use a consistent accounting method and distinguish inventory from overhead.",
    "example": "A reseller buys ten items for R100 each and sells four; under a simple consistent cost assumption R400 is recognised for those four.",
    "caution": "Do not record all unused stock as cost of goods sold merely because it was purchased during the month.",
    "aliases": [
      "COS",
      "cost of sales",
      "inventory cost"
    ],
    "related": [
      "gross-profit",
      "gross-margin",
      "markup"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Inventories",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "gross-profit",
    "term": "Gross Profit",
    "fullName": "Revenue less cost of goods sold / cost of sales",
    "category": "Accounting & bookkeeping",
    "definition": "The amount remaining from recognised sales after deducting the related cost of sales, before other expenses under the business's reporting approach.",
    "when": "When assessing product profitability, comparing periods or reviewing selling prices.",
    "how": "Subtract the cost of sales from sales revenue using comparable, like-for-like figures.",
    "example": "If a product sells for R150 and its cost of sales is R100, gross profit is R50.",
    "caution": "Gross profit is not final profit: operating costs, finance costs and taxes may still need to be accounted for.",
    "aliases": [
      "GP",
      "gross earnings"
    ],
    "related": [
      "cogs",
      "gross-margin",
      "net-profit"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Inventories",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/"
      },
      {
        "label": "IFRS Foundation — Financial statement presentation",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements.html/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "net-profit",
    "term": "Net Profit",
    "fullName": "Profit after applicable expenses",
    "category": "Accounting & bookkeeping",
    "definition": "The remaining profit after the relevant costs and expenses have been deducted. The reporting context determines whether a figure is before or after tax.",
    "when": "When reviewing whether business activity is profitable after operating and other costs.",
    "how": "Review the profit and loss statement and identify whether the figures include finance costs and tax.",
    "example": "A shop generates R15,000 gross profit and has R11,000 other expenses; profit before further adjustments is R4,000.",
    "caution": "Specify whether net profit is before or after tax. Profit may exist even when the bank balance is low.",
    "aliases": [
      "net income",
      "bottom line",
      "profit after expenses"
    ],
    "related": [
      "profit-and-loss",
      "gross-profit",
      "cash-flow"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Financial statement presentation",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements.html/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "gross-margin",
    "term": "Gross Margin",
    "fullName": "Gross profit margin percentage",
    "category": "Accounting & bookkeeping",
    "definition": "Gross profit expressed as a percentage of revenue, indicating how much of each sales rand remains after cost of sales.",
    "when": "When evaluating pricing, comparing products or monitoring changes in sales and production costs.",
    "how": "Calculate gross profit divided by revenue, multiplied by 100, using comparable figures.",
    "example": "At a sale price of R150 and cost of R100, gross profit is R50 and gross margin is approximately 33.3%.",
    "caution": "Gross margin and markup use different denominators; neither automatically represents net profitability.",
    "aliases": [
      "margin",
      "GP margin",
      "profit margin"
    ],
    "related": [
      "gross-profit",
      "markup",
      "cogs"
    ],
    "sources": [
      {
        "label": "Xero South Africa — margin and markup",
        "url": "https://www.xero.com/za/glossary/margin-vs-markup/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "markup",
    "term": "Markup",
    "fullName": "Selling-price increase relative to cost",
    "category": "Accounting & bookkeeping",
    "definition": "The percentage added to a cost base to arrive at a selling price. It measures an increase relative to cost, rather than revenue.",
    "when": "When setting product or service pricing and comparing pricing policies.",
    "how": "Calculate (selling price minus cost) divided by cost, multiplied by 100. Determine which costs belong in the pricing model.",
    "example": "A stock item costing R100 and selling for R150 has a 50% markup but a roughly 33.3% gross margin.",
    "caution": "Do not confuse markup and margin or overlook payment fees, delivery and overhead.",
    "aliases": [
      "mark-up",
      "pricing percentage"
    ],
    "related": [
      "gross-margin",
      "gross-profit",
      "break-even"
    ],
    "sources": [
      {
        "label": "Xero South Africa — margin and markup",
        "url": "https://www.xero.com/za/glossary/margin-vs-markup/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "accounts-receivable",
    "term": "AR",
    "fullName": "Accounts Receivable / Debtors",
    "category": "Accounting & bookkeeping",
    "definition": "Amounts owed to the business by customers for recognised credit sales or other receivables.",
    "when": "When monitoring unpaid invoices, sending statements and estimating expected collections.",
    "how": "Maintain a debtor ledger, match receipts to invoices and review the age of outstanding amounts.",
    "example": "A client has 30 days to pay an R8,000 invoice; the outstanding balance is tracked as a receivable.",
    "caution": "A receivable is not cleared cash and may require an allowance or collection action if recovery is uncertain.",
    "aliases": [
      "debtors",
      "receivables",
      "trade debtors"
    ],
    "related": [
      "invoice",
      "statement-of-account",
      "invoice-discounting"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Financial statement presentation",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements.html/"
      },
      {
        "label": "Nedbank — Debtor finance and invoice discounting",
        "url": "https://group.nedbank.co.za/news-and-insights/press/2023/innovative-nedbank-commercial-banking-finance-solution-enables-business-growth.html"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "accounts-payable",
    "term": "AP",
    "fullName": "Accounts Payable / Creditors",
    "category": "Accounting & bookkeeping",
    "definition": "Amounts owed by the business to suppliers and other creditors for goods or services acquired on credit.",
    "when": "When managing payment deadlines, reconciling suppliers and forecasting cash needs.",
    "how": "Record valid supplier invoices and adjustments, match payments and review outstanding balances.",
    "example": "A supplier allows 30 days for R5,000 of stock; the business tracks the amount due in its creditors ledger.",
    "caution": "Unpaid supplier invoices still need attention even when revenue has been recognised; avoid counting the same payable twice.",
    "aliases": [
      "creditors",
      "payables",
      "trade creditors"
    ],
    "related": [
      "invoice",
      "cash-flow",
      "working-capital"
    ],
    "sources": [
      {
        "label": "IFRS Foundation — Financial statement presentation",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements.html/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "bank-reconciliation",
    "term": "Bank Reconciliation",
    "fullName": "Matching accounting records with bank transactions",
    "category": "Accounting & bookkeeping",
    "definition": "The process of checking the accounting cash records against the corresponding bank statement and explaining legitimate differences.",
    "when": "Regularly during bookkeeping, month-end reporting and before relying on cash figures or financial statements.",
    "how": "Match deposits, payments, bank fees and other entries to records; investigate unmatched or duplicated transactions.",
    "example": "A bookkeeper discovers an unrecorded bank fee while matching the month's bank statement to the cash ledger.",
    "caution": "Proof of payment alone does not establish receipt of funds; investigate differences instead of fabricating an adjustment.",
    "aliases": [
      "bank recon",
      "reconciliation",
      "bank matching"
    ],
    "related": [
      "pop",
      "cash-flow",
      "statement-of-account",
      "eft",
      "payshap"
    ],
    "sources": [
      {
        "label": "SARS — Small business tax information and record keeping",
        "url": "https://www.sars.gov.za/wp-content/uploads/Docs/SmallBusiness/Small-business-leaflet-English-2026_updated-13-April-2026.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "break-even",
    "term": "Break-even Point",
    "fullName": "Sales level covering total relevant costs",
    "category": "Accounting & bookkeeping",
    "definition": "The point where total revenue equals total relevant costs, under the assumptions used in a model.",
    "when": "When planning pricing, estimating required sales volume or evaluating whether a new activity can cover costs.",
    "how": "For a simple single-product model, divide fixed costs by contribution per unit where contribution is positive.",
    "example": "Fixed monthly costs of R5,000 and R100 contribution per unit yield a break-even volume of 50 units.",
    "caution": "Break-even assumptions change with prices, costs and product mix, and do not guarantee positive cash flow.",
    "aliases": [
      "break even",
      "breakeven",
      "break even sales"
    ],
    "related": [
      "gross-margin",
      "markup",
      "cash-flow"
    ],
    "sources": [
      {
        "label": "Standard Bank — Break-even business planning",
        "url": "https://www.standardbank.co.za/southafrica/business/bizconnect/business-resources/business-planner/step-13"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "management-accounts",
    "term": "Management Accounts",
    "fullName": "Internal periodic financial reports",
    "category": "Accounting & bookkeeping",
    "definition": "Reports prepared for business management between formal reporting periods, often including performance, cash flows and financial position.",
    "when": "When reviewing results monthly, comparing actual figures against budgets or supplying recent financial information to a lender.",
    "how": "Maintain accurate transaction records, reconcile balances and prepare reports relevant to management decisions.",
    "example": "An SME compares its monthly sales, margins and operating expenses to the budget and investigates deviations.",
    "caution": "Management reports may be unaudited or provisional; do not represent them as audited annual financial statements.",
    "aliases": [
      "monthly accounts",
      "management financials"
    ],
    "related": [
      "afs",
      "profit-and-loss",
      "cash-flow"
    ],
    "sources": [
      {
        "label": "Standard Bank — Documents for business finance",
        "url": "https://www.standardbank.co.za/southafrica/business/products-and-services/borrow-for-your-needs/understanding-your-risk-profile/what-you%E2%80%99ll-need-to-apply-for-loans-or-finance"
      },
      {
        "label": "SARS — Small business tax information and record keeping",
        "url": "https://www.sars.gov.za/wp-content/uploads/Docs/SmallBusiness/Small-business-leaflet-English-2026_updated-13-April-2026.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sedfa",
    "term": "SEDFA",
    "fullName": "Small Enterprise Development and Finance Agency",
    "category": "Funding & finance",
    "definition": "South Africa's national small-enterprise development and finance agency, formed on 1 October 2024 from Seda, sefa and the Co-operative Banks Development Agency.",
    "when": "When exploring applicable business-development support or finance programmes for eligible micro, small and medium enterprises or co-operatives.",
    "how": "Check official SEDFA programme eligibility and apply through its current official portal before submitting sensitive business documents.",
    "example": "An SME checks the appropriate SEDFA programme and prepares its financial statements and registration documents.",
    "caution": "Older Seda and sefa references may lead to legacy systems; registration or application does not guarantee funding.",
    "aliases": [
      "SEDA",
      "SEFA",
      "CBDA",
      "small enterprise funding"
    ],
    "related": [
      "po-funding",
      "afs",
      "working-capital",
      "nyda",
      "gep",
      "dsbd",
      "business-plan",
      "smme",
      "co-operative"
    ],
    "sources": [
      {
        "label": "SEDFA — About the agency",
        "url": "https://www.sedfa.org.za/about-sedfa/"
      },
      {
        "label": "SEDFA — Funding and business support",
        "url": "https://www.sedfa.org.za/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "idc",
    "term": "IDC",
    "fullName": "Industrial Development Corporation",
    "category": "Funding & finance",
    "definition": "A South African state-owned development finance institution focusing on industrial development and related investment outcomes.",
    "when": "When developing or expanding a viable industrial enterprise or eligible project that fits its funding mandate.",
    "how": "Review IDC's current funding requirements and prepare a business plan, project financials and ownership information where applicable.",
    "example": "A manufacturer investigates financing for production equipment and an expansion project.",
    "caution": "The IDC is not a universal grant programme; eligibility, funding structures and approvals vary.",
    "aliases": [
      "industrial development",
      "industrial finance"
    ],
    "related": [
      "sedfa",
      "nef",
      "collateral"
    ],
    "sources": [
      {
        "label": "IDC — Funding instruments and requirements",
        "url": "https://www.idc.co.za/what-we-offer-2/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "nef",
    "term": "NEF",
    "fullName": "National Empowerment Fund",
    "category": "Funding & finance",
    "definition": "A development finance institution with a mandate to advance black economic participation through relevant funding and support programmes.",
    "when": "When a business seeks finance and meets the eligibility requirements of an appropriate NEF product.",
    "how": "Review the official NEF products and apply through its verified process with the requested supporting documentation.",
    "example": "An eligible entrepreneur explores the NEF's financing options for a commercially viable expansion.",
    "caution": "The NEF has product-specific eligibility and viability requirements; an application is not an approval.",
    "aliases": [
      "empowerment fund",
      "black business funding"
    ],
    "related": [
      "sedfa",
      "idc",
      "b-bbee"
    ],
    "sources": [
      {
        "label": "NEF — Funding products and services",
        "url": "https://www.nefcorp.co.za/wp-content/uploads/2023/06/Products-and-Services-brochure-4May-2023.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "ncr",
    "term": "NCR",
    "fullName": "National Credit Regulator",
    "category": "Funding & finance",
    "definition": "South Africa's regulator under the national credit framework, including registration functions for relevant participants such as credit providers.",
    "when": "When checking a lender's registration where relevant or understanding rights and responsibilities under the applicable credit legislation.",
    "how": "Use the official NCR register and verify registration details independently where the credit activity requires it.",
    "example": "An entrepreneur checks a provider's claimed registration number before considering a credit agreement.",
    "caution": "Registration alone is not a guarantee that a particular offer is affordable, appropriate, genuine or covered by every consumer protection.",
    "aliases": [
      "credit regulator",
      "registered credit provider",
      "NCR number"
    ],
    "related": [
      "po-funding",
      "collateral",
      "fica",
      "nca"
    ],
    "sources": [
      {
        "label": "NCR — Register of registrants",
        "url": "https://www.ncr.org.za/register/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "po-funding",
    "term": "PO Funding",
    "fullName": "Purchase order financing",
    "category": "Funding & finance",
    "definition": "Financing intended to support the costs of fulfilling a verified customer order before the buyer pays. Structures and acceptance depend on the financier.",
    "when": "When a business has a genuine order but insufficient working capital to source or deliver what was ordered.",
    "how": "Verify the order, estimate all delivery costs, obtain clear financing terms and submit required documents through the legitimate funder.",
    "example": "A supplier with a R50,000 verified order needs R30,000 to buy stock before delivery; it assesses whether the finance cost leaves a viable margin.",
    "caution": "A PO alone does not guarantee finance. Understand total cost, repayment dates, security and the risk of delayed payment before signing.",
    "aliases": [
      "purchase order funding",
      "PO finance",
      "order finance"
    ],
    "related": [
      "po",
      "working-capital",
      "invoice-discounting",
      "suretyship"
    ],
    "sources": [
      {
        "label": "Standard Bank — Township economy report, finance glossary",
        "url": "https://www.standardbank.co.za/static_file/South%20Africa/PDF/Township%20Informal%20Economy%20Insights%20Report%202025/Standard%20Bank%20Township%20Informal%20Economy%20Report%20October%202025%20Final.pdf"
      },
      {
        "label": "Standard Bank — Documents for business finance",
        "url": "https://www.standardbank.co.za/southafrica/business/products-and-services/borrow-for-your-needs/understanding-your-risk-profile/what-you%E2%80%99ll-need-to-apply-for-loans-or-finance"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "invoice-discounting",
    "term": "Invoice Discounting",
    "fullName": "Financing against eligible receivables",
    "category": "Funding & finance",
    "definition": "A financing arrangement in which a business may access funds against qualifying outstanding invoices, with terms linked to its receivables.",
    "when": "When a valid invoiced sale has been completed but customer credit terms create a cash gap.",
    "how": "Provide eligible invoices, debtors information and related proof; review the financier's terms, recourse, fees and collection arrangements.",
    "example": "A supplier invoices a completed delivery and considers finance to cover wages while awaiting customer payment.",
    "caution": "It differs from PO finance, which may fund fulfilment before an invoice exists. Check costs and liability if the customer does not pay.",
    "aliases": [
      "debtor finance",
      "invoice finance",
      "receivables financing"
    ],
    "related": [
      "accounts-receivable",
      "po-funding",
      "cash-flow"
    ],
    "sources": [
      {
        "label": "Nedbank — Debtor finance and invoice discounting",
        "url": "https://group.nedbank.co.za/news-and-insights/press/2023/innovative-nedbank-commercial-banking-finance-solution-enables-business-growth.html"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "working-capital",
    "term": "Working Capital",
    "fullName": "Current assets less current liabilities",
    "category": "Funding & finance",
    "definition": "A measure of short-term financial position; the term is also commonly used for funds needed to support daily business activity.",
    "when": "When assessing how the business will pay suppliers, staff and other operating costs while waiting for customer receipts.",
    "how": "Review current assets, liabilities and timing using a balance sheet and cash-flow forecast; identify realistic funding gaps.",
    "example": "Stock and receivables may exceed current liabilities on paper, but the company may still need cash to fulfil a new order.",
    "caution": "Positive net working capital does not necessarily mean sufficient readily available cash.",
    "aliases": [
      "operating capital",
      "net working capital",
      "cash gap"
    ],
    "related": [
      "cash-flow",
      "balance-sheet",
      "po-funding",
      "accounts-payable",
      "business-plan",
      "business-rescue",
      "sasria"
    ],
    "sources": [
      {
        "label": "Standard Bank — Documents for business finance",
        "url": "https://www.standardbank.co.za/southafrica/business/products-and-services/borrow-for-your-needs/understanding-your-risk-profile/what-you%E2%80%99ll-need-to-apply-for-loans-or-finance"
      },
      {
        "label": "IFRS Foundation — Financial statement presentation",
        "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements.html/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "collateral",
    "term": "Collateral",
    "fullName": "Assets pledged as security",
    "category": "Funding & finance",
    "definition": "Property or other assets offered as security for financing, according to the applicable agreement and legal structure.",
    "when": "When a lender requires security before approving credit or another secured facility.",
    "how": "Review the actual security terms, identify what is pledged and obtain independent advice if significant assets or a surety are at risk.",
    "example": "A business offers eligible equipment as security for equipment-related finance, subject to the financier's terms.",
    "caution": "Collateral is distinct from a personal surety; failure to meet secured obligations may put pledged assets at risk.",
    "aliases": [
      "security",
      "pledged asset",
      "secured finance"
    ],
    "related": [
      "working-capital",
      "ncr",
      "idc",
      "suretyship",
      "land-bank"
    ],
    "sources": [
      {
        "label": "IDC — Funding instruments and requirements",
        "url": "https://www.idc.co.za/what-we-offer-2/"
      },
      {
        "label": "Standard Bank — Documents for business finance",
        "url": "https://www.standardbank.co.za/southafrica/business/products-and-services/borrow-for-your-needs/understanding-your-risk-profile/what-you%E2%80%99ll-need-to-apply-for-loans-or-finance"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "waybill",
    "term": "Waybill",
    "fullName": "Consignment / shipment document",
    "category": "Logistics & trade",
    "definition": "A transport document containing shipment references and instructions such as sender, recipient and destination details.",
    "when": "When booking or handing a parcel to a transport provider, and when monitoring shipment progress.",
    "how": "Generate or receive the waybill through the courier or carrier, verify the addresses and retain the tracking reference.",
    "example": "A marketplace seller creates a parcel label with a waybill number for store-to-store delivery.",
    "caution": "A waybill is not proof that the shipment was received; use actual delivery confirmation for that.",
    "aliases": [
      "shipping label",
      "tracking number",
      "consignment note"
    ],
    "related": [
      "pod",
      "awb",
      "delivery-note"
    ],
    "sources": [
      {
        "label": "SARS — Customs goods declaration policy",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Policies/SC-CF-55-Goods-Declaration-External-Policy.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "awb",
    "term": "AWB",
    "fullName": "Air Waybill",
    "category": "Logistics & trade",
    "definition": "An air-cargo transport document recording shipment information and the air carriage relationship; it is generally non-negotiable.",
    "when": "When sending or receiving air freight and preparing the applicable transport or customs documentation.",
    "how": "Obtain it from the airline or freight forwarder and check the consignment and shipment references against commercial documents.",
    "example": "A business receives an AWB reference for airfreighted components and uses it to track the shipment.",
    "caution": "An AWB is not normally a negotiable title document; it is not a commercial invoice or proof of final delivery.",
    "aliases": [
      "airway bill",
      "air freight",
      "air cargo"
    ],
    "related": [
      "waybill",
      "bill-of-lading",
      "commercial-invoice"
    ],
    "sources": [
      {
        "label": "SARS — Customs goods declaration policy",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Policies/SC-CF-55-Goods-Declaration-External-Policy.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "bill-of-lading",
    "term": "B/L",
    "fullName": "Bill of Lading",
    "category": "Logistics & trade",
    "definition": "A document commonly used in sea carriage that records receipt and carriage of goods and, depending on type, can serve as a document of title.",
    "when": "When goods are shipped by sea and the buyer or agent needs transport documents for release or customs processing.",
    "how": "Obtain the carrier-issued document and confirm its type, cargo details, consignee and release arrangements with the freight agent.",
    "example": "An importer receives the bill of lading for a container shipment and coordinates release with its agent.",
    "caution": "Not every bill of lading or sea transport document is negotiable; check the exact release instructions and type.",
    "aliases": [
      "BL",
      "BOL",
      "bill of lading",
      "ocean freight"
    ],
    "related": [
      "awb",
      "commercial-invoice",
      "incoterms"
    ],
    "sources": [
      {
        "label": "SARS — Customs goods declaration policy",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Policies/SC-CF-55-Goods-Declaration-External-Policy.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "hs-code",
    "term": "HS Code",
    "fullName": "Harmonized System commodity classification code",
    "category": "Logistics & trade",
    "definition": "A product classification system used internationally for goods in customs declarations. South African tariff headings build on that classification for local duty treatment.",
    "when": "When importing or exporting goods and determining relevant tariffs or controls.",
    "how": "Identify the product characteristics and use SARS customs tariff information; seek a formal determination or expert help when necessary.",
    "example": "An importer classifies a specific type of product before estimating duties and completing the customs declaration.",
    "caution": "Do not select a similar-looking code simply for a lower duty; classifications depend on the goods and applicable tariff rules.",
    "aliases": [
      "Harmonised System",
      "tariff code",
      "customs tariff heading"
    ],
    "related": [
      "customs-code",
      "commercial-invoice",
      "ddp",
      "emia",
      "customs-duty",
      "import-vat",
      "customs-agent",
      "itac"
    ],
    "sources": [
      {
        "label": "SARS — Duties and taxes",
        "url": "https://www.sars.gov.za/customs-and-excise/duties-and-taxes/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "customs-code",
    "term": "Customs Code",
    "fullName": "Importer / exporter customs registration reference",
    "category": "Logistics & trade",
    "definition": "In registration contexts, this identifies a registered customs client. The phrase may also be used informally for a commodity tariff code, so context matters.",
    "when": "When a business needs applicable customs registration to import or export, or a customs agent requests its reference.",
    "how": "Check the SARS registration requirements and complete the appropriate importer or exporter registration process.",
    "example": "An e-commerce business prepares to import stock and confirms its registration and customs client details with its agent.",
    "caution": "An importer registration reference is not an HS commodity classification code or ordinary income-tax reference.",
    "aliases": [
      "importer code",
      "exporter code",
      "customs client number"
    ],
    "related": [
      "hs-code",
      "sars",
      "commercial-invoice",
      "customs-duty",
      "customs-agent"
    ],
    "sources": [
      {
        "label": "SARS — Importer registration",
        "url": "https://www.sars.gov.za/customs-and-excise/registration-licensing-and-accreditation/importers/"
      },
      {
        "label": "SARS — Exporter registration",
        "url": "https://www.sars.gov.za/customs-and-excise/registration-licensing-and-accreditation/exporters/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "commercial-invoice",
    "term": "Commercial Invoice",
    "fullName": "Commercial invoice for trade",
    "category": "Logistics & trade",
    "definition": "A seller's commercial record of the international goods transaction, including descriptions, quantities, prices and other details necessary for applicable customs processing.",
    "when": "When importing or exporting goods, establishing transaction details or supporting customs clearance.",
    "how": "Obtain a genuine seller-issued invoice and check the details against the order, transport records and customs requirements.",
    "example": "A South African importer gives its agent the genuine seller invoice for a shipment of components.",
    "caution": "A pro forma quote or inaccurate invoice may be insufficient for customs. Do not understate values or misdescribe goods.",
    "aliases": [
      "international invoice",
      "customs invoice",
      "export invoice"
    ],
    "related": [
      "pro-forma-invoice",
      "hs-code",
      "bill-of-lading",
      "emia",
      "customs-duty",
      "customs-agent"
    ],
    "sources": [
      {
        "label": "SARS — Customs invoice requirements",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Policies/SC-CF-30-Invoice-Requirements-for-Customs-External-Policy.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "incoterms",
    "term": "Incoterms",
    "fullName": "International Commercial Terms",
    "category": "Logistics & trade",
    "definition": "International Chamber of Commerce rules that allocate selected delivery obligations, costs and risk between buyer and seller in a sale of goods.",
    "when": "When negotiating domestic or international supply contracts that use an Incoterms rule.",
    "how": "Agree the applicable rule, named place or port, and edition in the contract; review which party handles transport, clearance and risk.",
    "example": "An importer compares two offers using different delivery rules to understand the separate transport and customs costs.",
    "caution": "Incoterms do not by themselves determine payment terms, title transfer or every contractual issue.",
    "aliases": [
      "Incoterms 2020",
      "shipping terms",
      "trade terms"
    ],
    "related": [
      "exw",
      "ddp",
      "fob"
    ],
    "sources": [
      {
        "label": "International Chamber of Commerce — Incoterms rules",
        "url": "https://iccwbo.org/business-solutions/incoterms-rules/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "exw",
    "term": "EXW",
    "fullName": "Ex Works",
    "category": "Logistics & trade",
    "definition": "An Incoterms rule in which the seller makes goods available at the agreed place and the buyer generally arranges onward transport and applicable clearance.",
    "when": "When collecting goods from a supplier's premises or comparing quotations that exclude most transport arrangements.",
    "how": "Agree the named collection point and edition of the rule. Confirm loading, export clearance and transport practicalities before contracting.",
    "example": "A buyer compares an EXW factory offer with the full transport and customs costs it would face.",
    "caution": "A low EXW price is not a full landed cost, and cross-border export clearance arrangements may require careful planning.",
    "aliases": [
      "ex works",
      "factory collection"
    ],
    "related": [
      "incoterms",
      "ddp",
      "hs-code"
    ],
    "sources": [
      {
        "label": "International Chamber of Commerce — Incoterms rules",
        "url": "https://iccwbo.org/business-solutions/incoterms-rules/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "ddp",
    "term": "DDP",
    "fullName": "Delivered Duty Paid",
    "category": "Logistics & trade",
    "definition": "An Incoterms rule under which the seller delivers to the agreed destination and generally bears the carriage and import-clearance obligations allocated by the rule, including duties as applicable.",
    "when": "When negotiating a supply where the buyer wants the seller to arrange delivery including import clearance.",
    "how": "Confirm the named destination, Incoterms edition, who can lawfully clear the goods, and what the contract actually includes.",
    "example": "A buyer asks whether a DDP offer includes delivery and import obligations to the specified South African destination.",
    "caution": "Check the feasibility and contractual details; the label alone does not prove that every ancillary charge or tax is handled correctly.",
    "aliases": [
      "delivered duty paid",
      "duty paid delivery"
    ],
    "related": [
      "incoterms",
      "exw",
      "customs-code"
    ],
    "sources": [
      {
        "label": "International Chamber of Commerce — Incoterms rules",
        "url": "https://iccwbo.org/business-solutions/incoterms-rules/"
      },
      {
        "label": "SARS — Duties and taxes",
        "url": "https://www.sars.gov.za/customs-and-excise/duties-and-taxes/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "fob",
    "term": "FOB",
    "fullName": "Free On Board",
    "category": "Logistics & trade",
    "definition": "An Incoterms rule for sea or inland-waterway shipments, under which risk passes when goods are delivered on board the nominated vessel at the named port of shipment.",
    "when": "When contracting for applicable sea shipments where the buyer arranges the main carriage.",
    "how": "Specify the actual shipment port, edition and responsibilities; consider whether a different rule suits containerised or multimodal transport.",
    "example": "A buyer compares a sea-freight FOB offer against its own freight and insurance arrangements.",
    "caution": "FOB is not a generic delivered-price term suitable for all transport modes; risk transfer and cost allocation must be checked.",
    "aliases": [
      "free on board",
      "sea freight FOB"
    ],
    "related": [
      "incoterms",
      "bill-of-lading",
      "exw"
    ],
    "sources": [
      {
        "label": "International Chamber of Commerce — Incoterms rules",
        "url": "https://iccwbo.org/business-solutions/incoterms-rules/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "npo",
    "term": "NPO",
    "fullName": "Non-Profit Organisation",
    "category": "Registration & compliance",
    "definition": "A non-profit entity registered with the Department of Social Development. An NPO can be a trust, association or non-profit company; NPO status is not itself a company structure.",
    "when": "When an organisation needs formal NPO recognition for donor due diligence, funding applications or applicable reporting obligations.",
    "how": "Apply to the NPO Directorate with the founding document and required information; maintain required reports after registration.",
    "example": "A Benoni youth association applies for NPO registration before pursuing community-project funding.",
    "caution": "An NPO number does not automatically make donations tax deductible or give the organisation tax exemption.",
    "aliases": [
      "nonprofit organisation",
      "NPO certificate"
    ],
    "related": [
      "npc",
      "pbo",
      "moi"
    ],
    "sources": [
      {
        "label": "South African Government — register a nonprofit organisation",
        "url": "https://www.gov.za/services/register-nonprofit-organisation"
      },
      {
        "label": "SARS — NPO, NPC and PBO distinctions",
        "url": "https://www.sars.gov.za/faq/faq-what-is-the-difference-between-an-npo-an-npc-and-a-pbo/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "pbo",
    "term": "PBO",
    "fullName": "Public Benefit Organisation",
    "category": "Registration & compliance",
    "definition": "An organisation approved by SARS under the Income Tax Act for qualifying public benefit activities and subject to applicable exemption conditions.",
    "when": "When a charity or another qualifying body seeks income tax exemption; a separate Section 18A approval is needed where it wants to issue eligible tax-deductible donation receipts.",
    "how": "Apply to SARS for exemption and, if applicable, Section 18A approval; retain its approval letter and follow reporting requirements.",
    "example": "A registered school-feeding NPC applies to SARS and checks whether its activities qualify for Section 18A.",
    "caution": "Do not issue Section 18A receipts simply because an organisation is registered as an NPO or has PBO status.",
    "aliases": [
      "public benefit organisation",
      "tax exemption",
      "section 18A"
    ],
    "related": [
      "npc",
      "npo",
      "sars"
    ],
    "sources": [
      {
        "label": "SARS — NPO, NPC and PBO distinctions",
        "url": "https://www.sars.gov.za/faq/faq-what-is-the-difference-between-an-npo-an-npc-and-a-pbo/"
      },
      {
        "label": "SARS — application for income tax exemption",
        "url": "https://www.sars.gov.za/businesses-and-employers/tax-exempt-institutions/application-for-income-tax-exemption/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "close-corporation",
    "term": "CC / CK1",
    "fullName": "Close Corporation / Founding Statement",
    "category": "Registration & compliance",
    "definition": "A legacy registered business entity with members rather than shareholders. CK1 is the founding statement commonly used as evidence of an existing CC's registration.",
    "when": "When reviewing the credentials of an older business, onboarding a supplier or updating an existing CC's records.",
    "how": "Use CIPC services to obtain or verify the existing CC's records and file required changes.",
    "example": "A supplier established as a CC in 2008 provides its founding statement instead of a private-company CoR14.3.",
    "caution": "New CCs are no longer registered under the current company-registration system. Existing CCs may continue; do not confuse CK1 with a private company's registration certificate.",
    "aliases": [
      "CC",
      "CK1",
      "founding statement",
      "close corporation"
    ],
    "related": [
      "cipc",
      "pty-ltd",
      "annual-returns",
      "cor14-3"
    ],
    "sources": [
      {
        "label": "CIPC — close corporation FAQs",
        "url": "https://www.cipc.co.za/?page_id=4160"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cor14-3",
    "term": "CoR14.3",
    "fullName": "Company Registration Certificate",
    "category": "Business documents",
    "definition": "A CIPC document recording the registration of a company, including its registered name and registration number.",
    "when": "When a buyer, bank, tender issuer or finance provider needs evidence that the company has been incorporated.",
    "how": "Retrieve the certificate through CIPC or the original registration records; verify the details against the current enterprise record.",
    "example": "A catering company supplies its CoR14.3 with its CSD report when opening a supplier account.",
    "caution": "A registration certificate does not prove current tax compliance, B-BBEE status or share ownership.",
    "aliases": [
      "CoR 14.3",
      "registration certificate",
      "company certificate",
      "CIPC certificate"
    ],
    "related": [
      "cipc",
      "moi",
      "csd",
      "tcs-pin",
      "close-corporation",
      "bizportal",
      "cor39",
      "cor9-1",
      "liquor-licence"
    ],
    "sources": [
      {
        "label": "CIPC — registration certificate CoR14.3",
        "url": "https://www.cipc.co.za/wp-content/uploads/2022/06/Notice_27_REGISTRATION_CERTIFICATE_FORM_COR14.3_ISSUED_VIA_NEW_E-SERVICES_PLATFORM_version_1.0.pdf"
      },
      {
        "label": "CIPC — BizPortal",
        "url": "https://www.bizportal.gov.za/about_bizportal.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "bizportal",
    "term": "BizPortal",
    "fullName": "CIPC online business registration platform",
    "category": "Registration & compliance",
    "definition": "A CIPC online service for registering private companies and accessing linked business services.",
    "when": "When establishing a company or checking which associated registration and business services can be completed online.",
    "how": "Use the official BizPortal website; follow the identity, company details and supporting requirements for the selected service.",
    "example": "A designer registers a private company online and retrieves its incorporation documents.",
    "caution": "Completing incorporation is not the same as completing every tax, payroll, licence and annual filing obligation.",
    "aliases": [
      "biz portal",
      "CIPC online"
    ],
    "related": [
      "cipc",
      "cor14-3",
      "sars",
      "annual-returns",
      "cor9-1"
    ],
    "sources": [
      {
        "label": "CIPC — BizPortal",
        "url": "https://www.bizportal.gov.za/about_bizportal.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sole-proprietor",
    "term": "Sole Proprietor",
    "fullName": "Sole Proprietorship",
    "category": "Registration & compliance",
    "definition": "A business operated by an individual rather than a separately incorporated legal entity. The owner is responsible for the business's debts and reports its taxable income personally.",
    "when": "When an individual sells services or products in their own capacity without forming a company.",
    "how": "Keep business records, register for applicable taxes and check sector and local permissions; use an individual income tax return for the trade.",
    "example": "A freelance photographer invoices clients in her own name and records eligible business income and expenses.",
    "caution": "A trading name does not provide the limited liability of a registered company.",
    "aliases": [
      "sole trader",
      "sole proprietorship"
    ],
    "related": [
      "pty-ltd",
      "itr12",
      "tax-number",
      "invoice",
      "partnership"
    ],
    "sources": [
      {
        "label": "SARS — sole proprietorship",
        "url": "https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/starting-a-business-and-tax/sole-proprietorship/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "trust",
    "term": "Trust",
    "fullName": "Trust registered with the Master of the High Court",
    "category": "Registration & compliance",
    "definition": "A legal arrangement in which authorised trustees administer assets in accordance with a trust instrument for its stated purpose or beneficiaries.",
    "when": "When assets or business interests are held through a trust and a bank, buyer or regulator needs evidence of trustee authority.",
    "how": "File the necessary documents with the relevant Master's office; check the trust deed and obtain written authority to act.",
    "example": "A family trust holding business shares provides its trust deed and current letters of authority during due diligence.",
    "caution": "Being named as a trustee in a deed is not permission to act before the Master's required written authority has been issued.",
    "aliases": [
      "trust deed",
      "trustee",
      "letters of authority"
    ],
    "related": [
      "beneficial-ownership",
      "cdd",
      "moi"
    ],
    "sources": [
      {
        "label": "Master of the High Court — trusts",
        "url": "https://www.justice.gov.za/master/trust.html"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "efiling",
    "term": "eFiling",
    "fullName": "SARS eFiling",
    "category": "Tax & payroll",
    "definition": "SARS's online platform for managing tax registrations, filing returns, viewing statements and carrying out other supported tax services.",
    "when": "When handling a company's or individual's applicable tax affairs online.",
    "how": "Register or sign in through the official SARS website; link the right taxpayer profile and use properly authorised representative access for a business.",
    "example": "A director uses the company's linked profile to submit an ITR14 and check the tax account.",
    "caution": "Do not share login credentials or confuse a filing confirmation with a current tax compliance status.",
    "aliases": [
      "SARS eFiling",
      "tax portal"
    ],
    "related": [
      "sars",
      "tax-number",
      "itr14",
      "tcs-pin",
      "itr12",
      "tax-practitioner",
      "notice-of-assessment"
    ],
    "sources": [
      {
        "label": "SARS — access the ITR12",
        "url": "https://www.sars.gov.za/faq/how-to-access-my-itr12-on-efiling/"
      },
      {
        "label": "SARS — how to register for tax",
        "url": "https://www.sars.gov.za/individuals/how-do-i-register-for-tax/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "tax-number",
    "term": "Tax Number",
    "fullName": "Income tax reference number",
    "category": "Tax & payroll",
    "definition": "A taxpayer identifier issued by SARS for income tax administration. Companies and individuals have separate taxpayer identities.",
    "when": "When filing income tax returns, completing supplier registration or supplying the tax reference requested in a tender.",
    "how": "Obtain or confirm the number via SARS eFiling or the available official channels; check a SARS notice of registration (IT150) for an individual.",
    "example": "A director uses the company's tax reference, not her personal tax number, on a tender form.",
    "caution": "A tax number is not the same as a VAT number, CSD supplier number or TCS PIN.",
    "aliases": [
      "income tax number",
      "tax reference number",
      "IT150"
    ],
    "related": [
      "sars",
      "efiling",
      "tcs-pin",
      "vat",
      "sole-proprietor",
      "notice-of-assessment"
    ],
    "sources": [
      {
        "label": "SARS — how to register for tax",
        "url": "https://www.sars.gov.za/individuals/how-do-i-register-for-tax/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "itr12",
    "term": "ITR12",
    "fullName": "Individual Income Tax Return",
    "category": "Tax & payroll",
    "definition": "The SARS return used by individuals to report income and eligible deductions, including business trade income for a sole proprietor where applicable.",
    "when": "When an individual has a filing obligation for the relevant year of assessment.",
    "how": "Access the personal income tax return in eFiling or use another official filing channel; reconcile income, expenses and supporting records.",
    "example": "A self-employed designer reports freelance earnings and substantiated business expenses on her ITR12.",
    "caution": "Do not file a private company's trade income on a director's personal ITR12 simply because she owns the company.",
    "aliases": [
      "personal income tax return",
      "individual tax return"
    ],
    "related": [
      "sole-proprietor",
      "itr14",
      "efiling",
      "irp6",
      "cgt",
      "notice-of-assessment"
    ],
    "sources": [
      {
        "label": "SARS — access the ITR12",
        "url": "https://www.sars.gov.za/faq/how-to-access-my-itr12-on-efiling/"
      },
      {
        "label": "SARS — sole proprietorship",
        "url": "https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/starting-a-business-and-tax/sole-proprietorship/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cit",
    "term": "CIT",
    "fullName": "Corporate Income Tax",
    "category": "Tax & payroll",
    "definition": "Income tax on a company's taxable income, calculated using the relevant tax law and applicable company rate.",
    "when": "When a taxable company determines its liability, prepares provisional payments and files its annual company return.",
    "how": "Use the accounting records and tax adjustments to prepare the ITR14; confirm the relevant year and whether special company rates apply.",
    "example": "A trading company reconciles accounting profit to taxable income before calculating its company tax liability.",
    "caution": "Corporate income tax is not a tax on every rand of turnover. Accounting profit, taxable income and cash available are different.",
    "aliases": [
      "company income tax",
      "corporate tax"
    ],
    "related": [
      "itr14",
      "irp6",
      "sbc",
      "turnover-tax",
      "dividends-tax",
      "cgt"
    ],
    "sources": [
      {
        "label": "SARS — companies, trusts and SBC tax rates",
        "url": "https://www.sars.gov.za/tax-rates/income-tax/companies-trusts-and-small-business-corporations-sbc/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbc",
    "term": "SBC",
    "fullName": "Small Business Corporation",
    "category": "Tax & payroll",
    "definition": "A company or qualifying entity meeting specific Income Tax Act requirements for preferential small business corporation tax treatment.",
    "when": "When assessing whether a company qualifies for the applicable graduated corporate income tax rates.",
    "how": "Check SARS's current qualifying criteria and rates for the year of assessment, including ownership and activity restrictions; obtain advice where needed.",
    "example": "An owner-managed manufacturing company checks the criteria before using SBC tax rates on its forecast.",
    "caution": "SBC treatment is not automatic based on turnover or the label SME, and it is not turnover tax.",
    "aliases": [
      "small business corporation",
      "SBC tax"
    ],
    "related": [
      "cit",
      "itr14",
      "turnover-tax",
      "pty-ltd",
      "smme"
    ],
    "sources": [
      {
        "label": "SARS — companies, trusts and SBC tax rates",
        "url": "https://www.sars.gov.za/tax-rates/income-tax/companies-trusts-and-small-business-corporations-sbc/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "turnover-tax",
    "term": "Turnover Tax",
    "fullName": "Turnover Tax / TOT (TT01 registration)",
    "category": "Tax & payroll",
    "definition": "An optional simplified SARS tax system for qualifying micro businesses, calculated using taxable turnover rather than the ordinary taxable-income calculation.",
    "when": "When an eligible micro business evaluates an alternative to the normal income tax system.",
    "how": "Check the latest SARS threshold, qualification rules and registration window; use the prescribed TT01 process if eligible and review any separate VAT obligations.",
    "example": "A small retail shop compares the normal tax regime with turnover tax before applying.",
    "caution": "Do not assume every small enterprise qualifies or that switching always saves tax; VAT registration must be considered separately.",
    "aliases": [
      "TOT",
      "TT01",
      "micro business tax",
      "turnover tax registration"
    ],
    "related": [
      "sbc",
      "cit",
      "sars",
      "vat"
    ],
    "sources": [
      {
        "label": "SARS — turnover tax",
        "url": "https://www.sars.gov.za/types-of-tax/turnover-tax/"
      },
      {
        "label": "SARS — turnover tax registration",
        "url": "https://www.sars.gov.za/types-of-tax/turnover-tax/how-to-register/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "bcea",
    "term": "BCEA",
    "fullName": "Basic Conditions of Employment Act",
    "category": "Employment & labour",
    "definition": "The law setting minimum employment conditions such as working hours, leave and notice where its provisions apply.",
    "when": "When hiring staff, preparing employment contracts, scheduling shifts or reviewing payroll and leave arrangements.",
    "how": "Use the current Act and any applicable sector or collective agreement; document employment particulars and review exceptions.",
    "example": "A small print shop sets written working hours and leave conditions for its staff.",
    "caution": "A signed employment contract cannot waive applicable minimum statutory protections.",
    "aliases": [
      "basic conditions of employment",
      "employment conditions"
    ],
    "related": [
      "nmw",
      "lra",
      "uif",
      "paye",
      "ccma",
      "eea"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — legislative mandates",
        "url": "https://www.labour.gov.za/DocumentCenter/Publications/Operations/Service%20Delivery%2020245_JULY.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "nmw",
    "term": "NMW",
    "fullName": "National Minimum Wage",
    "category": "Employment & labour",
    "definition": "South Africa's statutory minimum hourly pay floor for covered workers. Applicable rates and exceptions are reviewed over time.",
    "when": "When hiring workers, pricing a labour-based quotation or checking payroll against the wage requirement.",
    "how": "Check the official rate for the relevant effective date and any special rules. The Department announced R30.23 per ordinary hour effective 1 March 2026 for the general rate.",
    "example": "A retailer budgets wages at or above the applicable minimum for its cashiers and checks any later annual adjustment.",
    "caution": "Do not treat a dated rate as permanent or assume every programme, worker or collective agreement follows the identical rate.",
    "aliases": [
      "national minimum wage",
      "NMW 2026",
      "minimum wage 2026",
      "minimum hourly rate"
    ],
    "related": [
      "bcea",
      "lra",
      "paye",
      "uif"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — 2026 wage announcement",
        "url": "https://www.labour.gov.za/Media-Desk/Media-Statements/Pages/Minister-of-Employment-and-Labour%2C-Meth-increases-the-statutory-national-minimum-wage-to-R30%2C23-per-hour.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "lra",
    "term": "LRA",
    "fullName": "Labour Relations Act",
    "category": "Employment & labour",
    "definition": "The South African legal framework governing labour relations, collective bargaining, unfair dismissals and unfair labour practices.",
    "when": "When employing staff, engaging with unions, addressing disciplinary issues or dealing with workplace disputes.",
    "how": "Consult the applicable Act, codes, bargaining arrangements and competent labour advice; keep fair-process records.",
    "example": "An employer consults the applicable procedure before deciding on disciplinary action against an employee.",
    "caution": "An employer's contractual wording alone does not remove statutory labour rights or the need for fair procedure.",
    "aliases": [
      "labour relations act",
      "labour law"
    ],
    "related": [
      "bcea",
      "ccma",
      "nmw",
      "eea"
    ],
    "sources": [
      {
        "label": "CCMA — Labour Relations Act",
        "url": "https://www.ccma.org.za/wp-content/uploads/2022/01/LABOUR_RELATIONS_ACT_NO._66_OF_1995.pdf"
      },
      {
        "label": "Department of Employment and Labour — legislative mandates",
        "url": "https://www.labour.gov.za/DocumentCenter/Publications/Operations/Service%20Delivery%2020245_JULY.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "ccma",
    "term": "CCMA",
    "fullName": "Commission for Conciliation, Mediation and Arbitration",
    "category": "Employment & labour",
    "definition": "An independent labour dispute resolution institution handling matters within its jurisdiction using conciliation, arbitration and related processes.",
    "when": "When an employer or employee has a qualifying workplace dispute, such as alleged unfair dismissal, that belongs before the CCMA.",
    "how": "Check jurisdiction and the applicable referral form and deadline; refer through the appropriate CCMA or bargaining council channel.",
    "example": "An employee disputes a dismissal and checks whether the usual 30-day dismissal referral deadline applies.",
    "caution": "Do not assume every employment dispute uses the same deadline or belongs before the CCMA instead of a bargaining council.",
    "aliases": [
      "conciliation",
      "arbitration",
      "unfair dismissal"
    ],
    "related": [
      "lra",
      "bcea"
    ],
    "sources": [
      {
        "label": "CCMA — Labour Relations Act",
        "url": "https://www.ccma.org.za/wp-content/uploads/2022/01/LABOUR_RELATIONS_ACT_NO._66_OF_1995.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "ohsa",
    "term": "OHSA",
    "fullName": "Occupational Health and Safety Act",
    "category": "Employment & labour",
    "definition": "The legal framework for workplace health and safety, establishing obligations to manage hazards and protect workers and other affected people.",
    "when": "When managing workplace activities, contractor operations, equipment, installations or site access.",
    "how": "Identify applicable regulations and hazards, implement suitable controls and retain the relevant training and inspection records.",
    "example": "A signage installer plans working-at-height controls and site safety documentation before an installation.",
    "caution": "A COIDA registration, insurance policy or ISO certificate alone does not demonstrate compliance with workplace safety obligations.",
    "aliases": [
      "OHS Act",
      "occupational health and safety"
    ],
    "related": [
      "coida",
      "logs",
      "iso-45001",
      "coc-electrical",
      "prdp"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — legislative mandates",
        "url": "https://www.labour.gov.za/DocumentCenter/Publications/Operations/Service%20Delivery%2020245_JULY.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "seta",
    "term": "SETA",
    "fullName": "Sector Education and Training Authority",
    "category": "Employment & labour",
    "definition": "A sector-based body supporting skills development through sector planning, training, learnerships and applicable grant arrangements.",
    "when": "When an employer plans training, submits workplace skills information or explores qualifying skills-development support.",
    "how": "Identify the SETA for the employer's sector and follow its current grant, workplace skills plan and reporting processes.",
    "example": "A manufacturing business asks its relevant SETA about approved training and grant application requirements.",
    "caution": "Payment of SDL does not automatically qualify every training expense for reimbursement.",
    "aliases": [
      "SETAs",
      "skills development",
      "WSP",
      "workplace skills plan"
    ],
    "related": [
      "sdl",
      "eti",
      "paye",
      "eea"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — SETA guide",
        "url": "https://www.labour.gov.za/DocumentCenter/Pages/Basic-Guide-to-Sector-Education-and-Training-Authorities-%28SETAs%29.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "information-officer",
    "term": "Information Officer",
    "fullName": "POPIA and PAIA Information Officer",
    "category": "Registration & compliance",
    "definition": "The person responsible for specified data protection and access-to-information duties within a public or private body; the head is generally the designated officer by virtue of position.",
    "when": "When a business processes personal information and meets its duties under POPIA and PAIA.",
    "how": "Determine who is the Information Officer, arrange any lawful designation or delegation and register using the Information Regulator eServices portal.",
    "example": "An online retailer registers its officer and assigns responsibility for handling privacy requests and security incidents.",
    "caution": "Registering the officer is not a substitute for implementing appropriate data protection procedures.",
    "aliases": [
      "IO",
      "POPIA officer",
      "information officer registration"
    ],
    "related": [
      "popia",
      "paia",
      "cdd"
    ],
    "sources": [
      {
        "label": "Information Regulator — information officers",
        "url": "https://inforegulator.org.za/information-officers/"
      },
      {
        "label": "Information Regulator — eServices",
        "url": "https://eservices.inforegulator.org.za/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cpa",
    "term": "CPA",
    "fullName": "Consumer Protection Act",
    "category": "Contracts & legal",
    "definition": "South African consumer protection legislation covering applicable consumer transactions, fair marketing, product quality and agreement terms.",
    "when": "When selling goods or services to consumers, advertising prices or designing refund, cancellation and complaint procedures.",
    "how": "Review applicable CPA rules and National Consumer Commission guidance; use clear, fair customer-facing terms.",
    "example": "An online shop reviews its returns policy to distinguish a defective product from an ordinary change of mind.",
    "caution": "A blanket no-refunds notice cannot override applicable consumer rights. Not every business-to-business transaction falls within the CPA.",
    "aliases": [
      "consumer law",
      "consumer protection",
      "refund rights"
    ],
    "related": [
      "terms-and-conditions",
      "invoice",
      "quotation"
    ],
    "sources": [
      {
        "label": "National Consumer Commission — Consumer Protection Act",
        "url": "https://thencc.org.za/consumer-protection-act/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "nca",
    "term": "NCA",
    "fullName": "National Credit Act",
    "category": "Contracts & legal",
    "definition": "South Africa's framework regulating credit agreements that fall within the Act, including relevant disclosures, credit-provider obligations and consumer protections.",
    "when": "When offering or entering into an arrangement that may constitute regulated credit.",
    "how": "Check whether the particular transaction is covered and whether provider registration or other requirements apply; consult the NCR for guidance.",
    "example": "A retailer considering instalment sales checks what credit rules apply before launching its offer.",
    "caution": "Do not assume that every invoice payable later is a regulated credit agreement or that every business loan is exempt.",
    "aliases": [
      "national credit act",
      "credit law"
    ],
    "related": [
      "ncr",
      "suretyship",
      "credit-note"
    ],
    "sources": [
      {
        "label": "NCR — National Credit Act",
        "url": "https://ncr.org.za/documents/pages/download_act/NATIONAL_CREDIT_ACT.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "debicheck",
    "term": "DebiCheck",
    "fullName": "Authenticated debit order mandate",
    "category": "Funding & finance",
    "definition": "A payment mechanism in which a customer's qualifying debit order mandate is authenticated through the customer's bank.",
    "when": "When a provider sets up recurring collections using the DebiCheck payment stream.",
    "how": "Use the bank or payment service provider's supported process and confirm the mandate details with the customer.",
    "example": "A subscription business sends an authentication request for the agreed recurring amount and date.",
    "caution": "DebiCheck is not the only debit order type and a mandate does not guarantee available funds.",
    "aliases": [
      "authenticated debit order",
      "debit order mandate"
    ],
    "related": [
      "bank-confirmation",
      "pop",
      "cdd"
    ],
    "sources": [
      {
        "label": "PASA — debit orders",
        "url": "https://pasa.org.za/pasa-resources/pasa-debit-orders/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "suretyship",
    "term": "Suretyship",
    "fullName": "Personal or third-party guarantee of another person's debt",
    "category": "Contracts & legal",
    "definition": "A contractual commitment by a surety to answer for another party's obligation under the agreed terms. Directors may be asked to sign personally for company debt.",
    "when": "When a lender, landlord or supplier requests security in addition to the company's own commitment.",
    "how": "Read the scope, maximum amount, duration and release terms; seek independent advice before signing.",
    "example": "A director considering a business loan checks whether the bank can pursue her personally if the company defaults.",
    "caution": "Limited liability does not protect a director from a properly enforceable personal surety; do not treat it as routine paperwork.",
    "aliases": [
      "personal surety",
      "surety agreement",
      "personal guarantee"
    ],
    "related": [
      "pty-ltd",
      "collateral",
      "nca",
      "po-funding"
    ],
    "sources": [
      {
        "label": "NCR — National Credit Act",
        "url": "https://ncr.org.za/documents/pages/download_act/NATIONAL_CREDIT_ACT.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "dsbd",
    "term": "DSBD",
    "fullName": "Department of Small Business Development",
    "category": "Funding & finance",
    "definition": "The national department responsible for policy and programmes supporting South African small enterprises and co-operatives.",
    "when": "When researching public small-business policy, support initiatives or the government agency responsible for a programme.",
    "how": "Use current departmental and linked agency information; apply through the channel identified by the relevant programme.",
    "example": "An SME checks DSBD notices and follows the relevant SEDFA funding or development programme.",
    "caution": "DSBD is not itself the same entity as SEDFA; an announcement does not guarantee an individual applicant funding.",
    "aliases": [
      "small business development department"
    ],
    "related": [
      "sedfa",
      "nyda",
      "gep",
      "smme"
    ],
    "sources": [
      {
        "label": "Department of Small Business Development — SEDFA plan",
        "url": "https://www.dsbd.gov.za/sites/default/files/2025-04/SEDFA%20-%20Annual%20Performance%20Plan%20for%202025-26%20%28Revised%29_010425.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "nyda",
    "term": "NYDA",
    "fullName": "National Youth Development Agency",
    "category": "Funding & finance",
    "definition": "A public agency offering youth development services, including eligible entrepreneurship support and grant programmes.",
    "when": "When a young entrepreneur seeks business-development assistance or considers applying for a qualifying grant.",
    "how": "Check current official eligibility, application requirements and support options through NYDA.",
    "example": "A young township entrepreneur reviews the grant programme and prepares the requested business information.",
    "caution": "A grant is not automatic because of age; follow the eligibility and assessment process and avoid unofficial application agents.",
    "aliases": [
      "NYDA grant",
      "youth business funding"
    ],
    "related": [
      "sedfa",
      "dsbd",
      "gep"
    ],
    "sources": [
      {
        "label": "NYDA — grant programme",
        "url": "https://www.nyda.gov.za/Products-Services/NYDA-Grant-Programme.html"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "etender",
    "term": "eTender",
    "fullName": "eTender Publication Portal",
    "category": "Procurement & tenders",
    "definition": "National Treasury's public portal for finding published government tender opportunities and accessing available notices and bid documents.",
    "when": "When seeking public procurement opportunities or checking amendments and award information where published.",
    "how": "Search the official portal, download the actual tender pack and check the institution's instructions for submission, briefings and deadlines.",
    "example": "A supplier searches by province and downloads a request for quotation before verifying how to submit.",
    "caution": "Publication on the portal does not mean the portal is always the place to submit a bid; follow the specific notice.",
    "aliases": [
      "eTenders",
      "government tender portal",
      "e tender"
    ],
    "related": [
      "csd",
      "rfq",
      "rfb",
      "sbd",
      "public-procurement-act",
      "restricted-suppliers"
    ],
    "sources": [
      {
        "label": "National Treasury — eTender portal",
        "url": "https://www.etenders.gov.za/Home/About"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sbd",
    "term": "SBD",
    "fullName": "Standard Bidding Documents",
    "category": "Procurement & tenders",
    "definition": "Standard forms used by applicable public procurement institutions to request bidder information, prices, declarations, preference claims and contractual information.",
    "when": "When reviewing a public tender or RFQ pack that includes SBD forms.",
    "how": "Use the forms supplied by the institution and consult National Treasury's current standard forms and instructions.",
    "example": "A bidder checks SBD 1, SBD 4 and SBD 6.1 against the document checklist in its RFQ.",
    "caution": "Not every form applies to every bid. Older forms may appear in legacy packs; never replace the buyer's issued forms without checking.",
    "aliases": [
      "SBD forms",
      "standard bid documents",
      "tender forms"
    ],
    "related": [
      "sbd-1",
      "sbd-4",
      "sbd-6-1",
      "mbd",
      "spd",
      "etender",
      "public-procurement-act",
      "pfma"
    ],
    "sources": [
      {
        "label": "National Treasury — implementation guide for 2022 regulations",
        "url": "https://ocpo.treasury.gov.za/Legislation/guidelines/IMPLEMENTATION%20GUIDE%20PPR%202022%20-%20MARCH%202023%20VERSION%201.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "pppfa",
    "term": "PPPFA / PPR",
    "fullName": "Preferential Procurement Policy Framework Act and regulations",
    "category": "Procurement & tenders",
    "definition": "The PPPFA is a procurement preference framework and the Preferential Procurement Regulations, 2022 specify associated scoring rules under that framework.",
    "when": "When understanding the legal basis for a bid's preference points and supporting evidence requirements.",
    "how": "Read the legislation, applicable regulations, Treasury guidance and actual tender; verify whether subsequent legislation and commencement provisions apply.",
    "example": "A supplier checks the stated price and specific-goal points before completing its SBD 6.1.",
    "caution": "The 2017 and 2022 regulations differ; do not assume a new Act is operative merely because it has been enacted.",
    "aliases": [
      "PPPFA",
      "PPR 2022",
      "preferential procurement regulations",
      "preference procurement"
    ],
    "related": [
      "preference-points",
      "sbd-6-1",
      "sbd-6-2",
      "public-procurement-act",
      "mfma"
    ],
    "sources": [
      {
        "label": "South African Government — PPPFA",
        "url": "https://www.gov.za/documents/acts/preferential-procurement-policy-framework-act-5-2000-03-feb-2000"
      },
      {
        "label": "National Treasury — Preferential Procurement Regulations, 2022",
        "url": "https://www.treasury.gov.za/legislation/regulations/PREFERENTIAL%20PROCUREMENT%20REGULATIONS%2C%202022.pdf"
      },
      {
        "label": "National Treasury — implementation guide for 2022 regulations",
        "url": "https://ocpo.treasury.gov.za/Legislation/guidelines/IMPLEMENTATION%20GUIDE%20PPR%202022%20-%20MARCH%202023%20VERSION%201.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "eme",
    "term": "EME",
    "fullName": "Exempt Micro Enterprise",
    "category": "Registration & compliance",
    "definition": "A B-BBEE enterprise classification for businesses within the relevant code's micro-enterprise criteria. The generic codes use an annual total revenue threshold of R10 million or less, while sector codes can differ.",
    "when": "When a supplier needs proof of B-BBEE status for a buyer, tender or programme.",
    "how": "Identify the applicable code and use the evidence it permits, such as an appropriate sworn affidavit or eligible CIPC certificate.",
    "example": "A micro-enterprise checks its applicable sector code before submitting an affidavit to a client.",
    "caution": "Exempt from the ordinary scorecard process does not mean exempt from providing valid evidence when requested.",
    "aliases": [
      "exempt micro enterprise",
      "BEE EME"
    ],
    "related": [
      "b-bbee",
      "qse",
      "bbbee-affidavit",
      "smme"
    ],
    "sources": [
      {
        "label": "B-BBEE Commission — evidence of status",
        "url": "https://www.bbbeecommission.co.za/frequently-asked-questions/how-can-a-measured-entity-obtain-a-b-bbee-certificate/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "qse",
    "term": "QSE",
    "fullName": "Qualifying Small Enterprise",
    "category": "Registration & compliance",
    "definition": "A B-BBEE classification for businesses falling within the relevant small-enterprise revenue band under the applicable code.",
    "when": "When a business needs to establish its B-BBEE measurement and supporting-document route.",
    "how": "Check the relevant sector or generic code, annual revenue and ownership; only use an affidavit where permitted, otherwise obtain appropriate verification.",
    "example": "A growing supplier checks whether it now falls within QSE criteria and needs different evidence.",
    "caution": "Do not assume all QSEs may use a sworn affidavit or that thresholds are identical in every sector.",
    "aliases": [
      "qualifying small enterprise",
      "BEE QSE"
    ],
    "related": [
      "b-bbee",
      "eme",
      "bbbee-affidavit",
      "smme"
    ],
    "sources": [
      {
        "label": "B-BBEE Commission — evidence of status",
        "url": "https://www.bbbeecommission.co.za/frequently-asked-questions/how-can-a-measured-entity-obtain-a-b-bbee-certificate/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "bbbee-affidavit",
    "term": "B-BBEE Affidavit",
    "fullName": "Broad-Based Black Economic Empowerment sworn affidavit",
    "category": "Business documents",
    "definition": "A formal sworn statement of relevant enterprise and ownership information used as evidence of B-BBEE status where the applicable code permits it.",
    "when": "When an eligible enterprise needs to provide B-BBEE evidence for a tender or supplier onboarding.",
    "how": "Use the appropriate affidavit template for the applicable code, complete it accurately and have it sworn before a competent Commissioner of Oaths.",
    "example": "A qualifying small supplier checks the correct affidavit format before submitting the document with a bid.",
    "caution": "False ownership or turnover declarations and incorrect templates can invalidate evidence and have serious consequences.",
    "aliases": [
      "BEE affidavit",
      "sworn affidavit",
      "B-BBEE sworn affidavit"
    ],
    "related": [
      "b-bbee",
      "eme",
      "qse",
      "sbd-6-1",
      "commissioner-of-oaths"
    ],
    "sources": [
      {
        "label": "B-BBEE Commission — evidence of status",
        "url": "https://www.bbbeecommission.co.za/frequently-asked-questions/how-can-a-measured-entity-obtain-a-b-bbee-certificate/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "nhbrc",
    "term": "NHBRC",
    "fullName": "National Home Builders Registration Council",
    "category": "Licences & accreditation",
    "definition": "The body regulating home builder registration and home enrolment under the applicable housing consumer protection framework.",
    "when": "When a business undertakes home building that falls within the registration or enrolment regime.",
    "how": "Check the applicable registration and home enrolment processes with NHBRC before construction and retain the required evidence.",
    "example": "A residential builder verifies both its registration and enrolment requirements for a new housing project.",
    "caution": "CIDB registration does not replace NHBRC obligations, and registering a builder does not automatically enrol every home.",
    "aliases": [
      "home builder registration",
      "home enrolment"
    ],
    "related": [
      "cidb",
      "cipc",
      "logs"
    ],
    "sources": [
      {
        "label": "NHBRC — home builder registration",
        "url": "https://nhbrc.org.za/home-builders/home-builders-registration/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sabs",
    "term": "SABS",
    "fullName": "South African Bureau of Standards",
    "category": "Licences & accreditation",
    "definition": "South Africa's national standards body, which develops South African National Standards and provides certain testing and certification services.",
    "when": "When a business needs to identify a national standard or pursue certification required by a customer, contract or applicable rules.",
    "how": "Find the relevant SANS standard and applicable edition, and confirm which testing or certification evidence is actually required.",
    "example": "A furniture manufacturer identifies the relevant standard for a tender and checks whether the buyer requires test reports or a certification mark.",
    "caution": "SABS standards and marks are not automatically mandatory for all products; compulsory specifications are a separate regulatory matter.",
    "aliases": [
      "South African standards",
      "SABS mark"
    ],
    "related": [
      "sans",
      "nrcs",
      "sanas",
      "iso-9001",
      "compulsory-specification",
      "nrcs-loa"
    ],
    "sources": [
      {
        "label": "SABS — standards division",
        "url": "https://www.sabs.co.za/standards"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "nrcs",
    "term": "NRCS",
    "fullName": "National Regulator for Compulsory Specifications",
    "category": "Licences & accreditation",
    "definition": "The regulator overseeing applicable compulsory product specifications and legal metrology requirements in South Africa.",
    "when": "When importing, manufacturing or selling regulated products, or working with measuring instruments covered by its mandate.",
    "how": "Identify the applicable NRCS business unit, compulsory specification and approval or verification process before placing products on the market.",
    "example": "An electrical goods importer checks whether the model needs an NRCS Letter of Authority before importing it for sale.",
    "caution": "Not every item requires the same NRCS approval; an ordinary SABS or ISO certificate is not automatically the required authorisation.",
    "aliases": [
      "compulsory product regulation",
      "legal metrology"
    ],
    "related": [
      "sabs",
      "sanas",
      "nrcs-loa",
      "compulsory-specification",
      "sans",
      "itac"
    ],
    "sources": [
      {
        "label": "NRCS — compulsory specifications",
        "url": "https://www.nrcs.org.za/compulsory-specifications/about-compulsory-specifications/"
      },
      {
        "label": "NRCS — imports and exports",
        "url": "https://www.nrcs.org.za/imports-and-exports/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sanas",
    "term": "SANAS",
    "fullName": "South African National Accreditation System",
    "category": "Licences & accreditation",
    "definition": "The national accreditation body assessing organisations that carry out conformity assessment, such as laboratories, inspection and certification bodies, against applicable requirements.",
    "when": "When a buyer requires evidence from an accredited laboratory, verification body or certification body, or an organisation seeks accreditation for its own scope.",
    "how": "Check SANAS's accredited organisations and verify that the relevant activity is included in the body's accredited scope.",
    "example": "A fuel equipment business checks that a verification body's accreditation covers the measurement activity it needs.",
    "caution": "SANAS accreditation is not the same as SANAS directly certifying every business or issuing an ISO certificate to a supplier.",
    "aliases": [
      "accredited laboratory",
      "accreditation",
      "SANAS accredited"
    ],
    "related": [
      "sabs",
      "nrcs",
      "iso-9001",
      "iso-14001"
    ],
    "sources": [
      {
        "label": "SANAS — accreditation services",
        "url": "https://www.sanas.co.za/pages/index.aspx?page=AccreditationServices"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "psira",
    "term": "PSiRA",
    "fullName": "Private Security Industry Regulatory Authority",
    "category": "Licences & accreditation",
    "definition": "The regulator responsible for registration and oversight of security service providers in South Africa.",
    "when": "When operating or procuring regulated private security services.",
    "how": "Use official PSiRA registration and verification services to check the business and relevant personnel before appointing them.",
    "example": "A building manager verifies a guarding contractor's registration and appropriate personnel credentials.",
    "caution": "A CIPC certificate by itself does not authorise a regulated security service provider.",
    "aliases": [
      "PSIRA",
      "security company registration",
      "security provider"
    ],
    "related": [
      "cipc",
      "csd",
      "logs"
    ],
    "sources": [
      {
        "label": "PSiRA — registration and consumer awareness",
        "url": "https://www.psira.co.za/index.php/publicity/consumer-awareness"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "business-licence",
    "term": "Business Licence",
    "fullName": "Municipal business licence",
    "category": "Licences & accreditation",
    "definition": "A local licence required for certain prescribed trading activities, such as applicable food businesses. Requirements depend on the activity and municipality.",
    "when": "When opening or changing premises for a business subject to municipal business licence requirements.",
    "how": "Contact the municipality's licensing office and establish applicable documents, inspections, land-use approvals and fees before trading.",
    "example": "A takeaway in Ekurhuleni checks the municipal checklist for a business licence and environmental-health certificate.",
    "caution": "CIPC registration is not a municipal trading licence; a certificate of acceptability is also not a substitute for every other approval.",
    "aliases": [
      "business license",
      "municipal business licence",
      "trading licence"
    ],
    "related": [
      "cipc",
      "certificate-of-acceptability",
      "spaza-registration",
      "coc-electrical",
      "liquor-licence",
      "prdp"
    ],
    "sources": [
      {
        "label": "City of Ekurhuleni — business licence application and checklist",
        "url": "https://www.ekurhuleni.gov.za/wp-content/uploads/2025/02/BUSINESS-LICENCE-Application-form-and-checklist-002-1.pdf"
      },
      {
        "label": "Western Cape Government — food premises compliance",
        "url": "https://www.westerncape.gov.za/edat/files/wcg-blob-files?file=2024-12%2Fcity-of-cape-town-how-to-apply-for-a-certificate-of-acceptability-002.pdf&type=file"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "certificate-of-acceptability",
    "term": "COA",
    "fullName": "Certificate of Acceptability for Food Premises",
    "category": "Licences & accreditation",
    "definition": "A certificate confirming food premises meet applicable environmental health and hygiene requirements following the relevant assessment.",
    "when": "When operating food premises that fall within the applicable food hygiene regulations, such as a takeaway or food preparation business.",
    "how": "Contact the municipal environmental health service, arrange an inspection and follow corrective instructions if required.",
    "example": "A Benoni takeaway applies for a COA before operating from its new food premises.",
    "caution": "A COA is not a blanket business licence or land-use approval; verify separate local trading requirements.",
    "aliases": [
      "certificate of acceptability",
      "food premises certificate",
      "food hygiene certificate"
    ],
    "related": [
      "business-licence",
      "spaza-registration"
    ],
    "sources": [
      {
        "label": "City of Ekurhuleni — COA guidance",
        "url": "https://www.ekurhuleni.gov.za/press-releases/empd/city-warns-public-about-counterfeit-and-expired-food/"
      },
      {
        "label": "Western Cape Government — food premises compliance",
        "url": "https://www.westerncape.gov.za/edat/files/wcg-blob-files?file=2024-12%2Fcity-of-cape-town-how-to-apply-for-a-certificate-of-acceptability-002.pdf&type=file"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cor39",
    "term": "CoR39",
    "fullName": "Notice of Change of Directors",
    "category": "Business documents",
    "definition": "A CIPC prescribed notice used to record relevant changes to the directors of a company.",
    "when": "When a company appoints a new director or a director leaves and the company must update its registered records.",
    "how": "Use CIPC's relevant director-amendment service and submit the required supporting documents or confirmations.",
    "example": "A company updates its CIPC director details after a resignation and checks the amended enterprise record.",
    "caution": "An internal resolution alone is not a substitute for the required registration update.",
    "aliases": [
      "CoR 39",
      "director amendment",
      "change of directors"
    ],
    "related": [
      "cipc",
      "cor14-3",
      "moi",
      "beneficial-ownership"
    ],
    "sources": [
      {
        "label": "CIPC — CoR39 notice of change of directors",
        "url": "https://www.cipc.co.za/wp-content/uploads/2022/08/CoR39.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cor9-1",
    "term": "CoR9.1",
    "fullName": "Application for Name Reservation",
    "category": "Business documents",
    "definition": "A CIPC form or associated online process for requesting reservation of a proposed company name.",
    "when": "When a founder wants to reserve a name before incorporation or an existing company needs an approved new name.",
    "how": "Use the official CIPC name reservation services and verify approval before relying on the name for branding.",
    "example": "A new marketing studio reserves a proposed company name before printing business stationery.",
    "caution": "Name reservation does not itself create a company or give the same legal rights as a registered trade mark.",
    "aliases": [
      "CoR 9.1",
      "name reservation",
      "company name reservation"
    ],
    "related": [
      "cipc",
      "bizportal",
      "trade-mark",
      "cor14-3"
    ],
    "sources": [
      {
        "label": "CIPC — CoR9.1 application",
        "url": "https://www.cipc.co.za/wp-content/uploads/Forms/Companies/CoR9_1.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "trade-mark",
    "term": "Trade Mark",
    "fullName": "Trade mark registration",
    "category": "Contracts & legal",
    "definition": "A sign distinguishing goods or services of one business from another, with legal protection available through trade mark registration and other applicable rights.",
    "when": "When protecting a brand name, logo or other distinctive sign for specified goods or services.",
    "how": "Search existing trade marks and use CIPC's intellectual property registration channels; obtain advice on classes and conflicts.",
    "example": "A clothing brand checks available trade marks before filing to protect its brand in relevant classes.",
    "caution": "Registering a company or domain name does not automatically register a trade mark.",
    "aliases": [
      "trademark",
      "brand registration",
      "trade mark"
    ],
    "related": [
      "cipc",
      "cor9-1",
      "copyright",
      "patent"
    ],
    "sources": [
      {
        "label": "CIPC — intellectual property portal",
        "url": "https://iponline.cipc.co.za/Default.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "patent",
    "term": "Patent",
    "fullName": "Patent protection for an invention",
    "category": "Contracts & legal",
    "definition": "A form of intellectual property protection granted for an invention meeting the applicable patent requirements.",
    "when": "When a business develops a potentially protectable invention and wants to assess the appropriate protection strategy.",
    "how": "Use CIPC intellectual property resources and seek patent advice before public disclosure or filing.",
    "example": "A manufacturer develops a novel device and obtains specialist advice about filing before showing it publicly.",
    "caution": "A patent is not protection for a brand name or any idea regardless of novelty or other requirements.",
    "aliases": [
      "invention protection",
      "patent registration"
    ],
    "related": [
      "trade-mark",
      "copyright",
      "cipc"
    ],
    "sources": [
      {
        "label": "CIPC — intellectual property portal",
        "url": "https://iponline.cipc.co.za/Default.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "copyright",
    "term": "Copyright",
    "fullName": "Copyright in original works",
    "category": "Contracts & legal",
    "definition": "Protection that can arise in qualifying original works, including certain texts, designs, artwork and software, under applicable law.",
    "when": "When creating, licensing or commissioning content such as logos, photographs, publications and software.",
    "how": "Identify ownership, permissions and licence terms and record any assignment or agreed usage rights in writing.",
    "example": "A designer and client specify who may reproduce supplied artwork and whether rights are assigned.",
    "caution": "Do not assume paying for a design means every copyright transfers automatically; the type of work and applicable law can matter.",
    "aliases": [
      "copyright ownership",
      "intellectual property rights"
    ],
    "related": [
      "trade-mark",
      "patent",
      "nda"
    ],
    "sources": [
      {
        "label": "CIPC — copyright",
        "url": "https://www.cipc.co.za/?page_id=4586"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "smme",
    "term": "SMME",
    "fullName": "Small, Medium and Micro Enterprise",
    "category": "Funding & finance",
    "definition": "A collective term for enterprises of different sizes, used in business support, policy and funding. Eligibility definitions may depend on the programme and sector.",
    "when": "When applying for small business support, grants, supplier-development programmes or financing restricted by enterprise size.",
    "how": "Check the programme's actual size, ownership, turnover and other requirements using the official agency's guidance.",
    "example": "A small manufacturing business checks whether its size meets an enterprise development programme's eligibility rules.",
    "caution": "An SMME classification is not the same as SBC tax status, EME or QSE B-BBEE status.",
    "aliases": [
      "SME",
      "micro enterprise",
      "small business"
    ],
    "related": [
      "sedfa",
      "dsbd",
      "sbc",
      "eme",
      "qse",
      "co-operative"
    ],
    "sources": [
      {
        "label": "Department of Small Business Development — SEDFA plan",
        "url": "https://www.dsbd.gov.za/sites/default/files/2025-04/SEDFA%20-%20Annual%20Performance%20Plan%20for%202025-26%20%28Revised%29_010425.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "business-plan",
    "term": "Business Plan",
    "fullName": "Business plan for a company or project",
    "category": "Funding & finance",
    "definition": "A document describing a business's proposed operations, market, management, expected financial performance and funding needs.",
    "when": "When preparing to start or expand a business, requesting finance or assessing whether a project is viable.",
    "how": "Research the market, identify costs and revenue assumptions, prepare a cash-flow forecast and tailor the document to the lender's actual requirements.",
    "example": "A catering company planning to buy equipment prepares realistic costs and customer demand estimates for its funding application.",
    "caution": "A polished document does not replace reliable financial assumptions, evidence of demand or a viable repayment plan.",
    "aliases": [
      "funding business plan",
      "business proposal"
    ],
    "related": [
      "cash-flow",
      "working-capital",
      "afs",
      "sedfa",
      "gep",
      "emia",
      "land-bank",
      "sasria"
    ],
    "sources": [
      {
        "label": "Department of Small Business Development — SEDFA plan",
        "url": "https://www.dsbd.gov.za/sites/default/files/2025-04/SEDFA%20-%20Annual%20Performance%20Plan%20for%202025-26%20%28Revised%29_010425.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "gep",
    "term": "GEP",
    "fullName": "Gauteng Enterprise Propeller",
    "category": "Funding & finance",
    "definition": "A Gauteng provincial agency supporting small enterprises through applicable financial and non-financial interventions.",
    "when": "When a qualifying Gauteng enterprise seeks business development support or finance through a GEP programme.",
    "how": "Check the official GEP funding and business-support pages, eligibility and documents required for the particular programme.",
    "example": "An Ekurhuleni township business checks available programmes and assembles the supporting company and financial documents.",
    "caution": "GEP support is programme-specific and does not mean every Gauteng business qualifies for a grant or loan.",
    "aliases": [
      "Gauteng Enterprise Propeller funding",
      "GEP funding"
    ],
    "related": [
      "sedfa",
      "dsbd",
      "nyda",
      "business-plan"
    ],
    "sources": [
      {
        "label": "Gauteng Enterprise Propeller — financial support",
        "url": "https://www.gep.co.za/what-we-do/financial-support/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "emia",
    "term": "EMIA",
    "fullName": "Export Marketing and Investment Assistance",
    "category": "Funding & finance",
    "definition": "A dtic incentive scheme supporting eligible activities related to developing export markets and investment opportunities.",
    "when": "When a business plans a qualifying export marketing activity and needs to assess available support.",
    "how": "Review the official dtic programme requirements and application process before committing to expenditure.",
    "example": "A South African manufacturer checks whether a planned international trade exhibition meets the programme's conditions.",
    "caution": "Do not book an activity assuming all expenses will be reimbursed; approval and eligible expenditure rules matter.",
    "aliases": [
      "export marketing assistance",
      "dtic EMIA"
    ],
    "related": [
      "commercial-invoice",
      "hs-code",
      "business-plan"
    ],
    "sources": [
      {
        "label": "dtic — EMIA programme",
        "url": "https://www.thedtic.gov.za/financial-and-non-financial-support/incentives/export-marketing-and-investment-assistance/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "input-tax",
    "term": "Input Tax",
    "fullName": "VAT input tax",
    "category": "Tax & payroll",
    "definition": "VAT that an eligible registered vendor may deduct on qualifying acquisitions or imports used for its taxable enterprise, subject to the law.",
    "when": "When reconciling VAT from purchases for the VAT201 return.",
    "how": "Check deductibility, permitted apportionment and required evidence, such as a valid tax invoice or import documents; retain those records.",
    "example": "A VAT-registered shop checks its supplier's tax invoice before claiming qualifying VAT on stock.",
    "caution": "Not all VAT paid is deductible, especially for restricted expenses or exempt activities; non-vendors cannot simply claim it back.",
    "aliases": [
      "input VAT",
      "VAT paid"
    ],
    "related": [
      "vat",
      "invoice",
      "vat201",
      "output-tax",
      "import-vat",
      "zero-rated",
      "exempt-supply"
    ],
    "sources": [
      {
        "label": "SARS — VAT guide for vendors",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT404-VAT-404-Guide-for-Vendors.pdf"
      },
      {
        "label": "SARS — tax invoices",
        "url": "https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "output-tax",
    "term": "Output Tax",
    "fullName": "VAT output tax",
    "category": "Tax & payroll",
    "definition": "VAT a registered vendor is required to account for on its taxable supplies, subject to the applicable rate and accounting basis.",
    "when": "When issuing taxable sales invoices and calculating the VAT201 declaration.",
    "how": "Identify the VAT treatment of each supply, account for applicable output VAT and reconcile adjustments and eligible input tax.",
    "example": "A vendor records the VAT charged on taxable sales and reconciles the liability before submitting its return.",
    "caution": "Output tax is not the same as profit or turnover; do not treat VAT collected as unrestricted business income.",
    "aliases": [
      "output VAT",
      "VAT charged"
    ],
    "related": [
      "vat",
      "vat201",
      "input-tax",
      "credit-note",
      "zero-rated",
      "exempt-supply"
    ],
    "sources": [
      {
        "label": "SARS — VAT guide for vendors",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT404-VAT-404-Guide-for-Vendors.pdf"
      },
      {
        "label": "SARS — tax invoices",
        "url": "https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "zero-rated",
    "term": "Zero-rated Supply",
    "fullName": "Taxable supply at a zero VAT rate",
    "category": "Tax & payroll",
    "definition": "A taxable supply to which the VAT Act applies a zero rate when qualifying conditions are met.",
    "when": "When determining VAT on eligible goods or services, such as qualifying exports or listed food items.",
    "how": "Verify that the particular supply qualifies and retain evidence needed to support the zero rating.",
    "example": "A vendor making a qualifying export retains prescribed export evidence to support its zero-rated treatment.",
    "caution": "Zero-rated supplies are not the same as exempt supplies; zero-rating does not automatically apply to every export or food item.",
    "aliases": [
      "zero rated VAT",
      "0% VAT",
      "zero rating"
    ],
    "related": [
      "vat",
      "exempt-supply",
      "input-tax",
      "output-tax"
    ],
    "sources": [
      {
        "label": "SARS — VAT guide for vendors",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT404-VAT-404-Guide-for-Vendors.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "exempt-supply",
    "term": "Exempt Supply",
    "fullName": "VAT-exempt supply",
    "category": "Tax & payroll",
    "definition": "A supply exempted under the VAT Act. VAT is generally not charged on it and input tax attributable to it is generally not deductible.",
    "when": "When a business supplies an exempt service or makes a mixture of taxable and exempt supplies.",
    "how": "Identify statutory exemptions and apportion related input tax where required; record the treatment in the VAT accounts.",
    "example": "A property business distinguishes exempt residential letting from other potentially taxable activities.",
    "caution": "Exempt is not the same as zero-rated, and being below a VAT registration threshold does not mean the product itself is exempt.",
    "aliases": [
      "VAT exempt",
      "exempt sale"
    ],
    "related": [
      "vat",
      "zero-rated",
      "input-tax",
      "output-tax"
    ],
    "sources": [
      {
        "label": "SARS — VAT guide for vendors",
        "url": "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/Legal-Pub-Guide-VAT404-VAT-404-Guide-for-Vendors.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "roe",
    "term": "ROE",
    "fullName": "Return of Earnings",
    "category": "Employment & labour",
    "definition": "The annual earnings declaration used for Compensation Fund assessments, based on relevant employee earnings and the applicable reporting rules.",
    "when": "When a registered employer must report earnings for the assessment period and keep its compensation account current.",
    "how": "Follow the Compensation Fund's annual return submission process and retain payroll records and acknowledgement.",
    "example": "A contractor submits its qualifying earnings return and checks its assessment before requesting good-standing evidence.",
    "caution": "Submitting a ROE alone does not necessarily confirm a current Letter of Good Standing or payment of the assessment.",
    "aliases": [
      "return of earnings",
      "COIDA ROE",
      "Compensation Fund return"
    ],
    "related": [
      "coida",
      "logs",
      "paye",
      "emp501",
      "was2"
    ],
    "sources": [
      {
        "label": "Compensation Fund — employer obligations",
        "url": "https://www.labour.gov.za/DocumentCenter/Pages/Compensation-Fund--obligations-of-the-employer-.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "preference-points",
    "term": "80/20 & 90/10",
    "fullName": "Preferential procurement point systems",
    "category": "Procurement & tenders",
    "definition": "Price and specified-goal scoring systems under the 2022 Preferential Procurement Regulations. The 80/20 system assigns 80 points to price and 20 to goals; the 90/10 system assigns 90 and 10 respectively.",
    "when": "When evaluating the applicable preference scoring method specified in a public procurement opportunity.",
    "how": "For acquisitions under the 2022 regulations, check the prescribed value band (80/20 up to R50 million; 90/10 above it), tender wording and applicable legal framework before claiming points.",
    "example": "A supplier preparing a R100,000 quotation checks the buyer's listed specific goals and evidence rather than assuming its B-BBEE level decides every point.",
    "caution": "Points are not a guaranteed award and the tender's actual evaluation conditions and current legislation matter.",
    "aliases": [
      "80/20",
      "90/10",
      "preference point system",
      "specific goals",
      "80 20",
      "90 10"
    ],
    "related": [
      "sbd-6-1",
      "pppfa",
      "b-bbee",
      "rfq",
      "public-procurement-act"
    ],
    "sources": [
      {
        "label": "National Treasury — Preferential Procurement Regulations, 2022",
        "url": "https://www.treasury.gov.za/legislation/regulations/PREFERENTIAL%20PROCUREMENT%20REGULATIONS%2C%202022.pdf"
      },
      {
        "label": "National Treasury — implementation guide for 2022 regulations",
        "url": "https://ocpo.treasury.gov.za/Legislation/guidelines/IMPLEMENTATION%20GUIDE%20PPR%202022%20-%20MARCH%202023%20VERSION%201.pdf"
      }
    ],
    "reviewed": "2026-12-19",
    "guide": "/guides/south-africa-tender-preference-points"
  },
  {
    "slug": "public-procurement-act",
    "term": "PPA 2024",
    "fullName": "Public Procurement Act 28 of 2024",
    "category": "Procurement & tenders",
    "definition": "Legislation enacted to provide a new statutory public procurement framework, with provisions and transitional arrangements requiring attention to commencement.",
    "when": "When reviewing updates to South African procurement law or checking the framework applicable to a new tender.",
    "how": "Read the Act, current proclamations, applicable regulations and Treasury communications for the date and institutions affected; distinguish drafts from final regulations.",
    "example": "A supplier checks current Treasury instructions before changing the way it completes preference-point forms.",
    "caution": "Do not treat enactment, draft regulations or an announcement as proof that every provision has commenced.",
    "aliases": [
      "public procurement act",
      "PPA",
      "Act 28 of 2024"
    ],
    "related": [
      "pppfa",
      "preference-points",
      "sbd",
      "etender",
      "pfma"
    ],
    "sources": [
      {
        "label": "National Treasury — Public Procurement Act 28 of 2024",
        "url": "https://ocpo.treasury.gov.za/legislation/acts/Public%20Procurement%20Act%2028%20of%202024.pdf"
      },
      {
        "label": "National Treasury — April 2026 draft procurement regulations",
        "url": "https://www.treasury.gov.za/public%20comments/ProcReg/2026041901%20Media%20statement%20-%20Draft%20General%20Public%20Procurement%20Regulations%20for%20public%20comment.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "terms-and-conditions",
    "term": "Terms and Conditions",
    "fullName": "Standard contractual terms",
    "category": "Contracts & legal",
    "definition": "The terms setting the rights and obligations attached to a transaction, including delivery, payment, cancellation, warranties or other applicable conditions.",
    "when": "When issuing quotes, taking orders, selling online or entering an agreement that requires clear transaction rules.",
    "how": "Prepare clear terms appropriate to the service, disclose them before acceptance and check applicable consumer and other legislation.",
    "example": "An online store states delivery charges, return conditions and payment requirements before the customer places an order.",
    "caution": "Hidden or unfair terms may not be enforceable; contractual wording cannot automatically override applicable statutory rights.",
    "aliases": [
      "T&Cs",
      "T and C",
      "sales terms",
      "terms of sale"
    ],
    "related": [
      "cpa",
      "quotation",
      "po",
      "sla",
      "nda"
    ],
    "sources": [
      {
        "label": "National Consumer Commission — Consumer Protection Act",
        "url": "https://thencc.org.za/consumer-protection-act/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "customs-duty",
    "term": "Customs Duty",
    "fullName": "Import customs duty",
    "category": "Logistics & trade",
    "definition": "A duty on certain imported goods based on their tariff classification, origin, value and any applicable relief or tariff treatment.",
    "when": "When estimating landed cost or clearing imported products into South Africa.",
    "how": "Check the correct HS code and tariff, customs value, origin and any applicable preference or rebate with SARS or a competent clearing agent.",
    "example": "A reseller includes applicable duty when estimating the landed cost of imported components before setting a selling price.",
    "caution": "Customs duty is not the same as import VAT, and duty rates vary by product and circumstances.",
    "aliases": [
      "import duty",
      "tariff duty"
    ],
    "related": [
      "hs-code",
      "import-vat",
      "customs-code",
      "commercial-invoice",
      "customs-agent",
      "itac"
    ],
    "sources": [
      {
        "label": "SARS — duties and taxes for importers",
        "url": "https://www.sars.gov.za/customs-and-excise/duties-and-taxes/duties-and-taxes-for-importers/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "import-vat",
    "term": "Import VAT",
    "fullName": "Value-added tax on imported goods",
    "category": "Logistics & trade",
    "definition": "VAT assessed on imported goods under the applicable customs and VAT rules, using the prescribed value and adjustments.",
    "when": "When estimating import costs, clearing goods or accounting for eligible VAT on imports.",
    "how": "Check SARS's valuation and import VAT rules; retain the relevant import evidence if claiming eligible input tax as a registered vendor.",
    "example": "An importer includes both duty and import VAT in the expected landed cost and checks supporting documents before claiming input tax.",
    "caution": "Import VAT is separate from customs duty; do not calculate every import simply as VAT on the supplier's invoice.",
    "aliases": [
      "VAT on imports",
      "import value added tax"
    ],
    "related": [
      "customs-duty",
      "input-tax",
      "vat",
      "hs-code"
    ],
    "sources": [
      {
        "label": "SARS — duties and taxes for importers",
        "url": "https://www.sars.gov.za/customs-and-excise/duties-and-taxes/duties-and-taxes-for-importers/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "iso-9001",
    "term": "ISO 9001",
    "fullName": "Quality Management Systems",
    "category": "Licences & accreditation",
    "definition": "An international standard specifying requirements for an organisation's quality management system.",
    "when": "When a customer, tender or the organisation's own quality objectives require a structured quality management system or evidence of certification.",
    "how": "Identify the applicable standard edition and scope; where certification is needed, use a suitable certification body and check its accreditation.",
    "example": "A manufacturing supplier checks whether its certified scope covers the product or service offered in a bid.",
    "caution": "Certification of a quality management system is not a guarantee that every individual product complies with every mandatory specification.",
    "aliases": [
      "ISO9001",
      "quality management system",
      "QMS"
    ],
    "related": [
      "sabs",
      "sanas",
      "sans",
      "iso-14001",
      "iso-45001"
    ],
    "sources": [
      {
        "label": "ISO — standards explained",
        "url": "https://www.iso.org/home/insights-news/resources/standards-explained.html"
      },
      {
        "label": "SANAS — accreditation services",
        "url": "https://www.sanas.co.za/pages/index.aspx?page=AccreditationServices"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "iso-14001",
    "term": "ISO 14001",
    "fullName": "Environmental Management Systems",
    "category": "Licences & accreditation",
    "definition": "An international standard for an organisation's environmental management system, covering the systematic management of environmental responsibilities.",
    "when": "When a business manages environmental impacts or a procurement process requests environmental management certification.",
    "how": "Check the applicable edition and scope and implement the management system; seek appropriate accredited certification if required.",
    "example": "A packaging manufacturer documents its waste management and environmental objectives for an environmental management system.",
    "caution": "An ISO 14001 certificate is not a replacement for environmental permits or applicable environmental legislation.",
    "aliases": [
      "ISO14001",
      "environmental management system",
      "EMS"
    ],
    "related": [
      "iso-9001",
      "iso-45001",
      "sanas"
    ],
    "sources": [
      {
        "label": "ISO — standards explained",
        "url": "https://www.iso.org/home/insights-news/resources/standards-explained.html"
      },
      {
        "label": "SANAS — accreditation services",
        "url": "https://www.sanas.co.za/pages/index.aspx?page=AccreditationServices"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "iso-45001",
    "term": "ISO 45001",
    "fullName": "Occupational Health and Safety Management Systems",
    "category": "Licences & accreditation",
    "definition": "An international standard for managing occupational health and safety risks through a structured management system.",
    "when": "When a client, tender or internal health and safety strategy calls for an occupational health and safety management system or evidence of certification.",
    "how": "Identify the applicable requirements and implement controls and continual improvement; use a suitable accredited certification body where needed.",
    "example": "A contractor assesses worksite hazards and records its safety management system before seeking certification.",
    "caution": "Certification does not substitute for statutory health and safety duties, site-specific safety measures or compensation obligations.",
    "aliases": [
      "ISO45001",
      "OH&S management system"
    ],
    "related": [
      "ohsa",
      "iso-9001",
      "iso-14001",
      "coida"
    ],
    "sources": [
      {
        "label": "ISO — occupational health and safety management",
        "url": "https://www.iso.org/standard/45001"
      },
      {
        "label": "SANAS — accreditation services",
        "url": "https://www.sanas.co.za/pages/index.aspx?page=AccreditationServices"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sans",
    "term": "SANS",
    "fullName": "South African National Standards",
    "category": "Licences & accreditation",
    "definition": "National standards specifying relevant technical, performance, safety or management requirements for particular products, services or systems.",
    "when": "When a specification, contract, regulation or customer refers to a particular South African standard.",
    "how": "Identify the exact SANS number and edition and obtain the standard through the official standards channel.",
    "example": "A supplier checks the exact SANS cited in a specification before choosing the materials to quote.",
    "caution": "Not every SANS is compulsory by itself; check whether legislation, a compulsory specification or a contract makes it applicable.",
    "aliases": [
      "national standards",
      "SANS standard"
    ],
    "related": [
      "sabs",
      "nrcs",
      "compulsory-specification",
      "iso-9001",
      "coc-electrical"
    ],
    "sources": [
      {
        "label": "SABS — standards division",
        "url": "https://www.sabs.co.za/standards"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "compulsory-specification",
    "term": "VC",
    "fullName": "Compulsory Specification",
    "category": "Licences & accreditation",
    "definition": "A legally enforceable technical specification for designated regulated products or activities under the applicable South African framework.",
    "when": "When manufacturing, importing or selling goods within the scope of a compulsory specification.",
    "how": "Identify the relevant VC number and scope and comply with the regulator's approval, conformity evidence or market requirements.",
    "example": "An importer checks whether the exact electrical product model is covered by an applicable VC before arranging stock.",
    "caution": "A voluntary standard or a different product model's test report does not automatically demonstrate compliance with a VC.",
    "aliases": [
      "VC specification",
      "compulsory standard"
    ],
    "related": [
      "nrcs",
      "sans",
      "nrcs-loa",
      "sabs"
    ],
    "sources": [
      {
        "label": "NRCS — compulsory specifications",
        "url": "https://www.nrcs.org.za/compulsory-specifications/about-compulsory-specifications/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "nrcs-loa",
    "term": "NRCS LOA",
    "fullName": "NRCS Letter of Authority",
    "category": "Licences & accreditation",
    "definition": "An authorisation used under applicable NRCS regulatory schemes for specified products that require approval.",
    "when": "When a manufacturer or importer needs an LOA for a product covered by the relevant compulsory specification.",
    "how": "Identify the correct NRCS business unit and approval scheme, submit acceptable evidence and verify the authorised product details.",
    "example": "An importer checks approval for a particular electrical product model before placing it on the South African market.",
    "caution": "An NRCS LOA is not a tender Letter of Award, and an approval for a similar model may not cover the product being sold.",
    "aliases": [
      "letter of authority",
      "NRCS approval",
      "LOA NRCS",
      "LOA"
    ],
    "related": [
      "nrcs",
      "compulsory-specification",
      "sabs",
      "letter-of-award"
    ],
    "sources": [
      {
        "label": "NRCS — imports and exports",
        "url": "https://www.nrcs.org.za/imports-and-exports/"
      },
      {
        "label": "NRCS — compulsory specifications",
        "url": "https://www.nrcs.org.za/compulsory-specifications/about-compulsory-specifications/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "coc-electrical",
    "term": "CoC",
    "fullName": "Electrical Certificate of Compliance",
    "category": "Licences & accreditation",
    "definition": "A certificate relating to an electrical installation's compliance with applicable electrical installation requirements, issued through the legally prescribed process.",
    "when": "When circumstances such as an installation, alteration or property transaction require compliant electrical installation evidence.",
    "how": "Use an appropriately registered electrical contractor and verify the certificate and installation details under the applicable requirements.",
    "example": "A small business arranges electrical work in its new premises and obtains the applicable CoC.",
    "caution": "A generic product certificate is not an electrical installation CoC; do not accept an unverified certificate from an unauthorised person.",
    "aliases": [
      "electrical CoC",
      "certificate of compliance",
      "electrical compliance certificate"
    ],
    "related": [
      "ohsa",
      "business-licence",
      "sans"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — electrical certificates of compliance",
        "url": "https://www.gov.za/news/media-statements/employment-and-labour-electrical-installation-laws-and-certificate-compliance"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "spaza-registration",
    "term": "Spaza Shop Registration",
    "fullName": "Registration and approvals for spaza shops",
    "category": "Licences & accreditation",
    "definition": "The process of confirming and obtaining applicable municipal and regulatory permissions for a small neighbourhood retail outlet.",
    "when": "When opening, operating or regularising a spaza shop under applicable local trading and health requirements.",
    "how": "Check current municipality requirements for licensing, premises and food-handling approvals, including any relevant registration programme.",
    "example": "A Daveyton shop owner checks the Ekurhuleni application checklist and arranges the required environmental health inspection.",
    "caution": "A company registration or past registration campaign does not mean the premises meet all current municipal, health and land-use requirements.",
    "aliases": [
      "spaza shop licence",
      "spaza registration",
      "tuck shop"
    ],
    "related": [
      "business-licence",
      "certificate-of-acceptability",
      "cipc"
    ],
    "sources": [
      {
        "label": "City of Ekurhuleni — business licence application and checklist",
        "url": "https://www.ekurhuleni.gov.za/wp-content/uploads/2025/02/BUSINESS-LICENCE-Application-form-and-checklist-002-1.pdf"
      },
      {
        "label": "City of Ekurhuleni — COA guidance",
        "url": "https://www.ekurhuleni.gov.za/press-releases/empd/city-warns-public-about-counterfeit-and-expired-food/"
      }
    ],
    "reviewed": "2026-12-19",
    "guide": "/spaza-support"
  },
  {
    "slug": "partnership",
    "term": "Partnership",
    "fullName": "Unincorporated business partnership",
    "category": "Registration & compliance",
    "definition": "An arrangement in which two or more persons carry on a trade, business or profession together, generally without incorporating a separate company.",
    "when": "When co-owners want to operate jointly and need to define contributions, decisions, profit shares and responsibilities.",
    "how": "Record the agreement and check the partners' tax, liability and registration obligations for the intended structure.",
    "example": "Two electricians agree on how to share profits, manage expenses and handle client contracts.",
    "caution": "Do not assume that a partnership provides the same liability protection as a private company.",
    "aliases": [
      "business partnership",
      "partners"
    ],
    "related": [
      "sole-proprietor",
      "pty-ltd",
      "joint-venture"
    ],
    "sources": [
      {
        "label": "SARS — partnerships",
        "url": "https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/starting-a-business-and-tax/partnerships/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "co-operative",
    "term": "Co-op",
    "fullName": "Co-operative",
    "category": "Registration & compliance",
    "definition": "A registered member-owned entity established to advance the shared economic or social interests of its members.",
    "when": "When a group of people plans to operate a collective venture, such as shared agricultural production or local services.",
    "how": "Hold a formation meeting, agree the purpose and governance rules, and follow CIPC co-operative registration requirements.",
    "example": "A group of growers establish a co-operative to market produce together and clarify member participation.",
    "caution": "Co-operative registration does not remove tax, administration or sector-specific compliance responsibilities.",
    "aliases": [
      "co operative",
      "cooperative",
      "co-op registration"
    ],
    "related": [
      "cipc",
      "sedfa",
      "smme"
    ],
    "sources": [
      {
        "label": "CIPC — co-operative registration",
        "url": "https://www.cipc.co.za/?page_id=2197"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "ufiling",
    "term": "uFiling",
    "fullName": "UIF online filing service",
    "category": "Tax & payroll",
    "definition": "An online service for UIF declarations and applicable contributions or benefit-related services.",
    "when": "When registered employers need to maintain UIF declarations and eligible users need the relevant online services.",
    "how": "Access the official uFiling site and use the correct employer reference; employers paying through SARS must follow the applicable SARS payment arrangements.",
    "example": "A small employer submits the monthly employment details online and reconciles its contribution records.",
    "caution": "Submitting a declaration is not necessarily the same as paying a contribution; do not make duplicate payments through different channels.",
    "aliases": [
      "UIF online",
      "UIF declaration"
    ],
    "related": [
      "uif",
      "ui19",
      "emp201",
      "ui8"
    ],
    "sources": [
      {
        "label": "UIF — how to declare and pay",
        "url": "https://ufiling.labour.gov.za/uif/how-to-declare-and-pay"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "nda",
    "term": "NDA",
    "fullName": "Non-Disclosure Agreement",
    "category": "Contracts & legal",
    "definition": "A contract setting obligations to protect specified confidential information and restricting permitted uses or disclosures.",
    "when": "When discussing sensitive technology, pricing, business plans or customer information with a potential partner, supplier or employee.",
    "how": "Agree the scope, permitted purpose, exclusions and duration; use an appropriate contract and obtain legal review for sensitive deals.",
    "example": "A technology consultant signs a confidentiality agreement before receiving a client's internal business documents.",
    "caution": "An NDA is not automatically an intellectual property assignment or a substitute for applicable data protection obligations.",
    "aliases": [
      "non disclosure",
      "confidentiality agreement"
    ],
    "related": [
      "copyright",
      "popia",
      "sla",
      "terms-and-conditions"
    ],
    "sources": [
      {
        "label": "eTender portal — example of SABS supplier NDA",
        "url": "https://www.etenders.gov.za/home/Download/?blobName=32072b51-482c-489f-a99c-383861aaf93c.pdf&downloadedFileName=RFQ+20694+Document.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "liquor-licence",
    "term": "Liquor Licence",
    "fullName": "Retail liquor licence or applicable national registration",
    "category": "Licences & accreditation",
    "definition": "An authorisation required for regulated liquor activities. Retail liquor licensing is generally provincial, while specified manufacturing and distribution activities fall within national registration rules.",
    "when": "When starting or changing a regulated liquor business or its premises, activity or ownership.",
    "how": "Identify the appropriate provincial liquor authority or National Liquor Authority and follow its specific application and approval process.",
    "example": "A Gauteng bottle-store operator checks the provincial board's licence requirements before trading.",
    "caution": "A municipal business licence or CIPC registration alone does not authorise liquor sales.",
    "aliases": [
      "liquor license",
      "liquor board",
      "liquor permit"
    ],
    "related": [
      "business-licence",
      "cor14-3"
    ],
    "sources": [
      {
        "label": "dtic — liquor application procedures",
        "url": "https://www.thedtic.gov.za/legislation/legislation-and-business-regulation/national-liquor-authority/application-procedures-and-forms/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "shareholders-agreement",
    "term": "Shareholders' Agreement",
    "fullName": "Agreement between shareholders",
    "category": "Contracts & legal",
    "definition": "An agreement between shareholders concerning their rights, responsibilities and ownership arrangements in a company, subject to the Companies Act and MOI.",
    "when": "When co-owners want to agree how shares are transferred, disputes are handled, decisions are made or a shareholder exits.",
    "how": "Draft terms consistent with the Companies Act and registered MOI and obtain legal advice on significant ownership arrangements.",
    "example": "Two founders agree how one can sell shares if she leaves the company.",
    "caution": "A shareholders' agreement cannot override the Companies Act or an inconsistent provision of the MOI.",
    "aliases": [
      "shareholder agreement",
      "shareholders agreement"
    ],
    "related": [
      "moi",
      "pty-ltd",
      "beneficial-ownership"
    ],
    "sources": [
      {
        "label": "CIPC — company governance and MOI",
        "url": "https://www.cipc.co.za/?page_id=11883"
      },
      {
        "label": "CIPC — Companies Act checklist",
        "url": "https://eservices.cipc.co.za/Checklist.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "business-rescue",
    "term": "Business Rescue",
    "fullName": "Business rescue under the Companies Act",
    "category": "Registration & compliance",
    "definition": "A formal process aimed at rehabilitating a financially distressed company if there is a reasonable prospect of rescue, with oversight by a qualified business rescue practitioner.",
    "when": "When a company faces financial distress and the relevant legal criteria and processes may be met.",
    "how": "Seek specialist advice promptly; consult the Companies Act and CIPC's relevant business rescue guidance and filing process.",
    "example": "A manufacturer struggling to pay debts obtains advice about whether business rescue is feasible before making further commitments.",
    "caution": "Business rescue is not an informal extension of payment terms or the same as liquidation.",
    "aliases": [
      "business rescue practitioner",
      "BRP"
    ],
    "related": [
      "pty-ltd",
      "cash-flow",
      "working-capital",
      "credit-note"
    ],
    "sources": [
      {
        "label": "CIPC — business rescue guidance",
        "url": "https://www.cipc.co.za/?page_id=10465"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "pis",
    "term": "PIS",
    "fullName": "Public Interest Score",
    "category": "Accounting & bookkeeping",
    "definition": "A company reporting score calculated using prescribed measures that can include employees, turnover, third-party liabilities and persons with beneficial interests in issued securities.",
    "when": "When determining applicable financial reporting, audit or independent-review obligations for a company.",
    "how": "Calculate the score under the current Companies Regulations and check other relevant conditions, including the company's MOI.",
    "example": "A growing SME asks its accountant to calculate its financial-year PIS before choosing a reporting engagement.",
    "caution": "The PIS alone does not necessarily settle every audit requirement; company type, other regulations and governance documents also matter.",
    "aliases": [
      "public interest score",
      "company audit threshold"
    ],
    "related": [
      "afs",
      "moi",
      "annual-returns"
    ],
    "sources": [
      {
        "label": "CIPC — regulations and financial reporting",
        "url": "https://www.cipc.co.za/?page_id=2721"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "commissioner-of-oaths",
    "term": "Commissioner of Oaths",
    "fullName": "Commissioner of Oaths",
    "category": "Contracts & legal",
    "definition": "A person authorised to administer oaths or affirmations and certify copies of original documents under applicable rules.",
    "when": "When a tender or institution requires a properly sworn affidavit or certified copy.",
    "how": "Confirm the person is authorised, present the original or relevant documents and follow the commissioning requirements.",
    "example": "An eligible supplier brings its B-BBEE affidavit and identity document to a Commissioner of Oaths for proper commissioning.",
    "caution": "A stamped photocopy is not necessarily a duly sworn affidavit; follow the actual document requirements and date restrictions.",
    "aliases": [
      "certified copy",
      "affidavit commissioner",
      "commissioning"
    ],
    "related": [
      "bbbee-affidavit",
      "sbd-4",
      "cor14-3"
    ],
    "sources": [
      {
        "label": "Department of Justice — Commissioners of Oaths",
        "url": "https://justice.gov.za/forms/form_oaths.html"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "eft",
    "term": "EFT",
    "fullName": "Electronic Funds Transfer",
    "category": "Funding & finance",
    "definition": "An electronic transfer of money between bank accounts, with processing times and payment capabilities depending on the payment stream and participating institutions.",
    "when": "When paying suppliers, receiving client payments or collecting funds through a supported bank payment method.",
    "how": "Use a verified account and payment reference; reconcile the transaction with the bank account and confirm settlement where necessary.",
    "example": "A supplier receives a customer's EFT and matches the cleared receipt to the outstanding invoice.",
    "caution": "A payment notification or emailed proof of payment is not proof that money has actually cleared; verify independently.",
    "aliases": [
      "electronic funds transfer",
      "bank transfer"
    ],
    "related": [
      "pop",
      "bank-confirmation",
      "bank-reconciliation",
      "payshap"
    ],
    "sources": [
      {
        "label": "SARB — payment system modernisation FAQ",
        "url": "https://www.resbank.co.za/content/dam/sarb/publications/media-releases/2022/iso-20022/ISO%2020022%20FAQ.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "payshap",
    "term": "PayShap",
    "fullName": "Rapid payments service",
    "category": "Funding & finance",
    "definition": "A South African instant payment service supported by participating institutions, enabling rapid transfers and supported proxy identifiers.",
    "when": "When paying or receiving money using an available bank or payment provider's PayShap service.",
    "how": "Check supported recipient identifiers, limits and fees with your provider, confirm the recipient and reconcile the payment.",
    "example": "A customer pays a small retailer using the bank's supported PayShap function and the retailer checks receipt.",
    "caution": "Fast payments can be difficult to reverse; do not assume all providers have the same functionality or limits.",
    "aliases": [
      "pay shap",
      "ShapID",
      "instant payment"
    ],
    "related": [
      "eft",
      "pop",
      "bank-reconciliation"
    ],
    "sources": [
      {
        "label": "SARB — payment system modernisation FAQ",
        "url": "https://www.resbank.co.za/content/dam/sarb/publications/media-releases/2022/iso-20022/ISO%2020022%20FAQ.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "pfma",
    "term": "PFMA",
    "fullName": "Public Finance Management Act",
    "category": "Procurement & tenders",
    "definition": "The framework governing financial management and accountability in national and provincial government and applicable public entities.",
    "when": "When understanding the authority and financial management rules behind public procurement from institutions within its scope.",
    "how": "Consult the Act, relevant Treasury instructions and the procurement institution's issued tender pack.",
    "example": "A supplier reviews a public entity's tender requirements and checks which Treasury instruction applies to that institution.",
    "caution": "The PFMA is not the municipal finance framework and does not replace the tender's specific requirements.",
    "aliases": [
      "public finance management act",
      "PFMA SCM"
    ],
    "related": [
      "mfma",
      "scm",
      "sbd",
      "public-procurement-act"
    ],
    "sources": [
      {
        "label": "South African Government — Public Finance Management Act",
        "url": "https://www.gov.za/tn/documents/public-finance-management-act"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "mfma",
    "term": "MFMA",
    "fullName": "Municipal Finance Management Act",
    "category": "Procurement & tenders",
    "definition": "The law governing municipal financial management, accountability and related supply chain management within its scope.",
    "when": "When bidding for municipal work or reviewing a municipality's financial and procurement requirements.",
    "how": "Use the applicable municipal SCM policy, MFMA framework and tender pack to establish the relevant process.",
    "example": "A supplier preparing a municipal quotation checks the municipality's MBD forms and evidence requirements.",
    "caution": "Do not assume forms and instructions for PFMA institutions are identical to those required by a municipality.",
    "aliases": [
      "municipal finance management act",
      "municipal SCM"
    ],
    "related": [
      "pfma",
      "mbd",
      "scm",
      "pppfa"
    ],
    "sources": [
      {
        "label": "South African Government — Municipal Finance Management Act",
        "url": "https://www.gov.za/documents/local-government-municipal-finance-management-act-0"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "restricted-suppliers",
    "term": "Restricted Suppliers",
    "fullName": "Database of Restricted Suppliers",
    "category": "Procurement & tenders",
    "definition": "A government list of suppliers or persons restricted from specified public-sector business, distinct from the Register for Tender Defaulters.",
    "when": "When conducting bid due diligence, completing applicable declarations or checking restrictions before award.",
    "how": "Consult National Treasury's official restriction information and applicable process; obtain clarification for any potentially matching party.",
    "example": "A procurement officer verifies a recommended supplier and relevant persons before proceeding with an award.",
    "caution": "A CSD profile does not prove there is no restriction; never conceal relevant restrictions or misstate an applicable declaration.",
    "aliases": [
      "restricted supplier list",
      "tender defaulters"
    ],
    "related": [
      "sbd-4",
      "sbd-8",
      "csd",
      "etender"
    ],
    "sources": [
      {
        "label": "National Treasury — restricted suppliers and tender defaulters",
        "url": "https://www.treasury.gov.za/divisions/ocpo/sc/Circulars/List%20of%20Restrictions.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "joint-venture",
    "term": "JV",
    "fullName": "Joint Venture Agreement",
    "category": "Contracts & legal",
    "definition": "An arrangement allowing two or more businesses to collaborate on a defined business activity or procurement opportunity, with rights and obligations agreed between them.",
    "when": "When suppliers intend to combine resources or capabilities for a contract and the tender permits the arrangement.",
    "how": "Document each participant's role, responsibilities, authority and allocation of risk; confirm the buyer's specific eligibility and evidence requirements.",
    "example": "Two contractors agree a joint venture for a construction bid and check the required CIDB grading rules.",
    "caution": "A JV does not automatically combine registrations or qualifications in whatever way the parties choose; the tender rules matter.",
    "aliases": [
      "joint venture",
      "JV agreement",
      "consortium"
    ],
    "related": [
      "partnership",
      "cidb",
      "rfq",
      "sla"
    ],
    "sources": [
      {
        "label": "CIDB — contractor management guidelines 2026",
        "url": "https://www.cidb.org.za/wp-content/uploads/2026/04/cidb-contractor-management-guidelines-2026.pdf"
      },
      {
        "label": "SARS — partnerships",
        "url": "https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/starting-a-business-and-tax/partnerships/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "customs-agent",
    "term": "Customs Clearing Agent",
    "fullName": "Customs Clearing Agent",
    "category": "Logistics & trade",
    "definition": "A service provider licensed where required to act on behalf of importers or exporters in preparing and submitting customs declarations.",
    "when": "When a business needs assistance with customs clearance, import or export documentation and applicable duty requirements.",
    "how": "Verify the provider's relevant licensing and agree the service scope, documents and fees; review declarations for accuracy.",
    "example": "An SME uses a licensed clearing agent to help clear imported equipment and review the duty calculation.",
    "caution": "An agent does not remove the importer's responsibility to supply accurate information and comply with applicable rules.",
    "aliases": [
      "clearing agent",
      "customs broker"
    ],
    "related": [
      "customs-code",
      "commercial-invoice",
      "hs-code",
      "customs-duty",
      "itac"
    ],
    "sources": [
      {
        "label": "SARS — clearing agents",
        "url": "https://www.sars.gov.za/customs-and-excise/registration-licensing-and-accreditation/clearing-agents/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "eea",
    "term": "EEA",
    "fullName": "Employment Equity Act",
    "category": "Employment & labour",
    "definition": "South Africa's legislation addressing workplace discrimination and applicable employment equity duties, including planning and reporting for designated employers.",
    "when": "When managing recruitment, employment practices or determining whether a business has designated-employer duties.",
    "how": "Check the current amended Act and regulations; determine which obligations apply to the employer's size and circumstances.",
    "example": "A growing employer checks its designated-employer obligations before preparing its employment equity plan.",
    "caution": "Not every business is subject to identical reporting requirements; fair employment and anti-discrimination duties are separate issues.",
    "aliases": [
      "employment equity",
      "EE plan"
    ],
    "related": [
      "bcea",
      "lra",
      "seta"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — Employment Equity Regulations 2025",
        "url": "https://ee.labour.gov.za/DMISO/Employment%20Equity%20Regulations.pdf"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "itac",
    "term": "ITAC",
    "fullName": "International Trade Administration Commission",
    "category": "Logistics & trade",
    "definition": "The South African trade administration body dealing with functions such as trade remedies, tariff investigations and import or export control measures.",
    "when": "When a product may be controlled for import or export, or a business needs to understand an applicable trade measure.",
    "how": "Check the current list and official permit process for the particular goods; consult SARS for customs clearance and tax requirements.",
    "example": "An importer checks whether second-hand equipment requires an ITAC permit before arranging a shipment.",
    "caution": "Not all goods require an ITAC permit; a permit does not automatically replace customs processing or other regulator requirements.",
    "aliases": [
      "import permit",
      "export permit",
      "trade administration"
    ],
    "related": [
      "hs-code",
      "customs-duty",
      "nrcs",
      "customs-agent"
    ],
    "sources": [
      {
        "label": "ITAC — import and export controls",
        "url": "https://itac.org.za/export-control/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "land-bank",
    "term": "Land Bank",
    "fullName": "Land and Agricultural Development Bank of South Africa",
    "category": "Funding & finance",
    "definition": "A specialist development finance institution supporting eligible farming and agricultural enterprises through applicable financial products.",
    "when": "When an agricultural enterprise needs to assess financing for operations, equipment or expansion.",
    "how": "Use the official Land Bank financing pages and check the specific product, borrower requirements and supporting financial information.",
    "example": "A farmer prepares a production and cash-flow plan before enquiring about equipment finance.",
    "caution": "An enquiry is not a loan approval; eligibility, affordability and security or other conditions depend on the product.",
    "aliases": [
      "agricultural finance",
      "farm funding",
      "Land Bank loan"
    ],
    "related": [
      "business-plan",
      "cash-flow",
      "collateral",
      "sedfa"
    ],
    "sources": [
      {
        "label": "Land Bank — farming and agricultural enterprise finance",
        "url": "https://www.landbank.co.za/Products-and-Services/Pages/Financing-For-Farmers.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "dividends-tax",
    "term": "Dividends Tax",
    "fullName": "Tax on dividends",
    "category": "Tax & payroll",
    "definition": "A tax generally imposed on eligible dividends and commonly withheld by the company or regulated intermediary paying them, subject to applicable exemptions and arrangements.",
    "when": "When a company declares or pays a dividend and needs to account for the relevant withholding obligations.",
    "how": "Check the recipient's status, relevant rate or exemption, required declarations and SARS reporting and payment process.",
    "example": "A company distinguishes a formal dividend distribution from ordinary salary payments to its owner.",
    "caution": "Do not assume a withdrawal from a company is automatically a compliant dividend or that every recipient is taxed identically.",
    "aliases": [
      "dividend withholding tax",
      "dividend tax"
    ],
    "related": [
      "cit",
      "pty-ltd",
      "itr14"
    ],
    "sources": [
      {
        "label": "SARS — interest and dividends",
        "url": "https://www.sars.gov.za/tax-rates/income-tax/interest-and-dividends/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "cgt",
    "term": "CGT",
    "fullName": "Capital Gains Tax",
    "category": "Tax & payroll",
    "definition": "Tax treatment of qualifying capital gains, typically through inclusion of the relevant taxable capital gain in income tax rather than a separate standalone return.",
    "when": "When disposing of assets such as business property, investments or shares that fall under the capital gains framework.",
    "how": "Determine the nature of disposal, allowable base cost, exclusions and applicable year-specific rules; use appropriate supporting records.",
    "example": "A business selling a property checks the acquisition cost and eligible adjustments before calculating the tax treatment.",
    "caution": "Not all profits on asset sales are capital gains; amounts of a revenue nature can be treated differently.",
    "aliases": [
      "capital gains tax",
      "capital gain"
    ],
    "related": [
      "cit",
      "itr12",
      "itr14"
    ],
    "sources": [
      {
        "label": "SARS — capital gains tax",
        "url": "https://www.sars.gov.za/tax-rates/income-tax/capital-gains-tax-cgt/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "tax-practitioner",
    "term": "Tax Practitioner",
    "fullName": "Registered tax practitioner",
    "category": "Tax & payroll",
    "definition": "A person providing tax services who must meet the applicable practitioner registration requirements when required by law.",
    "when": "When appointing a professional to prepare or advise on returns, compliance or a tax dispute.",
    "how": "Check the practitioner's SARS registration and recognised controlling body membership where required; provide access via proper authorisation.",
    "example": "An SME verifies its tax practitioner's credentials before granting authority to handle the company's tax affairs.",
    "caution": "Do not give eFiling passwords to an unverified preparer; confirm authority and remain aware of the taxpayer's own responsibilities.",
    "aliases": [
      "registered tax practitioner",
      "SARS tax practitioner"
    ],
    "related": [
      "efiling",
      "sars",
      "tcs-pin",
      "tax-ombud"
    ],
    "sources": [
      {
        "label": "SARS — tax practitioner registration",
        "url": "https://www.sars.gov.za/tax-practitioners/tax-practitioner-registration-process/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "notice-of-assessment",
    "term": "ITA34",
    "fullName": "Income Tax Notice of Assessment",
    "category": "Tax & payroll",
    "definition": "The SARS notice reflecting the outcome of an individual income tax assessment, including calculated tax and relevant adjustments or results.",
    "when": "When checking the result after filing an individual tax return or supplying assessment evidence requested by a finance provider.",
    "how": "Access the latest assessment through SARS eFiling and reconcile the information with the submitted return and relevant statement of account.",
    "example": "A sole proprietor checks her ITA34 after filing ITR12 and compares the assessed figures to her records.",
    "caution": "An assessment is not the same as a tax statement of account or current proof of tax compliance. Company assessments use their own applicable notices.",
    "aliases": [
      "notice of assessment",
      "SARS assessment"
    ],
    "related": [
      "itr12",
      "efiling",
      "tax-number",
      "tax-ombud"
    ],
    "sources": [
      {
        "label": "SARS — difference between ITA34 and statement of account",
        "url": "https://www.sars.gov.za/faq/what-is-the-difference-between-the-ita34-and-the-soa/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "tax-ombud",
    "term": "Tax Ombud",
    "fullName": "Office of the Tax Ombud",
    "category": "Tax & payroll",
    "definition": "An independent office that deals with eligible taxpayer complaints about SARS service, procedural or administrative matters within its mandate.",
    "when": "When a qualifying unresolved SARS complaint remains after applicable internal complaint mechanisms, or an applicable exception justifies approaching the office.",
    "how": "Keep SARS case numbers and supporting records, check exhaustion requirements and follow the office's official complaint procedure.",
    "example": "An SME with an unresolved administrative delay records its earlier SARS escalation and checks whether it can approach the Ombud.",
    "caution": "A complaint is not the same as formally disputing the merits of an assessment or automatically extending statutory dispute deadlines.",
    "aliases": [
      "office of the tax ombud",
      "SARS complaint"
    ],
    "related": [
      "sars",
      "notice-of-assessment",
      "tax-practitioner"
    ],
    "sources": [
      {
        "label": "Office of the Tax Ombud — complaints",
        "url": "https://www.taxombud.gov.za/simpleguide/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "ui8",
    "term": "UI-8",
    "fullName": "Employer registration for UIF",
    "category": "Tax & payroll",
    "definition": "The UIF form associated with registering commercial employers for unemployment insurance, distinct from employee declarations.",
    "when": "When an employer needs to register with UIF under the applicable registration process.",
    "how": "Check whether the employer registers via SARS or UIF and follow the current official UIF process and supporting requirements.",
    "example": "A small business hiring employees establishes its correct UIF employer reference and then updates its employee declarations.",
    "caution": "UI-8 is not the UI-19 employee declaration; completing registration does not replace ongoing declarations or applicable contributions.",
    "aliases": [
      "UI8",
      "UIF employer registration",
      "UI-8 form"
    ],
    "related": [
      "uif",
      "ui19",
      "ufiling"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — UIF registration",
        "url": "https://www.labour.gov.za/DocumentCenter/Pages/UIF_How_ToRegister-with-the-UIF.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "was2",
    "term": "W.As.2",
    "fullName": "Compensation Fund employer registration form",
    "category": "Employment & labour",
    "definition": "A form associated with employer registration for occupational injury and disease compensation under the Compensation Fund's registration framework.",
    "when": "When a new employer needs to establish its compensation registration under the applicable rules.",
    "how": "Use the Compensation Fund's current registration process and prescribed form or online equivalent; submit relevant supporting information.",
    "example": "A new cleaning contractor checks its employer registration before preparing annual earnings and good-standing documentation.",
    "caution": "W.As.2 itself is not a Letter of Good Standing and does not eliminate annual return and assessment obligations.",
    "aliases": [
      "WAs2",
      "W.As 2",
      "COIDA registration form"
    ],
    "related": [
      "coida",
      "roe",
      "logs"
    ],
    "sources": [
      {
        "label": "Department of Employment and Labour — Compensation Fund registration",
        "url": "https://www.labour.gov.za/DocumentCenter/Pages/COID_How_To_Register_with_the_Compensation_Fund.aspx"
      },
      {
        "label": "Compensation Fund — employer obligations",
        "url": "https://www.labour.gov.za/DocumentCenter/Pages/Compensation-Fund--obligations-of-the-employer-.aspx"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "sasria",
    "term": "Sasria",
    "fullName": "Sasria SOC Limited special risks insurance",
    "category": "Funding & finance",
    "definition": "A South African special-risk insurer offering cover for specified events such as riots, strikes and civil unrest under applicable policy terms.",
    "when": "When evaluating whether commercial property, vehicles or other eligible insured assets need protection against covered special risks.",
    "how": "Discuss the appropriate Sasria policy or add-on with an authorised insurer or broker and review the applicable cover, sums insured and exclusions.",
    "example": "A shop owner asks the broker to confirm whether the shop's commercial property is insured for eligible civil unrest losses.",
    "caution": "Standard commercial insurance does not necessarily include every special risk, and Sasria cover is subject to policy conditions.",
    "aliases": [
      "SASRIA",
      "riot insurance",
      "civil unrest insurance"
    ],
    "related": [
      "business-plan",
      "working-capital"
    ],
    "sources": [
      {
        "label": "Sasria — commercial material damage cover",
        "url": "https://sasria.co.za/our-offerings/corporate-commercial/corporate-commercial-material-damage-cover/"
      }
    ],
    "reviewed": "2026-12-19"
  },
  {
    "slug": "prdp",
    "term": "PrDP",
    "fullName": "Professional Driving Permit",
    "category": "Licences & accreditation",
    "definition": "An additional driving permit required for drivers of specified vehicles and activities, such as qualifying commercial passenger or goods transport, under the applicable road traffic rules.",
    "when": "When employing drivers or operating a vehicle whose class or use requires a PrDP.",
    "how": "Check the vehicle and activity category in the official government guidance and apply through the applicable driving licence testing centre process.",
    "example": "A courier or passenger transport operator verifies whether the driver's vehicle and activity require the relevant PrDP category.",
    "caution": "A normal driver's licence alone is not always enough; a PrDP is also distinct from an operator or public transport operating licence.",
    "aliases": [
      "PrDP",
      "PDP",
      "professional drivers permit"
    ],
    "related": [
      "business-licence",
      "ohsa"
    ],
    "sources": [
      {
        "label": "South African Government — professional driving permit",
        "url": "https://www.gov.za/services/driving-licence/professional-driving-permit"
      }
    ],
    "reviewed": "2026-12-19"
  }
];
export const DIRECTORY_CATEGORIES = ["Business documents","Registration & compliance","Procurement & tenders","Tax & payroll","Accounting & bookkeeping","Funding & finance","Logistics & trade","Employment & labour","Licences & accreditation","Contracts & legal"] as const;
export const directoryUrl = (slug: string) => DIRECTORY_PATH + "/" + slug;
export const getDirectoryEntry = (slug: string) => DIRECTORY_ENTRIES.find(e => e.slug === slug);
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const compact = (s: string) => normalize(s).replace(/ /g, "");
export const entryLetter = (entry: DirectoryEntry) => normalize(entry.term).charAt(0).toUpperCase();
export function searchDirectory(query: string, category?: string, letter?: string) {
  const q = normalize(query);
  const tokens = q.split(" ").filter(Boolean);
  return DIRECTORY_ENTRIES.filter(e => {
    if (category && category !== "All" && e.category !== category) return false;
    if (letter && letter !== "All" && entryLetter(e) !== letter) return false;
    if (!q) return true;
    const core = [e.term, e.fullName, e.slug, ...e.aliases];
    const hay = normalize([...core, e.definition, e.when, e.category].join(" "));
    return core.some(s => compact(s) === compact(q)) || tokens.every(t => hay.includes(t));
  }).sort((a,b) => {
    const score = (e: DirectoryEntry) => !q ? 0 : compact(e.term) === compact(q) ? 4 : compact(e.fullName) === compact(q) ? 3 : e.aliases.some(s=>compact(s)===compact(q)) ? 2 : normalize(e.term).startsWith(q) ? 1 : 0;
    return score(b)-score(a) || a.term.localeCompare(b.term, "en-ZA", {numeric:true});
  });
}
