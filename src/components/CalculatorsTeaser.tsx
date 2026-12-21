import Link from "next/link";
import { getAllSiteSettings } from "@/lib/settings";
import { CALCULATORS, calculatorImage } from "@/lib/calculators";

// Home-page teaser for the /calculators hub, styled to match ProductsTeaser
// and placed directly beneath it ("Business Tools" then "Calculators").
// Reads from the same static CALCULATORS registry as the hub page, so a
// new calculator added there shows up here automatically.
export default async function CalculatorsTeaser() {
  const settings = await getAllSiteSettings();
  const items = CALCULATORS.slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section className="border-t border-navy/10 bg-navy/[0.02] py-14 dark:border-white/10 dark:bg-white/[0.02]" aria-labelledby="calculators-teaser-heading">
      <div className="container-page">
        <div className="mb-8 flex items-center justify-between">
          <h2 id="calculators-teaser-heading" className="text-xl font-bold uppercase tracking-wide text-navy dark:text-white">
            Free Calculators
          </h2>
          <Link href="/calculators" className="text-xs font-semibold uppercase tracking-wide text-gold hover:underline">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <Link
              key={c.slug}
              href={`/calculators/${c.slug}`}
              className="group flex flex-col border border-navy/10 p-5 dark:border-white/10"
            >
              <div className="-mx-5 -mt-5 h-[76px] overflow-hidden bg-gold/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={calculatorImage(c.slug, settings)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-3 line-clamp-2 text-sm font-semibold leading-snug text-navy group-hover:text-gold dark:text-white">
                {c.cardTitle}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-navy/60 dark:text-white/60">
                {c.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-gold">
                Open Calculator <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
