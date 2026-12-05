import Link from "next/link";
import { trustPillars } from "@/data/services";
import { ArrowRightIcon, TrustIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <section className="border-y border-gold-500/20 bg-surface-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                Why Choose BDHS
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
                Why Families Choose BDHS
              </h2>
            </div>
            <Link
              href="/about"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
            >
              <span>About us</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {trustPillars.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 60} className="flex">
              <div className="flex w-full items-center gap-3 rounded-2xl border border-gold-500/25 bg-surface-white px-4 py-3.5 shadow-xs">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-cream text-gold-600 ring-1 ring-gold-500/20">
                  <TrustIcon name={item.icon} className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold leading-snug text-navy-900">
                  {item.title}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
