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
    <div className="bg-surface-white">
      <section className="border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white py-8 sm:py-14">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-700">
            24/7 Contact
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">
            Reach Us Anytime.
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-3 hidden max-w-xl text-base text-navy-900/75 sm:block sm:text-lg">
            WhatsApp, phone, email, or a quick inquiry below.
          </p>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <Reveal delayMs={0} className="flex">
              <div className="flex w-full flex-col justify-between rounded-2xl border border-gold-500/25 bg-surface-cream/60 p-5">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-whatsapp/15 text-whatsapp">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-3 text-base font-bold text-navy-900">
                    WhatsApp
                  </h2>
                  <p className="mt-1 text-sm text-navy-900/75">
                    {siteConfig.phoneDisplay}
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    "Hello BDHS, I would like to speak with your 24/7 care desk.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={70} className="flex">
              <div className="flex w-full flex-col justify-between rounded-2xl border border-gold-500/25 bg-surface-cream/60 p-5">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-white text-gold-600 ring-1 ring-gold-500/25">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-3 text-base font-bold text-navy-900">
                    Call 24/7
                  </h2>
                  <p className="mt-1 text-sm text-navy-900/75">
                    {siteConfig.phoneDisplay}
                  </p>
                </div>
                <a
                  href={buildTelUrl()}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  <PhoneIcon className="h-4 w-4 text-gold-500" />
                  <span>Call Now</span>
                </a>
              </div>
            </Reveal>

            <Reveal delayMs={140} className="flex">
              <div className="flex w-full flex-col justify-between rounded-2xl border border-gold-500/25 bg-surface-cream/60 p-5">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-white text-gold-600 ring-1 ring-gold-500/25">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-3 text-base font-bold text-navy-900">
                    Email
                  </h2>
                  <p className="mt-1 break-all text-sm text-navy-900/75">
                    {siteConfig.email}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <a
                    href={buildMailtoUrl(
                      "BDHS Care or Training Inquiry",
                      "Hello Bulah Diaspora Healthcare Services Team,",
                    )}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold-500/55 bg-surface-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-gold-600 hover:bg-surface-cream"
                  >
                    <MailIcon className="h-4 w-4 text-gold-600" />
                    <span>Send Email</span>
                  </a>
                  <CopyEmailButton email={siteConfig.email} />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={100}>
            <Suspense
              fallback={
                <div className="rounded-2xl border border-gold-500/30 bg-surface-white p-6 text-sm text-navy-900/70">
                  Loading Quick Inquiry...
                </div>
              }
            >
              <SmartInquiryForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
