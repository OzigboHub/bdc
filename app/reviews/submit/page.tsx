import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { TestimonialSubmitForm } from "@/components/forms/TestimonialSubmitForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Submit a Testimonial",
  description:
    "Past BDHS caregiver trainees and families can submit authentic testimonials directly for verification and publication.",
};

export default function SubmitTestimonialPage() {
  return (
    <div className="bg-surface-white">
      <section className="border-b border-gold-500/20 bg-gradient-to-b from-surface-cream via-surface-white to-surface-white py-8 sm:py-14">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-wider text-gold-700">
            Share Your Story
          </p>
          <h1 className="animate-fade-up animate-delay-100 mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-navy-900 sm:text-5xl">
            Submit Your Testimonial
          </h1>
          <p className="animate-fade-up animate-delay-200 mx-auto mt-3 hidden max-w-xl text-base text-navy-900/75 sm:block sm:text-lg">
            Authentic experiences written directly by past BDHS trainees and
            families, reviewed before publication.
          </p>
        </div>
      </section>

      <section className="bg-surface-white py-10 sm:py-14">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div>
            <Link
              href="/reviews"
              className="text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
            >
              &larr; Back to Reviews
            </Link>
          </div>

          <Reveal>
            <Suspense
              fallback={
                <div className="rounded-2xl border border-gold-500/30 bg-surface-white p-6 text-sm text-navy-900/70">
                  Loading testimonial form...
                </div>
              }
            >
              <TestimonialSubmitForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
