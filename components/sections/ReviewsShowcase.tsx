"use client";

import { useState } from "react";
import {
  reviewCategoryLabels,
  type Review,
  type ReviewCategory,
} from "@/data/reviews";
import { TestimonialGrid } from "@/components/sections/TestimonialGrid";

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
        <TestimonialGrid reviews={filteredReviews} />
      </div>
    </div>
  );
}
