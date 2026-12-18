export default function SecOpsFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 text-[var(--text-muted)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4 sm:grid-cols-2">

          {/* Identity */}
          <div className="space-y-3">
            <p className="font-display text-lg font-bold text-[var(--text-main)]">
              Hasnain Shahriar
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              Cybersecurity Researcher exploring Web Application Security, Reverse Engineering, Digital Forensics, and AI-assisted workflows.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-2 font-mono text-xs">
            <p className="font-bold uppercase tracking-wider text-[var(--text-main)]">Navigation</p>
            <ul className="space-y-1.5">
              <li><a href="#about" className="hover:text-[var(--accent-primary)] transition-colors">About</a></li>
              <li><a href="#expertise" className="hover:text-[var(--accent-primary)] transition-colors">Expertise</a></li>
              <li><a href="#tools" className="hover:text-[var(--accent-primary)] transition-colors">Tech Stack</a></li>
              <li><a href="#projects" className="hover:text-[var(--accent-primary)] transition-colors">Projects</a></li>
              <li><a href="#certifications" className="hover:text-[var(--accent-primary)] transition-colors">Certifications</a></li>
              <li><a href="#journey" className="hover:text-[var(--accent-primary)] transition-colors">Research</a></li>
              <li><a href="#contact" className="hover:text-[var(--accent-primary)] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Focus Areas */}
          <div className="space-y-2 font-mono text-xs">
            <p className="font-bold uppercase tracking-wider text-[var(--text-main)]">Core Pillars</p>
            <ul className="space-y-1.5">
              <li><span className="text-[var(--accent-primary)]">Web Application Security</span></li>
              <li><span>Reverse Engineering</span></li>
              <li><span>Digital Forensics &amp; IR</span></li>
              <li><span>AI-Assisted Development</span></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-2 font-mono text-xs">
            <p className="font-bold uppercase tracking-wider text-[var(--text-main)]">Connect</p>
            <ul className="space-y-1.5">
              <li>
                <a href="https://github.com/simplyshahriar" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-primary)] transition-colors">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/hasnainshahriar/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-primary)] transition-colors">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/simplyshahriar/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-primary)] transition-colors">
                  Instagram ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 font-mono text-xs text-[var(--text-muted)] sm:flex-row">
          <p>© 2026 Hasnain Shahriar. Built with Next.js &amp; TypeScript.</p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
            <span>Learning in Public · Responsible Security Research</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
