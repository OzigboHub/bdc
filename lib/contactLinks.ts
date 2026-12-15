import { siteConfig } from "@/data/siteConfig";

export type CareServiceOption =
  | "Hospital Bedside Care"
  | "Home Care"
  | "Elder Care"
  | "Hospital Equipment";

export type TrainingGoalOption =
  | "Work with BDHS"
  | "International Skill Readiness"
  | "Both";

export const TRAINING_EXPERIENCE_ROLES = [
  "Auxiliary Nurse",
  "Qualified Nurse",
  "Caregiver (experience without formal training)",
] as const;

export type TrainingExperienceRoleOption =
  (typeof TRAINING_EXPERIENCE_ROLES)[number];

export const TESTIMONIAL_ROLES = [
  "Past Caregiver Trainee",
  "Diaspora Family",
  "Hospital / Home Care Family",
] as const;

export type TestimonialRoleOption = (typeof TESTIMONIAL_ROLES)[number];

export interface TestimonialSubmissionPayload {
  name: string;
  role: TestimonialRoleOption;
  location: string;
  cohortOrService?: string;
  testimonial: string;
}

export interface CareInquiryPayload {
  name: string;
  callerLocation: string;
  serviceNeeded: CareServiceOption;
  patientLocation: string;
}

export interface TrainingInquiryPayload {
  fullName: string;
  cityState: string;
  hasExperience: "Yes" | "No";
  experienceRole?: TrainingExperienceRoleOption | "";
  primaryGoal: TrainingGoalOption;
}

export function buildTelUrl(): string {
  return `tel:${siteConfig.phoneE164}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message || !message.trim()) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message.trim())}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const encodedSubject = encodeURIComponent(subject.trim());
  const encodedBody = encodeURIComponent(body.trim());
  return `mailto:${siteConfig.email}?subject=${encodedSubject}&body=${encodedBody}`;
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  const message = [
    `Hello ${siteConfig.shortName},`,
    "",
    `I would like to inquire about: ${serviceTitle}.`,
    "Please share next steps for assessment and availability.",
  ].join("\n");
  return buildWhatsAppUrl(message);
}

export function buildServiceMailtoUrl(serviceTitle: string): string {
  const subject = `BDHS Service Inquiry: ${serviceTitle}`;
  const body = [
    `Hello ${siteConfig.brandName} Team,`,
    "",
    `I would like to request more information about ${serviceTitle}.`,
    "",
    "My Name:",
    "My Location (City / Country):",
    "Patient City or Hospital in Nigeria (if applicable):",
  ].join("\n");
  return buildMailtoUrl(subject, body);
}

export function buildCareInquiryMessage(payload: CareInquiryPayload): string {
  return [
    `Hello ${siteConfig.shortName} Team — Book Care for a Loved One`,
    "",
    `Name: ${payload.name.trim()}`,
    `Your Location (Country/City): ${payload.callerLocation.trim()}`,
    `Service Needed: ${payload.serviceNeeded}`,
    `Patient City / Hospital in Nigeria: ${payload.patientLocation.trim()}`,
    "",
    "Please reach out with care assessment and next steps.",
  ].join("\n");
}

export function buildTrainingInquiryMessage(
  payload: TrainingInquiryPayload,
): string {
  const experienceSummary =
    payload.hasExperience === "No" ? "No — Starting fresh" : "Yes";

  const lines = [
    `Hello ${siteConfig.shortName} Team — Apply for Caregiver Training`,
    "",
    `Full Name: ${payload.fullName.trim()}`,
    `City / State in Nigeria: ${payload.cityState.trim()}`,
    `Prior Healthcare Experience: ${experienceSummary}`,
  ];

  if (payload.hasExperience === "Yes" && payload.experienceRole?.trim()) {
    lines.push(`Role / Background: ${payload.experienceRole.trim()}`);
  }

  lines.push(
    `Primary Goal: ${payload.primaryGoal}`,
    "",
    "Please share upcoming training cohort details and enrollment steps.",
  );

  return lines.join("\n");
}

export function buildReviewSubmissionWhatsAppUrl(): string {
  const message = [
    `Hello ${siteConfig.shortName} Team,`,
    "",
    "I would like to share a review for verification and publication:",
    "Name:",
    "Role (Diaspora Family / Local Family / Caregiver Trainee):",
    "Location:",
    "My Feedback:",
  ].join("\n");
  return buildWhatsAppUrl(message);
}

export function buildReviewSubmissionMailtoUrl(): string {
  const subject = "BDHS Customer / Trainee Review Submission";
  const body = [
    `Hello ${siteConfig.brandName} Team,`,
    "",
    "I would like to submit my review for verification and publication:",
    "",
    "Name:",
    "Category (Diaspora Families / Hospital & Home Care / Caregiver Trainees):",
    "City / Country:",
    "Review:",
  ].join("\n");
  return buildMailtoUrl(subject, body);
}

export function buildTestimonialSubmissionMessage(
  payload: TestimonialSubmissionPayload,
): string {
  const lines = [
    `Hello ${siteConfig.shortName} Team — Testimonial Submission`,
    "",
    `Full Name: ${payload.name.trim()}`,
    `Role: ${payload.role}`,
    `City / Country: ${payload.location.trim()}`,
  ];

  if (payload.cohortOrService?.trim()) {
    lines.push(`Training Cohort or Service: ${payload.cohortOrService.trim()}`);
  }

  lines.push(
    "",
    "Testimonial:",
    payload.testimonial.trim(),
    "",
    "Shared for review and publication on the BDHS website.",
  );

  return lines.join("\n");
}
