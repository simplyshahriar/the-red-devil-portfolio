import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { display, sans, mono } from "./fonts";
import { ThemeProvider } from "./components/ThemeProvider";
import SecOpsHeader from "./components/SecOpsHeader";
import SecOpsFooter from "./components/SecOpsFooter";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hasnainshahriar.vercel.app";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#101827" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hasnain Shahriar | Cybersecurity Portfolio",
    template: "%s | Hasnain Shahriar",
  },
  description:
    "Official portfolio of Hasnain Shahriar — focused on penetration testing, web application security, vulnerability research, and reverse engineering.",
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
    siteName: "Hasnain Shahriar | Cybersecurity Portfolio",
    title: "Hasnain Shahriar | Cybersecurity Portfolio",
    description:
      "Official portfolio of Hasnain Shahriar — focused on penetration testing, web application security, vulnerability research, and reverse engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasnain Shahriar | Cybersecurity Portfolio",
    description:
      "Official portfolio of Hasnain Shahriar — focused on penetration testing, web application security, vulnerability research, and reverse engineering.",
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
