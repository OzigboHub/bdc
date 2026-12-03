import Link from "next/link";
import { getFeaturedReviews } from "@/data/reviews";
import { Hero } from "@/components/sections/Hero";
import { ServicePillars } from "@/components/sections/ServicePillars";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DiasporaAndTrainingBanner } from "@/components/sections/DiasporaAndTrainingBanner";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export default function HomePage() {
  const featuredReviews = getFeaturedReviews();

  return (
    <>
      <Hero />
      <ServicePillars />
      <WhyChooseUs />
      <DiasporaAndTrainingBanner />

      <section className="border-t border-navy-900/10 bg-surface-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  Trusted by Families &amp; Trainees
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                  Real Peace of Mind Across Continents
                </h2>
              </div>
              <Link
                href="/reviews"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-navy-800"
              >
                <span>Read all reviews</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10">
            <TestimonialGrid reviews={featuredReviews} />
          </div>
        </div>
      </section>
    </>
  );
}
