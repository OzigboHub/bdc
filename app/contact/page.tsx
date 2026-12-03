import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/data/siteConfig";
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
} from "@/lib/contactLinks";
import { CopyEmailButton } from "@/components/forms/CopyEmailButton";
import { SmartInquiryForm } from "@/components/forms/SmartInquiryForm";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact & Smart Inquiry",
  description:
    "Contact Bulah Diaspora Healthcare Services 24/7 via WhatsApp, Phone (+234 802 749 6415), Email, or use our Smart Inquiry Builder for Care or Training.",
};

export default function ContactPage() {
  return (
    <div className="bg-surface-subtle">
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-500">
            24/7 Care &amp; Training Desk
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Reach BDC Directly — Day or Night, From Anywhere in the World
          </h1>
          <p className="animate-fade-up animate-delay-200 mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Connect immediately on WhatsApp, call our 24/7 dispatch line, or
            build a structured care or training inquiry below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal delayMs={0} className="flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-navy-900/10 bg-surface-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-whatsapp/15 text-whatsapp">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-navy-900">
                  WhatsApp (24/7 Fast Response)
                </h2>
                <p className="mt-1 text-sm text-navy-900/75">
                  {siteConfig.phoneDisplay} ({siteConfig.phoneE164})
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  "Hello BDC, I would like to speak with your 24/7 care desk.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Open WhatsApp Chat</span>
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-navy-900/10 bg-surface-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-600">
                  <PhoneIcon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-navy-900">
                  Phone Call (24/7 Dispatch)
                </h2>
                <p className="mt-1 text-sm text-navy-900/75">
                  Display: {siteConfig.phoneDisplay} &bull; Abroad:{" "}
                  {siteConfig.phoneE164}
                </p>
              </div>
              <a
                href={buildTelUrl()}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
              >
                <PhoneIcon className="h-4 w-4 text-gold-500" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={180} className="flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-navy-900/10 bg-surface-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-600">
                  <MailIcon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-navy-900">Email</h2>
                <p className="mt-1 break-all text-sm text-navy-900/75">
                  {siteConfig.email}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={buildMailtoUrl(
                    "BDC Care or Training Inquiry",
                    "Hello Bulah Diaspora Healthcare Services Team,",
                  )}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-surface-cream px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
                >
                  <MailIcon className="h-4 w-4 text-gold-600" />
                  <span>Send Email</span>
                </a>
                <CopyEmailButton email={siteConfig.email} />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delayMs={120}>
          <Suspense
            fallback={
              <div className="rounded-3xl border border-navy-900/10 bg-surface-white p-8 text-sm text-navy-900/70">
                Loading Smart Inquiry Builder...
              </div>
            }
          >
            <SmartInquiryForm />
          </Suspense>
        </Reveal>
      </section>
    </div>
  );
}
