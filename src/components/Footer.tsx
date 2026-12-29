"use client";

import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import SocialLinks from "./SocialLinks";
import { Mail, Phone, MapPin, Clock, UserRound } from "lucide-react";

export default function Footer({ settings }: { settings?: Record<string, string> }) {
  // Admin > Settings overrides — fall back to siteConfig.ts when unset.
  const logoFooter = settings?.logo_footer_url || siteConfig.branding.logoFooter;
  const about = settings?.footer_about || siteConfig.footer.about;
  const contactEmail = settings?.contact_email || siteConfig.contact.email;
  const contactPhone = settings?.contact_phone || siteConfig.contact.phone;
  const savedLocation = settings?.contact_location?.trim();
  // Normalise the previous default without disabling later CMS customisation.
  const contactLocation = !savedLocation || /^(Gauteng, South Africa|Johannesburg, Gauteng, South Africa|Johannesburg, South Africa)$/i.test(savedLocation) ? siteConfig.contact.location : savedLocation;
  const contactHours = settings?.contact_hours || siteConfig.contact.hours;

  return (
    <footer className="relative bg-footer text-white">
      <div className="container-page grid gap-8 py-5 md:grid-cols-2 lg:grid-cols-[380px_1fr_1fr_1fr]">
        {/* Column 1 — Company */}
        <div>
          <Image
            src={logoFooter}
            alt={`${siteConfig.shortName} logo`}
            width={168}
            height={42}
            className="h-9 w-auto"
          />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            {about}
          </p>
          <a
            href={siteConfig.footer.ctaButton.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 bg-gold px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-light"
          >
            {siteConfig.footer.ctaButton.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Column 2 — Services */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold">
            Our Services
          </h3>
          <ul className="space-y-2 text-sm text-white/60">
            {siteConfig.footer.services.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Resources */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold">
            Resources
          </h3>
          <ul className="space-y-2 text-sm text-white/60" aria-label="Footer navigation">
            {siteConfig.footer.resources.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 — Contact */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gold">
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </h3>
          <ul className="space-y-2.5 text-sm text-white/60">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${contactEmail}`} className="break-all transition-colors hover:text-white">{contactEmail}</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`tel:${contactPhone.replace(/\s+/g, "")}`} className="transition-colors hover:text-white">{contactPhone}</a>
            </li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><span>{contactLocation}</span></li>
            <li className="flex items-start gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><span>{contactHours}</span></li>
            <li className="flex items-center gap-2">
              <UserRound className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href="https://chesly.tech/founder/" className="transition-colors hover:text-white">Meet the founder <span aria-hidden="true">→</span></a>
            </li>
          </ul>
          <SocialLinks variant="light" className="mt-4 gap-1.5" iconSize="h-8 w-8" settings={settings} />
        </div>
      </div>

      <div className="bg-footer-copyright">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-5 text-center text-xs text-white/60 lg:justify-between lg:text-left">
          <p>{siteConfig.copyright}</p>
          <p>
            Operated by{" "}
            <a href="https://www.digitalizedart.tech/" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
              Digitalized Art (Pty) Ltd
            </a>
            {" · Designed & Developed by "}<a href="https://chesly.tech/" className="text-gold hover:underline">Chesly.Tech</a>
          </p>
          <nav aria-label="Footer quick links" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 lg:justify-end">
            <Link href="/contact" className="hover:text-gold">Contact Us</Link>
            {siteConfig.footer.legal.map((item) => (
              <span key={item.href} className="inline-flex items-center gap-3">
                <span aria-hidden="true">·</span>
                <Link href={item.href} className="hover:text-gold">{item.label}</Link>
              </span>
            ))}
            <span className="inline-flex items-center gap-3"><span aria-hidden="true">·</span><Link href="/rss.xml" className="hover:text-gold">RSS Feed</Link></span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
