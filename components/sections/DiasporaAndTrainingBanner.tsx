import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/contactLinks";
import {
  ArrowRightIcon,
  GlobeIcon,
  ServiceIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function DiasporaAndTrainingBanner() {
  return (
    <section className="bg-surface-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal delayMs={0} className="flex">
            <div className="group flex w-full flex-col overflow-hidden rounded-2xl bg-navy-900 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/diaspora-connection.jpg"
                  alt="Elderly loved one smiling during a family video call beside a BDC caregiver in Nigeria"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-800 px-3 py-1 text-xs font-semibold text-gold-500">
                    <GlobeIcon className="h-3.5 w-3.5" />
                    <span>For Diaspora Families</span>
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-semibold sm:text-3xl">
                    Book Care from Abroad
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                    Whether you live in the UK, US, Canada, or across Europe, you
                    can arrange vetted 24/7 hospital bedside, home, or elder care
                    in Nigeria remotely—backed by accurate shift reports and
                    direct coordination.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      "Hello BDC, I am contacting from abroad to arrange care for a loved one in Nigeria.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Arrange Care on WhatsApp</span>
                  </a>
                  <Link
                    href="/contact?tab=care"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-500 hover:text-gold-500"
                  >
                    <span>Open Care Inquiry Form</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="flex">
            <div className="group flex w-full flex-col overflow-hidden rounded-2xl border border-gold-500/35 bg-surface-cream text-navy-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/service-caregiver-training.jpg"
                  alt="Senior clinical instructor training aspiring BDC caregivers in hands-on bedside skills"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold text-navy-900">
                    <ServiceIcon
                      name="training"
                      className="h-3.5 w-3.5 text-gold-600"
                    />
                    <span>For Aspiring Caregivers</span>
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-semibold sm:text-3xl">
                    Train &amp; Grow With BDC
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                    Join our hands-on professional caregiver training
                    program—built to equip trainees to work with BDC across
                    Nigeria and master internationally portable healthcare skills
                    for caregiving opportunities abroad.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact?tab=training"
                    className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
                  >
                    <span>Apply for Caregiver Training</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services#caregiver-training"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-navy-900/20 bg-surface-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
                  >
                    <span>View Curriculum</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
