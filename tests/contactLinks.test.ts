import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { siteConfig } from "@/data/siteConfig";
import {
  buildTelUrl,
  buildWhatsAppUrl,
  buildMailtoUrl,
  buildServiceWhatsAppUrl,
  buildServiceMailtoUrl,
  buildCareInquiryMessage,
  buildTrainingInquiryMessage,
  buildTestimonialSubmissionMessage,
  buildReviewSubmissionWhatsAppUrl,
  buildReviewSubmissionMailtoUrl,
} from "@/lib/contactLinks";

describe("siteConfig", () => {
  it("stores local display format and E.164 dialing formats per PRD", () => {
    assert.equal(siteConfig.brandName, "Bulah Diaspora Healthcare Services");
    assert.equal(siteConfig.legalName, "Bulah Diaspora Care Ltd.");
    assert.equal(siteConfig.parentCompany, "Bola Healthcare Services Inc.");
    assert.equal(siteConfig.shortName, "BDHS");
    assert.equal(siteConfig.phoneDisplay, "0802 749 6415");
    assert.equal(siteConfig.phoneE164, "+2348027496415");
    assert.equal(siteConfig.whatsappNumber, "2348027496415");
    assert.equal(siteConfig.tagline, "Caring beyond Borders");
    assert.equal(
      siteConfig.footerTagline,
      "Empathetic Care. Professional Support. Peace of Mind.",
    );
    assert.equal(siteConfig.navLinks.length, 6);
    assert.ok(siteConfig.navLinks.some((link) => link.href === "/equipment"));
  });
});

describe("contactLinks helpers", () => {
  it("builds international tel: link", () => {
    assert.equal(buildTelUrl(), "tel:+2348027496415");
  });

  it("builds base and encoded WhatsApp URLs", () => {
    assert.equal(buildWhatsAppUrl(), "https://wa.me/2348027496415");
    const withMessage = buildWhatsAppUrl("Hello BDHS & Team!");
    assert.equal(
      withMessage,
      "https://wa.me/2348027496415?text=Hello%20BDHS%20%26%20Team!",
    );
  });

  it("builds encoded mailto URL with subject and body", () => {
    const url = buildMailtoUrl(
      "Care Inquiry: Bedside",
      "Line 1\nLine 2 & Notes",
    );
    assert.equal(
      url,
      `mailto:${siteConfig.email}?subject=Care%20Inquiry%3A%20Bedside&body=Line%201%0ALine%202%20%26%20Notes`,
    );
  });

  it("formats service-specific WhatsApp and mailto links", () => {
    const wa = buildServiceWhatsAppUrl("Hospital Admission Bedside Care");
    assert.ok(wa.startsWith("https://wa.me/2348027496415?text="));
    assert.ok(decodeURIComponent(wa).includes("Hospital Admission Bedside Care"));

    const mail = buildServiceMailtoUrl("Elder Care Services");
    assert.ok(mail.startsWith(`mailto:${siteConfig.email}?subject=`));
    assert.ok(decodeURIComponent(mail).includes("Elder Care Services"));
  });

  it("formats care inquiry message with all four PRD fields", () => {
    const message = buildCareInquiryMessage({
      name: "Adaeze Okafor",
      callerLocation: "London, UK",
      serviceNeeded: "Hospital Bedside Care",
      patientLocation: "LUTH, Idi-Araba, Lagos",
    });
    assert.ok(message.includes("Book Care for a Loved One"));
    assert.ok(message.includes("Adaeze Okafor"));
    assert.ok(message.includes("London, UK"));
    assert.ok(message.includes("Hospital Bedside Care"));
    assert.ok(message.includes("LUTH, Idi-Araba, Lagos"));
  });

  it("formats caregiver training inquiry message for starting fresh and experienced roles", () => {
    const freshMessage = buildTrainingInquiryMessage({
      fullName: "Chinedu Eze",
      cityState: "Enugu, Enugu State",
      hasExperience: "No",
      primaryGoal: "Both",
    });
    assert.ok(freshMessage.includes("BDHS"));
    assert.ok(freshMessage.includes("Apply for Caregiver Training"));
    assert.ok(freshMessage.includes("Chinedu Eze"));
    assert.ok(freshMessage.includes("Enugu, Enugu State"));
    assert.ok(freshMessage.includes("No — Starting fresh"));
    assert.ok(freshMessage.includes("Both"));

    const experiencedMessage = buildTrainingInquiryMessage({
      fullName: "Ngozi Okafor",
      cityState: "Ikeja, Lagos State",
      hasExperience: "Yes",
      experienceRole: "Auxiliary Nurse",
      primaryGoal: "Work with BDHS",
    });
    assert.ok(experiencedMessage.includes("Prior Healthcare Experience: Yes"));
    assert.ok(experiencedMessage.includes("Role / Background: Auxiliary Nurse"));
    assert.ok(experiencedMessage.includes("Work with BDHS"));
  });

  it("builds pre-filled review submission links", () => {
    const wa = buildReviewSubmissionWhatsAppUrl();
    assert.ok(wa.startsWith("https://wa.me/2348027496415?text="));
    assert.ok(decodeURIComponent(wa).includes("review"));

    const mail = buildReviewSubmissionMailtoUrl();
    assert.ok(mail.startsWith(`mailto:${siteConfig.email}?subject=`));
    assert.ok(decodeURIComponent(mail).includes("Review"));
  });

  it("formats past caregiver trainee testimonial submission message", () => {
    const message = buildTestimonialSubmissionMessage({
      name: "Grace I.",
      role: "Past Caregiver Trainee",
      location: "Lagos, Nigeria",
      cohortOrService: "Cohort 3",
      testimonial:
        "Hands-on guidance with BDHS gave me strong bedside confidence.",
    });
    assert.ok(message.includes("Testimonial Submission"));
    assert.ok(message.includes("Grace I."));
    assert.ok(message.includes("Past Caregiver Trainee"));
    assert.ok(message.includes("Cohort 3"));
    assert.ok(message.includes("Hands-on guidance with BDHS"));
  });
});
