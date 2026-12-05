export type ReviewCategory = "diaspora" | "hospital-home" | "trainees";

export interface Review {
  id: string;
  author: string;
  role: string;
  location: string;
  category: ReviewCategory;
  quote: string;
  highlight: string;
  featured: boolean;
}

export const reviewCategoryLabels: Record<ReviewCategory, string> = {
  diaspora: "Diaspora Families",
  "hospital-home": "Hospital & Home Care",
  trainees: "Caregiver Trainees",
};

export const reviews: readonly Review[] = [
  {
    id: "rev-diaspora-uk",
    author: "Mrs. Folake A.",
    role: "Diaspora Sponsor",
    location: "Manchester, UK (Care in Lagos)",
    category: "diaspora",
    quote:
      "When my father was admitted unexpectedly, being thousands of miles away felt overwhelming. BDHS stepped in within hours and sent structured shift reports morning and evening—I finally slept peacefully knowing someone capable was right by his bed.",
    highlight: "Peace of Mind & Timely Reporting",
    featured: true,
  },
  {
    id: "rev-hospital-abuja",
    author: "Dr. Emeka N.",
    role: "Local Family Coordinator",
    location: "Abuja, Nigeria",
    category: "hospital-home",
    quote:
      "Our mother needed post-stroke bedside support and gentle repositioning round the clock. The BDHS caregivers were punctual, respectful with the ward nurses, and handled her feeding and hygiene with genuine professionalism.",
    highlight: "Caregiver Professionalism",
    featured: true,
  },
  {
    id: "rev-diaspora-us",
    author: "Tunde B.",
    role: "Diaspora Sponsor",
    location: "Houston, USA (Care in Ibadan)",
    category: "diaspora",
    quote:
      "What sets BDHS apart is accountability. Every medication reminder, meal intake, and mobility check was communicated clearly to our family WhatsApp group, giving my siblings abroad complete confidence in our mum's home care.",
    highlight: "Accurate Family Reporting",
    featured: true,
  },
  {
    id: "rev-elder-enugu",
    author: "Chiamaka O.",
    role: "Family Member",
    location: "Enugu, Nigeria",
    category: "hospital-home",
    quote:
      "Caring for an aging parent with memory challenges takes patience and skill. BDHS's elder care team brought calm routines, fall-prevention vigilance, and real companionship that lifted a huge weight off our family.",
    highlight: "Dementia & Respite Care",
    featured: false,
  },
  {
    id: "rev-trainee-lagos",
    author: "Grace I.",
    role: "BDHS Trained Caregiver",
    location: "Lagos, Nigeria",
    category: "trainees",
    quote:
      "The practical bedside training transformed how I approach patient monitoring, hygiene care, and shift reporting. Joining BDHS's active care team gave me real hospital experience and confidence grounded in global care standards.",
    highlight: "Practical Clinical Training",
    featured: false,
  },
  {
    id: "rev-trainee-global",
    author: "Samuel K.",
    role: "Caregiver Training Graduate",
    location: "Port Harcourt -> Birmingham, UK",
    category: "trainees",
    quote:
      "BDHS taught us more than theory—we practiced bed repositioning, dementia support, and professional reporting hands-on. Those exact competencies prepared me seamlessly when I relocated and started caregiving work abroad.",
    highlight: "Internationally Portable Skills",
    featured: false,
  },
] as const;

export function getFeaturedReviews(): readonly Review[] {
  return reviews.filter((review) => review.featured);
}

export function getReviewsByCategory(
  category: ReviewCategory,
): readonly Review[] {
  return reviews.filter((review) => review.category === category);
}
