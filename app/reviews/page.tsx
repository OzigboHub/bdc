import type { Metadata } from "next";
import { reviews } from "@/data/reviews";
import {
  buildReviewSubmissionMailtoUrl,
  buildReviewSubmissionWhatsAppUrl,
} from "@/lib/contactLinks";
import { ReviewsShowcase } from "@/components/sections/ReviewsShowcase";
import { MailIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Customer & Trainee Reviews",
  description:
    "Read experiences from diaspora families, local hospital and home care clients, and BDHS caregiver trainees.",
};

export default function ReviewsPage() {
  return (
    <div className="bg-surface-white">
      <section className="border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white py-8 sm:py-14">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-700">
            Reviews
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">
            Trusted by Families &amp; Trainees
          </h1>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ReviewsShowcase reviews={reviews} />
        </div>
      </section>

      <section className="border-t border-gold-500/20 bg-surface-cream py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-gold-500/35 bg-surface-white p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
                  Share Your Experience
                </h2>
                <p className="mt-1 text-sm text-navy-900/75 sm:text-base">
                  Booked care or trained with BDHS? Send your review directly.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
                <a
                  href={buildReviewSubmissionWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={buildReviewSubmissionMailtoUrl()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-500/55 bg-surface-white px-5 py-3 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-600 hover:bg-surface-cream"
                >
                  <MailIcon className="h-4 w-4 text-gold-600" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
