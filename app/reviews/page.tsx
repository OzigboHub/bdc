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
    "Read experiences from diaspora families, local hospital and home care clients, and BDC caregiver trainees.",
};

export default function ReviewsPage() {
  return (
    <div className="bg-surface-subtle">
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-500">
            Verified Stories &amp; Feedback
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Trusted by Diaspora Families, Local Households &amp; Trainees
          </h1>
          <p className="animate-fade-up animate-delay-200 mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            See how BDC delivers compassionate bedside care, accurate reporting,
            and globally portable caregiver skills.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <ReviewsShowcase reviews={reviews} />

        <Reveal delayMs={80}>
          <div className="mt-16 rounded-3xl border border-gold-500/35 bg-surface-white p-8 shadow-sm sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  Share Your Experience
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900 sm:text-3xl">
                  Share Your Review With BDC
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/75 sm:text-base">
                  Have you booked care for a loved one or completed caregiver
                  training with us? Send your feedback directly to our team via
                  WhatsApp or Email for verification and publication.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildReviewSubmissionWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Share Your Review on WhatsApp</span>
                </a>
                <a
                  href={buildReviewSubmissionMailtoUrl()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-surface-cream px-5 py-3 text-sm font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-900/40"
                >
                  <MailIcon className="h-4 w-4 text-gold-600" />
                  <span>Submit via Email</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
