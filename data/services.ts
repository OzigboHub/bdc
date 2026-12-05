import type { CareServiceOption } from "@/lib/contactLinks";

export type ServiceIconName = "hospital" | "home" | "elder" | "training";

export interface ServiceItem {
  title: string;
  description?: string;
}

export interface ServiceImage {
  src: string;
  alt: string;
}

export interface ServicePillar {
  id:
    | "hospital-bedside-care"
    | "home-care"
    | "elder-care"
    | "caregiver-training";
  title: string;
  shortTitle: string;
  category: "Patient Care" | "Training & Workforce";
  teaser: string;
  exploreLabel: string;
  summary: string;
  ctaLabel: string;
  inquiryTarget: "care" | "training";
  preselectService?: CareServiceOption;
  icon: ServiceIconName;
  image: ServiceImage;
  items: readonly ServiceItem[];
}

export type TrustIconName =
  | "trained"
  | "support"
  | "dignity"
  | "reporting"
  | "coverage";

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  icon: TrustIconName;
}

export const servicePillars: readonly ServicePillar[] = [
  {
    id: "hospital-bedside-care",
    title: "Hospital Admission Bedside Care",
    shortTitle: "Hospital Bedside Care",
    category: "Patient Care",
    teaser:
      "24/7 bedside monitoring, feeding, hygiene, and shift updates for hospitalized loved ones.",
    exploreLabel: "Explore Hospital Care",
    summary:
      "Dedicated 24/7 bedside presence in hospitals across Nigeria so your loved one is never unattended and families abroad receive structured shift updates.",
    ctaLabel: "Request Hospital Bedside Care",
    inquiryTarget: "care",
    preselectService: "Hospital Bedside Care",
    icon: "hospital",
    image: {
      src: "/images/service-hospital-bedside.jpg",
      alt: "BDHS caregiver reviewing shift notes beside a recovering hospital patient in Nigeria",
    },
    items: [
      { title: "Continuous Patient Monitoring" },
      { title: "Feeding Assistance & Meal Support" },
      { title: "Toileting & Personal Hygiene Care" },
      { title: "Mobility Assistance & Bed Repositioning" },
      { title: "Emotional Support & Companionship" },
      { title: "Active Liaison with Attending Nurses & Doctors" },
      { title: "Accurate & Timely Shift Reports for the Family" },
    ],
  },
  {
    id: "home-care",
    title: "Home Care Services",
    shortTitle: "Home Care Services",
    category: "Patient Care",
    teaser:
      "Daily living support, medication reminders, and post-hospital recovery at home.",
    exploreLabel: "Explore Home Care",
    summary:
      "Compassionate in-home support tailored for post-hospitalization recovery and everyday comfort in a familiar family environment.",
    ctaLabel: "Request Home Care",
    inquiryTarget: "care",
    preselectService: "Home Care",
    icon: "home",
    image: {
      src: "/images/service-home-care.jpg",
      alt: "BDHS caregiver supporting post-hospitalization recovery and medication reminders at home",
    },
    items: [
      { title: "Daily Living Support (ADLs)" },
      { title: "Personal Hygiene & Grooming Care" },
      { title: "Post-Hospitalization Recovery Support" },
      { title: "Timely Medication Reminders" },
    ],
  },
  {
    id: "elder-care",
    title: "Elder Care Services",
    shortTitle: "Elder Care Services",
    category: "Patient Care",
    teaser:
      "Dignified dementia care, fall prevention, companionship, and family respite.",
    exploreLabel: "Explore Elder Care",
    summary:
      "Respectful, safety-first elder care designed to preserve dignity, cognitive engagement, and relief for family members near and far.",
    ctaLabel: "Request Elder Care",
    inquiryTarget: "care",
    preselectService: "Elder Care",
    icon: "elder",
    image: {
      src: "/images/service-elder-care.jpg",
      alt: "BDHS caregiver providing gentle mobility and fall-prevention support to an elderly woman",
    },
    items: [
      { title: "Specialized Dementia & Memory Support" },
      { title: "Safe Mobility & Fall-Prevention Support" },
      { title: "Daily Companionship & Engagement" },
      { title: "Family Respite Care" },
    ],
  },
  {
    id: "caregiver-training",
    title: "Professional Caregiver Training & Global Pathways",
    shortTitle: "Caregiver Training & Global Readiness",
    category: "Training & Workforce",
    teaser:
      "Hands-on clinical training to work with BDHS or build portable skills abroad.",
    exploreLabel: "Explore Caregiver Training",
    summary:
      "Hands-on clinical and bedside training that prepares aspiring caregivers to deliver high-trust care with BDHS in Nigeria and carry globally relevant skills abroad.",
    ctaLabel: "Inquire About Caregiver Training",
    inquiryTarget: "training",
    icon: "training",
    image: {
      src: "/images/service-caregiver-training.jpg",
      alt: "Senior clinical instructor demonstrating bedside care skills to BDHS caregiver trainees",
    },
    items: [
      {
        title: "BDHS-Guided Bedside & Care Training",
        description:
          "Hands-on instruction led by BDHS in patient monitoring, hygiene care, safe mobility/repositioning, feeding support, dementia care, and family reporting.",
      },
      {
        title: "Work With BDHS",
        description:
          "Opportunities for trained caregivers to join BDHS's active care team serving hospitals and homes across Nigeria.",
      },
      {
        title: "Internationally Portable Healthcare Skills",
        description:
          "Training structured to equip participants with practical competencies they can leverage when traveling or pursuing caregiving opportunities abroad.",
      },
    ],
  },
] as const;

export function getServicePillarById(id: string): ServicePillar | undefined {
  return servicePillars.find((pillar) => pillar.id === id);
}

export const trustPillars: readonly TrustPillar[] = [
  {
    id: "professionally-trained",
    title: "Professionally Trained Caregivers",
    description:
      "Every caregiver completes BDHS-guided practical training in bedside support, safe patient handling, and empathetic communication, backed by BDHS's professional healthcare oversight.",
    icon: "trained",
  },
  {
    id: "support-24-7",
    title: "24/7 Dedicated Support",
    description:
      "Round-the-clock coordination via WhatsApp and phone across time zones so diaspora sponsors and local families always reach a real coordinator.",
    icon: "support",
  },
  {
    id: "respect-dignity",
    title: "Respect & Dignity",
    description:
      "Patients and elders are treated like cherished family—with patience, cultural sensitivity, and gentle personal care.",
    icon: "dignity",
  },
  {
    id: "accurate-reporting",
    title: "Accurate Family Reporting",
    description:
      "Clear, timely shift updates covering meals, comfort, mobility, and ward observations keep overseas relatives fully informed.",
    icon: "reporting",
  },
  {
    id: "nationwide-coverage",
    title: "Nationwide Coverage Across Nigeria",
    description:
      "Coordinated deployment for hospital wards and private residences across major cities and states in Nigeria.",
    icon: "coverage",
  },
] as const;
