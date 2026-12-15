"use client";

import { useState } from "react";
import Link from "next/link";
import {
  reviewCategoryLabels,
  type Review,
  type ReviewCategory,
} from "@/data/reviews";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";
import { ArrowRightIcon } from "@/components/ui/Icons";

type FilterValue = "all" | ReviewCategory;

const CATEGORIES: readonly ReviewCategory[] = [
  "diaspora",
  "hospital-home",
  "trainees",
];

interface ReviewsShowcaseProps {
  reviews: readonly Review[];
}

function getFilterPillClassName(isActive: boolean): string {
  return `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    isActive
      ? "bg-navy-900 text-white"
      : "border border-navy-900/15 bg-surface-white text-navy-900 hover:bg-surface-cream"
  }`;
}

export function ReviewsShowcase({ reviews }: ReviewsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("all");

  const filteredReviews =
    selectedCategory === "all"
      ? reviews
      : reviews.filter((review) => review.category === selectedCategory);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter reviews by category"
        className="flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={getFilterPillClassName(selectedCategory === "all")}
        >
          All
        </button>

        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              className={getFilterPillClassName(active)}
            >
              {reviewCategoryLabels[category]}
            </button>
          );
        })}
      </div>

      <div key={selectedCategory} className="animate-fade-in mt-8">
        {filteredReviews.length === 0 ? (
          <div className="rounded-2xl border border-gold-500/30 bg-surface-cream/60 p-8 text-center">
            <h2 className="font-serif text-xl font-semibold text-navy-900 sm:text-2xl">
              Authentic Trainee Stories Coming Soon
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-navy-900/75 sm:text-base">
              BDHS publishes only real feedback written directly by past
              caregiver trainees—never pre-written placeholder copy.
            </p>
            <div className="mt-5">
              <Link
                href="/reviews/submit?role=trainee"
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
              >
                <span>Submit Your Trainee Story</span>
                <ArrowRightIcon className="h-4 w-4 text-gold-500" />
              </Link>
            </div>
          </div>
        ) : (
          <TestimonialGrid reviews={filteredReviews} />
        )}
      </div>
    </div>
  );
}
