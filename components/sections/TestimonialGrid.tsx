import { reviewCategoryLabels, type Review } from "@/data/reviews";
import { StarIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

interface TestimonialGridProps {
  reviews: readonly Review[];
  compact?: boolean;
}

export function TestimonialGrid({
  reviews,
  compact = false,
}: TestimonialGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review, index) => (
        <Reveal key={review.id} delayMs={index * 80} className="flex">
          <article
            className={`flex w-full flex-col justify-between rounded-2xl border border-navy-900/10 bg-surface-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
              compact ? "p-5" : "p-6"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-surface-cream px-3 py-1 text-xs font-semibold text-navy-900">
                  {reviewCategoryLabels[review.category]}
                </span>
                <div
                  role="img"
                  className="flex items-center gap-0.5 text-gold-500"
                  aria-label="5 out of 5 stars"
                >
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                  <StarIcon className="h-4 w-4" />
                </div>
              </div>

              <blockquote
                className={`mt-4 text-sm leading-relaxed text-navy-900/85 ${
                  compact ? "line-clamp-3" : ""
                }`}
              >
                &ldquo;{review.quote}&rdquo;
              </blockquote>
            </div>

            <div className="mt-5 border-t border-navy-900/10 pt-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                {review.highlight}
              </p>
              <p className="mt-1 text-sm font-bold text-navy-900">
                {review.author}
              </p>
              <p className="text-xs text-navy-900/70">
                {review.role} &bull; {review.location}
              </p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
