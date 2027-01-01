import { cache } from "react";
import { createPublicClient } from "./supabase/public";
import type { Page } from "@/types";

// These three public legal pages are also stored in the CMS. Keep a small
// published fallback so a temporary Supabase quota/network failure during a
// production build cannot permanently prerender them as 404 pages.
const FALLBACK_PAGES: Record<string, Page> = {
  disclaimer: {
    id: "7d601021-db92-4a8a-84a1-fc3907696f72",
    title: "Disclaimer",
    slug: "disclaimer",
    status: "published",
    seo_title: "Disclaimer",
    body: "<p>The information on Chesly.Tech Insights is provided in good faith, for general informational purposes only. Chesly.Tech makes no warranty regarding the accuracy, adequacy, or completeness of any content, including AI-related, financial, or business commentary.</p><p>Any action you take based on information found on this site is strictly at your own risk. Chesly.Tech will not be liable for any losses or damages related to the use of this website.</p>",
    created_at: "2026-08-18T17:07:21.914142Z",
    updated_at: "2026-08-18T17:07:21.914142Z",
  },
  privacy: {
    id: "290ac2c5-a7a0-4635-a7e7-28fe601df4f3",
    title: "Privacy Policy",
    slug: "privacy",
    status: "published",
    seo_title: "Privacy Policy",
    body: "<p>Last updated: 18 August 2026</p><p>Chesly.Tech Insights (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains what information we collect and how we use it.</p><h2>Information We Collect</h2><ul><li>Contact details you submit voluntarily (name, email, message).</li><li>Newsletter sign-up email addresses.</li><li>Standard analytics data (pages visited, device type, approximate location).</li></ul><h2>How We Use Information</h2><p>We use collected information to respond to enquiries, send newsletters you&rsquo;ve subscribed to, and improve site content and performance.</p><h2>Third-Party Services</h2><p>We may use Google Analytics, Google Search Console, Microsoft Clarity, and similar tools to understand site usage. These services may set cookies in your browser.</p><h2>Your Rights</h2><p>You may request access to, correction of, or deletion of your personal data by emailing <a href=&quot;mailto:hello@chesly.tech&quot;>hello@chesly.tech</a>.</p><h2>Contact</h2><p>Chesly Silaule — hello@chesly.tech</p>",
    created_at: "2026-08-18T17:07:21.914142Z",
    updated_at: "2026-08-18T17:07:21.914142Z",
  },
  terms: {
    id: "103444e8-faf1-4454-8805-0cd72aef6ed9",
    title: "Terms of Use",
    slug: "terms",
    status: "published",
    seo_title: "Terms of Use",
    body: "<p>Last updated: 18 August 2026</p><p>By accessing Chesly.Tech Insights, you agree to these terms. Content is provided for informational purposes only and does not constitute professional, financial, or legal advice.</p><h2 id=&quot;refunds&quot;>Refunds &amp; Digital Products</h2><p>All products sold on Chesly.Tech are digital downloads delivered instantly. Because of this, we do not offer refunds once a file has been downloaded. If a product is genuinely faulty (a corrupted or broken file) or you were accidentally charged twice for the same item, contact us and we&rsquo;ll sort it out on a case-by-case basis.</p><h2>Intellectual Property</h2><p>All content is owned by Chesly Silaule / Chesly.Tech unless otherwise credited, and may not be reproduced without permission.</p><h2>Limitation of Liability</h2><p>Chesly.Tech is not liable for decisions made based on content published on this site. Always do your own research before making business, technical, or financial decisions.</p><h2>Contact</h2><p>Chesly Silaule — hello@chesly.tech</p>",
    created_at: "2026-08-18T17:07:21.914142Z",
    updated_at: "2026-08-18T17:07:21.914142Z",
  },
};

export const getPageBySlug = cache(async (slug: string): Promise<Page | null> => {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("pages")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single();
    if (!error && data) return data as Page;
  } catch {
    // Fall through to the last published public copy below.
  }

  return FALLBACK_PAGES[slug.toLowerCase()] ?? null;
});
