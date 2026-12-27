import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { getAllSiteSettings } from "@/lib/settings";
import Newsletter from "@/components/Newsletter";

export const revalidate = 3600;

const DESCRIPTION = "Learn about Chesly.Tech Insights, the South African business guides and tools publication behind practical calculators, downloadable resources and research. Operated by Digitalized Art (Pty) Ltd.";
const ABOUT_URL = `${siteConfig.url}/about`;
const SHARE_IMAGE = `${siteConfig.url}/opengraph-image`;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getAllSiteSettings();
  const title = settings.about_hero_title || siteConfig.pages.about.title;
  return {
    title,
    description: DESCRIPTION,
    alternates: { canonical: ABOUT_URL },
    openGraph: { type: "website", title, description: DESCRIPTION, url: ABOUT_URL, siteName: siteConfig.name, locale: "en_ZA", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description: DESCRIPTION, images: [SHARE_IMAGE] }
  };
}

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${ABOUT_URL}#webpage`,
      url: ABOUT_URL,
      name: "About Chesly.Tech Insights",
      description: DESCRIPTION,
      inLanguage: "en-ZA",
      dateModified: "2026-12-27",
      mainEntity: { "@id": `${siteConfig.url}/#organization` },
      breadcrumb: { "@id": `${ABOUT_URL}#breadcrumb` }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${ABOUT_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "About Insights", item: ABOUT_URL }
      ]
    }
  ]
};

const heading = "text-xl font-bold text-navy dark:text-white sm:text-2xl";
const text = "mt-3 leading-relaxed text-navy/75 dark:text-white/75";
const arrowLink = "mt-4 inline-flex items-center gap-2 font-semibold text-gold transition-colors hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export default async function AboutPage() {
  const s = await getAllSiteSettings();

  const principles = [
    { title: "Our Mission", body: s.about_mission_text || "To help South African business owners and people make informed decisions through clear guides, useful calculators and ready-to-use tools." },
    { title: "Our Vision", body: s.about_vision_text || "To be a trusted and useful source of practical knowledge for South African businesses and people making everyday decisions." },
    { title: "Our Values", body: s.about_values_text || "Clarity over jargon, evidence over hype, and a South Africa-first perspective in everything we publish — because trust is earned one honest article at a time." },
    { title: "Our Promise", body: s.about_promise_text || "We turn uncertainty into clarity, providing practical information and tools that people can use in their everyday decisions." }
  ];

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <section className="bg-utility-bg text-white">
        <div className="container-page py-7 sm:py-9">
          <nav aria-label="Breadcrumb" className="mb-3 text-xs text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-gold">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">About Insights</li>
            </ol>
          </nav>
          <h1 className="text-2xl font-bold sm:text-3xl">{s.about_hero_title || siteConfig.pages.about.title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{s.about_hero_subtitle || siteConfig.pages.about.intro}</p>
        </div>
      </section>

      <div className="container-page space-y-10 py-9 sm:space-y-12 sm:py-12">
        <section aria-labelledby="who-we-are">
          <h2 id="who-we-are" className={heading}>{s.about_whoweare_heading && s.about_whoweare_heading !== "Why we write this" ? s.about_whoweare_heading : "Who we are"}</h2>
          <p className={text}>{s.about_whoweare_text1 || "Chesly.Tech Insights is a South African publication offering practical business guides, calculators and downloadable tools. Based in Benoni, Gauteng, we cover entrepreneurship, money, tenders, funding, technology and everyday business decisions."}</p>
          {s.about_whoweare_text2 && <p className={text}>{s.about_whoweare_text2}</p>}
        </section>

        <section aria-labelledby="related-platforms" className="border-y border-navy/10 py-8 dark:border-white/10">
          <h2 id="related-platforms" className={heading}>How our three platforms work together</h2>
          <p className={text}>Insights is the knowledge and business-tools publication of Chesly.Tech, the web design, branding and AI solutions brand operated by Digitalized Art (Pty) Ltd. Each platform has a distinct purpose, with the same founder and a shared practical approach.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <article className="border border-navy/10 bg-navy/[0.025] p-6 dark:border-white/10 dark:bg-white/5">
              <h3 className="text-lg font-bold text-navy dark:text-white">Digitalized Art (Pty) Ltd</h3>
              <p className={text}>Established in 2013, Digitalized Art is the registered South African operating company behind Chesly.Tech and Insights. Its work includes website design, managed hosting, branding, signage and creative production.</p>
              <a href="https://www.digitalizedart.tech/about" className={arrowLink}>Explore Digitalized Art <span aria-hidden="true">→</span></a>
            </article>
            <article className="border border-navy/10 bg-navy/[0.025] p-6 dark:border-white/10 dark:bg-white/5">
              <h3 className="text-lg font-bold text-navy dark:text-white">Chesly.Tech — client services</h3>
              <p className={text}>Chesly.Tech helps businesses build their brands, grow online and work smarter through web design, branding and AI solutions in Gauteng and internationally. Insights shares knowledge and tools informed by that practical work.</p>
              <a href="https://chesly.tech/" className={arrowLink}>Explore Chesly.Tech <span aria-hidden="true">→</span></a>
            </article>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="https://chesly.tech/founder/" className={arrowLink}>Meet the founder <span aria-hidden="true">→</span></a>
            <Link href="/author/chesly-silaule" className={arrowLink}>Read Chesly Silaule’s articles <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <div className="grid gap-7 md:grid-cols-2 md:gap-10">
          <section aria-labelledby="our-story">
            <h2 id="our-story" className={heading}>{s.about_background_heading || "Our story"}</h2>
            <p className={text}>{s.about_background_text1 || "Insights grew out of Chesly.Tech’s day-to-day work helping South African businesses with websites, brands and digital tools. We kept hearing practical questions about running a business, managing money, finding opportunities and using technology, so we began writing clear answers and building useful tools."}</p>
            <p className={text}>{s.about_background_text2 || "What began as internal notes became a publication in its own right, still rooted in real client work."}</p>
          </section>
          <section aria-labelledby="our-goal">
            <h2 id="our-goal" className={heading}>{s.about_goal_heading || "Practical clarity, not hype"}</h2>
            <p className={text}>{s.about_goal_text || "Our goal is to make useful information easier to act on. We create clear guides, calculators and downloadable tools that help South African businesses and people understand money, tenders, technology and everyday decisions."}</p>
            <Link href="/tools" className={arrowLink}>Explore business tools <span aria-hidden="true">→</span></Link>
          </section>
        </div>

        <section aria-labelledby="mission-vision">
          <h2 id="mission-vision" className={heading}>Mission, vision and values</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {principles.map((item) => (
              <article key={item.title} className="border-t-2 border-gold bg-navy/[0.025] p-5 dark:bg-white/5">
                <h3 className="text-lg font-bold text-navy dark:text-white">{item.title}</h3>
                <p className={text}>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="grid gap-7 border-t border-navy/10 pt-8 dark:border-white/10 md:grid-cols-2 md:gap-10">
          <section aria-labelledby="research">
            <h2 id="research" className={heading}>How we research and update guides</h2>
            <p className={text}>Our aim is to answer practical business questions with South African context, useful examples and actionable next steps. Where information depends on product features, pricing or regulation, we aim to reference relevant providers or official sources, note the date checked and distinguish worked examples from observed facts.</p>
            <p className={text}>Features, fees and rules can change, so check the current source before acting. We review time-sensitive content as new information becomes available and welcome corrections from readers.</p>
          </section>
          <section aria-labelledby="compliance">
            <h2 id="compliance" className={heading}>{s.about_bbbee_heading || "Company and compliance"}</h2>
            <p className={text}>Insights is a publication operated by Digitalized Art (Pty) Ltd, a registered South African company. For supplier documentation, current B-BBEE status or formal compliance enquiries, contact the operating company directly.</p>
            <a href="https://www.digitalizedart.tech/contact" className={arrowLink}>Contact Digitalized Art <span aria-hidden="true">→</span></a>
          </section>
        </div>
      </div>

      <Newsletter />
    </div>
  );
}
