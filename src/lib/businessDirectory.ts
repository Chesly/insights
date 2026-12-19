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
    "caution": "Registration is not the same as SARS tax compliance or CIDB registration.",
    "aliases": [
      "bizportal",
      "company registration",
      "co reg"
    ],
    "related": [
      "csd",
      "sars",
      "cidb"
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
      "rfq"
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
      "rfq"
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
      "paye"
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
    "caution": "It is not a permanent guarantee of compliance; the result reflects the status at the time of checking.",
    "aliases": [
      "tax clearance",
      "tax pin",
      "SBD 2",
      "good standing"
    ],
    "related": [
      "sars",
      "csd",
      "sbd-2"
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
      "rfq"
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
      "cidb"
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
      "cidb"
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
      "pop"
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
      "delivery-note"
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
      "invoice"
    ],
    "sources": [],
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
    "caution": "An invoice requests payment; it is not evidence that payment has cleared.",
    "aliases": [
      "tax invoice",
      "bill",
      "billing"
    ],
    "related": [
      "po",
      "pop",
      "delivery-note",
      "vat"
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
      "goods received",
      "proof of delivery",
      "POD"
    ],
    "related": [
      "po",
      "invoice",
      "pop"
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
      "csd"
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
      "sbd-3"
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
      "sbd-4"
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
      "sbd-4"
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
      "tax clearance certificate"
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
      "vat"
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
      "rfb"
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
      "preference points",
      "80/20",
      "90/10",
      "specific goals"
    ],
    "related": [
      "b-bbee",
      "sbd-4",
      "sbd-6-2"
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
    "caution": "It is not a universal mandatory form under the 2022 regulations; do not invent a local-content percentage.",
    "aliases": [
      "SBD6.2",
      "local content",
      "local production"
    ],
    "related": [
      "annexure-c",
      "annexure-d",
      "annexure-e",
      "sbd-6-1"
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
      "rfb"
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
      "sbd-9"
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
      "quotation"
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
      "sdl"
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
      "coida"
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
      "sars"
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
  }
];
export const DIRECTORY_CATEGORIES = ["Business documents", "Registration & compliance", "Procurement & tenders", "Tax & payroll"] as const;
export const directoryUrl = (slug: string) => DIRECTORY_PATH + "/" + slug;
export const getDirectoryEntry = (slug: string) => DIRECTORY_ENTRIES.find(e => e.slug === slug);
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const compact = (s: string) => normalize(s).replace(/ /g, "");
export function searchDirectory(query: string, category?: string, letter?: string) {
  const q = normalize(query);
  const tokens = q.split(" ").filter(Boolean);
  return DIRECTORY_ENTRIES.filter(e => {
    if (category && category !== "All" && e.category !== category) return false;
    if (letter && letter !== "All" && !e.term.toUpperCase().startsWith(letter)) return false;
    if (!q) return true;
    const core = [e.term, e.fullName, e.slug, ...e.aliases];
    const hay = normalize([...core, e.definition, e.when, e.category].join(" "));
    return core.some(s => compact(s) === compact(q)) || tokens.every(t => hay.includes(t));
  }).sort((a,b) => {
    const score = (e: DirectoryEntry) => !q ? 0 : compact(e.term) === compact(q) ? 4 : compact(e.fullName) === compact(q) ? 3 : e.aliases.some(s=>compact(s)===compact(q)) ? 2 : normalize(e.term).startsWith(q) ? 1 : 0;
    return score(b)-score(a) || a.term.localeCompare(b.term, "en-ZA", {numeric:true});
  });
}
