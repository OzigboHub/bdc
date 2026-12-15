import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  validateCareInquiry,
  validateTestimonialSubmission,
  validateTrainingInquiry,
  hasValidationErrors,
} from "@/lib/inquiryValidation";

describe("validateCareInquiry", () => {
  it("accepts complete care inquiry input", () => {
    const errors = validateCareInquiry({
      name: "Bimpe Adeyemi",
      callerLocation: "Toronto, Canada",
      serviceNeeded: "Elder Care",
      patientLocation: "Bodija, Ibadan",
    });
    assert.equal(hasValidationErrors(errors), false);
  });

  it("flags blank or whitespace-only text fields", () => {
    const errors = validateCareInquiry({
      name: "   ",
      callerLocation: "",
      serviceNeeded: "Home Care",
      patientLocation: " ",
    });
    assert.equal(hasValidationErrors(errors), true);
    assert.ok(errors.name);
    assert.ok(errors.callerLocation);
    assert.ok(errors.patientLocation);
  });
});

describe("validateTrainingInquiry", () => {
  it("accepts starting-fresh applicants without an experience role", () => {
    const errors = validateTrainingInquiry({
      fullName: "Chinedu Eze",
      cityState: "Enugu, Enugu State",
      hasExperience: "No",
      primaryGoal: "Work with BDHS",
    });
    assert.equal(hasValidationErrors(errors), false);
  });

  it("requires experienceRole when hasExperience is Yes", () => {
    const missingRoleErrors = validateTrainingInquiry({
      fullName: "Kelechi Nwosu",
      cityState: "Owerri, Imo State",
      hasExperience: "Yes",
      experienceRole: "",
      primaryGoal: "International Skill Readiness",
    });
    assert.equal(hasValidationErrors(missingRoleErrors), true);
    assert.ok(missingRoleErrors.experienceRole);

    const validErrors = validateTrainingInquiry({
      fullName: "Kelechi Nwosu",
      cityState: "Owerri, Imo State",
      hasExperience: "Yes",
      experienceRole: "Qualified Nurse",
      primaryGoal: "International Skill Readiness",
    });
    assert.equal(hasValidationErrors(validErrors), false);
  });

  it("flags missing fullName and cityState", () => {
    const errors = validateTrainingInquiry({
      fullName: "",
      cityState: "  ",
      hasExperience: "No",
      primaryGoal: "Work with BDHS",
    });
    assert.equal(hasValidationErrors(errors), true);
    assert.ok(errors.fullName);
    assert.ok(errors.cityState);
  });
});

describe("validateTestimonialSubmission", () => {
  it("accepts complete testimonial input", () => {
    const errors = validateTestimonialSubmission({
      name: "Samuel K.",
      role: "Past Caregiver Trainee",
      location: "Port Harcourt, Nigeria",
      cohortOrService: "Caregiver Training",
      testimonial: "Practical training backed by strong instructors.",
    });
    assert.equal(hasValidationErrors(errors), false);
  });

  it("flags blank name, location, and testimonial", () => {
    const errors = validateTestimonialSubmission({
      name: " ",
      role: "Past Caregiver Trainee",
      location: "",
      testimonial: "  ",
    });
    assert.equal(hasValidationErrors(errors), true);
    assert.ok(errors.name);
    assert.ok(errors.location);
    assert.ok(errors.testimonial);
  });
});

describe("hasValidationErrors", () => {
  it("returns false when error keys have undefined values", () => {
    assert.equal(hasValidationErrors({ name: undefined }), false);
  });
});
