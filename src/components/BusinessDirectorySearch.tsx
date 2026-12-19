"use client";

import { useState } from "react";
import Link from "next/link";
import { DIRECTORY_CATEGORIES, DIRECTORY_ENTRIES, searchDirectory, directoryUrl, entryLetter, type DirectoryEntry } from "@/lib/businessDirectory";

export function DirectoryCard({entry}: {entry: DirectoryEntry}) {
  return <Link href={directoryUrl(entry.slug)} className="group flex h-full flex-col border border-navy/15 bg-white p-4 transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold dark:border-white/20 dark:bg-navy">
    <span className="text-xs font-semibold text-gold">{entry.category}</span>
    <h3 className="mt-2 text-xl font-bold text-navy group-hover:text-gold dark:text-white">{entry.term}</h3>
    {entry.fullName !== entry.term && <p className="mt-1 text-sm font-semibold leading-snug">{entry.fullName}</p>}
    <p className="mb-3 mt-2 text-sm leading-relaxed text-navy/70 dark:text-white/70">{entry.definition}</p>
    <span className="mt-auto text-sm font-semibold text-gold">View explanation <span aria-hidden="true">→</span></span>
  </Link>;
}

export default function BusinessDirectorySearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [letter, setLetter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(24);
  const entries = searchDirectory(query, category, letter);
  const selected = category !== "All" || letter !== "All" || query.trim() !== "";
  const letters = [...new Set(DIRECTORY_ENTRIES.map(entryLetter))].sort();
  const buttonClass = (active: boolean) => "min-h-10 border px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold " + (active ? "border-navy bg-navy text-white dark:border-gold dark:bg-gold" : "border-navy/20 text-navy hover:border-gold dark:border-white/20 dark:text-white");
  return <div>
    <div className="border border-navy/15 bg-navy/[0.025] p-4 dark:border-white/20 dark:bg-white/5 sm:p-6">
      <label htmlFor="directory-query" className="block text-sm font-bold">Search business terms, documents or organisations</label>
      <input type="search" id="directory-query" value={query} onChange={e => {setQuery(e.target.value); setLetter("All"); setVisibleCount(24);}} placeholder="Try PO, proof of payment, CIDB or SBD 4…" className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-base text-navy placeholder:text-navy/50 focus:border-gold focus:outline-2 focus:outline-offset-2 focus:outline-gold dark:border-white/30 dark:bg-navy dark:text-white dark:placeholder:text-white/50" />
      <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by category">
        {["All", ...DIRECTORY_CATEGORIES].map(c=><button type="button" aria-pressed={category === c} className={buttonClass(category===c)} key={c} onClick={()=>{setCategory(c);setLetter("All");setVisibleCount(24);}}>{c === "All" ? "All categories" : c}</button>)}
      </div>
      <div className="mt-3 flex flex-wrap gap-1" aria-label="Filter alphabetically">
        {["All",...letters].map(l=><button type="button" aria-pressed={letter===l} className={buttonClass(letter===l)} key={l} onClick={()=>{setLetter(l);setVisibleCount(24);}}>{l === "All" ? "A–Z" : l}</button>)}
      </div>
    </div>
    <div className="my-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm font-semibold text-navy/70 dark:text-white/70" aria-live="polite">{entries.length} {entries.length===1?"entry":"entries"}{query.trim() ? " matching your search" : ""}</p>
      {selected && <button type="button" className="text-sm font-semibold text-gold underline" onClick={()=>{setQuery("");setCategory("All");setLetter("All");setVisibleCount(24);}}>Clear filters</button>}
    </div>
    {entries.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{entries.slice(0,visibleCount).map(e=><DirectoryCard key={e.slug} entry={e}/>)}</div> : <div className="border border-dashed border-navy/20 p-8 text-center dark:border-white/20"><h2 className="text-lg font-bold">No matching terms</h2><p className="mt-2 text-sm">Try a shorter abbreviation, another spelling, or clear the filters.</p></div>}
    {entries.length > visibleCount && <div className="mt-6 flex flex-col items-center gap-2"><p className="text-sm text-navy/65 dark:text-white/65">Showing {Math.min(visibleCount,entries.length)} of {entries.length} entries</p><button type="button" className="border border-gold/50 px-5 py-3 font-semibold text-gold hover:bg-gold/5 focus-visible:outline-2 focus-visible:outline-gold" onClick={()=>setVisibleCount(n=>n+24)}>Show more entries</button></div>}
  </div>;
}
