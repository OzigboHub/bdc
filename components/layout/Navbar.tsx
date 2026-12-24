"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/contactLinks";
import { BdcLogo } from "@/components/ui/BdcLogo";
import {
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";

const WHATSAPP_NAV_MESSAGE =
  "Hello BDHS, I would like to speak with your care coordination team.";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-900/10 bg-surface-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
          onClick={() => setMobileOpen(false)}
        >
          <BdcLogo variant="light" className="shrink-0" />
          <div className="leading-tight">
            <span className="block font-serif text-base font-extrabold leading-snug tracking-tight text-navy-900 sm:text-xl lg:text-[1.35rem]">
              {siteConfig.brandName}
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-700 sm:text-xs">
              {siteConfig.tagline}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {siteConfig.navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-8"
                    : "text-navy-900/75 hover:text-navy-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildTelUrl()}
            className="hidden items-center gap-1.5 rounded-lg border border-navy-900/15 px-3 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-navy-900/30 hover:bg-surface-subtle xl:inline-flex"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-gold-600" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={buildWhatsAppUrl(WHATSAPP_NAV_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Contact on WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-navy-900/15 p-2 text-navy-900 lg:hidden"
        >
          {mobileOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="animate-slide-down border-t border-navy-900/10 bg-surface-white px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {siteConfig.navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-surface-cream font-semibold text-navy-900"
                      : "text-navy-900/80 hover:bg-surface-subtle"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-navy-900/10 pt-4">
            <a
              href={buildWhatsAppUrl(WHATSAPP_NAV_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Contact on WhatsApp</span>
            </a>
            <a
              href={buildTelUrl()}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-900/20 px-4 py-2.5 text-sm font-semibold text-navy-900"
            >
              <PhoneIcon className="h-4 w-4 text-gold-600" />
              <span>Call 24/7 Line ({siteConfig.phoneDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
