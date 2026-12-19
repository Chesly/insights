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
