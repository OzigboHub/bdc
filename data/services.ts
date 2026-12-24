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
      "Personal care assistance, companionship, medication reminders, and recovery support at home.",
    exploreLabel: "Explore Home Care",
    summary:
      "Compassionate in-home personal care assistance and companionship tailored for recovery and everyday comfort in a familiar family environment.",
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
      "Dignified companionship, dementia support, fall prevention, and family respite.",
    exploreLabel: "Explore Elder Care",
    summary:
      "Respectful, safety-first elder care offering personal care assistance, steady companionship, cognitive engagement, and relief for families near and far.",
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
      "Canadian-standard caregiver training backed by Bola Healthcare Services Inc.",
    exploreLabel: "Explore Caregiver Training",
    summary:
      "Hands-on, Canadian-standard training supported by our Canadian parent company, Bola Healthcare Services Inc. Our caregivers are trained by us and work under BDHS coordination; we also train individuals who go on to work elsewhere, where our role is training only.",
    ctaLabel: "Inquire About Caregiver Training",
    inquiryTarget: "training",
    icon: "training",
    image: {
      src: "/images/service-caregiver-training.jpg",
      alt: "Senior clinical instructor demonstrating bedside care skills to BDHS caregiver trainees",
    },
    items: [
      {
        title: "Canadian-Standard Bedside & Care Training",
        description:
          "Hands-on instruction guided by BDHS and parent company Bola Healthcare Services Inc. covering patient monitoring, personal care assistance, safe mobility/repositioning, feeding support, and dementia care.",
      },
      {
        title: "Work With BDHS",
        description:
          "Caregivers who serve with BDHS are trained by us and work under BDHS coordination across hospitals and homes in Nigeria.",
      },
      {
        title: "Internationally Portable Healthcare Skills",
        description:
          "Practical, Canadian-aligned training for individuals preparing to work elsewhere locally or abroad—for trainees who work outside BDHS, our role is training only.",
      },
    ],
  },
] as const;

export function getServicePillarById(id: string): ServicePillar | undefined {
  return servicePillars.find((pillar) => pillar.id === id);
}

export interface CareArrangement {
  id: "daily-care" | "live-in-care";
  title: string;
  summary: string;
}

export const careArrangements: readonly CareArrangement[] = [
  {
    id: "daily-care",
    title: "Daily Care",
    summary:
      "Scheduled daytime or shift-based caregiver visits for personal care assistance, companionship, hospital bedside support, and everyday home routines.",
  },
  {
    id: "live-in-care",
    title: "Live-In Care",
    summary:
      "Continuous, around-the-clock caregiver presence in the home for loved ones who need steady day-and-night support and family peace of mind.",
  },
] as const;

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
