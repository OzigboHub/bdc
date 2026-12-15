import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServicePillarById, servicePillars } from "@/data/services";
import { buildServiceWhatsAppUrl } from "@/lib/contactLinks";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicePillars.map((pillar) => ({
    slug: pillar.id,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getServicePillarById(slug);

  if (!pillar) {
    return {};
  }

  return {
    title: pillar.title,
    description: pillar.summary,
  };
}

export default function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  return (
    <div className="bg-surface-white">
      <Suspense fallback={<ServiceDetailFallback />}>
        <ServiceDetailContent params={params} />
      </Suspense>
    </div>
  );
}

function ServiceDetailFallback() {
  return (
    <div aria-busy="true" aria-label="Loading service details">
      <section className="border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-navy-900/65"
          >
            <Link href="/services" className="transition-colors hover:text-navy-900">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="inline-block h-3.5 w-28 animate-pulse rounded bg-navy-900/10" />
          </nav>

          <div className="mt-5 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-3.5 w-24 animate-pulse rounded bg-gold-500/25" />
              <div className="mt-3 h-10 w-5/6 animate-pulse rounded-lg bg-navy-900/10 sm:h-12" />
              <div className="mt-3 space-y-2">
                <div className="h-4 w-full animate-pulse rounded bg-navy-900/10" />
                <div className="h-4 w-4/5 animate-pulse rounded bg-navy-900/10" />
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <div className="h-11 w-full animate-pulse rounded-xl bg-navy-900/10 sm:w-48" />
                <div className="h-11 w-full animate-pulse rounded-xl bg-navy-900/10 sm:w-36" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full animate-pulse rounded-2xl border border-gold-500/25 bg-surface-cream" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-navy-900/10" />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-16 animate-pulse rounded-2xl border border-gold-500/20 bg-surface-cream/60"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

async function ServiceDetailContent({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const pillar = getServicePillarById(slug);

  if (!pillar) {
    notFound();
  }

  const otherPillars = servicePillars.filter((item) => item.id !== pillar.id);
  const contactHref =
    pillar.inquiryTarget === "training"
      ? "/contact?tab=training"
      : `/contact?tab=care&service=${encodeURIComponent(
          pillar.preselectService ?? "Hospital Bedside Care",
        )}`;

  return (
    <>
      <section className="border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="animate-fade-up flex flex-wrap items-center gap-2 text-xs font-medium text-navy-900/65"
          >
            <Link href="/services" className="transition-colors hover:text-navy-900">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-gold-700">
              {pillar.shortTitle}
            </span>
          </nav>

          <div className="mt-5 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-700">
                {pillar.category}
              </p>

              <h1 className="animate-fade-up animate-delay-100 mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">
                {pillar.title}
              </h1>

              <p className="animate-fade-up animate-delay-200 mt-3 text-sm leading-relaxed text-navy-900/75 sm:text-base">
                {pillar.summary}
              </p>

              <div className="animate-fade-up animate-delay-300 mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={buildServiceWhatsAppUrl(pillar.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{pillar.ctaLabel}</span>
                </a>

                <Link
                  href={contactHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-500/55 bg-surface-white px-5 py-3 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-surface-cream"
                >
                  <span>Quick Inquiry</span>
                  <ArrowRightIcon className="h-4 w-4 text-gold-600" />
                </Link>
              </div>
            </div>

            <div className="animate-fade-up animate-delay-200 lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gold-500/25 bg-surface-cream shadow-sm">
                <Image
                  src={pillar.image.src}
                  alt={pillar.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
              What Is Included
            </h2>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {pillar.items.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-gold-500/25 bg-surface-cream/60 p-4 sm:p-5"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/20">
                    <CheckIcon className="h-3.5 w-3.5 text-gold-600" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-900 sm:text-base">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="mt-1 text-sm leading-relaxed text-navy-900/75">
                        {item.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {pillar.inquiryTarget === "care" && (
              <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-gold-500/30 bg-surface-white p-5 sm:flex-row sm:items-center">
                <p className="text-sm text-navy-900/80">
                  Available as <strong className="font-semibold text-navy-900">Daily Care</strong> or{" "}
                  <strong className="font-semibold text-navy-900">Live-In Care</strong>. Contact BDHS directly for full care details, shift arrangements, and personalized quotes.
                </p>
                <Link
                  href={contactHref}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
                >
                  <span>Request quote</span>
                  <ArrowRightIcon className="h-4 w-4 text-gold-600" />
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section className="border-t border-gold-500/20 bg-surface-cream py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
                Other Services
              </h2>
              <Link
                href="/services"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
              >
                <span>View all</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {otherPillars.map((other) => (
                <Link
                  key={other.id}
                  href={`/services/${other.id}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-gold-500/25 bg-surface-white px-5 py-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-md"
                >
                  <span className="font-serif text-base font-semibold text-navy-900 sm:text-lg">
                    {other.shortTitle}
                  </span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-gold-600 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
