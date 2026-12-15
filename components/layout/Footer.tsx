import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
} from "@/lib/contactLinks";
import { BdcLogo } from "@/components/ui/BdcLogo";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-gold-500/25 bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <BdcLogo variant="dark" className="shrink-0" />
              <div>
                <p className="text-base font-bold text-white">
                  {siteConfig.brandName}
                </p>
                <p className="font-serif text-sm italic text-gold-500">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md font-serif text-lg leading-relaxed text-gold-500/95">
              &ldquo;{siteConfig.footerTagline}&rdquo;
            </p>
            <p className="mt-3 text-sm text-white/75">
              {siteConfig.coverageNote}
            </p>
            <p className="mt-1.5 text-xs text-white/65">
              {siteConfig.registrationNote}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gold-500">
              Explore BDHS
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 transition-colors hover:text-gold-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gold-500">
              24/7 Direct Contacts
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildTelUrl()}
                  className="inline-flex items-center gap-2.5 text-white/85 transition-colors hover:text-gold-500"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0 text-gold-500" />
                  <span>{siteConfig.phoneDisplay} (24/7 Line)</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Hello BDHS, I would like to inquire about care or training.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/85 transition-colors hover:text-whatsapp"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                  <span>WhatsApp: {siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildMailtoUrl(
                    "BDHS Inquiry",
                    "Hello Bulah Diaspora Healthcare Services Team,",
                  )}
                  className="inline-flex items-center gap-2.5 break-all text-white/85 transition-colors hover:text-gold-500"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-gold-500" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p>
            International callers dial{" "}
            <span className="font-semibold text-white/85">
              {siteConfig.phoneE164}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
