import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/contactLinks";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(19,49,92,0.9),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-800/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-500">
              {siteConfig.tagline} &bull; {siteConfig.coverageNote}
            </span>

            <h1 className="animate-fade-up animate-delay-100 mt-6 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Reliable Professional Care for Your Loved Ones in Nigeria — When
              You Cannot Be There Yourself.
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Empathetic, 24/7 hospital bedside, home, and elder care across
              Nigeria—delivered by caregivers professionally trained to global
              standards.
            </p>

            <div className="animate-fade-up animate-delay-300 mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={buildWhatsAppUrl(
                  "Hello BDC, I would like to book professional care for a loved one in Nigeria.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover active:translate-y-0"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Book Care on WhatsApp</span>
              </a>

              <a
                href={buildTelUrl()}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-gold-500/50 bg-navy-800/70 px-6 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500 hover:bg-navy-800 active:translate-y-0"
              >
                <PhoneIcon className="h-5 w-5 text-gold-500" />
                <span>Call 24/7 Line ({siteConfig.phoneDisplay})</span>
              </a>
            </div>

            <div className="animate-fade-up animate-delay-400 mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/75">
              <Link
                href="/contact?tab=care"
                className="group inline-flex items-center gap-1.5 font-medium text-gold-500 transition-colors hover:text-white"
              >
                <span>Build a structured care inquiry</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact?tab=training"
                className="group inline-flex items-center gap-1.5 font-medium text-white/85 transition-colors hover:text-gold-500"
              >
                <span>Apply for caregiver training</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="animate-fade-up animate-delay-200 lg:col-span-5">
            <div className="group overflow-hidden rounded-2xl border border-gold-500/25 bg-navy-800/90 shadow-xl transition-shadow duration-300 hover:shadow-2xl">
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src="/images/hero-care.jpg"
                  alt="BDC caregiver providing empathetic bedside support to an elderly loved one in Nigeria"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-800/80 via-transparent to-transparent"
                />
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-500">
                  Built for Diaspora &amp; Local Families
                </p>
                <h2 className="mt-2 font-serif text-xl font-semibold text-white">
                  {siteConfig.footerTagline}
                </h2>
                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-white/75">Care Desk Availability</dt>
                    <dd className="font-semibold text-white">24/7 Dispatch</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-white/75">Family Communication</dt>
                    <dd className="font-semibold text-white">
                      Timely Shift Reports
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-white/75">International Dialing</dt>
                    <dd className="font-semibold text-gold-500">
                      {siteConfig.phoneE164}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-white/75">Caregiver Academy</dt>
                    <dd className="font-semibold text-white">
                      Local &amp; Global Readiness
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
