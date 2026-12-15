import type { Metadata } from "next";
import { Suspense } from "react";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.shortName} Healthcare`,
  },
  description:
    "CAC-registered in Nigeria alongside Canadian parent company Bola Healthcare Services Inc.: 24/7 hospital bedside, home, and elder care, Canadian-standard caregiver training, and medical equipment sales and community donations.",
  keywords: [
    "hospital bedside care Nigeria",
    "diaspora healthcare Nigeria",
    "caregiver training Nigeria",
    "home care Nigeria",
    "elder care Nigeria",
    "Bulah Diaspora Healthcare Services",
  ],
  openGraph: {
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description:
      "24/7 hospital bedside, home, and elder care across Nigeria, Canadian-standard caregiver training, and medical equipment sales and donations.",
    type: "website",
    locale: "en_NG",
    siteName: siteConfig.brandName,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface-white text-navy-900">
        <Suspense
          fallback={
            <div className="h-[72px] border-b border-navy-900/10 bg-surface-white" />
          }
        >
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
