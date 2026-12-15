export interface NavItem {
  label: string;
  href: "/" | "/services" | "/equipment" | "/about" | "/reviews" | "/contact";
}

export const siteConfig = {
  brandName: "Bulah Diaspora Healthcare Services",
  legalName: "Bulah Diaspora Care Ltd.",
  parentCompany: "Bola Healthcare Services Inc.",
  shortName: "BDHS",
  tagline: "Caring beyond Borders",
  footerTagline: "Empathetic Care. Professional Support. Peace of Mind.",
  coverageNote: "Serving hospitals and homes across Nigeria",
  registrationNote:
    "CAC-registered in Nigeria • Affiliate of Bola Healthcare Services Inc. (Canada)",
  phoneDisplay: "0802 749 6415",
  phoneE164: "+2348027496415",
  whatsappNumber: "2348027496415",
  email:
    process.env.NEXT_PUBLIC_BDHS_EMAIL ||
    process.env.NEXT_PUBLIC_BDC_EMAIL ||
    "care@bulahdiasporahealth.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://bulahdiasporahealth.com",
  copyrightYear: 2026,
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Equipment", href: "/equipment" },
    { label: "About Us", href: "/about" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ] as readonly NavItem[],
} as const;
