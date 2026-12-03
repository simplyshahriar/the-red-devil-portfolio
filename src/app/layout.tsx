import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { display, sans, mono } from "./fonts";
import { ThemeProvider } from "./components/ThemeProvider";
import SecOpsHeader from "./components/SecOpsHeader";
import SecOpsFooter from "./components/SecOpsFooter";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hasnainshahriar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Hasnain Shahriar — Penetration Tester | Web Application Security | Reverse Engineering",
    template: "%s — Hasnain Shahriar",
  },
  description:
    "Portfolio of Hasnain Shahriar — Cybersecurity Researcher & Penetration Tester specializing in Web Application Security, Digital Forensics, Reverse Engineering, and AI-Assisted Development.",
  keywords: [
    "Hasnain Shahriar",
    "Penetration Tester",
    "Web Application Security",
    "Reverse Engineering",
    "Digital Forensics",
    "Cybersecurity Researcher",
    "AI-Assisted Development",
    "VAPT",
    "OWASP Top 10",
    "Burp Suite",
    "JARVIS Hybrid AI",
    "Shahriar AI",
  ],
  authors: [{ name: "Hasnain Shahriar", url: "https://github.com/simplyshahriar" }],
  creator: "Hasnain Shahriar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Hasnain Shahriar — Security Portfolio",
    title:
      "Hasnain Shahriar — Penetration Tester | Web Application Security | Reverse Engineering",
    description:
      "Cybersecurity Researcher & Penetration Tester focusing on Web App Security, Digital Forensics, Reverse Engineering, and AI-Assisted Development.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Hasnain Shahriar — Penetration Tester | Web Application Security | Reverse Engineering",
    description:
      "Cybersecurity Researcher · VAPT · Digital Forensics · Reverse Engineering · AI-Assisted Dev",
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-[var(--bg-main)] text-[var(--text-main)] font-sans selection:bg-[var(--selection-bg)] selection:text-[var(--selection-text)]"
        suppressHydrationWarning
      >
        <ThemeProvider>
          <SecOpsHeader />
          {children}
          <SecOpsFooter />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
