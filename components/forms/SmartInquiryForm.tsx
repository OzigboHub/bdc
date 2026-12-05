"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  buildCareInquiryMessage,
  buildMailtoUrl,
  buildTrainingInquiryMessage,
  buildWhatsAppUrl,
  TRAINING_EXPERIENCE_ROLES,
  type CareInquiryPayload,
  type CareServiceOption,
  type TrainingExperienceRoleOption,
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
type DispatchChannel = "whatsapp" | "email";

const CARE_SERVICES: readonly CareServiceOption[] = [
  "Hospital Bedside Care",
  "Home Care",
  "Elder Care",
  "Hospital Equipment",
];

const TRAINING_GOALS: readonly TrainingGoalOption[] = [
  "Work with BDHS",
  "International Skill Readiness",
  "Both",
];

function isCareService(value: string | null): value is CareServiceOption {
  return (
    value !== null && (CARE_SERVICES as readonly string[]).includes(value)
  );
}

function getTabButtonClassName(isActive: boolean): string {
  return `rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
    isActive
      ? "bg-navy-900 text-white shadow-sm"
      : "text-navy-900/75 hover:text-navy-900"
  }`;
}

function dispatchInquiryMessage(
  channel: DispatchChannel,
  emailSubject: string,
  message: string,
) {
  if (channel === "whatsapp") {
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  } else {
    window.location.href = buildMailtoUrl(emailSubject, message);
  }
}

function ValidatedTextField({
  id,
  label,
  value,
  placeholder,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-900/40 focus:border-navy-900 focus:outline-none"
      />
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1 text-xs font-medium text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function InquiryActionButtons({
  onEmailClick,
}: {
  onEmailClick: () => void;
}) {
  return (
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
        onClick={onEmailClick}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-surface-cream px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
      >
        <MailIcon className="h-4 w-4 text-gold-600" />
        <span>Send via Email</span>
      </button>
    </div>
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
  const careTabRef = useRef<HTMLButtonElement>(null);
  const trainingTabRef = useRef<HTMLButtonElement>(null);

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
    experienceRole: "",
    primaryGoal: "Both",
  });

  const [careErrors, setCareErrors] = useState<
    ValidationErrors<keyof CareInquiryPayload>
  >({});
  const [trainingErrors, setTrainingErrors] = useState<
    ValidationErrors<keyof TrainingInquiryPayload>
  >({});

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentTab: InquiryTab,
  ) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();
    const nextTab: InquiryTab = currentTab === "care" ? "training" : "care";
    setActiveTab(nextTab);

    if (nextTab === "care") {
      careTabRef.current?.focus();
    } else {
      trainingTabRef.current?.focus();
    }
  }

  function handleDispatch(channel: DispatchChannel) {
    if (activeTab === "care") {
      const errors = validateCareInquiry(careForm);
      setCareErrors(errors);
      if (hasValidationErrors(errors)) {
        return;
      }
      dispatchInquiryMessage(
        channel,
        `BDHS Care Booking: ${careForm.serviceNeeded}`,
        buildCareInquiryMessage(careForm),
      );
      return;
    }

    const errors = validateTrainingInquiry(trainingForm);
    setTrainingErrors(errors);
    if (hasValidationErrors(errors)) {
      return;
    }
    dispatchInquiryMessage(
      channel,
      "BDHS Caregiver Training Application",
      buildTrainingInquiryMessage(trainingForm),
    );
  }

  return (
    <div className="rounded-2xl border border-gold-500/30 bg-surface-white p-5 shadow-xs sm:p-8">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-navy-900">
          Quick Inquiry
        </h2>
        <p className="mt-1 text-sm text-navy-900/75">
          Choose a tab and send via WhatsApp or Email.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Inquiry mode"
        className="mt-6 grid gap-2 rounded-2xl bg-surface-subtle p-1.5 sm:grid-cols-2"
      >
        <button
          ref={careTabRef}
          id="tab-care"
          type="button"
          role="tab"
          aria-selected={activeTab === "care"}
          aria-controls="panel-care"
          tabIndex={activeTab === "care" ? 0 : -1}
          onClick={() => setActiveTab("care")}
          onKeyDown={(e) => handleTabKeyDown(e, "care")}
          className={getTabButtonClassName(activeTab === "care")}
        >
          Book Care
        </button>

        <button
          ref={trainingTabRef}
          id="tab-training"
          type="button"
          role="tab"
          aria-selected={activeTab === "training"}
          aria-controls="panel-training"
          tabIndex={activeTab === "training" ? 0 : -1}
          onClick={() => setActiveTab("training")}
          onKeyDown={(e) => handleTabKeyDown(e, "training")}
          className={getTabButtonClassName(activeTab === "training")}
        >
          Caregiver Training
        </button>
      </div>

      {activeTab === "care" ? (
        <div
          role="tabpanel"
          id="panel-care"
          aria-labelledby="tab-care"
          className="animate-fade-in"
        >
          <form
            className="mt-6 grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              handleDispatch("whatsapp");
            }}
            noValidate
          >
            <ValidatedTextField
              id="care-name"
              label="Your Name"
              value={careForm.name}
              onChange={(value) => {
                setCareForm({ ...careForm, name: value });
                if (careErrors.name) {
                  setCareErrors({ ...careErrors, name: undefined });
                }
              }}
              placeholder="e.g. Adaeze Okafor"
              error={careErrors.name}
            />

            <ValidatedTextField
              id="care-caller-location"
              label="Your Location (Country / City)"
              value={careForm.callerLocation}
              onChange={(value) => {
                setCareForm({ ...careForm, callerLocation: value });
                if (careErrors.callerLocation) {
                  setCareErrors({ ...careErrors, callerLocation: undefined });
                }
              }}
              placeholder="e.g. London, UK or Abuja, Nigeria"
              error={careErrors.callerLocation}
            />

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

            <ValidatedTextField
              id="care-patient-location"
              label="Patient City / Hospital in Nigeria"
              value={careForm.patientLocation}
              onChange={(value) => {
                setCareForm({ ...careForm, patientLocation: value });
                if (careErrors.patientLocation) {
                  setCareErrors({ ...careErrors, patientLocation: undefined });
                }
              }}
              placeholder="e.g. LUTH Lagos, or Lekki Phase 1"
              error={careErrors.patientLocation}
            />

            <InquiryActionButtons onEmailClick={() => handleDispatch("email")} />
          </form>
        </div>
      ) : (
        <div
          role="tabpanel"
          id="panel-training"
          aria-labelledby="tab-training"
          className="animate-fade-in"
        >
          <form
            className="mt-6 grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              handleDispatch("whatsapp");
            }}
            noValidate
          >
            <ValidatedTextField
              id="training-name"
              label="Full Name"
              value={trainingForm.fullName}
              onChange={(value) => {
                setTrainingForm({ ...trainingForm, fullName: value });
                if (trainingErrors.fullName) {
                  setTrainingErrors({ ...trainingErrors, fullName: undefined });
                }
              }}
              placeholder="e.g. Chinedu Eze"
              error={trainingErrors.fullName}
            />

            <ValidatedTextField
              id="training-city"
              label="City / State in Nigeria"
              value={trainingForm.cityState}
              onChange={(value) => {
                setTrainingForm({ ...trainingForm, cityState: value });
                if (trainingErrors.cityState) {
                  setTrainingErrors({
                    ...trainingErrors,
                    cityState: undefined,
                  });
                }
              }}
              placeholder="e.g. Ikeja, Lagos State"
              error={trainingErrors.cityState}
            />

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
                onChange={(e) => {
                  const nextValue = e.target.value as "Yes" | "No";
                  setTrainingForm({
                    ...trainingForm,
                    hasExperience: nextValue,
                    experienceRole:
                      nextValue === "No" ? "" : trainingForm.experienceRole,
                  });
                  if (nextValue === "No" && trainingErrors.experienceRole) {
                    setTrainingErrors({
                      ...trainingErrors,
                      experienceRole: undefined,
                    });
                  }
                }}
                className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
              >
                <option value="No">No — Starting fresh</option>
                <option value="Yes">
                  Yes — Prior clinical or care experience
                </option>
              </select>
            </div>

            {trainingForm.hasExperience === "Yes" && (
              <div>
                <label
                  htmlFor="training-experience-role"
                  className="block text-sm font-semibold text-navy-900"
                >
                  Healthcare Role / Background
                </label>
                <select
                  id="training-experience-role"
                  value={trainingForm.experienceRole ?? ""}
                  onChange={(e) => {
                    setTrainingForm({
                      ...trainingForm,
                      experienceRole: e.target.value as
                        | TrainingExperienceRoleOption
                        | "",
                    });
                    if (trainingErrors.experienceRole) {
                      setTrainingErrors({
                        ...trainingErrors,
                        experienceRole: undefined,
                      });
                    }
                  }}
                  aria-invalid={Boolean(trainingErrors.experienceRole)}
                  aria-describedby={
                    trainingErrors.experienceRole
                      ? "training-experience-role-error"
                      : undefined
                  }
                  className="mt-1.5 w-full rounded-xl border border-navy-900/20 bg-surface-white px-4 py-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
                >
                  <option value="">Select your role or background</option>
                  {TRAINING_EXPERIENCE_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                {trainingErrors.experienceRole && (
                  <p
                    id="training-experience-role-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-700"
                  >
                    {trainingErrors.experienceRole}
                  </p>
                )}
              </div>
            )}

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

            <InquiryActionButtons onEmailClick={() => handleDispatch("email")} />
          </form>
        </div>
      )}
    </div>
  );
}
