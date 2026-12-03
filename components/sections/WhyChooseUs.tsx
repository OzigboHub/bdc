import { trustPillars } from "@/data/services";
import { TrustIcon } from "@/components/ui/Icons";

export function WhyChooseUs() {
  return (
    <section className="border-y border-navy-900/10 bg-surface-subtle py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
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

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustPillars.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-navy-900/10 bg-surface-white p-6 shadow-sm"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-navy-900">
                <TrustIcon name={item.icon} className="h-6 w-6 text-gold-600" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
