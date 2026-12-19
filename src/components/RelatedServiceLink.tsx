"use client";

export default function RelatedServiceLink({ href, before, label, after }: {
  href: string; before: string; label: string; after: string;
}) {
  function track() {
    try {
      if (localStorage.getItem("ct_cookie_consent") !== "granted") return;
      const w = window as Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
      const params = { source_path: window.location.pathname, link_url: href, link_text: label };
      if (typeof w.gtag === "function") {
        w.gtag("event", "insights_service_click", params);
      } else if (Array.isArray(w.dataLayer)) {
        w.dataLayer.push({ event: "insights_service_click", ...params });
      }
    } catch {
      // Tracking must never prevent a reader from following the link.
    }
  }

  return (
    <p className="my-6 border-l-2 border-gold pl-4 text-sm leading-relaxed text-navy/80 dark:text-white/80">
      {before}{" "}<a href={href} onClick={track} className="font-semibold text-gold underline underline-offset-2">{label}</a>{after}
      {" "}<span className="text-xs text-navy/60 dark:text-white/60">Service by Chesly.tech.</span>
    </p>
  );
}
