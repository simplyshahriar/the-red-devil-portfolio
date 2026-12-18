"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "./lib/data";
import CertificationsGallery from "./components/CertificationsGallery";

const ICON_MAP = {
  shield: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  terminal: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5"/>
      <line x1="12" y1="19" x2="20" y2="19"/>
    </svg>
  ),
  microscope: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><polyline points="9 11 12 8 15 11"/>
      <line x1="12" y1="22" x2="12" y2="16"/>
    </svg>
  ),
  search: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  ),
  cogs: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  cpu: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>
      <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
      <line x1="1" y1="9" x2="4" y2="9"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/><line x1="20" y1="15" x2="23" y2="15"/>
    </svg>
  ),
};


function SectionHeader({ index, eyebrow, title, intro }: { index: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mb-14 sm:mb-20">
      <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em]">
        <span className="text-[var(--accent-primary)] font-bold">{index}</span>
        <span className="text-[var(--text-muted)]">{eyebrow}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-[var(--border-subtle)]" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="lg:col-span-7 font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.02] text-[var(--text-main)]">{title}</h2>
        {intro && <p className="lg:col-span-5 text-base leading-relaxed text-[var(--text-muted)] lg:pb-1">{intro}</p>}
      </div>
    </div>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "WordPress Security & Malware Removal",
    message: "",
    website: "", // Honeypot
  });
  const [status, setStatus] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `[${form.topic}] ${form.name}`,
          email: form.email,
          message: form.message,
          website: form.website,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus(data.message || "Unable to send message right now.");
        return;
      }

      setStatus(data.message || "Message sent successfully! I'll get back to you soon.");
      setForm({ name: "", email: "", topic: "WordPress Security & Malware Removal", message: "", website: "" });
    } catch {
      setStatus("Network error. Please email directly at hasnainshahriar2007@gmail.com.");
    } finally {
      setSubmitting(false);
    }
  };

  const expertiseAreas = [
    {
      icon: ICON_MAP.shield,
      title: "Web Application Security",
      description: "Systematic vulnerability assessment and penetration testing of modern web applications and APIs. Focus on OWASP Top 10, business logic flaws, and authorization bypasses.",
      details: ["OWASP Top 10", "API Security", "Auth/Session Testing", "Input Validation", "Client-Side Security"],
    },
    {
      icon: ICON_MAP.terminal,
      title: "Penetration Testing & VAPT",
      description: "Authorized, scope-bound penetration testing engagements following PTES and OSSTMM methodologies. Network, web, and application layer assessments with responsible disclosure.",
      details: ["External/Internal Pentest", "Vulnerability Assessment", "Red Team Exercises", "Privilege Escalation", "Post-Exploitation"],
    },
    {
      icon: ICON_MAP.microscope,
      title: "Cybersecurity Research",
      description: "Independent security research on emerging threats, zero-day analysis, and vulnerability discovery. Structured methodology with evidence preservation and coordinated disclosure.",
      details: ["Vulnerability Research", "Zero-Day Analysis", "Threat Intelligence", "Malware Analysis", "CVE Tracking"],
    },
    {
      icon: ICON_MAP.search,
      title: "Digital Forensics & IR",
      description: "Digital forensics investigation, incident response, and evidence preservation. Disk imaging, memory analysis, log correlation, and timeline reconstruction.",
      details: ["Disk Forensics", "Memory Analysis", "Log Analysis", "Timeline Reconstruction", "Evidence Preservation"],
    },
    {
      icon: ICON_MAP.cogs,
      title: "Reverse Engineering",
      description: "Static and dynamic analysis of binaries, firmware, and malware. Decompilation, debugging, and behavior analysis for threat understanding and defense.",
      details: ["Binary Analysis", "Malware RE", "Firmware Analysis", "Anti-Reversing", "Patch Diffing"],
    },
    {
      icon: ICON_MAP.cpu,
      title: "AI-Assisted Development",
      description: "Integrating LLMs and AI tooling into security workflows and development pipelines. Prompt engineering, agentic workflows, and automated analysis pipelines.",
      details: ["Prompt Engineering", "Agentic Workflows", "Security Automation", "Code Analysis", "Tool Integration"],
    },
  ];

  const skillCategories = [
    {
      title: "Offensive Security",
      color: "var(--accent-primary)",
      skills: [
        "Burp Suite Professional",
        "Nmap & Masscan",
        "Metasploit Framework",
        "SQLMap & Ghauri",
        "Custom Exploit Development",
        "Privilege Escalation",
        "Post-Exploitation",
        "Social Engineering Toolkit",
      ],
    },
    {
      title: "Forensics & Analysis",
      color: "var(--accent-secondary)",
      skills: [
        "Autopsy & FTK Imager",
        "Volatility Framework",
        "Wireshark & TShark",
        "YARA Rules",
        "Ghidra & IDA Pro",
        "x64dbg & WinDbg",
        "Cuckoo Sandbox",
        "Log Analysis (ELK/Splunk)",
      ],
    },
    {
      title: "Development & Scripting",
      color: "var(--text-muted)",
      skills: [
        "Python (Security Tooling)",
        "JavaScript / TypeScript",
        "React & Next.js",
        "Rust (Learning)",
        "Go (CLI Tools)",
        "Bash / PowerShell",
        "Electron (Desktop Apps)",
        "SQL & NoSQL",
      ],
    },
    {
      title: "Tools & Platforms",
      color: "var(--accent-secondary)",
      skills: [
        "Kali Linux / Parrot OS",
        "Docker & Kubernetes",
        "GitHub Actions / CI-CD",
        "Vercel & Cloudflare",
        "AWS / GCP Basics",
        "VS Code & Neovim",
        "Ollama (Local LLMs)",
        "PortSwigger Academy",
      ],
    },
  ];

  const journeyMilestones = [
    {
      year: "2024",
      title: "Foundation & First Projects",
      description: "Built Auris Electron music player and QR Attendance System. Established core development skills in Electron, React, and Node.js.",
    },
    {
      year: "2025",
      title: "Security Pivot & Research",
      description: "GoEdu Security Assessment — first authorized vulnerability research. Completed Claude 101 (Anthropic). Started JARVIS Hybrid AI & Shahriar AI projects.",
    },
    {
      year: "2026",
      title: "Specialization & Certifications",
      description: "Cisco Intro to Cybersecurity, Codered Cloud Computing & Dark Web courses. Deepened Web App Security, Pentesting, and OSINT focus areas.",
    },
    {
      year: "2026+",
      title: "Continuous Growth",
      description: "Active: JARVIS Hybrid AI, Shahriar AI. Ongoing: Web App Pentesting labs, Reverse Engineering practice, Digital Forensics certifications.",
    },
  ];

  const stats = [
    { value: "6", label: "Expertise Areas" },
    { value: "5+", label: "Real Projects" },
    { value: "7", label: "Certifications" },
    { value: "3", label: "Research Notes" },
  ];
  const tickerSkills = skillCategories.flatMap((c) => c.skills);
  const bentoSpans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"];
  const researchNotes = [
    { title: "Web Application Security Fundamentals", category: "WEB SECURITY", slug: "web-application-security", desc: "Core concepts, common risks (OWASP Top 10), testing methodology, and a structured learning path for web application penetration testing." },
    { title: "Reconnaissance & OSINT Fundamentals", category: "OSINT & RECON", slug: "osint-recon-fundamentals", desc: "Research methodology, source verification, passive information gathering, and responsible use of publicly available information for attack surface mapping." },
    { title: "Responsible Security Research Practices", category: "METHODOLOGY", slug: "responsible-security-research", desc: "Scope definition, authorization, evidence collection, clear reporting, and ethical boundaries for coordinated vulnerability disclosure." },
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] font-sans selection:bg-[var(--selection-bg)] selection:text-[var(--selection-text)]">

      {/* ================= HERO — editorial split ================= */}
      <section id="hero" className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-[var(--accent-primary)]/[0.07] blur-[160px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-6 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/[0.08] px-3.5 py-1.5 text-[var(--accent-primary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
              Available for authorized security work
            </span>
            <span className="hidden md:inline text-[var(--text-muted)]">Cybersecurity Researcher · Penetration Tester · Reverse Engineer</span>
          </div>

          <h1 className="mt-10 font-display font-bold tracking-tight leading-[0.95] text-[clamp(3rem,9vw,7.5rem)]">
            Hasnain<br />
            <span className="text-[var(--accent-primary)]">Shahriar</span>
            <span aria-hidden="true" className="text-[var(--text-subtle)]">.</span>
          </h1>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10 pb-16 sm:pb-20">
            <div className="lg:col-span-7 flex flex-col justify-between gap-10">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-medium leading-snug">
                  Penetration Tester · Web Application Security · Reverse Engineering
                </p>
                <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                  Cybersecurity Researcher · Digital Forensics · AI-Assisted Development
                </p>
                <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-muted)]">
                  I specialize in authorized web application penetration testing, vulnerability research, digital forensics, and reverse engineering. This portfolio documents my hands-on security assessments, lab research, verified credentials, and practical tooling — all conducted within ethical and legal boundaries.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <a href="#projects" className="rounded-full bg-[var(--accent-primary)] px-7 py-3.5 font-semibold text-[var(--accent-contrast)] transition-colors duration-200 hover:bg-[var(--accent-secondary)]">Explore My Work →</a>
                <a href="#certifications" className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-7 py-3.5 text-[var(--accent-primary)] transition-colors duration-200 hover:border-[var(--border-hover)]">View Certificates</a>
                <a href="https://github.com/simplyshahriar" target="_blank" rel="noopener noreferrer" className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-7 py-3.5 transition-colors duration-200 hover:border-[var(--border-hover)] hover:text-[var(--accent-primary)]">GitHub Profile ↗</a>
                <a href="#contact" className="px-2 py-3.5 text-[var(--text-muted)] underline-offset-4 transition-colors duration-200 hover:text-[var(--accent-primary)] hover:underline">Contact Me</a>
              </div>
            </div>

            <aside className="lg:col-span-5 lg:-mt-24">
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--card-shadow)] font-mono text-xs">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 text-[var(--text-muted)]">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-secondary)]/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-subtle)]/30" />
                  </span>
                  <span>security_operator.log</span>
                  <span className="text-[var(--accent-primary)] text-[10px] tracking-widest">VERIFIED</span>
                </div>
                <p className="mt-5 text-[var(--text-main)]"><span className="text-[var(--accent-primary)] font-bold">shahriar@sec-terminal:~$</span> status --full</p>
                <dl className="mt-4 divide-y divide-[var(--border-subtle)]">
                  {[
                    ["RESEARCHER", "Hasnain Shahriar"],
                    ["CORE PILLARS", "Web App Sec · Pentesting · RE · Forensics · AI"],
                    ["SPECIALIZATION", "VAPT · Vuln Research · Binary Analysis"],
                    ["FEATURED WORK", "GoEdu Security Assessment"],
                    ["LATEST CREDENTIAL", "Claude 101 (Anthropic)"],
                    ["ETHICAL POLICY", "100% Authorized & Responsible"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="shrink-0 text-[10px] tracking-widest text-[var(--text-subtle)]">{k}</dt>
                      <dd className="text-right font-medium text-[var(--text-main)]">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 rounded-xl bg-[var(--bg-secondary)] p-3.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                  [SAFE HARBOR] All activities adhere to ethical boundaries, non-destructive methodologies, and coordinated disclosure.
                </p>
              </div>
            </aside>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[var(--border-subtle)]">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`py-8 pr-6 ${i > 0 ? "lg:border-l lg:border-[var(--border-subtle)] lg:pl-8" : ""}`}>
                <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[var(--accent-primary)]">{stat.value}</div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools ticker */}
        <div className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-4 overflow-hidden" aria-label="Tools and technologies">
          <div className="ticker-track flex w-max items-center gap-8 pr-8 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            {[...tickerSkills, ...tickerSkills].map((skill, i) => (
              <span key={i} aria-hidden={i >= tickerSkills.length} className="flex items-center gap-8 whitespace-nowrap">
                {skill}
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--accent-primary)]" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 01 ABOUT ================= */}
      <section id="about" className="py-24 sm:py-32 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="01" eyebrow="Background & Ethical Foundation" title="About Me" />
          <div className="grid gap-12 lg:grid-cols-12">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="font-display text-2xl sm:text-[28px] font-medium leading-snug text-[var(--text-main)]">
                I am <span className="text-[var(--accent-primary)]">Hasnain Shahriar</span>, a cybersecurity researcher, penetration tester, and reverse engineer with a focus on web application security, digital forensics, and AI-assisted security workflows.
              </p>
              <p className="max-w-2xl text-base sm:text-[17px] leading-[1.8] text-[var(--text-muted)]">
                My hands-on journey encompasses practical web application security assessments, vulnerability research, binary analysis, malware investigation, and ethical system security testing inside controlled virtual lab environments.
              </p>
            </motion.div>
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 rounded-3xl border-l-2 border-[var(--accent-primary)] bg-[var(--bg-secondary)] p-7 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--accent-primary)]">Working principle</p>
                <p className="mt-4 text-base leading-[1.8] text-[var(--text-muted)]">
                  I prioritize transparency, continuous practical learning, and strict adherence to ethical standards. When performing vulnerability assessments — such as my security research on the GoEdu platform — I maintain rigorous documentation, preserve technical evidence, and practice responsible communication with relevant stakeholders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 02 EXPERTISE — bento ================= */}
      <section id="expertise" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="02" eyebrow="Core Competencies" title="Areas of Expertise" intro="Six focused domains built through hands-on labs, authorized assessments, and continuous research. Each area represents a verified skill set — no buzzwords, only demonstrated capabilities." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {expertiseAreas.map((area, i) => (
              <motion.article
                key={area.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.28, delay: reduceMotion ? 0 : (i % 3) * 0.06, ease: "easeOut" }}
                className={`group relative flex flex-col rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-8 shadow-[var(--card-shadow)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)] ${bentoSpans[i]}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] transition-colors duration-200 group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-contrast)]">{area.icon}</div>
                  <span className="font-display text-4xl font-bold text-[var(--text-subtle)]/25">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className={`mt-6 font-display font-bold text-[var(--text-main)] ${i % 3 === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{area.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">{area.description}</p>
                <div className="mt-6 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {area.details.map((detail) => (
                    <span key={detail} className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:text-[var(--accent-primary)]">{detail}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 03 TOOLS — grouped rows ================= */}
      <section id="tools" className="py-24 sm:py-32 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="03" eyebrow="Tooling & Technical Environment" title="Tech Stack & Tooling" intro="Tools, languages, and platforms I actively use for security assessments, forensic analysis, reverse engineering, and development. Categorized by function — no proficiency bars, only tools I actually use." />
          <div className="border-t border-[var(--border-subtle)]">
            {skillCategories.map((category, i) => (
              <div key={category.title} className="grid gap-5 border-b border-[var(--border-subtle)] py-8 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-3 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[var(--accent-primary)]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-xl font-bold">{category.title}</h3>
                  <span className="h-2 w-2 shrink-0 translate-y-[-2px] rounded-full" style={{ backgroundColor: category.color }} />
                </div>
                <ul className="lg:col-span-9 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--border-hover)] hover:text-[var(--text-main)]">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 04 PROJECTS — showcase rows ================= */}
      <section id="projects" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="04" eyebrow="Hands-on Engineering & Security Research" title="Featured Projects & Security Research" intro="Genuine security assessments, hands-on vulnerability laboratories, and practical toolkits. All projects link to public GitHub repositories." />
          <div className="mb-10 flex justify-end">
            <a href="https://github.com/simplyshahriar" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[var(--accent-primary)] hover:underline">View GitHub Profile ↗</a>
          </div>

          {projects.length > 0 && (
            <article className="group relative overflow-hidden rounded-[2rem] border border-[var(--accent-primary)]/40 bg-[var(--bg-card)] shadow-[var(--card-shadow)]">
              <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent-primary)]/[0.08] blur-[100px]" />
              <div className="relative grid lg:grid-cols-12">
                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start justify-between gap-4 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] p-7 sm:p-9">
                  <span className="font-display text-6xl sm:text-7xl font-bold leading-none text-[var(--accent-primary)]">{projects[0].number}</span>
                  <span className="rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-3 py-1 font-mono text-[11px] text-[var(--accent-primary)]">{projects[0].status}</span>
                </div>
                <div className="lg:col-span-10 p-7 sm:p-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--accent-secondary)]">Featured Research · {projects[0].category}</p>
                  <h3 className="mt-3 max-w-3xl font-display text-3xl sm:text-4xl font-bold leading-tight">{projects[0].title}</h3>
                  <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">{projects[0].description}</p>
                  <div className="mt-8 grid gap-8 lg:grid-cols-2">
                    <div>
                      <dl className="grid gap-3 sm:grid-cols-2 font-mono text-xs">
                        <div className="rounded-2xl bg-[var(--bg-secondary)] p-4">
                          <dt className="text-[10px] uppercase tracking-widest text-[var(--accent-primary)]">Target</dt>
                          <dd className="mt-1.5 text-[var(--text-main)]">{projects[0].target}</dd>
                        </div>
                        <div className="rounded-2xl bg-[var(--bg-secondary)] p-4">
                          <dt className="text-[10px] uppercase tracking-widest text-[var(--accent-secondary)]">Activity</dt>
                          <dd className="mt-1.5 text-[var(--text-main)]">{projects[0].activity}</dd>
                        </div>
                      </dl>
                      <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                        {projects[0].tags.map((t) => (
                          <span key={t} className="rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-3 py-1 text-[var(--accent-primary)]">#{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 font-mono text-xs">
                      <p className="border-b border-[var(--border-subtle)] pb-3 font-bold uppercase tracking-wider text-[var(--accent-primary)]">Methodology &amp; Responsible Disclosure</p>
                      <p className="mt-4 text-[11px] leading-relaxed text-[var(--text-muted)]">Conducted structured security scanning followed by manual analysis to investigate web application posture. Observations and supporting evidence were preserved in structured reports.</p>
                      <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4 text-[11px] text-[var(--text-muted)]">
                        <li>✓ Potential security issues identified</li>
                        <li>✓ Security report PDF &amp; scanning archive prepared</li>
                        <li>✓ Responsible communication with platform stakeholders</li>
                      </ul>
                    </div>
                  </div>
                  <Link href={`/projects/${projects[0].slug}`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 font-mono text-xs font-semibold text-[var(--accent-contrast)] transition-colors duration-200 hover:bg-[var(--accent-secondary)]">
                    Read Full Case Study <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </div>
            </article>
          )}

          {projects.slice(1).length > 0 && (
            <div className="mt-6 border-t border-[var(--border-subtle)]">
              {projects.slice(1).map((p) => (
                <article key={p.number} className="group grid gap-4 border-b border-[var(--border-subtle)] py-8 transition-colors duration-200 hover:bg-[var(--bg-card)] sm:px-4 lg:grid-cols-12 lg:items-center">
                  <span className="lg:col-span-2 font-display text-5xl font-bold text-[var(--text-subtle)]/40 transition-colors duration-200 group-hover:text-[var(--accent-primary)]">{p.number}</span>
                  <div className="lg:col-span-7">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">{p.category} · {p.status}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold">{p.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">{p.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {p.tags.map((t) => <span key={t} className="rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[var(--text-muted)]">#{t}</span>)}
                    </div>
                  </div>
                  <div className="lg:col-span-3 flex lg:justify-end gap-5 font-mono text-xs">
                    <Link href={`/projects/${p.slug}`} className="text-[var(--accent-primary)] hover:underline">Read Details →</Link>
                    {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--accent-secondary)]">Code ↗</a>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= 05 CERTIFICATIONS ================= */}
      <CertificationsGallery />

      {/* ================= 06 RESEARCH — list rows ================= */}
      <section id="research" className="py-24 sm:py-32 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="06" eyebrow="Technical Documentation & Learning" title="Research Notes & Knowledge Base" intro="Structured documentation of security research methodology, testing checklists, and vulnerability classification principles gathered through authorized labs and independent study." />
          <div className="border-t border-[var(--border-subtle)]">
            {researchNotes.map((r, i) => (
              <Link key={r.slug} href={`/research/${r.slug}`} className="group grid gap-3 border-b border-[var(--border-subtle)] py-8 transition-colors duration-200 hover:bg-[var(--bg-secondary)] sm:px-4 lg:grid-cols-12 lg:items-center">
                <span className="lg:col-span-1 font-mono text-sm text-[var(--accent-primary)]">{String(i + 1).padStart(2, "0")}</span>
                <div className="lg:col-span-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--accent-secondary)]">{r.category}</p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold transition-colors duration-200 group-hover:text-[var(--accent-primary)]">{r.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">{r.desc}</p>
                </div>
                <span className="lg:col-span-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] lg:justify-end">
                  Read Note
                  <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-base transition-all duration-200 group-hover:border-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-contrast)]">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 07 JOURNEY — timeline ================= */}
      <section id="journey" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="07" eyebrow="Continuous Technical Learning" title="Learning Journey & Milestones" intro="A public record of project milestones, skill acquisition, and research progression from 2024 to present." />
          <div className="relative ml-2 sm:ml-0">
            <div aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--border-subtle)] lg:left-1/2" />
            <div className="space-y-12 lg:space-y-0">
              {journeyMilestones.map((milestone, i) => {
                const isCurrent = milestone.year === "2026+";
                const left = i % 2 === 0;
                return (
                  <motion.div
                    key={milestone.year}
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className={`group relative pl-10 lg:w-1/2 lg:pl-0 lg:pb-16 ${left ? "lg:pr-16 lg:text-right" : "lg:ml-auto lg:pl-16"}`}
                  >
                    <span aria-hidden="true" className={`absolute top-2 h-[15px] w-[15px] rounded-full border-2 border-[var(--bg-secondary)] ${isCurrent ? "bg-[var(--accent-primary)]" : "bg-[var(--text-subtle)]"} left-0 ${left ? "lg:left-auto lg:-right-[8px]" : "lg:-left-[7px]"}`} />
                    <p className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[var(--accent-primary)]">{milestone.year}</p>
                    <div className={`mt-3 flex flex-wrap items-center gap-3 ${left ? "lg:justify-end" : ""}`}>
                      <h3 className="font-display text-xl sm:text-2xl font-bold">{milestone.title}</h3>
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{isCurrent ? "Active" : `Phase 0${i + 1}`}</span>
                    </div>
                    <p className={`mt-3 max-w-md text-sm leading-relaxed text-[var(--text-muted)] ${left ? "lg:ml-auto" : ""}`}>{milestone.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 08 CONTACT — split ================= */}
      <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-[450px] w-[500px] rounded-full bg-[var(--accent-primary)]/[0.05] blur-[150px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader index="08" eyebrow="Direct Channels & Communications" title="Contact Me" intro="Have a security project, collaboration idea, or professional inquiry? Let's connect. Open for web application penetration testing, vulnerability research, reverse engineering, digital forensics, and authorized security assessments." />
          <div className="grid gap-8 lg:grid-cols-12 items-start">

            {/* Direct Connect & Info Cards (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 backdrop-blur-md p-6 sm:p-7 shadow-[var(--card-shadow)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                  <span className="font-mono text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                    Verified Contact Channels
                  </span>
                  <span className="font-mono text-[11px] text-[var(--accent-primary)] flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                    ACTIVE
                  </span>
                </div>

                <div className="mt-5 space-y-3 font-mono text-xs">
                  {/* Email */}
                  <a
                    href="mailto:hasnainshahriar2007@gmail.com"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 transition-all hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-elevated)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-contrast)] transition-colors">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <span className="text-[10px] text-[var(--text-subtle)] uppercase tracking-wider block">Email</span>
                        <span className="text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors font-sans text-xs">hasnainshahriar2007@gmail.com</span>
                      </div>
                    </div>
                    <span className="text-[var(--text-subtle)] group-hover:text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5">→</span>
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/simplyshahriar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 transition-all hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-elevated)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-contrast)] transition-colors">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      </div>
                      <div>
                        <span className="text-[10px] text-[var(--text-subtle)] uppercase tracking-wider block">GitHub</span>
                        <span className="text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors font-sans text-xs">github.com/simplyshahriar ↗</span>
                      </div>
                    </div>
                    <span className="text-[var(--text-subtle)] group-hover:text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5">→</span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/hasnainshahriar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 transition-all hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-elevated)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-contrast)] transition-colors">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                      </div>
                      <div>
                        <span className="text-[10px] text-[var(--text-subtle)] uppercase tracking-wider block">LinkedIn</span>
                        <span className="text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors font-sans text-xs">linkedin.com/in/hasnainshahriar ↗</span>
                      </div>
                    </div>
                    <span className="text-[var(--text-subtle)] group-hover:text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5">→</span>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/simplyshahriar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 transition-all hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-elevated)]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-contrast)] transition-colors">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.162c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                      </div>
                      <div>
                        <span className="text-[10px] text-[var(--text-subtle)] uppercase tracking-wider block">Instagram</span>
                        <span className="text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors font-sans text-xs">@simplyshahriar ↗</span>
                      </div>
                    </div>
                    <span className="text-[var(--text-subtle)] group-hover:text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5">→</span>
                  </a>
                </div>
              </div>

              {/* Ethical Testing Pledge */}
              <div className="rounded-2xl border border-[var(--accent-primary)]/20 bg-[var(--bg-card)]/90 backdrop-blur-md p-6 font-mono text-xs text-[var(--text-muted)] space-y-2.5 shadow-[var(--card-shadow)]">
                <div className="flex items-center gap-2 text-[var(--accent-primary)] font-bold">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                  <span>ETHICAL TESTING &amp; SAFE HARBOR PLEDGE</span>
                </div>
                <p className="leading-relaxed text-[11px]">
                  All testing conducted during my learning and research is strictly authorized, bounded by platform terms or isolated virtual environments. I adhere strictly to responsible disclosure principles and never perform uncoordinated intrusive testing.
                </p>
              </div>
            </div>

            {/* Functional Contact Form Card (7 Cols) */}
            <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 backdrop-blur-md p-6 sm:p-9 shadow-[var(--card-shadow)]">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-main)]">
                    Send a Secure Message
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--text-muted)] mt-0.5">
                    End-to-end encrypted dispatch with rate limiting
                  </p>
                </div>
                <span className="hidden sm:inline-block rounded border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-2.5 py-1 font-mono text-[10px] text-[var(--accent-primary)]">
                  HTTP POST /api/contact
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 font-mono text-xs">
                {/* Honeypot */}
                <div className="hidden">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    autoComplete="off"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[var(--text-muted)] uppercase mb-1.5 font-semibold text-[10px] tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-[var(--text-main)] outline-none placeholder:text-[var(--text-subtle)]/40 focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[var(--text-muted)] uppercase mb-1.5 font-semibold text-[10px] tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-[var(--text-main)] outline-none placeholder:text-[var(--text-subtle)]/40 focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[var(--text-muted)] uppercase mb-1.5 font-semibold text-[10px] tracking-wider">
                    Topic / Subject
                  </label>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-[var(--text-main)] outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                  >
                    <option value="WordPress Security & Malware Removal">WordPress Malware Removal &amp; Hardening</option>
                    <option value="Penetration Testing Inquiry">Web Application Penetration Testing</option>
                    <option value="System Security Assessment">System Security &amp; Linux/Windows Labs</option>
                    <option value="OSINT & Reconnaissance">OSINT &amp; Reconnaissance Analysis</option>
                    <option value="Security Research & Collaboration">Security Research &amp; Responsible Disclosure</option>
                    <option value="General Conversation">General Conversation / Networking</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[var(--text-muted)] uppercase mb-1.5 font-semibold text-[10px] tracking-wider">
                    Message
                  </label>
                  <textarea
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe your project, security inquiry, or request in detail..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-[var(--text-main)] outline-none placeholder:text-[var(--text-subtle)]/40 focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl border border-[var(--accent-primary)] bg-[var(--accent-primary)] py-3.5 text-xs font-semibold text-[var(--accent-contrast)] transition-all hover:bg-[var(--accent-secondary)] hover:border-[var(--accent-secondary)] hover:shadow-[var(--card-shadow-hover)] disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? "Transmitting Message..." : "Send Message →"}
                </button>

                {status && (
                  <div
                    role="status"
                    className="rounded-lg border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 p-3.5 text-xs text-[var(--accent-primary)]"
                  >
                    {status}
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
