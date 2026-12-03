import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/contactLinks";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-fade-up inline-flex items-center gap-3 font-serif text-sm italic text-gold-700">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gold-500/70"
            />
            <span>{siteConfig.tagline}</span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gold-500/70"
            />
          </p>

          <h1 className="animate-fade-up animate-delay-100 mt-4 font-serif text-3xl font-semibold leading-[1.14] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.25rem]">
            Reliable Professional Care for Your Loved Ones in Nigeria — When You
            Cannot Be There Yourself.
          </h1>

          <p className="animate-fade-up animate-delay-200 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-navy-900/75 sm:text-lg">
            Empathetic, 24/7 hospital bedside, home, and elder care across
            Nigeria—delivered by caregivers professionally trained to global
            standards.
          </p>

          <div className="animate-fade-up animate-delay-300 mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={buildWhatsAppUrl(
                "Hello BDC, I would like to book professional care for a loved one in Nigeria.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover active:translate-y-0 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Book Care on WhatsApp</span>
            </a>

            <a
              href={buildTelUrl()}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-gold-500/60 bg-surface-white px-6 py-3.5 text-base font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-surface-cream active:translate-y-0 sm:w-auto"
            >
              <PhoneIcon className="h-5 w-5 text-gold-600" />
              <span>Call 24/7 &middot; {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="animate-fade-up animate-delay-300 mx-auto mt-10 max-w-5xl sm:mt-12">
          <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-gold-500/30 bg-surface-cream shadow-lg shadow-navy-900/5 sm:aspect-[21/9]">
            <Image
              src="/images/hero-care.jpg"
              alt="BDC caregiver providing empathetic bedside support to an elderly loved one in Nigeria"
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-t from-navy-900/45 via-navy-900/10 to-transparent sm:block"
            />
            <div className="absolute bottom-4 left-4 right-4 hidden items-center justify-between gap-4 rounded-2xl border border-gold-500/30 bg-surface-white/92 px-5 py-3 text-xs font-medium text-navy-900 shadow-sm backdrop-blur-md sm:flex">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>24/7 Care Desk</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                <span>Timely Shift Reports</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                <span>{siteConfig.coverageNote}</span>
              </div>
              <span className="shrink-0 font-semibold text-gold-700">
                Intl: {siteConfig.phoneE164}
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border border-gold-500/25 bg-surface-cream px-4 py-2.5 text-center text-xs font-medium text-navy-900 sm:hidden">
            <span>24/7 Care Desk</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold-500" />
            <span>Timely Shift Reports</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold-500" />
            <span>Nationwide Across Nigeria</span>
          </div>
        </div>
      </div>
    </section>
  );
}
