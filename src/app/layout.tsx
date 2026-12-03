import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { display, sans, mono } from "./fonts";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hasnainshahriar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hasnain Shahriar — Cybersecurity Researcher | Penetration Tester | WordPress Security",
    template: "%s — Hasnain Shahriar",
  },
  description:
    "Personal Cybersecurity Portfolio of Hasnain Shahriar. Cybersecurity Researcher & Penetration Tester focusing on WordPress Malware Removal, Web App Pentesting, System Security, and OSINT.",
  keywords: [
    "Hasnain Shahriar",
    "Cybersecurity Researcher",
    "Penetration Tester",
    "WordPress Security",
    "WordPress Malware Removal",
    "Web Application Penetration Testing",
    "System Hacking",
    "Linux Security",
    "OSINT",
    "Reconnaissance",
    "OWASP Top 10",
    "Burp Suite",
    "GoEdu Vulnerability Discovery",
  ],
  authors: [{ name: "Hasnain Shahriar", url: "https://github.com/simplyshahriar" }],
  creator: "Hasnain Shahriar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Hasnain Shahriar — Cybersecurity Portfolio",
    title: "Hasnain Shahriar — Cybersecurity Researcher | Penetration Tester",
    description:
      "Cybersecurity Researcher & Penetration Tester focusing on WordPress Malware Removal, Web Application Security, System Hacking, and OSINT.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasnain Shahriar — Cybersecurity Researcher | Penetration Tester",
    description:
      "WordPress Security | Web Application Penetration Testing | System Hacking | OSINT",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon", apple: "/apple-icon" },
  other: { 'theme-color': '#0B1112' },
};

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hasnain Shahriar",
  url: SITE_URL,
  jobTitle: "Cybersecurity Researcher & Penetration Tester",
  description:
    "Cybersecurity Researcher & Penetration Tester focusing on WordPress Malware Removal, Web App Pentesting, System Security, and OSINT.",
  sameAs: [
    "https://github.com/simplyshahriar",
    "https://www.linkedin.com/in/hasnainshahriar/",
    "https://www.facebook.com/simplyshahriar",
    "https://www.instagram.com/simplyshahriar/",
  ],
  knowsAbout: [
    "Web Application Security",
    "Penetration Testing",
    "WordPress Security",
    "OSINT",
    "Network Security",
    "Malware Analysis",
  ],
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON_LD }}
        />
      </head>
      <body className="bg-[#0B1112] text-[#E8F1EF] font-sans selection:bg-[#FF5C00]/20 selection:text-[#FF5C00]" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#FF5C00] focus:text-[#0B1112] focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-bold"
        >
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
