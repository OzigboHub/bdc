export type EquipmentIconName = "bed" | "mobility" | "monitor" | "supplies";

export interface EquipmentCategory {
  id: string;
  title: string;
  summary: string;
  items: readonly string[];
  icon: EquipmentIconName;
  image: {
    src: string;
    alt: string;
  };
}

export interface ClinicalSupplyGroup {
  id: string;
  title: string;
  summary: string;
  items: readonly string[];
  icon: EquipmentIconName;
}

export const hospitalEquipmentCategories: readonly EquipmentCategory[] = [
  {
    id: "hospital-beds-stretchers",
    title: "Hospital Beds & Patient Stretchers",
    summary:
      "Hospital-grade beds, hydraulic stretchers, and reclining examination chairs for wards, clinics, and home recovery.",
    items: [
      "Multifunction hospital beds with side rails & mattress",
      "Hydraulic patient transport stretchers & emergency trolleys",
      "Stryker pediatric crib / stretcher",
      "Ophthalmology & reclining power examination chairs (and dental chairs)",
    ],
    icon: "bed",
    image: {
      src: "/images/equipment-hospital-beds.jpg",
      alt: "Modern multifunction hospital bed and hydraulic patient transport stretcher in a bright clinical room",
    },
  },
  {
    id: "wheelchairs-commodes",
    title: "Wheelchairs & Commode Chairs",
    summary:
      "Reliable positioning, transit, and folding wheelchairs alongside supportive bedside commode options.",
    items: [
      "High-back positioning wheelchairs with headrest & harness",
      "Folding steel wheelchairs & lightweight transit transport chairs",
      "Commode wheelchairs & folding bedside commode chairs",
    ],
    icon: "mobility",
    image: {
      src: "/images/equipment-wheelchairs.jpg",
      alt: "High-back positioning wheelchair and folding steel wheelchair in a bright minimalist clinical showroom",
    },
  },
  {
    id: "walkers-crutches-orthopedic",
    title: "Walkers, Crutches & Orthopedic Aids",
    summary:
      "Everyday mobility and orthopedic support equipment helping patients move safely during recovery.",
    items: [
      "4-wheel rollator walkers with seat, basket & handbrakes",
      "Folding wheeled walkers & Zimmer walking frames",
      "Quad canes, forearm (elbow) crutches & aluminum underarm crutches",
      "Orthopedic CAM walking boots & knee braces",
    ],
    icon: "mobility",
    image: {
      src: "/images/equipment-mobility-aids.jpg",
      alt: "4-wheel rollator walker with seat alongside aluminum forearm crutches and a quad walking cane",
    },
  },
  {
    id: "diagnostics-critical-care",
    title: "Diagnostics, Critical Care & Imaging",
    summary:
      "Trusted diagnostic monitors, imaging systems, respiratory machines, and clinical weighing scales.",
    items: [
      "ACUSON Sequoia ultrasound system & Welch Allyn 12-lead resting ECG",
      "Puritan Bennett 840 ventilator & heated ventilator circuits",
      "Welch Allyn fiber-optic light sources, otoscopes & ophthalmoscopes",
      "Mechanical baby, obstetric & adult height-rod beam scales, sphygmomanometers & Ferno KED extrication device",
    ],
    icon: "monitor",
    image: {
      src: "/images/equipment-diagnostics.jpg",
      alt: "Clinical ultrasound imaging system, ECG monitor, and diagnostic examination tools in a bright clinic room",
    },
  },
  {
    id: "endoscopy-bronchoscopy",
    title: "Medical Scopes & Bronchoscopes",
    summary:
      "Endoscopy, urology, and airway visualization scopes complete with fiber-optic light cables and sterilization trays.",
    items: [
      "Gastroscopes & flexible video cystoscopes",
      "Ureteroscopy sets & rigid surgical endoscopy telescopes",
      "GlideScope BFlex single-use & Olympus bronchoscopes",
      "Fiber-optic endoscopy light cables & sterilization trays",
    ],
    icon: "monitor",
    image: {
      src: "/images/equipment-scopes.jpg",
      alt: "Medical endoscopy tray, flexible scope, coiled fiber-optic light cable, and sterilization container on a stainless steel surface",
    },
  },
  {
    id: "sterilization-lab-ward",
    title: "Sterilization, Lab & Ward Instruments",
    summary:
      "Compact sterilization units, clinical laboratory equipment, and durable stainless steel ward furniture.",
    items: [
      "SciCan STATIM 2000 cassette autoclave sterilizer",
      "Laboratory & digital clinical centrifuges (blood / PRP)",
      "Rotary microtome (histology tissue cutter) & lab incubator",
      "Hospital bedside lockers, 3-tier stainless steel trolleys, Mayo instrument stands & wheeled IV drip stands",
    ],
    icon: "supplies",
    image: {
      src: "/images/equipment-lab-ward.jpg",
      alt: "Tabletop cassette autoclave sterilizer, digital clinical centrifuge, stainless steel instrument trolley, and IV drip stand",
    },
  },
] as const;

export const clinicalSupplyGroups: readonly ClinicalSupplyGroup[] = [
  {
    id: "respiratory-airway",
    title: "Respiratory & Airway Supplies",
    summary: "Essential ventilation, oxygen delivery, and airway management consumables.",
    items: [
      "Heated ventilator circuits & bacterial/viral HME filters",
      "Endotracheal tubes, tracheostomy tubes & supraglottic airways",
      "Oxygen masks, nasal cannulas, nebulizers, manual resuscitators (BVM) & closed suction systems",
    ],
    icon: "monitor",
  },
  {
    id: "iv-angio-infusion",
    title: "IV Therapy, Infusion & Vascular",
    summary: "Sterile infusion, vascular access, and interventional catheter supplies.",
    items: [
      "Infusion pump administration sets, extension sets & blood transfusion sets",
      "Shielded IV catheters, Huber needles & multi-way stopcocks",
      "PTA dilatation balloon catheters & vascular introducer sheaths",
    ],
    icon: "supplies",
  },
  {
    id: "dialysis-urinary",
    title: "Dialysis & Urinary Care",
    summary: "Hemodialysis, peritoneal dialysis, and sterile urinary catheterization essentials.",
    items: [
      "Hemodialysis & peritoneal dialysis catheter kits, tubing extensions & safety fistula needles",
      "Dialysis disconnect caps & post-dialysis hemostatic pads",
      "Foley & intermittent urinary catheters, drainage leg bags & stabilization devices",
    ],
    icon: "supplies",
  },
  {
    id: "surgical-or-ent",
    title: "Operating Room, Anesthesia & ENT",
    summary: "Sterile theater packs, anesthesia kits, surgical instruments, and ENT supplies.",
    items: [
      "Surgical drapes, sterile wraps, laparoscopy kits & surgical staplers",
      "Spinal & epidural procedure trays, CVC/PICC kits & warming blankets",
      "ENT epistaxis nasal packs, external nasal splints & ear wicks",
    ],
    icon: "bed",
  },
  {
    id: "wound-lab-injectables",
    title: "Wound Care, Lab & Injectables",
    summary: "Advanced dressings, diagnostic blood-draw tools, and sterile syringes.",
    items: [
      "Advanced wound dressings (alginate, foam, silver, gauze & VAC therapy)",
      "Blood collection tubes, safety blood-draw sets & sterile specimen containers",
      "Safety hypodermic & oral/enteral syringes, needles & sterile irrigation trays",
    ],
    icon: "supplies",
  },
  {
    id: "patient-care-ppe-bedding",
    title: "Patient Care, PPE & Hospital Bedding",
    summary: "Protective apparel, bedside hygiene kits, feeding pumps, and ward linens.",
    items: [
      "Surgical & isolation gowns, sterile exam gloves, 3M respirators & medical masks",
      "Antiseptic skin prep swabs, oral care suction kits & enteral feeding pumps",
      "Hospital fitted/flat bedsheets, pillowcases, bed pads & anti-embolism stockings",
    ],
    icon: "bed",
  },
] as const;
