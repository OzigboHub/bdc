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

export function ReviewsShowcase({ reviews }: ReviewsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("all");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter reviews by category"
        className="flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            selectedCategory === "all"
              ? "bg-navy-900 text-white"
              : "border border-navy-900/15 bg-surface-white text-navy-900 hover:bg-surface-cream"
          }`}
        >
          All Categories ({reviews.length})
        </button>

        {CATEGORIES.map((category) => {
          const count = reviews.filter((r) => r.category === category).length;
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-navy-900 text-white"
                  : "border border-navy-900/15 bg-surface-white text-navy-900 hover:bg-surface-cream"
              }`}
            >
              {reviewCategoryLabels[category]} ({count})
            </button>
          );
        })}
      </div>

      {selectedCategory === "all" ? (
        <div className="mt-10 space-y-12">
          {CATEGORIES.map((category) => {
            const group = reviews.filter((r) => r.category === category);
            return (
              <section key={category}>
                <h2 className="font-serif text-2xl font-semibold text-navy-900">
                  {reviewCategoryLabels[category]}
                </h2>
                <div className="mt-5">
                  <TestimonialGrid reviews={group} />
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-10">
          <TestimonialGrid
            reviews={reviews.filter((r) => r.category === selectedCategory)}
          />
        </div>
      )}
    </div>
  );
}
