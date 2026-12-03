import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServicePillarById, servicePillars } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import {
  buildServiceMailtoUrl,
  buildServiceWhatsAppUrl,
  buildTelUrl,
} from "@/lib/contactLinks";
import {
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  PhoneIcon,
  ServiceIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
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

export default async function ServiceDetailPage({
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
    <div className="bg-surface-white">
      <section className="border-b border-gold-500/25 bg-surface-cream py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="animate-fade-up flex flex-wrap items-center gap-2 text-xs font-medium text-navy-900/65"
          >
            <Link href="/" className="transition-colors hover:text-navy-900">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/services"
              className="transition-colors hover:text-navy-900"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-gold-700">
              {pillar.shortTitle}
            </span>
          </nav>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-surface-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-700">
                <ServiceIcon name={pillar.icon} className="h-4 w-4 text-gold-600" />
                <span>{pillar.category}</span>
              </span>

              <h1 className="animate-fade-up animate-delay-100 mt-5 font-serif text-3xl font-semibold leading-tight text-navy-900 sm:text-4xl lg:text-5xl">
                {pillar.title}
              </h1>

              <p className="animate-fade-up animate-delay-200 mt-4 text-base leading-relaxed text-navy-900/75 sm:text-lg">
                {pillar.summary}
              </p>

              <div className="animate-fade-up animate-delay-300 mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={buildServiceWhatsAppUrl(pillar.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{pillar.ctaLabel}</span>
                </a>

                <a
                  href={buildServiceMailtoUrl(pillar.title)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-500/50 bg-surface-white px-5 py-3.5 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-surface-subtle"
                >
                  <MailIcon className="h-4 w-4 text-gold-600" />
                  <span>Inquire via Email</span>
                </a>
              </div>

              <div className="animate-fade-up animate-delay-400 mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <Link
                  href={contactHref}
                  className="group inline-flex items-center gap-1.5 font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
                >
                  <span>Use Smart Inquiry Builder</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href={buildTelUrl()}
                  className="inline-flex items-center gap-1.5 font-medium text-navy-900/75 hover:text-navy-900"
                >
                  <PhoneIcon className="h-4 w-4 text-gold-600" />
                  <span>24/7 Line: {siteConfig.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="animate-fade-up animate-delay-200 lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-gold-500/30 bg-surface-white shadow-md">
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

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-navy-900/10 bg-surface-cream p-6 sm:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                Detailed Care Scope
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900 sm:text-3xl">
                What Is Included
              </h2>
            </div>

            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {pillar.items.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-navy-900/10 bg-surface-white p-5 shadow-xs"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-500/20">
                    <CheckIcon className="h-4 w-4 text-gold-600" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-900 sm:text-base">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-900/75">
                        {item.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  Explore Other BDC Services
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-navy-900 sm:text-3xl">
                  More Ways We Support Families &amp; Caregivers
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
              >
                <span>Compare all 4 pillars</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {otherPillars.map((other) => (
                <Link
                  key={other.id}
                  href={`/services/${other.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-navy-900/10 bg-surface-subtle p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:bg-surface-white hover:shadow-md"
                >
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                      {other.category}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-navy-900">
                      {other.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                      {other.teaser}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-gold-700">
                    <span>{other.exploreLabel}</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
