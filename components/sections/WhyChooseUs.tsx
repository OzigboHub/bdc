import { trustPillars } from "@/data/services";
import { TrustIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <section className="border-y border-gold-500/20 bg-surface-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
              Why Choose BDC
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Clinical Discipline Paired With Family Warmth
            </h2>
            <p className="mt-3 text-base text-navy-900/75">
              Every placement is backed by vetted training, dignified care, and
              clear communication with families at home and abroad.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {trustPillars.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 80}>
              <div className="group border-t border-gold-500/35 pt-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-white text-gold-600 shadow-xs ring-1 ring-gold-500/25 transition-transform duration-300 group-hover:scale-105">
                    <TrustIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-navy-900">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-navy-900/75">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
