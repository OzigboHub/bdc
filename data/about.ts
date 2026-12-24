export interface ProcessStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CaregiverCommitment {
  title: string;
  description: string;
}

export interface PurposeStatement {
  id: "vision" | "mission";
  label: string;
  heading: string;
  body: string;
}

export const visionAndMission: readonly PurposeStatement[] = [
  {
    id: "vision",
    label: "Our Vision",
    heading: "Dignified Care Beyond Borders",
    body: "To set a trusted, Canadian-aligned standard for hospital bedside, home, and elder care across Nigeria—giving diaspora and local families complete peace of mind.",
  },
  {
    id: "mission",
    label: "Our Mission",
    heading: "Compassionate Support & Trained Caregivers",
    body: "To deliver dependable personal care, companionship, medical equipment access, and Canadian-standard caregiver training backed by Bola Healthcare Services Inc.",
  },
] as const;

export const aboutStory = {
  headline: "Bridging Distance With Trusted, Professional Care",
  tagline: "Caring beyond Borders",
  paragraphs: [
    "Bulah Diaspora Healthcare Services (BDHS) is a CAC-registered healthcare services provider based in Nigeria, operating alongside its Canadian parent company, Bola Healthcare Services Inc., which delivers Canadian-standard caregiver training.",
    "Whether you are in the diaspora arranging reliable care for an aging or hospitalized loved one back home, or a family seeking trusted support directly within Nigeria, BDHS provides personal care assistance, companionship, hospital bedside care, elderly care, home support, and medical equipment sales—including community and rural donations.",
    "Because every family and clinical situation is unique, BDHS tailors care arrangements individually rather than using one-size-fits-all schedules. Contact our team directly to discuss daily care or live-in care options and receive a personalized quote.",
  ],
} as const;

export const caregiverCommitments: readonly CaregiverCommitment[] = [
  {
    title: "Professional Healthcare Guidance by BDHS",
    description:
      "BDHS provides professional healthcare knowledge, care oversight, and structured guidance from our company team so every hospital or home care plan follows safe, disciplined routines.",
  },
  {
    title: "Supervised Bedside & Home Care",
    description:
      "Our caregivers are trained by us and work under BDHS coordination. We also offer caregiver training to people who will work elsewhere; for them, our role is training only.",
  },
  {
    title: "Standards Trusted Beyond Borders",
    description:
      "BDHS aligns its care coordination and family shift reporting with globally respected caregiving practices so diaspora and local families have steady peace of mind.",
  },
] as const;

export const howItWorksSteps: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Reach Out",
    subtitle: "WhatsApp, Phone, or Email",
    description:
      "Contact our 24/7 coordination desk directly on WhatsApp (+234 802 749 6415), by phone, or through our Quick Inquiry form for care or training.",
  },
  {
    stepNumber: "02",
    title: "Needs Assessment",
    subtitle: "Tailored Plan & Quote",
    description:
      "For families, we review care needs, Daily Care or Live-In Care preferences, and provide a tailored quote directly. For training applicants, we review prior background and cohort goals.",
  },
  {
    stepNumber: "03",
    title: "Care Deployment or Training Onboarding",
    subtitle: "Seamless Start & Continuous Updates",
    description:
      "We deploy vetted caregivers to the bedside or home with structured family shift reports—or onboard trainees into our next hands-on training cohort.",
  },
] as const;
