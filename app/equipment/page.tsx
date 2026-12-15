import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { hospitalEquipmentCategories } from "@/data/equipment";
import { buildServiceWhatsAppUrl } from "@/lib/contactLinks";
import {
  ArrowRightIcon,
  CheckIcon,
  EquipmentIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Hospital Equipment",
  description:
    "Explore hospital beds, mobility aids, patient monitoring, and home recovery equipment supplied across Nigeria with guidance from BDHS.",
};

export default function EquipmentPage() {
  return (
    <div className="bg-surface-white">
      <section className="border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white py-8 sm:py-14">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-700">
            Hospital Equipment
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">
            Hospital &amp; Home Care Equipment
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-3 hidden max-w-xl text-base text-navy-900/75 sm:block sm:text-lg">
            Medical equipment sales and community or rural donations across
            Nigeria — with guidance from BDHS.
          </p>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {hospitalEquipmentCategories.map((category, index) => (
              <Reveal key={category.id} delayMs={index * 70} className="flex">
                <article
                  id={category.id}
                  className="group flex w-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-gold-500/25 bg-surface-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/55 hover:shadow-md sm:p-6"
                >
                  {category.image && (
                    <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface-cream">
                      <Image
                        src={category.image.src}
                        alt={category.image.alt}
                        fill
                        sizes="(min-width: 640px) 48vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-cream text-gold-600 ring-1 ring-gold-500/25">
                      <EquipmentIcon name={category.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-serif text-lg font-semibold text-navy-900 sm:text-xl">
                        {category.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-900/75">
                        {category.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-navy-900/10 pt-4">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-navy-900/85"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/20">
                          <CheckIcon className="h-3 w-3 text-gold-600" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120}>
            <div className="mt-8 rounded-2xl border border-gold-500/30 bg-surface-cream/60 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                Sales &amp; Impact
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                Equipment Sales &amp; Community / Rural Donations
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/75 sm:text-base">
                Alongside direct medical equipment sales for homes and care
                facilities, BDHS partners with families, sponsors, and
                organizations to support community and rural hospital equipment
                donations across Nigeria. Contact our team directly for quotes
                or donation inquiries.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-gold-500/20 bg-surface-cream py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-gold-500/35 bg-surface-white p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                  Need Hospital Equipment?
                </h2>
                <p className="mt-1 text-sm text-navy-900/75 sm:text-base">
                  Message BDHS on WhatsApp or send a quick inquiry for
                  availability and delivery.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
                <a
                  href={buildServiceWhatsAppUrl("Hospital Equipment")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  href={`/contact?tab=care&service=${encodeURIComponent("Hospital Equipment")}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-500/55 bg-surface-white px-5 py-3 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-surface-cream"
                >
                  <span>Quick Inquiry</span>
                  <ArrowRightIcon className="h-4 w-4 text-gold-600" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
