"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  buildCareInquiryMessage,
  buildMailtoUrl,
  buildTrainingInquiryMessage,
  buildWhatsAppUrl,
  type CareInquiryPayload,
  type CareServiceOption,
  type TrainingGoalOption,
  type TrainingInquiryPayload,
} from "@/lib/contactLinks";
import {
  hasValidationErrors,
  validateCareInquiry,
  validateTrainingInquiry,
  type ValidationErrors,
} from "@/lib/inquiryValidation";
import { MailIcon, WhatsAppIcon } from "@/components/ui/Icons";

type InquiryTab = "care" | "training";

const CARE_SERVICES: readonly CareServiceOption[] = [
  "Hospital Bedside Care",
  "Home Care",
  "Elder Care",
];

const TRAINING_GOALS: readonly TrainingGoalOption[] = [
  "Work with BDC",
  "International Skill Readiness",
  "Both",
];

function isCareService(value: string | null): value is CareServiceOption {
  return (
    value !== null && (CARE_SERVICES as readonly string[]).includes(value)
  );
}

export function SmartInquiryForm() {
  const searchParams = useSearchParams();
  const initialTab: InquiryTab =
    searchParams.get("tab") === "training" ? "training" : "care";
  const paramService = searchParams.get("service");
  const initialService: CareServiceOption = isCareService(paramService)
    ? paramService
    : "Hospital Bedside Care";

  return (
    <SmartInquiryFormContent
      key={`${initialTab}-${initialService}`}
      initialTab={initialTab}
      initialService={initialService}
    />
  );
}

function SmartInquiryFormContent({
  initialTab,
  initialService,
}: {
  initialTab: InquiryTab;
  initialService: CareServiceOption;
}) {
  const [activeTab, setActiveTab] = useState<InquiryTab>(initialTab);

  const [careForm, setCareForm] = useState<CareInquiryPayload>({
    name: "",
    callerLocation: "",
    serviceNeeded: initialService,
    patientLocation: "",
  });

  const [trainingForm, setTrainingForm] = useState<TrainingInquiryPayload>({
    fullName: "",
    cityState: "",
    hasExperience: "No",
    primaryGoal: "Both",
  });

  const [careErrors, setCareErrors] = useState<
    ValidationErrors<keyof CareInquiryPayload>
  >({});
  const [trainingErrors, setTrainingErrors] = useState<
    ValidationErrors<keyof TrainingInquiryPayload>
  >({});

  function handleDispatch(channel: "whatsapp" | "email") {
    if (activeTab === "care") {
      const errors = validateCareInquiry(careForm);
      setCareErrors(errors);
      if (hasValidationErrors(errors)) {
        return;
      }
      const message = buildCareInquiryMessage(careForm);
      if (channel === "whatsapp") {
        window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
      } else {
        window.location.href = buildMailtoUrl(
          `BDC Care Booking: ${careForm.serviceNeeded}`,
          message,
        );
      }
      return;
    }

    const errors = validateTrainingInquiry(trainingForm);
    setTrainingErrors(errors);
    if (hasValidationErrors(errors)) {
      return;
    }
    const message = buildTrainingInquiryMessage(trainingForm);
    if (channel === "whatsapp") {
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = buildMailtoUrl(
        "BDC Caregiver Training Application",
        message,
      );
    }
  }

  return (
    <div className="rounded-3xl border border-navy-900/10 bg-surface-white p-6 shadow-sm sm:p-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
          Smart Inquiry Builder
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900 sm:text-3xl">
          Send a Structured Request Directly to WhatsApp or Email
        </h2>
        <p className="mt-2 text-sm text-navy-900/75">
          Choose your pathway below, fill in four quick details, and launch a
          pre-formatted message straight to our 24/7 coordination desk.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Inquiry mode"
        className="mt-6 grid gap-2 rounded-2xl bg-surface-subtle p-1.5 sm:grid-cols-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "care"}
          onClick={() => setActiveTab("care")}
          className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
            activeTab === "care"
              ? "bg-navy-900 text-white shadow-sm"
              : "text-navy-900/75 hover:text-navy-900"
          }`}
        >
          Book Care for a Loved One
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "training"}
          onClick={() => setActiveTab("training")}
          className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
            activeTab === "training"
              ? "bg-navy-900 text-white shadow-sm"
              : "text-navy-900/75 hover:text-navy-900"
          }`}
        >
          Apply for Caregiver Training
        </button>
      </div>

      {activeTab === "care" ? (
        <form
          className="mt-8 grid gap-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            handleDispatch("whatsapp");
          }}
          noValidate
        >
          <div>
            <label
              htmlFor="care-name"
              className="block text-sm font-semibold text-navy-900"
            >
              Your Name
            </label>
            <input
              id="care-name"
              type="text"
              value={careForm.name}
              onChange={(e) => {
                setCareForm({ ...careForm, name: e.target.value });
                if (careErrors.name) {
                  setCareErrors({ ...careErrors, name: undefined });
                }
              }}
              placeholder="e.g. Adaeze Okafor"
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
            />
            {careErrors.name && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {careErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="care-caller-location"
              className="block text-sm font-semibold text-navy-900"
            >
              Your Location (Country / City)
            </label>
            <input
              id="care-caller-location"
              type="text"
              value={careForm.callerLocation}
              onChange={(e) => {
                setCareForm({ ...careForm, callerLocation: e.target.value });
                if (careErrors.callerLocation) {
                  setCareErrors({ ...careErrors, callerLocation: undefined });
                }
              }}
              placeholder="e.g. London, UK or Abuja, Nigeria"
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
            />
            {careErrors.callerLocation && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {careErrors.callerLocation}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="care-service"
              className="block text-sm font-semibold text-navy-900"
            >
              Service Needed
            </label>
            <select
              id="care-service"
              value={careForm.serviceNeeded}
              onChange={(e) =>
                setCareForm({
                  ...careForm,
                  serviceNeeded: e.target.value as CareServiceOption,
                })
              }
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
            >
              {CARE_SERVICES.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="care-patient-location"
              className="block text-sm font-semibold text-navy-900"
            >
              Patient City / Hospital in Nigeria
            </label>
            <input
              id="care-patient-location"
              type="text"
              value={careForm.patientLocation}
              onChange={(e) => {
                setCareForm({ ...careForm, patientLocation: e.target.value });
                if (careErrors.patientLocation) {
                  setCareErrors({ ...careErrors, patientLocation: undefined });
                }
              }}
              placeholder="e.g. LUTH Lagos, or Lekki Phase 1"
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
            />
            {careErrors.patientLocation && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {careErrors.patientLocation}
              </p>
            )}
          </div>

          <div className="mt-2 flex flex-col gap-3 sm:col-span-2 sm:flex-row">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Send via WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => handleDispatch("email")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-surface-cream px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
            >
              <MailIcon className="h-4 w-4 text-gold-600" />
              <span>Send via Email</span>
            </button>
          </div>
        </form>
      ) : (
        <form
          className="mt-8 grid gap-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            handleDispatch("whatsapp");
          }}
          noValidate
        >
          <div>
            <label
              htmlFor="training-name"
              className="block text-sm font-semibold text-navy-900"
            >
              Full Name
            </label>
            <input
              id="training-name"
              type="text"
              value={trainingForm.fullName}
              onChange={(e) => {
                setTrainingForm({ ...trainingForm, fullName: e.target.value });
                if (trainingErrors.fullName) {
                  setTrainingErrors({ ...trainingErrors, fullName: undefined });
                }
              }}
              placeholder="e.g. Chinedu Eze"
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
            />
            {trainingErrors.fullName && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {trainingErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="training-city"
              className="block text-sm font-semibold text-navy-900"
            >
              City / State in Nigeria
            </label>
            <input
              id="training-city"
              type="text"
              value={trainingForm.cityState}
              onChange={(e) => {
                setTrainingForm({ ...trainingForm, cityState: e.target.value });
                if (trainingErrors.cityState) {
                  setTrainingErrors({
                    ...trainingErrors,
                    cityState: undefined,
                  });
                }
              }}
              placeholder="e.g. Ikeja, Lagos State"
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
            />
            {trainingErrors.cityState && (
              <p className="mt-1 text-xs font-medium text-red-700">
                {trainingErrors.cityState}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="training-experience"
              className="block text-sm font-semibold text-navy-900"
            >
              Prior Healthcare Experience
            </label>
            <select
              id="training-experience"
              value={trainingForm.hasExperience}
              onChange={(e) =>
                setTrainingForm({
                  ...trainingForm,
                  hasExperience: e.target.value as "Yes" | "No",
                })
              }
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
            >
              <option value="No">No — Starting fresh</option>
              <option value="Yes">Yes — Prior clinical or care experience</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="training-goal"
              className="block text-sm font-semibold text-navy-900"
            >
              Primary Goal
            </label>
            <select
              id="training-goal"
              value={trainingForm.primaryGoal}
              onChange={(e) =>
                setTrainingForm({
                  ...trainingForm,
                  primaryGoal: e.target.value as TrainingGoalOption,
                })
              }
              className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
            >
              {TRAINING_GOALS.map((goal) => (
                <option key={goal} value={goal}>
                  {goal}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-2 flex flex-col gap-3 sm:col-span-2 sm:flex-row">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Send via WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => handleDispatch("email")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-surface-cream px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
            >
              <MailIcon className="h-4 w-4 text-gold-600" />
              <span>Send via Email</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
