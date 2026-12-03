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
  buildReviewSubmissionWhatsAppUrl,
  buildReviewSubmissionMailtoUrl,
} from "@/lib/contactLinks";

describe("siteConfig", () => {
  it("stores local display format and E.164 dialing formats per PRD", () => {
    assert.equal(siteConfig.brandName, "Bulah Diaspora Healthcare Services");
    assert.equal(siteConfig.legalName, "Bulah Diaspora Care Ltd.");
    assert.equal(siteConfig.phoneDisplay, "0802 749 6415");
    assert.equal(siteConfig.phoneE164, "+2348027496415");
    assert.equal(siteConfig.whatsappNumber, "2348027496415");
    assert.equal(siteConfig.tagline, "Caring beyond Borders");
    assert.equal(
      siteConfig.footerTagline,
      "Empathetic Care. Professional Support. Peace of Mind.",
    );
    assert.equal(siteConfig.navLinks.length, 5);
  });
});

describe("contactLinks helpers", () => {
  it("builds international tel: link", () => {
    assert.equal(buildTelUrl(), "tel:+2348027496415");
  });

  it("builds base and encoded WhatsApp URLs", () => {
    assert.equal(buildWhatsAppUrl(), "https://wa.me/2348027496415");
    const withMessage = buildWhatsAppUrl("Hello BDC & Team!");
    assert.equal(
      withMessage,
      "https://wa.me/2348027496415?text=Hello%20BDC%20%26%20Team!",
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

  it("formats caregiver training inquiry message with all four PRD fields", () => {
    const message = buildTrainingInquiryMessage({
      fullName: "Chinedu Eze",
      cityState: "Enugu, Enugu State",
      hasExperience: "No",
      primaryGoal: "Both",
    });
    assert.ok(message.includes("Apply for Caregiver Training"));
    assert.ok(message.includes("Chinedu Eze"));
    assert.ok(message.includes("Enugu, Enugu State"));
    assert.ok(message.includes("No"));
    assert.ok(message.includes("Both"));
  });

  it("builds pre-filled review submission links", () => {
    const wa = buildReviewSubmissionWhatsAppUrl();
    assert.ok(wa.startsWith("https://wa.me/2348027496415?text="));
    assert.ok(decodeURIComponent(wa).includes("review"));

    const mail = buildReviewSubmissionMailtoUrl();
    assert.ok(mail.startsWith(`mailto:${siteConfig.email}?subject=`));
    assert.ok(decodeURIComponent(mail).includes("Review"));
  });
});
