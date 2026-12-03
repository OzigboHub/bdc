import Image from "next/image";
import Link from "next/link";
import { servicePillars } from "@/data/services";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function ServicePillars() {
  return (
    <section className="bg-surface-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                Our Services
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
                How Can We Help?
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
            >
              <span>View all</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5">
          {servicePillars.map((pillar, index) => (
            <Reveal key={pillar.id} delayMs={index * 80} className="flex">
              <Link
                href={`/services/${pillar.id}`}
                className="group flex w-full flex-row items-center gap-3.5 overflow-hidden rounded-2xl border border-navy-900/10 bg-surface-white p-2.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/55 hover:shadow-md sm:flex-col sm:items-stretch sm:gap-0 sm:p-0"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-cream sm:aspect-[16/10] sm:h-auto sm:w-full sm:rounded-none">
                  <Image
                    src={pillar.image.src}
                    alt={pillar.image.alt}
                    fill
                    sizes="(min-width: 640px) 48vw, 56px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-between gap-3 pr-1.5 sm:flex-none sm:px-5 sm:py-4">
                  <h3 className="font-serif text-base font-semibold leading-snug text-navy-900 sm:text-xl">
                    {pillar.shortTitle}
                  </h3>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
