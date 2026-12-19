import test from "node:test";
import assert from "node:assert/strict";
import { DIRECTORY_ENTRIES, DIRECTORY_CATEGORIES, getDirectoryEntry, searchDirectory } from "../src/lib/businessDirectory.ts";
test("directory has distinct entries and only valid related slugs",()=>{
 assert.ok(DIRECTORY_ENTRIES.length >= 100);
 assert.equal(DIRECTORY_ENTRIES.length,new Set(DIRECTORY_ENTRIES.map(e=>e.slug)).size);
 for(const e of DIRECTORY_ENTRIES) {
   assert.ok(e.definition && e.when && e.how && e.example && e.caution && e.reviewed);
   assert.ok(DIRECTORY_CATEGORIES.includes(e.category));
   for(const slug of e.related) assert.ok(getDirectoryEntry(slug),slug);
   for(const s of e.sources) assert.ok(s.url.startsWith("https://"));
 }
});
test("abbreviation, expansion and punctuation searches",()=>{
 for(const [query,slug] of [["PO","po"],["purchase order","po"],["POP","pop"],["proof of payment","pop"],["SBD4","sbd-4"],["CIDB","cidb"],["Annexure D","annexure-d"],["BBBEE","b-bbee"],["SEDFA","sedfa"],["SEFA","sedfa"],["POD","pod"],["GRN","grn"],["VAT201","vat201"],["KYC","cdd"],["HS Code","hs-code"],["PO funding","po-funding"],["IRP5","irp5"]]) assert.equal(searchDirectory(query)[0]?.slug,slug,query);
 assert.ok(searchDirectory("","Business documents").every(e=>e.category==="Business documents"));
 assert.ok(searchDirectory("","All","S").every(e=>e.term.startsWith("S")));
 assert.ok(searchDirectory("","All","P").some(e=>e.slug==="pty-ltd"));
 assert.equal(searchDirectory("xxxxxxxxxx").length,0);
});

test("CSV merge preserves the original URLs and provides distinct new terms",()=>{
 const originalSlugs=["cipc","cidb","csd","sars","tcs-pin","b-bbee","coida","logs","po","pop","quotation","invoice","delivery-note","rfq","rfp","rfi","rfb","sbd-1","sbd-2","sbd-3","sbd-4","sbd-5","sbd-6-1","sbd-6-2","annexure-c","annexure-d","annexure-e","sbd-7","sbd-8","sbd-9","vat","paye","uif","sdl","mbd","spd","scm","gcc","scc","eoi","sla","boq","bid-validity","pro-forma-invoice","credit-note","debit-note","statement-of-account","grn","pod","letter-of-award","bank-confirmation","moi","beneficial-ownership","annual-returns","pty-ltd","npc","popia","paia","fica","cdd","emp201","emp501","irp5","itr14","irp6","vat201","ui19","eti","afs","profit-and-loss","balance-sheet","cash-flow","cogs","gross-profit","net-profit","gross-margin","markup","accounts-receivable","accounts-payable","bank-reconciliation","break-even","management-accounts","sedfa","idc","nef","ncr","po-funding","invoice-discounting","working-capital","collateral","waybill","awb","bill-of-lading","hs-code","customs-code","commercial-invoice","incoterms","exw","ddp","fob"];
 assert.ok(DIRECTORY_ENTRIES.length>=194);
 for(const slug of originalSlugs) assert.ok(getDirectoryEntry(slug),slug);
 for(const [query,slug] of [["NPO","npo"],["PBO","pbo"],["CIPC certificate","cor14-3"],["CoR14.3","cor14-3"],["eFiling","efiling"],["SBD","sbd"],["TT01","turnover-tax"],["EME","eme"],["QSE","qse"],["NMW 2026","nmw"],["80/20","preference-points"],["PPR 2022","pppfa"],["NRCS LOA","nrcs-loa"],["CoR39","cor39"],["certificate of acceptability","certificate-of-acceptability"],["PayShap","payshap"],["UI-8","ui8"],["W.As.2","was2"],["PrDP","prdp"],["tax clearance certificate","tcs-pin"],["SEFA","sedfa"]]) assert.equal(searchDirectory(query)[0]?.slug,slug,query);
 for(const [q,slug] of [["AR","annual-returns"],["AR","accounts-receivable"],["LOA","letter-of-award"],["LOA","nrcs-loa"]]) assert.ok(searchDirectory(q).some(e=>e.slug===slug),q+" "+slug);
 for(const category of DIRECTORY_CATEGORIES) assert.ok(searchDirectory("",category).length>0,category);
 for(const e of DIRECTORY_ENTRIES){assert.ok(e.sources.length>0,e.slug);assert.equal(e.related.length,new Set(e.related).size);assert.ok(!e.related.includes(e.slug),e.slug);}
});