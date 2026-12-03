import Image from "next/image";
import Link from "next/link";
import { servicePillars } from "@/data/services";
import { ArrowRightIcon, ServiceIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function ServicePillars() {
  return (
    <section className="bg-surface-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                Core Offerings
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Four Pillars of Care &amp; Training
              </h2>
              <p className="mt-3 text-base text-navy-900/75">
                Choose any care service or training pathway below to view full
                details on its dedicated page.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
            >
              <span>View full services directory</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {servicePillars.map((pillar, index) => (
            <Reveal key={pillar.id} delayMs={index * 90} className="flex">
              <Link
                href={`/services/${pillar.id}`}
                className="group flex w-full flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-surface-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/55 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-cream">
                  <Image
                    src={pillar.image.src}
                    alt={pillar.image.alt}
                    fill
                    sizes="(min-width: 768px) 48vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                        {pillar.category}
                      </span>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-cream text-gold-600 ring-1 ring-gold-500/25 transition-transform duration-300 group-hover:scale-105">
                        <ServiceIcon name={pillar.icon} className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-navy-900">
                      {pillar.shortTitle}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-navy-900/75 sm:text-base">
                      {pillar.teaser}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-gold-500/20 pt-4">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors group-hover:text-gold-700">
                      <span>{pillar.exploreLabel}</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
