"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  buildMailtoUrl,
  buildTestimonialSubmissionMessage,
  buildWhatsAppUrl,
  TESTIMONIAL_ROLES,
  type TestimonialRoleOption,
  type TestimonialSubmissionPayload,
} from "@/lib/contactLinks";
import {
  hasValidationErrors,
  validateTestimonialSubmission,
  type ValidationErrors,
} from "@/lib/inquiryValidation";
import { MailIcon, WhatsAppIcon } from "@/components/ui/Icons";

type DispatchChannel = "whatsapp" | "email";

function resolveInitialRole(roleParam: string | null): TestimonialRoleOption {
  if (roleParam === "trainee") {
    return "Past Caregiver Trainee";
  }
  if (roleParam === "family") {
    return "Hospital / Home Care Family";
  }
  return "Diaspora Family";
}

export function TestimonialSubmitForm() {
  const searchParams = useSearchParams();
  const initialRole = resolveInitialRole(searchParams.get("role"));

  return <TestimonialSubmitFormContent key={initialRole} initialRole={initialRole} />;
}

function TestimonialSubmitFormContent({
  initialRole,
}: {
  initialRole: TestimonialRoleOption;
}) {
  const [form, setForm] = useState<TestimonialSubmissionPayload>({
    name: "",
    role: initialRole,
    location: "",
    cohortOrService: "",
    testimonial: "",
  });

  const [errors, setErrors] = useState<
    ValidationErrors<keyof TestimonialSubmissionPayload>
  >({});

  function handleDispatch(channel: DispatchChannel) {
    const nextErrors = validateTestimonialSubmission(form);
    setErrors(nextErrors);
    if (hasValidationErrors(nextErrors)) {
      return;
    }

    const message = buildTestimonialSubmissionMessage(form);
    if (channel === "whatsapp") {
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
      return;
    }

    window.location.href = buildMailtoUrl(
      `BDHS Testimonial Submission — ${form.role}`,
      message,
    );
  }

  return (
    <div className="rounded-2xl border border-gold-500/30 bg-surface-white p-5 shadow-xs sm:p-8">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-navy-900">
          Write Your Testimonial
        </h2>
        <p className="mt-1 text-sm text-navy-900/75">
          Submissions are reviewed by BDHS before being published on the website.
        </p>
      </div>

      <form
        className="mt-6 grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          handleDispatch("whatsapp");
        }}
        noValidate
      >
        <div>
          <label
            htmlFor="testimonial-name"
            className="block text-sm font-semibold text-navy-900"
          >
            Full Name
          </label>
          <input
            id="testimonial-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) {
                setErrors({ ...errors, name: undefined });
              }
            }}
            placeholder="e.g. Grace I."
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "testimonial-name-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
          />
          {errors.name && (
            <p
              id="testimonial-name-error"
              role="alert"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="testimonial-role"
            className="block text-sm font-semibold text-navy-900"
          >
            Your Role
          </label>
          <select
            id="testimonial-role"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value as TestimonialRoleOption })
            }
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
          >
            {TESTIMONIAL_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="testimonial-location"
            className="block text-sm font-semibold text-navy-900"
          >
            City / Country
          </label>
          <input
            id="testimonial-location"
            type="text"
            value={form.location}
            onChange={(e) => {
              setForm({ ...form, location: e.target.value });
              if (errors.location) {
                setErrors({ ...errors, location: undefined });
              }
            }}
            placeholder="e.g. Lagos, Nigeria or London, UK"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={
              errors.location ? "testimonial-location-error" : undefined
            }
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
          />
          {errors.location && (
            <p
              id="testimonial-location-error"
              role="alert"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="testimonial-context"
            className="block text-sm font-semibold text-navy-900"
          >
            Training Cohort or Service (Optional)
          </label>
          <input
            id="testimonial-context"
            type="text"
            value={form.cohortOrService ?? ""}
            onChange={(e) =>
              setForm({ ...form, cohortOrService: e.target.value })
            }
            placeholder="e.g. Caregiver Training or Hospital Bedside Care"
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="testimonial-body"
            className="block text-sm font-semibold text-navy-900"
          >
            Your Testimonial
          </label>
          <textarea
            id="testimonial-body"
            rows={4}
            value={form.testimonial}
            onChange={(e) => {
              setForm({ ...form, testimonial: e.target.value });
              if (errors.testimonial) {
                setErrors({ ...errors, testimonial: undefined });
              }
            }}
            placeholder="Share your honest experience with BDHS care or training in your own words..."
            aria-invalid={Boolean(errors.testimonial)}
            aria-describedby={
              errors.testimonial ? "testimonial-body-error" : undefined
            }
            className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
          />
          {errors.testimonial && (
            <p
              id="testimonial-body-error"
              role="alert"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.testimonial}
            </p>
          )}
        </div>

        <div className="mt-2 flex flex-col gap-3 sm:col-span-2 sm:flex-row">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Submit via WhatsApp</span>
          </button>
          <button
            type="button"
            onClick={() => handleDispatch("email")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-surface-cream px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
          >
            <MailIcon className="h-4 w-4 text-gold-600" />
            <span>Submit via Email</span>
          </button>
        </div>
      </form>
    </div>
  );
}
