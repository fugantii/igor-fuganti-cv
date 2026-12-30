import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteTitle =
  "Igor Fuganti — IT Voice Communications Engineer | Avaya & Contact Center";
const siteDescription =
  "German/EU Citizen relocating to Essen, NRW (Spring 2027). 23+ years of hands-on enterprise telephony & 24/7 Contact Center engineering: Avaya CM, SM, SMGR, AAEP, CMS, NICE Engage, Multi-Carrier SIP & E1, RHEL Linux, SQL Server.";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://igor-fuganti-cv.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Igor Fuganti",
    "IT Voice Communications Engineer",
    "Avaya Engineer",
    "Contact Center Engineer",
    "Avaya Communication Manager",
    "Avaya Session Manager",
    "NICE Engage",
    "SIP Trunking",
    "Essen NRW",
    "Germany IT Telephony",
    "Lebenslauf",
  ],
  authors: [{ name: "Igor Fuganti" }],
  creator: "Igor Fuganti",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "profile",
    firstName: "Igor",
    lastName: "Fuganti",
    title: siteTitle,
    description: siteDescription,
    siteName: "Igor Fuganti — Executive Profile & Lebenslauf",
    locale: "en_US",
    alternateLocale: ["de_DE"],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F8FAFC] text-[#1E293B] antialiased selection:bg-[#0F2A4A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
