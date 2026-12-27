import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { getAllSiteSettings } from "@/lib/settings";
import PageHero from "@/components/PageHero";
import Newsletter from "@/components/Newsletter";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getAllSiteSettings();
  const title = settings.about_hero_title || siteConfig.pages.about.title;
  const description = "Practical guides, calculators and downloadable tools for South African businesses and people, published by Chesly.Tech.";
  const url = `${siteConfig.url}/about`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: siteConfig.name, locale: "en_ZA", images: [settings.about_hero_image || DEFAULT_IMAGES.breadcrumb] },
    twitter: { card: "summary_large_image", title, description, images: [settings.about_hero_image || DEFAULT_IMAGES.breadcrumb] }
  };
}

// Real photography — square corners, natural aspect ratio (frame fits the
// image, not the other way around). Every field on this page (headings,
// paragraphs, images) is editable from Admin → Settings → About Page —
// these are just the defaults shown until someone overrides them there.
const DEFAULT_IMAGES = {
  breadcrumb: "https://ik.imagekit.io/mkvu8hdr5/insights/chesly-tech-about.jpg",
  background: "https://ik.imagekit.io/mkvu8hdr5/insights/AI-powered%20knowledge%20hub.jpg",
  goal: "https://ik.imagekit.io/mkvu8hdr5/insights/our-goal.jpg",
  whoWeAre: "https://placehold.co/900x700/1B2A4A/F4EDD8?text=Who+We+Are",
  compliance: "https://ik.imagekit.io/mkvu8hdr5/insights/compliance.jpg",
};

export default async function AboutPage() {
  const s = await getAllSiteSettings();

  return (
    <div>
      <PageHero
        title={s.about_hero_title || siteConfig.pages.about.title}
        subtitle={s.about_hero_subtitle || siteConfig.pages.about.intro}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Chesly.Tech Insights" }]}
        backgroundImage={s.about_hero_image || DEFAULT_IMAGES.breadcrumb}
      />

      {/* ── Background ─────────────────────────────────────────────── */}
      <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.about_background_image || DEFAULT_IMAGES.background}
            alt="Chesly.Tech background"
            className="w-full"
          />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Our Story</p>
          <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
            {s.about_background_heading || "Background"}
          </h2>
          <p className="mt-4 leading-relaxed text-navy/75 dark:text-white/75">
            {s.about_background_text1 || `${siteConfig.name} grew out of Chesly.Tech's day-to-day work helping South African businesses with websites, brands and digital tools. We kept hearing practical questions about running a business, managing money, finding opportunities and using technology, so we began writing clear answers and building useful tools for anyone facing those decisions.`}
          </p>
          <p className="mt-4 leading-relaxed text-navy/75 dark:text-white/75">
            {s.about_background_text2 || "What began as internal notes became a publication in its own right — still rooted in real client work, not theory."}
          </p>
        </div>
      </section>

      {/* ── Our Goal ───────────────────────────────────────────────── */}
      <section className="bg-navy/[0.03] dark:bg-white/5">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Our Goal</p>
            <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
              {s.about_goal_heading || "Practical clarity, not hype"}
            </h2>
            <p className="mt-4 leading-relaxed text-navy/75 dark:text-white/75">
              {s.about_goal_text || "Our goal is to make useful information easier to act on. We create clear guides, calculators and downloadable tools that help South African businesses and people understand money, tenders, technology and everyday decisions."}
            </p>
          </div>
          <div className="order-1 lg:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.about_goal_image || DEFAULT_IMAGES.goal}
              alt="Our goal"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* ── Mission, Vision, Values & Promise ──────────────────────── */}
      <section className="container-page py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">What Drives Us</p>
          <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
            Mission &amp; Vision
          </h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2">
          <div className="border border-navy/10 p-8 dark:border-white/10">
            <span className="text-3xl" aria-hidden="true">🎯</span>
            <h3 className="mt-4 text-lg font-bold text-navy dark:text-white">Our Mission</h3>
            <p className="mt-2 leading-relaxed text-navy/70 dark:text-white/70">
              {s.about_mission_text || "To help South African business owners and people make informed decisions through clear guides, useful calculators and ready-to-use tools."}
            </p>
          </div>
          <div className="border border-navy/10 p-8 dark:border-white/10">
            <span className="text-3xl" aria-hidden="true">🌟</span>
            <h3 className="mt-4 text-lg font-bold text-navy dark:text-white">Our Vision</h3>
            <p className="mt-2 leading-relaxed text-navy/70 dark:text-white/70">
              {s.about_vision_text || "To be a trusted and useful source of practical knowledge for South African businesses and people making everyday decisions."}
            </p>
          </div>
          <div className="border border-navy/10 p-8 dark:border-white/10">
            <span className="text-3xl" aria-hidden="true">⚖️</span>
            <h3 className="mt-4 text-lg font-bold text-navy dark:text-white">Our Values</h3>
            <p className="mt-2 leading-relaxed text-navy/70 dark:text-white/70">
              {s.about_values_text || "Clarity over jargon, evidence over hype, and a South Africa-first perspective in everything we publish — because trust is earned one honest article at a time."}
            </p>
          </div>
          <div className="border border-navy/10 p-8 dark:border-white/10">
            <span className="text-3xl" aria-hidden="true">🤍</span>
            <h3 className="mt-4 text-lg font-bold text-navy dark:text-white">Our Promise</h3>
            <p className="mt-2 leading-relaxed text-navy/70 dark:text-white/70">
              {s.about_promise_text || "We simplify life by quietly turning uncertainty into clarity — the same philosophy behind every Chesly.Tech product, applied here to how we write and what we publish."}
            </p>
          </div>
        </div>
      </section>

      {/* ── Who We Are ─────────────────────────────────────────────── */}
      <section className="bg-navy/[0.03] dark:bg-white/5">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.about_whoweare_image || DEFAULT_IMAGES.whoWeAre}
              alt="Who we are"
              className="w-full"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Who We Are</p>
            <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
              {s.about_whoweare_heading || "Why we write this"}
            </h2>
            <p className="mt-4 leading-relaxed text-navy/75 dark:text-white/75">
              {s.about_whoweare_text1 || `${siteConfig.name} is a publication and business-tools product of Chesly.Tech, the client-facing brand operated under Digitalized Art (Pty) Ltd, a registered South African company. It is published by ${siteConfig.owner.name}, founder of Chesly.Tech and Digitalized Art (Pty) Ltd.`}
            </p>
            <p className="mt-4 leading-relaxed text-navy/75 dark:text-white/75">
              {s.about_whoweare_text2 || "Insights is where we publish practical research, articles, calculators and downloadable business tools. Chesly.Tech remains the brand we take to clients, while Digitalized Art (Pty) Ltd is the registered entity behind the work. That structure lets Insights focus on useful knowledge and products without blurring the role of the studio or the legal business."}
            </p>
          <h3 className="mt-6 text-lg font-bold text-navy dark:text-white">Our founder and related platforms</h3>
          <p className="mt-3 leading-relaxed text-navy/75 dark:text-white/75">Founder and publisher <a className="font-semibold underline underline-offset-4" href="https://chesly.tech/founder/">Chesly Silaule</a> began his professional design career in 2008 and founded Digitalized Art in 2013. His design and digital project experience informs the publication. Read his <a className="font-semibold underline underline-offset-4" href="/author/chesly-silaule">Insights author profile and articles</a>.</p>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-navy/75 dark:text-white/75">
            <li><a className="font-semibold underline underline-offset-4" href="https://chesly.tech/">Chesly.Tech</a> — the client-facing creative studio for websites, branding and digital projects.</li>
            <li><a className="font-semibold underline underline-offset-4" href="https://www.digitalizedart.tech/about">Digitalized Art (Pty) Ltd</a> — the South African operating company, established in 2013.</li>
          </ul>
          </div>
        </div>
      </section>

      {/* ── BBBEE & Compliance ─────────────────────────────────────── */}
      <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Compliance &amp; Transformation</p>
          <h2 className="mt-2 text-2xl font-bold text-navy dark:text-white sm:text-3xl">
            {s.about_bbbee_heading || "BBBEE & Compliance"}
          </h2>
          <p className="mt-4 leading-relaxed text-navy/75 dark:text-white/75">
            {s.about_bbbee_text || `${siteConfig.name} is published under Digitalized Art (Pty) Ltd and its community initiative, Yinhla Cares — both 100% South African-owned and independently operated, and both rated BBBEE Level 1. The formal affidavit will be issued once the current tax return has been filed, and can be supplied on request from that point.`}
          </p>
          <div className="mt-6 flex gap-8">
            <div>
              <p className="text-2xl font-bold text-gold">Level 1</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-navy/60 dark:text-white/60">BBBEE Status</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gold">100%</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-navy/60 dark:text-white/60">SA Owned</p>
            </div>
          </div>
        </div>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.about_bbbee_image || DEFAULT_IMAGES.compliance}
            alt="BBBEE and compliance"
            className="w-full"
          />
        </div>
      </section>

      <section className="container-page py-12">
        <h2 className="text-2xl font-bold text-navy dark:text-white">How we research and update guides</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-navy/75 dark:text-white/75">Our aim is to answer practical business questions with South African context, useful examples and actionable next steps. Where information depends on software features, pricing or regulation, we aim to reference the relevant provider or official source, note the date checked and distinguish worked examples from observed facts. Features, fees and rules can change, so check the current source before acting. We review time-sensitive content as new information becomes available and welcome corrections from readers.</p>
      </section>

      {/* ── Newsletter (replaces the old plain Contact block) ────────── */}
      <Newsletter />
    </div>
  );
}
