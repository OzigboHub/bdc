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
      <section className="overflow-hidden border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="animate-fade-up font-serif text-sm italic text-gold-700">
              {aboutStory.tagline}
            </p>
            <h1 className="animate-fade-up animate-delay-100 mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">
              {aboutStory.headline}
            </h1>
            <p className="animate-fade-up animate-delay-200 mx-auto mt-3 hidden max-w-xl text-base text-navy-900/75 sm:block sm:text-lg">
              {siteConfig.footerTagline}
            </p>
          </div>

          <div className="animate-fade-up animate-delay-300 mx-auto mt-6 max-w-5xl sm:mt-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold-500/25 bg-surface-cream shadow-md sm:aspect-[21/9] sm:rounded-3xl">
              <Image
                src="/images/diaspora-connection.jpg"
                alt="Elderly loved one smiling on a family video call alongside a BDC caregiver in Nigeria"
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
              Our Story
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
              Raising the Standard of Care
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-navy-900/80 sm:text-base">
              {aboutStory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-gold-500/20 bg-surface-cream py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
              How It Works
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
              Three Simple Steps
            </h2>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {howItWorksSteps.map((step, index) => (
              <Reveal key={step.stepNumber} delayMs={index * 70} className="flex">
                <div className="w-full rounded-2xl border border-gold-500/25 bg-surface-white p-5 shadow-xs">
                  <span className="inline-flex rounded-lg bg-surface-cream px-2.5 py-1 text-xs font-bold tracking-wider text-gold-700 ring-1 ring-gold-500/25">
                    STEP {step.stepNumber}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-navy-900 sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gold-700">
                    {step.subtitle}
                  </p>
                  <p className="mt-2 hidden text-sm leading-relaxed text-navy-900/75 sm:block">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  Training
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
                  Our Caregiver Promise
                </h2>
              </div>
              <Link
                href="/services/caregiver-training"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
              >
                <span>Explore training</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {caregiverCommitments.map((commitment, index) => (
              <Reveal key={commitment.title} delayMs={index * 70} className="flex">
                <div className="w-full rounded-2xl border border-gold-500/25 bg-surface-cream/60 p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-surface-white text-gold-600 ring-1 ring-gold-500/25">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-navy-900 sm:text-lg">
                    {commitment.title}
                  </h3>
                  <p className="mt-2 hidden text-sm leading-relaxed text-navy-900/75 sm:block">
                    {commitment.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-navy-900/10 bg-surface-subtle py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-gold-500/35 bg-surface-white p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                  Ready to Get Started?
                </h2>
                <p className="mt-1 text-sm text-navy-900/75 sm:text-base">
                  Speak with our 24/7 team on WhatsApp or send an inquiry.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    "Hello BDC, I would like to learn more about booking care or caregiver training.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-500/55 bg-surface-white px-5 py-3 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-surface-cream"
                >
                  <span>Contact Us</span>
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
