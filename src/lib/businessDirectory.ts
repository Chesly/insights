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
      "cidb",
      "moi",
      "beneficial-ownership",
      "annual-returns",
      "npc"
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
      "gcc"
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
      "scm"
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
      "irp6"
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
      "sbd-2",
      "itr14",
      "vat201"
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
      "nef"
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
      "ui19"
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
      "pop",
      "po-funding",
      "grn",
      "letter-of-award"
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
      "bank-confirmation"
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
      "bid-validity"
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
      "vat",
      "credit-note",
      "debit-note",
      "invoice-discounting"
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
      "bid-validity"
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
      "bid-validity"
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
      "spd"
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
      "spd"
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
      "sbd-6-1",
      "sbd-5"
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
      "quotation",
      "vat201",
      "credit-note"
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
      "irp5"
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
      "ui19"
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
      "emp201"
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
      "scm"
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
      "mbd"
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
      "mbd"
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
      "rfp"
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
      "statement-of-account"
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
    "caution": "An award letter may be conditional, forged or incomplete; it is not proof of available funds, a signed contract or a PO.",
    "aliases": [
      "award letter",
      "appointment letter",
      "letter of acceptance"
    ],
    "related": [
      "po",
      "sbd-7",
      "bid-validity"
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
      "cdd"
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
    "how": "Obtain the registered MOI from incorporation records or CIPC and use the applicable process for amendments.",
    "example": "An investor requests an SME's MOI to understand share rights and governance before a transaction.",
    "caution": "An MOI is not the company's registration certificate or a shareholders' agreement. Obtain legal advice for changes with material consequences.",
    "aliases": [
      "memorandum",
      "company constitution",
      "CoR forms"
    ],
    "related": [
      "cipc",
      "pty-ltd",
      "beneficial-ownership"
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
      "cdd"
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
      "company renewal"
    ],
    "related": [
      "cipc",
      "beneficial-ownership",
      "itr14"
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
      "annual-returns"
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
      "sars"
    ],
    "sources": [
      {
        "label": "CIPC — Non-profit company",
        "url": "https://www.cipc.co.za/?page_id=2132"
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
      "fica"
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
      "cdd"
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
      "eti"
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
      "paye"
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
      "irp6"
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
      "cash-flow"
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
      "credit-note"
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
      "irp5"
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
      "paye"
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
      "management-accounts"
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
    "how": "Forecast expected payment dates, supplier terms, costs and opening cash. Compare projections against actual bank records.",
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
      "profit-and-loss"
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
    "sources": [],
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
    "sources": [],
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
      "statement-of-account"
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
      "working-capital"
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
      "fica"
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
      "invoice-discounting"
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
      "accounts-payable"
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
      "idc"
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
      "ddp"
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
      "commercial-invoice"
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
      "bill-of-lading"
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
  }
];
export const DIRECTORY_CATEGORIES = ["Business documents", "Registration & compliance", "Procurement & tenders", "Tax & payroll", "Accounting & bookkeeping", "Funding & finance", "Logistics & trade"] as const;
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
