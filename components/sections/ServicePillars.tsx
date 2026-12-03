import Image from "next/image";
import Link from "next/link";
import { servicePillars } from "@/data/services";
import { ArrowRightIcon, CheckIcon, ServiceIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function ServicePillars() {
  return (
    <section className="bg-surface-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                Core Offerings
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Four Pillars of Care &amp; Professional Training
              </h2>
              <p className="mt-3 text-base text-navy-900/75">
                From round-the-clock hospital bedside monitoring to hands-on
                caregiver training built to international standards.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-navy-800"
            >
              <span>Explore full service details</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {servicePillars.map((pillar, index) => (
            <Reveal key={pillar.id} delayMs={index * 90} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-surface-cream shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900/10">
                  <Image
                    src={pillar.image.src}
                    alt={pillar.image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-500 transition-transform duration-300 group-hover:scale-105">
                        <ServiceIcon name={pillar.icon} className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-gold-500/15 px-2.5 py-1 text-xs font-semibold text-navy-900">
                        {pillar.category}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-semibold text-navy-900">
                      {pillar.shortTitle}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-navy-900/75">
                      {pillar.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-navy-900/10 pt-4 text-xs text-navy-900/85">
                      {pillar.items.slice(0, 3).map((item) => (
                        <li key={item.title} className="flex items-start gap-2">
                          <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
                          <span>{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href={`/services#${pillar.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-gold-700"
                    >
                      <span>View details</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
