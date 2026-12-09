"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Tech Stack", href: "#tools" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Research", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function SecOpsHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/85 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="#hero"
          className="group flex items-center gap-2.5 font-display text-sm sm:text-base font-bold tracking-tight text-[var(--text-main)] transition-colors duration-200 hover:text-[var(--accent-primary)] shrink-0"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 font-mono text-xs font-semibold text-[var(--accent-primary)] transition-colors duration-200 group-hover:border-[var(--accent-primary)]/60 group-hover:bg-[var(--accent-primary)]/15">
            HS
          </span>
          <span className="hidden sm:inline">Hasnain Shahriar</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-md px-2.5 py-1.5 transition-all duration-200 hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--border-hover)] hover:text-[var(--accent-primary)] cursor-pointer"
          >
            {theme === "light" ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            )}
          </button>

          <a
            href="https://github.com/simplyshahriar"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 font-mono text-xs text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--border-hover)] hover:text-[var(--text-main)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            <span>GitHub</span>
          </a>

          <Link
            href="#contact"
            className="hidden sm:inline-flex h-8 items-center rounded-md border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-3.5 font-mono text-xs font-semibold text-[var(--bg-main)] shadow-[var(--card-shadow)] transition-all duration-200 hover:bg-[var(--accent-secondary)] hover:border-[var(--accent-secondary)]"
          >
            Contact Me
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] lg:hidden transition-colors duration-200 hover:border-[var(--border-hover)] hover:text-[var(--accent-primary)] cursor-pointer"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-main)]/95 backdrop-blur-md px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2.5 transition-colors duration-200 hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-primary)]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2.5 sm:hidden">
              <a
                href="https://github.com/simplyshahriar"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-main)]"
              >
                <span>GitHub</span>
              </a>
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-9 flex-1 items-center justify-center rounded-md bg-[var(--accent-primary)] px-3 text-xs font-semibold text-[var(--bg-main)] transition-colors duration-200 hover:bg-[var(--accent-secondary)]"
              >
                Contact Me
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
