import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  careArrangements,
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
  visionAndMission,
} from "@/data/about";
import {
  clinicalSupplyGroups,
  hospitalEquipmentCategories,
} from "@/data/equipment";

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

  it("defines all five 'Why Choose BDHS' trust pillars", () => {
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
  it("defines high-level Daily Care and Live-In Care arrangements", () => {
    assert.deepEqual(
      careArrangements.map((c) => c.title),
      ["Daily Care", "Live-In Care"],
    );
    for (const arrangement of careArrangements) {
      assert.ok(arrangement.summary.trim().length > 20);
    }
  });
});

describe("reviews data", () => {
  it("keeps authentic family reviews and excludes placeholder trainee copy", () => {
    assert.equal(getFeaturedReviews().length, 3);
    assert.equal(Object.keys(reviewCategoryLabels).length, 3);
    assert.ok(getReviewsByCategory("diaspora").length >= 1);
    assert.ok(getReviewsByCategory("hospital-home").length >= 1);
    assert.equal(getReviewsByCategory("trainees").length, 0);
    assert.equal(reviews.length, 4);
  });
});

describe("about data", () => {
  it("defines CAC-registered BDHS story, parent company, commitments, and steps", () => {
    assert.equal(aboutStory.tagline, "Caring beyond Borders");
    assert.ok(aboutStory.paragraphs.length >= 2);
    assert.ok(aboutStory.paragraphs[0].includes("CAC-registered"));
    assert.ok(
      aboutStory.paragraphs[0].includes("Bola Healthcare Services Inc."),
    );
    assert.equal(caregiverCommitments.length, 3);
    assert.ok(caregiverCommitments[0].title.includes("BDHS"));
    assert.ok(caregiverCommitments[0].description.includes("BDHS"));
    assert.ok(caregiverCommitments[1].description.includes("BDHS coordination"));
    assert.ok(caregiverCommitments[1].description.includes("training only"));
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

  it("defines Vision and Mission statements", () => {
    assert.equal(visionAndMission.length, 2);
    assert.deepEqual(
      visionAndMission.map((item) => item.id),
      ["vision", "mission"],
    );
    for (const item of visionAndMission) {
      assert.ok(item.label.trim().length > 0);
      assert.ok(item.heading.trim().length > 0);
      assert.ok(item.body.trim().length > 20);
    }
  });
});

describe("hospitalEquipmentCategories & clinicalSupplyGroups", () => {
  it("defines 6 major equipment categories with studio images and 6 supply groups", () => {
    assert.equal(hospitalEquipmentCategories.length, 6);
    for (const category of hospitalEquipmentCategories) {
      assert.ok(category.id.trim().length > 0);
      assert.ok(category.title.trim().length > 0);
      assert.ok(category.summary.trim().length > 10);
      assert.ok(category.image.src.startsWith("/images/equipment-"));
      assert.ok(category.image.alt.trim().length > 10);
      assert.ok(category.items.length >= 3);
    }

    assert.equal(clinicalSupplyGroups.length, 6);
    for (const group of clinicalSupplyGroups) {
      assert.ok(group.id.trim().length > 0);
      assert.ok(group.title.trim().length > 0);
      assert.ok(group.summary.trim().length > 10);
      assert.ok(group.items.length >= 3);
    }
  });
});
