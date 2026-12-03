import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { servicePillars } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import {
  buildServiceMailtoUrl,
  buildServiceWhatsAppUrl,
} from "@/lib/contactLinks";
import {
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  ServiceIcon,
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
      <section className="border-b border-gold-500/25 bg-surface-cream py-14 text-navy-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-700">
            {siteConfig.brandName}
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Care Services &amp; Professional Caregiver Training
          </h1>
          <p className="animate-fade-up animate-delay-200 mt-4 max-w-2xl text-base leading-relaxed text-navy-900/75 sm:text-lg">
            Select any of our four core pillars to open its dedicated page or
            inquire directly on WhatsApp or Email for our 24/7 coordination
            desk.
          </p>

          <div className="animate-fade-up animate-delay-300 mt-8 flex flex-wrap gap-2.5">
            {servicePillars.map((pillar) => (
              <Link
                key={pillar.id}
                href={`/services/${pillar.id}`}
                className="rounded-full border border-gold-500/45 bg-surface-white px-4 py-2 text-xs font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:text-gold-700 sm:text-sm"
              >
                {pillar.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {servicePillars.map((pillar, index) => {
          const contactHref =
            pillar.inquiryTarget === "training"
              ? "/contact?tab=training"
              : `/contact?tab=care&service=${encodeURIComponent(
                  pillar.preselectService ?? "Hospital Bedside Care",
                )}`;

          return (
            <Reveal key={pillar.id} delayMs={index * 60}>
              <article
                id={pillar.id}
                className="group scroll-mt-24 rounded-3xl border border-navy-900/10 bg-surface-cream p-6 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-gold-500 transition-transform duration-300 group-hover:scale-105">
                        <ServiceIcon name={pillar.icon} className="h-6 w-6" />
                      </span>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                          Pillar 0{index + 1} &bull; {pillar.category}
                        </span>
                        <h2 className="font-serif text-2xl font-semibold text-navy-900 sm:text-3xl">
                          {pillar.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                      {pillar.summary}
                    </p>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <a
                        href={buildServiceWhatsAppUrl(pillar.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>{pillar.ctaLabel}</span>
                      </a>

                      <a
                        href={buildServiceMailtoUrl(pillar.title)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-surface-white px-5 py-3 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-900/40"
                      >
                        <MailIcon className="h-4 w-4 text-gold-600" />
                        <span>Inquire via Email</span>
                      </a>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                      <Link
                        href={`/services/${pillar.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
                      >
                        <span>View Dedicated Page</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                      <Link
                        href={contactHref}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-900/75 hover:text-navy-900"
                      >
                        <span>Smart Inquiry Builder</span>
                        <ArrowRightIcon className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-navy-900/10 bg-navy-900/5">
                      <Image
                        src={pillar.image.src}
                        alt={pillar.image.alt}
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="rounded-2xl border border-navy-900/10 bg-surface-white p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                        What Is Included
                      </h3>
                      <ul className="mt-4 space-y-3.5">
                        {pillar.items.map((item) => (
                          <li
                            key={item.title}
                            className="flex items-start gap-3 border-b border-navy-900/5 pb-3 last:border-b-0 last:pb-0"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-navy-900">
                              <CheckIcon className="h-3.5 w-3.5 text-gold-600" />
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-navy-900 sm:text-base">
                                {item.title}
                              </p>
                              {item.description && (
                                <p className="mt-1 text-sm leading-relaxed text-navy-900/75">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
}
