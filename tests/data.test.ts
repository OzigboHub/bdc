import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getServicePillarById,
  servicePillars,
  trustPillars,
} from "@/data/services";
import {
  reviews,
  reviewCategoryLabels,
  getFeaturedReviews,
  getReviewsByCategory,
} from "@/data/reviews";
import {
  aboutStory,
  caregiverCommitments,
  howItWorksSteps,
} from "@/data/about";

describe("servicePillars & trustPillars", () => {
  it("defines all four PRD service pillars with exact titles and CTAs", () => {
    assert.equal(servicePillars.length, 4);
    assert.deepEqual(
      servicePillars.map((p) => p.title),
      [
        "Hospital Admission Bedside Care",
        "Home Care Services",
        "Elder Care Services",
        "Professional Caregiver Training & Global Pathways",
      ],
    );
    assert.deepEqual(
      servicePillars.map((p) => p.ctaLabel),
      [
        "Request Hospital Bedside Care",
        "Request Home Care",
        "Request Elder Care",
        "Inquire About Caregiver Training",
      ],
    );
  });

  it("includes every PRD bullet item under each service pillar", () => {
    const [hospital, home, elder, training] = servicePillars;
    assert.equal(hospital.items.length, 7);
    assert.equal(home.items.length, 4);
    assert.equal(elder.items.length, 4);
    assert.equal(training.items.length, 3);
    assert.ok(
      hospital.items.some((item) =>
        item.title.includes("Accurate & Timely Shift Reports"),
      ),
    );
    assert.ok(
      elder.items.some((item) =>
        item.title.includes("Specialized Dementia & Memory Support"),
      ),
    );
    assert.ok(
      training.items.some((item) =>
        item.title.includes("Internationally Portable Healthcare Skills"),
      ),
    );
    for (const pillar of servicePillars) {
      assert.ok(pillar.image.src.startsWith("/images/"));
      assert.ok(pillar.image.alt.trim().length > 10);
      assert.ok(pillar.teaser.trim().length > 10);
      assert.ok(pillar.exploreLabel.trim().length > 5);
      assert.equal(getServicePillarById(pillar.id)?.id, pillar.id);
    }
    assert.equal(getServicePillarById("unknown-service"), undefined);
  });

  it("defines all five 'Why Choose BDC' trust pillars", () => {
    assert.equal(trustPillars.length, 5);
    assert.deepEqual(
      trustPillars.map((t) => t.title),
      [
        "Professionally Trained Caregivers",
        "24/7 Dedicated Support",
        "Respect & Dignity",
        "Accurate Family Reporting",
        "Nationwide Coverage Across Nigeria",
      ],
    );
  });
});

describe("reviews data", () => {
  it("provides 3 featured reviews and covers all 3 PRD categories", () => {
    assert.equal(getFeaturedReviews().length, 3);
    assert.equal(Object.keys(reviewCategoryLabels).length, 3);
    assert.ok(getReviewsByCategory("diaspora").length >= 1);
    assert.ok(getReviewsByCategory("hospital-home").length >= 1);
    assert.ok(getReviewsByCategory("trainees").length >= 1);
    assert.ok(reviews.length >= 6);
  });
});

describe("about data", () => {
  it("defines story, caregiver commitments, and 3-step How It Works", () => {
    assert.equal(aboutStory.tagline, "Caring beyond Borders");
    assert.ok(aboutStory.paragraphs.length >= 2);
    assert.equal(caregiverCommitments.length, 3);
    assert.equal(howItWorksSteps.length, 3);
    assert.deepEqual(
      howItWorksSteps.map((s) => s.title),
      [
        "Reach Out",
        "Needs Assessment",
        "Care Deployment or Training Onboarding",
      ],
    );
  });
});
