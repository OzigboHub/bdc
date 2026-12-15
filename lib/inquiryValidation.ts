import type {
  CareInquiryPayload,
  TestimonialSubmissionPayload,
  TrainingInquiryPayload,
} from "@/lib/contactLinks";

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

export function validateCareInquiry(
  payload: CareInquiryPayload,
): ValidationErrors<keyof CareInquiryPayload> {
  const errors: ValidationErrors<keyof CareInquiryPayload> = {};

  if (!payload.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!payload.callerLocation.trim()) {
    errors.callerLocation = "Please enter your city and country.";
  }
  if (!payload.patientLocation.trim()) {
    errors.patientLocation =
      "Please enter the patient's city or hospital in Nigeria.";
  }

  return errors;
}

export function validateTrainingInquiry(
  payload: TrainingInquiryPayload,
): ValidationErrors<keyof TrainingInquiryPayload> {
  const errors: ValidationErrors<keyof TrainingInquiryPayload> = {};

  if (!payload.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!payload.cityState.trim()) {
    errors.cityState = "Please enter your city and state in Nigeria.";
  }
  if (payload.hasExperience === "Yes" && !payload.experienceRole?.trim()) {
    errors.experienceRole = "Please select your healthcare role or background.";
  }

  return errors;
}

export function validateTestimonialSubmission(
  payload: TestimonialSubmissionPayload,
): ValidationErrors<keyof TestimonialSubmissionPayload> {
  const errors: ValidationErrors<keyof TestimonialSubmissionPayload> = {};

  if (!payload.name.trim()) {
    errors.name = "Please enter your full name.";
  }
  if (!payload.location.trim()) {
    errors.location = "Please enter your city and country.";
  }
  if (!payload.testimonial.trim()) {
    errors.testimonial = "Please write your testimonial before submitting.";
  }

  return errors;
}

export function hasValidationErrors<T extends string>(
  errors: ValidationErrors<T>,
): boolean {
  return Object.values(errors).some(Boolean);
}
