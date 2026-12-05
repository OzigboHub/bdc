export type EquipmentIconName = "bed" | "mobility" | "monitor" | "supplies";

export interface EquipmentCategory {
  id: string;
  title: string;
  summary: string;
  items: readonly string[];
  icon: EquipmentIconName;
  image?: {
    src: string;
    alt: string;
  };
}

export const hospitalEquipmentCategories: readonly EquipmentCategory[] = [
  {
    id: "hospital-beds",
    title: "Hospital Beds & Mattresses",
    summary:
      "Hospital-grade beds and pressure-relief mattresses for safer recovery at home or in care facilities.",
    items: [
      "Manual and electric hospital beds",
      "Anti-bedsore alternating air mattresses",
      "Overbed tables and protective side rails",
    ],
    icon: "bed",
  },
  {
    id: "mobility-aids",
    title: "Mobility & Transfer Aids",
    summary:
      "Supportive equipment that makes daily movement, toileting, and transfers easier and safer.",
    items: [
      "Foldable and standard wheelchairs",
      "Walking frames, rollators, and canes",
      "Bedside commode chairs and transfer belts",
    ],
    icon: "mobility",
  },
  {
    id: "monitoring-oxygen",
    title: "Patient Monitoring & Respiratory",
    summary:
      "Essential home monitoring and breathing support units for families and caregivers on duty.",
    items: [
      "Blood pressure monitors and pulse oximeters",
      "Oxygen concentrators and cylinders",
      "Suction machines and nebulizer units",
    ],
    icon: "monitor",
  },
  {
    id: "home-recovery",
    title: "Home Recovery & Care Supplies",
    summary:
      "Day-to-day bedside hygiene and safety essentials guided by BDHS care coordinators.",
    items: [
      "Bedside hygiene and incontinence supplies",
      "Feeding and routine dressing essentials",
      "Elder safety and fall-prevention accessories",
    ],
    icon: "supplies",
  },
] as const;
