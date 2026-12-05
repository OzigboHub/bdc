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

export const aboutStory = {
  headline: "Bridging Distance With Trusted, Professional Care",
  tagline: "Caring beyond Borders",
  paragraphs: [
    "Bulah Diaspora Healthcare Services (BDHS) was founded to answer one deeply personal question for families everywhere: how do you ensure a hospitalized or aging loved one in Nigeria receives dignified, attentive, around-the-clock care when distance or daily commitments keep you away?",
    "Whether you are coordinating care from the UK, US, Canada, or Europe, or managing a family admission locally in Nigeria, BDHS bridges the gap with vetted, trained caregivers, structured family reporting, and compassionate bedside and home support backed by BDHS's professional healthcare guidance.",
    "At the same time, we believe raising care standards across Nigeria starts with investing in caregivers themselves—equipping dedicated individuals with hands-on training to serve with BDHS locally and carry internationally respected caregiving skills beyond borders.",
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
      "Vetted caregivers work side-by-side under BDHS coordination to deliver reliable day-to-day bedside, recovery, and elder support across Nigeria.",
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
    subtitle: "Care Plan or Training Enrollment",
    description:
      "For families, we review the patient's hospital or home location, medical context, and shift needs. For applicants, we assess prior experience and cohort goals.",
  },
  {
    stepNumber: "03",
    title: "Care Deployment or Training Onboarding",
    subtitle: "Seamless Start & Continuous Updates",
    description:
      "We deploy vetted caregivers to the bedside or home with structured family shift reports—or onboard trainees into our next hands-on training cohort.",
  },
] as const;
