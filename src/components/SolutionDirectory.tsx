import Link from "next/link";
import { COMMERCIAL_RESOURCES, solutionUrl } from "@/lib/commercialResources";

export default function SolutionDirectory({ compact = false }: { compact?: boolean }) {
  return <section className={compact ? "my-3 border-t border-gold/20 pt-3" : "my-6"} aria-labelledby="solution-directory-heading">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="solution-directory-heading" className="text-xl font-bold text-navy dark:text-white">{compact ? "Explore business solutions by topic" : "Choose the problem you want to solve"}</h2>
      {compact && <Link href="/business-resources" className="text-sm font-semibold text-gold hover:underline">View all solutions →</Link>}
    </div>
    <ul className={`grid sm:grid-cols-2 ${compact ? "mt-2 gap-1.5 lg:grid-cols-4" : "mt-4 gap-3 lg:grid-cols-3"}`}>
      {COMMERCIAL_RESOURCES.map(hub => <li key={hub.slug}><Link href={solutionUrl(hub.slug)} prefetch={false} className={`block h-full border border-gold/25 text-navy hover:border-gold dark:text-white ${compact ? "px-2.5 py-2" : "p-4"}`}>
        {compact ? <span className="flex items-center justify-between gap-1.5 text-sm font-semibold leading-5 lg:text-[13px] xl:text-sm"><span>{hub.label}</span><span aria-hidden="true" className="shrink-0 text-gold">→</span></span> : <span className="block font-bold">{hub.label} <span className="text-gold">→</span></span>}
        {!compact && <span className="mt-2 block text-sm leading-relaxed opacity-80">{hub.description}</span>}
      </Link></li>)}
    </ul>
  </section>;
}
