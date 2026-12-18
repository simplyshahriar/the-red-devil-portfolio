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

  return (
    <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] font-sans selection:bg-[var(--selection-bg)] selection:text-[var(--selection-text)]">

      {/* ================= 1. HERO ================= */}
      <section
        id="hero"
        className="relative pt-36 pb-24 sm:pt-48 sm:pb-36 border-b border-[var(--border-subtle)] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[550px] rounded-full bg-[var(--accent-primary)]/[0.06] blur-[150px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-center">

            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/[0.08] px-3.5 py-1 font-mono text-xs text-[var(--accent-primary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
                <span>CYBERSECURITY RESEARCHER · PENETRATION TESTER · REVERSE ENGINEER</span>
              </div>

              <div>
                <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight leading-[1.05] text-[var(--text-main)]">
                  Hasnain Shahriar
                </h1>
                <p className="mt-5 font-display text-xl sm:text-2xl font-medium text-[var(--accent-secondary)]">
                  Penetration Tester · Web Application Security · Reverse Engineering
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  Cybersecurity Researcher · Digital Forensics · AI-Assisted Development
                </p>
              </div>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-muted)]">
                I specialize in authorized web application penetration testing, vulnerability research, digital forensics, and reverse engineering. This portfolio documents my hands-on security assessments, lab research, verified credentials, and practical tooling — all conducted within ethical and legal boundaries.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2 font-mono text-xs">
                <a
                  href="#projects"
                  className="rounded-full border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-6 py-3.5 font-semibold text-[var(--accent-contrast)] transition-all hover:bg-[var(--accent-secondary)] hover:border-[var(--accent-secondary)]"
                >
                  Explore My Work →
                </a>

                <a
                  href="#certifications"
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3.5 text-[var(--accent-primary)] transition-all hover:border-[var(--accent-primary)] hover:bg-[var(--bg-elevated)]"
                >
                  View Certificates
                </a>

                <a
                  href="https://github.com/simplyshahriar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3.5 text-[var(--text-main)] transition-all hover:border-[var(--accent-primary)]/40 hover:text-[var(--accent-primary)]"
                >
                  GitHub Profile ↗
                </a>

                <a
                  href="#contact"
                  className="rounded border border-transparent px-3 py-3 text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* Right: Technical Summary Card */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--card-shadow)] p-5 sm:p-6 shadow-[var(--card-shadow)] font-mono text-xs">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 text-[var(--text-muted)]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-secondary)]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-subtle)]/20" />
                </div>
                <span>security_operator.log</span>
                <span className="text-[var(--accent-primary)] text-[10px]">VERIFIED</span>
              </div>

              <div className="mt-4 space-y-3 leading-relaxed text-[var(--text-muted)]">
                <div className="text-[var(--text-main)]">
                  <span className="text-[var(--accent-primary)] font-bold">shahriar@sec-terminal:~$</span> status --full
                </div>

                <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-[11px] space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">RESEARCHER:</span>
                    <span className="text-[var(--text-main)] font-semibold">Hasnain Shahriar</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">CORE PILLARS:</span>
                    <span className="text-[var(--accent-primary)]">Web App Sec · Pentesting · RE · Forensics · AI</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">SPECIALIZATION:</span>
                    <span className="text-[var(--accent-secondary)]">VAPT · Vuln Research · Binary Analysis</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">FEATURED WORK:</span>
                    <span className="text-[var(--accent-primary)]">GoEdu Security Assessment</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">LATEST CREDENTIAL:</span>
                    <span className="text-[var(--accent-secondary)]">Claude 101 (Anthropic)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">ETHICAL POLICY:</span>
                    <span className="text-[var(--text-main)]">100% Authorized & Responsible</span>
                  </div>
                </div>

                <p className="text-[11px] text-[var(--text-subtle)]">
                  [SAFE HARBOR] All activities adhere to ethical boundaries, non-destructive methodologies, and coordinated disclosure.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= 2. ABOUT ================= */}
      <section id="about" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Editorial Bio */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="lg:col-span-7 max-w-2xl"
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-primary)]">
                {"Background & Ethical Foundation"}
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
                About Me
              </h2>

              <div className="mt-6 space-y-5 text-base sm:text-[17px] leading-[1.75] text-[var(--text-muted)]">
                <p>
                  I am <span className="text-[var(--text-main)] font-medium">Hasnain Shahriar</span>, a cybersecurity researcher, penetration tester, and reverse engineer with a focus on web application security, digital forensics, and AI-assisted security workflows.
                </p>
                <p>
                  My hands-on journey encompasses practical web application security assessments, vulnerability research, binary analysis, malware investigation, and ethical system security testing inside controlled virtual lab environments.
                </p>
                <p>
                  I prioritize transparency, continuous practical learning, and strict adherence to ethical standards. When performing vulnerability assessments — such as my security research on the GoEdu platform — I maintain rigorous documentation, preserve technical evidence, and practice responsible communication with relevant stakeholders.
                </p>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="lg:col-span-5 lg:pt-8 grid grid-cols-2 gap-4 sm:gap-5">
              {[
                { value: "6", label: "Expertise Areas", index: "01" },
                { value: "5+", label: "Real Projects", index: "02" },
                { value: "7", label: "Certifications", index: "03" },
                { value: "3", label: "Research Notes", index: "04" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.28, delay: reduceMotion ? 0 : i * 0.05, ease: "easeOut" }}
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--card-shadow)] p-5 sm:p-6 shadow-[var(--card-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-widest text-[var(--text-subtle)]">
                      {stat.index}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]/40 transition-colors duration-200 group-hover:bg-[var(--accent-primary)]" />
                  </div>
                  <div className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--accent-primary)]">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. EXPERTISE (6 CARDS) ================= */}
      <section id="expertise" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-main)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          <div className="mb-16 text-center max-w-3xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-primary)]">
              {"Core Competencies"}
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
              Areas of Expertise
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] max-w-2xl mx-auto">
              Six focused domains built through hands-on labs, authorized assessments, and continuous research. Each area represents a verified skill set — no buzzwords, only demonstrated capabilities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {expertiseAreas.map((area, i) => (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.28, delay: reduceMotion ? 0 : (i % 3) * 0.06, ease: "easeOut" }}
                key={area.title}
                className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--card-shadow)] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] mb-4">
                  {area.icon}
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--text-main)]">
                  {area.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {area.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {area.details.map((detail) => (
                    <span
                      key={detail}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[var(--text-muted)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)]/40 transition-colors"
                    >
                      {detail}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. TECH STACK (4 CATEGORIES) ================= */}
      <section id="tools" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          <div className="mb-16 text-center max-w-3xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-primary)]">
              {"Tooling & Technical Environment"}
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
              Tech Stack & Tooling
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] max-w-2xl mx-auto">
              Tools, languages, and platforms I actively use for security assessments, forensic analysis, reverse engineering, and development. Categorized by function — no proficiency bars, only tools I actually use.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--card-shadow)] p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-main)]">
                    {category.title}
                  </h3>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: category.color }} />
                </div>
                <ul className="space-y-2 font-mono text-xs text-[var(--text-muted)]">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: category.color, opacity: 0.5 }} />
                      <span className="hover:text-[var(--text-main)] transition-colors">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. PROJECTS ================= */}
      <section id="projects" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-main)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          <div className="mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-primary)]">
                {"Hands-on Engineering & Security Research"}
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
                Featured Projects &amp; Security Research
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] max-w-2xl">
                Genuine security assessments, hands-on vulnerability laboratories, and practical toolkits. All projects link to public GitHub repositories.
              </p>
            </div>
            <a
              href="https://github.com/simplyshahriar"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
            >
              View GitHub Profile ↗
            </a>
          </div>

          {/* FEATURED CASE STUDY: GoEdu Security Assessment */}
          {projects.length > 0 && (
            <div className="mb-10 rounded-3xl border border-[var(--accent-primary)]/50 bg-[var(--bg-card)] p-6 sm:p-8 shadow-[var(--card-shadow)] relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--accent-primary)_0%,transparent_100%)] opacity-[0.05]" />
              <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[var(--accent-primary)] px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--accent-contrast)] uppercase tracking-wider">
                    FEATURED RESEARCH
                  </span>
                  <span className="font-mono text-xs text-[var(--accent-secondary)]">
                    PROJECT REF: {projects[0].number}
                  </span>
                </div>
                <span className="rounded-full border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-3 py-0.5 font-mono text-xs text-[var(--accent-primary)]">
                  {projects[0].status}
                </span>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-[1.4fr_1fr] relative">
                <div className="space-y-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-main)]">
                    {projects[0].title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
                    {projects[0].description}
                  </p>

                  <div className="grid gap-3 pt-2 sm:grid-cols-2 font-mono text-xs">
                    <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                      <span className="text-[var(--accent-primary)] block uppercase text-[10px]">Target</span>
                      <span className="text-[var(--text-main)]">{projects[0].target}</span>
                    </div>
                    <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                      <span className="text-[var(--accent-secondary)] block uppercase text-[10px]">Activity</span>
                      <span className="text-[var(--text-main)]">{projects[0].activity}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px] pt-1">
                    {projects[0].tags.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-2 py-0.5 text-[var(--accent-primary)]"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 font-mono text-xs space-y-3">
                  <p className="text-xs font-bold uppercase text-[var(--accent-primary)] border-b border-[var(--border-subtle)] pb-2">
                    Methodology &amp; Responsible Disclosure
                  </p>
                  <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                    Conducted structured security scanning followed by manual analysis to investigate web application posture. Observations and supporting evidence were preserved in structured reports.
                  </p>
                  <div className="space-y-1 text-[11px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
                    <p>✓ Potential security issues identified</p>
                    <p>✓ Security report PDF &amp; scanning archive prepared</p>
                    <p>✓ Responsible communication with platform stakeholders</p>
                  </div>
                  <div className="pt-2">
                    <Link
                      href={`/projects/${projects[0].slug}`}
                      className="inline-flex items-center gap-1.5 rounded border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-secondary)] hover:border-[var(--accent-secondary)] transition-colors"
                    >
                      Read Full Case Study →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Genuine Projects Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(1).map((p) => (
              <div
                key={p.number}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--card-shadow)] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-3">
                    <span className="text-[var(--accent-primary)]">/{p.number}</span>
                    <span className="rounded bg-[var(--accent-primary)]/10 px-2 py-0.5 text-[10px] text-[var(--accent-primary)]">
                      {p.status}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">
                    {p.category}
                  </p>

                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-main)]">
                    {p.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {p.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[var(--text-muted)]"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs flex items-center justify-between gap-3">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] hover:underline"
                  >
                    <span>Read Details</span>
                    <span>→</span>
                  </Link>
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--accent-secondary)] transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= 6. CERTIFICATIONS ================= */}
      <CertificationsGallery />

      {/* ================= 7. RESEARCH NOTES ================= */}
      <section id="research" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-main)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          <div className="mb-16 text-center max-w-3xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-primary)]">
              {"Technical Documentation & Learning"}
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
              Research Notes &amp; Knowledge Base
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] max-w-2xl mx-auto">
              Structured documentation of security research methodology, testing checklists, and vulnerability classification principles gathered through authorized labs and independent study.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Web Application Security Fundamentals",
                category: "WEB SECURITY",
                slug: "web-application-security",
                desc: "Core concepts, common risks (OWASP Top 10), testing methodology, and a structured learning path for web application penetration testing.",
              },
              {
                title: "Reconnaissance & OSINT Fundamentals",
                category: "OSINT & RECON",
                slug: "osint-recon-fundamentals",
                desc: "Research methodology, source verification, passive information gathering, and responsible use of publicly available information for attack surface mapping.",
              },
              {
                title: "Responsible Security Research Practices",
                category: "METHODOLOGY",
                slug: "responsible-security-research",
                desc: "Scope definition, authorization, evidence collection, clear reporting, and ethical boundaries for coordinated vulnerability disclosure.",
              },
            ].map((r, i) => (
              <Link
                key={i}
                href={`/research/${r.slug}`}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--card-shadow)] p-6 space-y-3 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)]"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[var(--accent-primary)] uppercase">{r.category}</span>
                  <span className="rounded bg-[var(--accent-primary)]/10 px-2 py-0.5 text-[var(--accent-primary)]">READ NOTE</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {r.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {r.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 8. JOURNEY TIMELINE ================= */}
      <section id="journey" className="py-24 sm:py-32 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          <div className="mb-16 text-center max-w-3xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-primary)]">
              {"Continuous Technical Learning"}
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
              Learning Journey &amp; Milestones
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] max-w-2xl mx-auto">
              A public record of project milestones, skill acquisition, and research progression from 2024 to present.
            </p>
          </div>

          <div className="relative mx-auto max-w-3xl">
            {/* Vertical connecting line */}
            <div
              aria-hidden="true"
              className="absolute left-[23px] sm:left-[27px] top-4 bottom-4 w-px bg-[var(--border-subtle)]"
            />

            <div className="space-y-6 sm:space-y-8 relative">
              {journeyMilestones.map((milestone, i) => {
                const isCurrent = milestone.year === "2026+";
                return (
                  <motion.div
                    key={milestone.year}
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.28, delay: reduceMotion ? 0 : i * 0.05, ease: "easeOut" }}
                    className="group relative flex items-start gap-4 sm:gap-6"
                  >
                    {/* Year Indicator */}
                    <div
                      className={`relative z-10 flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl border font-mono text-xs sm:text-sm font-bold shadow-[var(--card-shadow)] transition-all duration-200 ${
                        isCurrent
                          ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-contrast)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-primary)] group-hover:border-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--accent-contrast)]"
                      }`}
                    >
                      <span>{milestone.year}</span>
                    </div>

                    {/* Content Card */}
                    <div className="flex-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--card-shadow)] p-5 sm:p-6 shadow-[var(--card-shadow)] transition-all duration-200 group-hover:border-[var(--border-hover)] group-hover:shadow-[var(--card-shadow-hover)]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-main)] transition-colors duration-200 group-hover:text-[var(--accent-primary)]">
                          {milestone.title}
                        </h3>
                        <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {isCurrent ? "Active" : `Phase 0${i + 1}`}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 9. CONTACT ================= */}
      <section id="contact" className="py-24 sm:py-32 bg-[var(--bg-main)] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 top-1/2 -translate-y-1/2 h-[450px] w-[500px] rounded-full bg-[var(--accent-primary)]/[0.03] blur-[140px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          <div className="mb-14 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/[0.08] px-3.5 py-1 font-mono text-xs text-[var(--accent-primary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
              <span>DIRECT CHANNELS &amp; COMMUNICATIONS</span>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
              Contact Me
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)] leading-relaxed">
              Have a security project, collaboration idea, or professional inquiry? Let&apos;s connect. Open for web application penetration testing, vulnerability research, reverse engineering, digital forensics, and authorized security assessments.
            </p>
          </div>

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