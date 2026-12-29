import Link from "next/link";
import { COMMERCIAL_RESOURCES, solutionUrl } from "@/lib/commercialResources";

export default function SolutionDirectory({ compact = false }: { compact?: boolean }) {
  return <section className={compact ? "my-6 border-t border-gold/20 pt-5" : "my-6"} aria-labelledby="solution-directory-heading">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="solution-directory-heading" className="text-xl font-bold text-navy dark:text-white">{compact ? "Explore business solutions by topic" : "Choose the problem you want to solve"}</h2>
      {compact && <Link href="/business-resources" className="text-sm font-semibold text-gold hover:underline">View all solutions →</Link>}
    </div>
    <ul className={`mt-4 grid gap-3 sm:grid-cols-2 ${compact ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {COMMERCIAL_RESOURCES.map(hub => <li key={hub.slug}><Link href={solutionUrl(hub.slug)} prefetch={false} className="block h-full border border-gold/25 p-4 text-navy hover:border-gold dark:text-white">
        <span className="block font-bold">{hub.label} <span className="text-gold">→</span></span>
        {!compact && <span className="mt-2 block text-sm leading-relaxed opacity-80">{hub.description}</span>}
      </Link></li>)}
    </ul>
  </section>;
}
