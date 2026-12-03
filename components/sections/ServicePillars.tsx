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

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {servicePillars.map((pillar, index) => (
            <Reveal key={pillar.id} delayMs={index * 80} className="flex">
              <Link
                href={`/services/${pillar.id}`}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-surface-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/55 hover:shadow-md"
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

                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <h3 className="font-serif text-lg font-semibold text-navy-900 sm:text-xl">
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
