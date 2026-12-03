import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  validateCareInquiry,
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
  it("accepts complete training application input", () => {
    const errors = validateTrainingInquiry({
      fullName: "Kelechi Nwosu",
      cityState: "Owerri, Imo State",
      hasExperience: "Yes",
      primaryGoal: "International Skill Readiness",
    });
    assert.equal(hasValidationErrors(errors), false);
  });

  it("flags missing fullName and cityState", () => {
    const errors = validateTrainingInquiry({
      fullName: "",
      cityState: "  ",
      hasExperience: "No",
      primaryGoal: "Work with BDC",
    });
    assert.equal(hasValidationErrors(errors), true);
    assert.ok(errors.fullName);
    assert.ok(errors.cityState);
  });
});

describe("hasValidationErrors", () => {
  it("returns false when error keys have undefined values", () => {
    assert.equal(hasValidationErrors({ name: undefined }), false);
  });
});
