import Link from "next/link";
import { getFeaturedReviews } from "@/data/reviews";
import { Hero } from "@/components/sections/Hero";
import { VisionAndMission } from "@/components/sections/VisionAndMission";
import { ServicePillars } from "@/components/sections/ServicePillars";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DiasporaAndTrainingBanner } from "@/components/sections/DiasporaAndTrainingBanner";
import { HospitalEquipmentBanner } from "@/components/sections/HospitalEquipmentBanner";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export default function HomePage() {
  const featuredReviews = getFeaturedReviews();

  return (
    <>
      <Hero />
      <VisionAndMission surface="cream" />
      <ServicePillars />
      <WhyChooseUs />
      <DiasporaAndTrainingBanner />
      <HospitalEquipmentBanner />

      <section className="border-t border-navy-900/10 bg-surface-subtle py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                  Reviews
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
                  Trusted by Families
                </h2>
              </div>
              <Link
                href="/reviews"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-700"
              >
                <span>Read all</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8">
            <TestimonialGrid reviews={featuredReviews} compact />
          </div>
        </div>
      </section>
    </>
  );
}
