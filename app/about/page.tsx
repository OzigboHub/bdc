import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  aboutStory,
  caregiverCommitments,
  howItWorksSteps,
} from "@/data/about";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppUrl } from "@/lib/contactLinks";
import {
  ArrowRightIcon,
  CheckIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how Bulah Diaspora Healthcare Services (BDC) bridges distance for diaspora families and trains caregivers to global standards across Nigeria.",
};

export default function AboutPage() {
  return (
    <div className="bg-surface-white">
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up font-serif text-sm italic text-gold-500">
            {aboutStory.tagline}
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            {aboutStory.headline}
          </h1>
          <p className="animate-fade-up animate-delay-200 mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            {siteConfig.footerTagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                Our Story &amp; Mission
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-900">
                Raising the Standard of Bedside &amp; Home Care Across Nigeria
              </h2>
              <div className="group relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-navy-900/10 bg-navy-900/5 shadow-sm">
                <Image
                  src="/images/diaspora-connection.jpg"
                  alt="Elderly loved one smiling on a family video call alongside a BDC caregiver in Nigeria"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-navy-900/80 lg:col-span-7">
              {aboutStory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-navy-900/10 bg-surface-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  Training &amp; Workforce Model
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-900 sm:text-4xl">
                  How We Train &amp; Work With Our Caregivers
                </h2>
                <p className="mt-3 text-base text-navy-900/75">
                  Our dual commitment shares practical healthcare knowledge,
                  delivers dependable local care side by side, and builds skills
                  recognized beyond borders.
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-navy-900/10 bg-navy-900/5 shadow-sm">
                  <Image
                    src="/images/service-caregiver-training.jpg"
                    alt="Senior BDC clinical instructor guiding caregiver trainees in hands-on bedside skills"
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {caregiverCommitments.map((commitment, index) => (
              <Reveal key={commitment.title} delayMs={index * 90} className="flex">
                <div className="w-full rounded-2xl border border-navy-900/10 bg-surface-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500/20 text-gold-600">
                    <CheckIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-navy-900">
                    {commitment.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                    {commitment.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                How It Works
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-900 sm:text-4xl">
                Three Clear Steps From First Message to Care or Training
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {howItWorksSteps.map((step, index) => (
              <Reveal key={step.stepNumber} delayMs={index * 100} className="flex">
                <div className="w-full rounded-2xl border border-navy-900/10 bg-surface-subtle p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="inline-flex rounded-lg bg-navy-900 px-3 py-1 text-xs font-bold tracking-wider text-gold-500">
                    STEP {step.stepNumber}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gold-700">
                    {step.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-900/75">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={100}>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 rounded-2xl bg-navy-900 px-6 py-10 text-center text-white sm:flex-row sm:justify-between sm:px-10 sm:text-left">
              <div>
                <h3 className="font-serif text-2xl font-semibold">
                  Ready to Arrange Care or Join Our Next Cohort?
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  Speak directly with our coordination team 24/7 or submit a
                  structured inquiry.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    "Hello BDC, I would like to learn more about booking care or caregiver training.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-gold-500/50 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-500 hover:text-gold-500"
                >
                  <span>Contact Page</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
