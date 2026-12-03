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
    "Bulah Diaspora Healthcare Services (BDC) was founded to answer one deeply personal question for families everywhere: how do you ensure a hospitalized or aging loved one in Nigeria receives dignified, attentive, around-the-clock care when distance or daily commitments keep you away?",
    "Whether you are coordinating care from the UK, US, Canada, or Europe, or managing a family admission locally in Nigeria, BDC bridges the gap with vetted, professionally trained caregivers, structured family reporting, and compassionate clinical support.",
    "At the same time, we believe raising care standards across Nigeria starts with investing in caregivers themselves—equipping dedicated individuals with hands-on training to serve with BDC locally and carry internationally respected caregiving skills beyond borders.",
  ],
} as const;

export const caregiverCommitments: readonly CaregiverCommitment[] = [
  {
    title: "Sharing Professional Healthcare Knowledge",
    description:
      "Our training combines practical bedside techniques—patient monitoring, hygiene care, feeding assistance, safe mobility, and dementia support—with disciplined clinical etiquette.",
  },
  {
    title: "Working Side-by-Side Locally",
    description:
      "Graduates have pathways to join BDC's active care workforce, delivering supervised, high-trust hospital bedside and home care across Nigeria alongside experienced coordinators.",
  },
  {
    title: "Skills Recognized Beyond Borders",
    description:
      "We structure our curriculum around global caregiving competencies so trainees gain practical confidence they can apply both locally and when pursuing opportunities abroad.",
  },
] as const;

export const howItWorksSteps: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Reach Out",
    subtitle: "WhatsApp, Phone, or Email",
    description:
      "Contact our 24/7 coordination desk directly on WhatsApp (+234 802 749 6415), by phone, or through our Smart Inquiry Builder for care or training.",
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
