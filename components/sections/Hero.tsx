import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/contactLinks";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function Hero() {
  return (
    <section className="overflow-hidden border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="animate-fade-up text-sm font-extrabold uppercase tracking-[0.14em] text-navy-900 sm:text-base">
            {siteConfig.brandName}
          </p>
          <p className="animate-fade-up animate-delay-100 mt-1.5 font-serif text-sm italic text-gold-700">
            {siteConfig.tagline}
          </p>

          <h1 className="animate-fade-up animate-delay-100 mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">
            Trusted Care for Loved Ones in Nigeria.
          </h1>

          <p className="animate-fade-up animate-delay-200 mx-auto mt-3 hidden max-w-xl text-base text-navy-900/75 sm:block sm:text-lg">
            24/7 hospital bedside, home, and elder care — wherever you are.
          </p>

          <div className="animate-fade-up animate-delay-300 mt-6 hidden items-center justify-center gap-3 sm:flex sm:flex-row">
            <a
              href={buildWhatsAppUrl(
                "Hello BDHS, I would like to book professional care for a loved one in Nigeria.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover active:translate-y-0 sm:w-auto sm:text-base"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Book on WhatsApp</span>
            </a>

            <a
              href={buildTelUrl()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-500/60 bg-surface-white px-6 py-3 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-surface-cream active:translate-y-0 sm:w-auto sm:text-base"
            >
              <PhoneIcon className="h-4 w-4 text-gold-600" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="animate-fade-up animate-delay-300 mx-auto mt-6 max-w-5xl sm:mt-10">
          <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold-500/25 bg-surface-cream shadow-md sm:aspect-[21/9] sm:rounded-3xl">
            <Image
              src="/images/hero-care.jpg"
              alt="BDHS caregiver providing empathetic bedside support to an elderly loved one in Nigeria"
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
