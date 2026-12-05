import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function DiasporaAndTrainingBanner() {
  return (
    <section className="bg-surface-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal delayMs={0} className="flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-gold-500/40 bg-surface-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7">
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                  Book Care from Abroad
                </h2>
                <p className="mt-2 text-sm text-navy-900/75 sm:text-base">
                  Arrange 24/7 care in Nigeria with timely family updates.
                </p>
              </div>

              <div className="mt-5">
                <Link
                  href="/contact?tab=care"
                  className="group inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  <span>Start Care Inquiry</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-navy-900/10 bg-surface-cream p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7">
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                  Train With BDHS
                </h2>
                <p className="mt-2 text-sm text-navy-900/75 sm:text-base">
                  Hands-on caregiver training for work in Nigeria and abroad.
                </p>
              </div>

              <div className="mt-5">
                <Link
                  href="/contact?tab=training"
                  className="group inline-flex items-center gap-2 rounded-xl border border-gold-500/55 bg-surface-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600"
                >
                  <span>Apply for Training</span>
                  <ArrowRightIcon className="h-4 w-4 text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
