import Link from "next/link";
import { hospitalEquipmentCategories } from "@/data/equipment";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function HospitalEquipmentBanner() {
  return (
    <section className="border-t border-gold-500/20 bg-surface-cream py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-gold-500/35 bg-surface-white p-6 shadow-xs sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                Hospital Equipment
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                Medical &amp; Home Care Equipment
              </h2>
              <p className="mt-2 text-sm text-navy-900/75 sm:text-base">
                Medical equipment sales and community or rural donations across
                Nigeria—from hospital beds to mobility aids—with guidance from
                BDHS.
              </p>

              <div className="mt-4 hidden flex-wrap gap-2 sm:flex">
                {hospitalEquipmentCategories.map((category) => (
                  <span
                    key={category.id}
                    className="rounded-full border border-gold-500/35 bg-surface-cream px-3 py-1 text-xs font-semibold text-navy-900"
                  >
                    {category.title}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <Link
                href="/equipment"
                className="group inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
              >
                <span>Explore Equipment</span>
                <ArrowRightIcon className="h-4 w-4 text-gold-500 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
