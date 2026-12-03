Product Requirements Document (PRD)
Project: Bulah Diaspora Healthcare Services (BDC) Web Platform

Client Brand: Bulah Diaspora Healthcare Services ("Caring beyond Borders")

Document Version: 1.1 (Complete Scope)

Tech Stack: Next.js (App Router), TypeScript, Tailwind CSS, Vercel (Stateless — No Prisma/DB)

1. Architectural Verdict: Stateless Architecture (No Prisma)
Do not use Prisma or a database for v1.

Because every user action—whether a family booking care or an aspiring caregiver applying for training—terminates directly in a conversation via WhatsApp, Phone Call, or Email, a database adds unnecessary operational overhead without delivering business value.

Content Management: Store all service descriptions, training modules, value propositions, and customer reviews as strictly typed TypeScript objects (src/data/*.ts). This delivers instant static page loads, zero hosting/database costs, and compile-time type safety.

Lead & Application Routing: Use client-side URI encoding ([https://wa.me/2348027496415?text=](https://wa.me/2348027496415?text=)...) and mailto: links to turn form inputs into structured, pre-filled messages sent straight to BDC's WhatsApp or Email.

Phase 2 Trigger: Introduce Prisma + PostgreSQL only if BDC later asks for an authenticated family portal (for live daily care logs) or a student portal (for digital training materials and certificates).

2. Brand Identity & Design System
Derived directly from BDC's official flyers:

Primary Brand Color: Deep Navy Blue (#0F294A / #13315C) — clinical trust, authority, and professionalism.

Secondary Accent Color: Warm Gold / Ochre (#C59B27 / #D4AF37) — warmth, dignity, and premium care.

Neutral Surfaces: Pure White (#FFFFFF) and Soft Warm Cream (#FDFBF7 / #F8F9FA) for clean section separation.

Conversion Accent: WhatsApp Emerald (#25D366) reserved strictly for WhatsApp action buttons.

Typography: Clean geometric sans-serif (Plus Jakarta Sans or Inter) for UI and body text, paired with an authoritative serif (Lora or Merriweather) for hero headlines and taglines ("Caring beyond Borders", "Empathetic Care. Professional Support. Peace of Mind.").

3. Target Audience & User Personas
The Diaspora Sponsor (Care Buyer): Lives abroad (UK, US, Canada, Europe) and needs vetted, professionally trained caregivers for hospitalized or aging relatives in Nigeria, backed by reliable daily updates.

The Local Family Coordinator (Care Buyer): Resides in Nigeria and needs immediate 24/7 hospital bedside relief or post-discharge home care.

The Aspiring Caregiver / Trainee (Training Applicant): Individual in Nigeria seeking hands-on, professional healthcare training from BDC—both to work with BDC locally and to acquire internationally relevant caregiving skills they can use when traveling or relocating abroad.

4. Information Architecture & Page Specifications
4.1 Home Page (/)
Built to serve both families seeking care and individuals seeking professional caregiver training, while keeping the layout clean and uncluttered:

Sticky Navigation Bar: BDC Logo, navigation links (Home, Services, About Us, Reviews, Contact), and a primary "Contact on WhatsApp" CTA button.

Hero Section:

Headline: "Reliable Professional Care for Your Loved Ones in Nigeria — When You Cannot Be There Yourself."

Subheadline: "Empathetic, 24/7 hospital bedside, home, and elder care across Nigeria—delivered by caregivers professionally trained to global standards."

Primary CTA: Book Care on WhatsApp ([https://wa.me/2348027496415](https://wa.me/2348027496415))

Secondary CTA: Call 24/7 Line (0802 749 6415)

Core Offerings Overview (4-Card Grid):

Hospital Bedside Care

Home Care Services

Elder Care Services

Caregiver Training & Global Readiness

"Why Choose BDC" Trust Grid: Highlights Professionally Trained Caregivers, 24/7 Dedicated Support, Respect & Dignity, Accurate Family Reporting, and Nationwide Coverage Across Nigeria.

Dual-Path Callout Banners:

For Diaspora Families ("Book Care from Abroad"): Explains how relatives overseas can arrange and monitor care remotely with peace of mind.

For Aspiring Caregivers ("Train & Grow With BDC"): Highlights BDC's professional caregiver training program—equipping trainees to work with BDC in Nigeria and build portable healthcare skills for international opportunities abroad.

Featured Customer Reviews: 3 verified testimonials highlighting peace of mind, caregiver professionalism, and timely reporting.

Footer: Direct Phone (0802 749 6415), WhatsApp link, Official Email, coverage note ("Serving hospitals and homes across Nigeria"), and tagline ("Empathetic Care. Professional Support. Peace of Mind.").

4.2 Services Page (/services)
Comprehensive breakdown of all four BDC pillars, each equipped with a direct action button that pre-fills a WhatsApp or Email inquiry for that specific service:

Hospital Admission Bedside Care

Continuous Patient Monitoring

Feeding Assistance & Meal Support

Toileting & Personal Hygiene Care

Mobility Assistance & Bed Repositioning

Emotional Support & Companionship

Active Liaison with Attending Nurses & Doctors

Accurate & Timely Shift Reports for the Family

CTA: Request Hospital Bedside Care

Home Care Services

Daily Living Support (ADLs)

Personal Hygiene & Grooming Care

Post-Hospitalization Recovery Support

Timely Medication Reminders

CTA: Request Home Care

Elder Care Services

Specialized Dementia & Memory Support

Safe Mobility & Fall-Prevention Support

Daily Companionship & Engagement

Family Respite Care

CTA: Request Elder Care

Professional Caregiver Training & Global Pathways

Practical Clinical & Bedside Training: Hands-on instruction in patient monitoring, hygiene care, safe mobility/repositioning, feeding support, dementia care, and family reporting.

Work With BDC: Opportunities for trained caregivers to join BDC's active care team serving hospitals and homes across Nigeria.

Internationally Portable Healthcare Skills: Training structured to equip participants with practical competencies they can leverage when traveling or pursuing caregiving opportunities abroad.

CTA: Inquire About Caregiver Training

4.3 About Us Page (/about)
Our Story & Mission ("Caring beyond Borders"): Why BDC exists—bridging distance for families abroad while raising the standard of bedside and home care across Nigeria.

How We Train & Work With Our Caregivers: Explains BDC's dual commitment—sharing professional healthcare knowledge by training caregivers, working alongside them to deliver high-trust care locally, and empowering them with skills recognized beyond borders.

How It Works (3-Step Process):

Reach Out (WhatsApp, Phone, or Email)

Needs Assessment (Care Plan or Training Enrollment)

Care Deployment or Training Onboarding

4.4 Customer Reviews Page (/reviews)
Curated testimonials organized by Diaspora Families, Hospital & Home Care, and Caregiver Trainees.

"Share Your Review" CTA: Opens a pre-filled WhatsApp or Email message so clients or trainees can submit feedback directly to BDC for verification and publication.

4.5 Contact & Smart Inquiry Page (/contact)
Direct Instant Contact Cards:

WhatsApp (24/7 Fast Response): 0802 749 6415 ([https://wa.me/2348027496415](https://wa.me/2348027496415))

Phone Call (24/7 Dispatch): 0802 749 6415 (tel:+2348027496415)

Email: Click-to-copy & mailto: link (to be populated with client's official email)

Interactive Smart Inquiry Builder (Dual-Mode Redirect Form):

Tab 1 — Book Care for a Loved One: Collects Your Name, Your Location (Country/City), Service Needed (Hospital Bedside / Home Care / Elder Care), and Patient City/Hospital in Nigeria.

Tab 2 — Apply for Caregiver Training: Collects Full Name, City/State in Nigeria, Prior Healthcare Experience (Yes/No), and Primary Goal (Work with BDC / International Skill Readiness / Both).

Action Buttons: "Send via WhatsApp" (opens wa.me with formatted message) or "Send via Email" (opens mailto: with formatted subject and body).

5. Technical Directory Structure
Plaintext
src/
├── app/
│   ├── layout.tsx          # Global layout, metadata, Navbar, Footer, Floating WhatsApp button
│   ├── page.tsx            # Home Page
│   ├── services/
│   │   └── page.tsx        # 4 Service Pillars (3 Patient Care + 1 Caregiver Training)
│   ├── about/
│   │   └── page.tsx        # Story, Training & Workforce Model, How It Works
│   ├── reviews/
│   │   └── page.tsx        # Testimonials & Review Submission CTA
│   └── contact/
│       └── page.tsx        # Direct Contacts + Dual-Mode Smart Inquiry Builder
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── FloatingWhatsApp.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── ServicePillars.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── DiasporaAndTrainingBanner.tsx
│   │   └── TestimonialGrid.tsx
│   └── forms/
│       └── SmartInquiryForm.tsx    # Dual-mode (Care vs. Training) -> WhatsApp / Email router
├── data/
│   ├── siteConfig.ts       # Phone (+2348027496415), WhatsApp URL, Email, Coverage
│   ├── services.ts         # Typed array of all 4 pillars & bullet items
│   └── reviews.ts          # Typed array of customer & trainee testimonials
└── lib/
    └── contactLinks.ts     # URI encoder helpers for WhatsApp and mailto links
6. Non-Functional Requirements
International Dialing Compatibility: Display 0802 749 6415 on screen for local clarity, while binding all tel: and wa.me links to +2348027496415 so diaspora visitors abroad connect seamlessly.

Performance & SEO: Static Site Generation (SSG) with Next.js App Router, optimized images (next/image), and semantic metadata targeting "hospital bedside care Nigeria", "diaspora healthcare Nigeria", and "caregiver training Nigeria".

Mobile-First Ergonomics: Responsive across 360px+ viewports with a persistent floating WhatsApp button in the bottom-right corner.

7. Open Items to Confirm With the Client
Official Email Address for mailto: links and footer display.

Training Program Specifics (e.g., cohort duration, physical vs. hybrid format, or certification name if they want it displayed).

3–5 Real Reviews (from diaspora families, local patients, or past caregiver trainees).

Would you like me to build out the Next.js + TypeScript + Tailwind code files (siteConfig.ts, services.ts, contactLinks.ts, and SmartInquiryForm.tsx) next?