import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { caregiverCommitments } from "@/data/about";
import { careArrangements, servicePillars } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/contactLinks";
import {
  ArrowRightIcon,
  CheckIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services & Caregiver Training",
  description:
    "Explore Hospital Admission Bedside Care, Home Care Services, Elder Care Services, and Professional Caregiver Training across Nigeria.",
};

export default function ServicesPage() {
  return (
    <div className="bg-surface-white">
      <section className="border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white py-8 sm:py-14">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-700">
            Our Services
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">
            Care &amp; Training Services
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-3 hidden max-w-xl text-base text-navy-900/75 sm:block sm:text-lg">
            Select a service to see what is included and book 24/7.
          </p>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {servicePillars.map((pillar, index) => (
              <Reveal key={pillar.id} delayMs={index * 70} className="flex">
                <Link
                  id={pillar.id}
                  href={`/services/${pillar.id}`}
                  className="group flex w-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-surface-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/55 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-cream">
                    <Image
                      src={pillar.image.src}
                      alt={pillar.image.alt}
                      fill
                      sizes="(min-width: 640px) 48vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                        {pillar.category}
                      </p>
                      <h2 className="mt-1.5 font-serif text-lg font-semibold text-navy-900 sm:text-xl">
                        {pillar.shortTitle}
                      </h2>
                      <p className="mt-1.5 text-sm text-navy-900/75">
                        {pillar.teaser}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-gold-700">
                      <span>{pillar.exploreLabel}</span>
                      <ArrowRightIcon className="h-4 w-4 text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gold-500/20 bg-surface-cream py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  Care Arrangements
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
                  Daily Care &amp; Live-In Care
                </h2>
              </div>
              <Link
                href="/contact?tab=care"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
              >
                <span>Request full details &amp; quote</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {careArrangements.map((arrangement, index) => (
              <Reveal key={arrangement.id} delayMs={index * 70} className="flex">
                <div className="flex w-full flex-col justify-between rounded-2xl border border-gold-500/25 bg-surface-white p-5 shadow-xs sm:p-6">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-900 sm:text-xl">
                      {arrangement.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                      {arrangement.summary}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-medium text-gold-700">
                    Contact BDHS directly for shift arrangements and personalized
                    quotes.
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gold-500/20 bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  For Families &amp; Clients
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
                  Our Caregiver Promise
                </h2>
              </div>
              <Link
                href="/equipment"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
              >
                <span>Hospital Equipment</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {caregiverCommitments.map((commitment, index) => (
              <Reveal key={commitment.title} delayMs={index * 70} className="flex">
                <div className="w-full rounded-2xl border border-gold-500/25 bg-surface-cream/60 p-5 shadow-xs">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-surface-white text-gold-600 ring-1 ring-gold-500/25">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-navy-900 sm:text-lg">
                    {commitment.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                    {commitment.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gold-500/20 bg-surface-cream py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-gold-500/35 bg-surface-white p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                  Not sure which care plan fits?
                </h2>
                <p className="mt-1 text-sm text-navy-900/75 sm:text-base">
                  Message us on WhatsApp or send a quick inquiry.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    "Hello BDHS, I would like help choosing the right care or training option.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-500/55 bg-surface-white px-5 py-3 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-surface-cream"
                >
                  <span>Quick Inquiry</span>
                  <ArrowRightIcon className="h-4 w-4 text-gold-600" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
