import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { projects, getProjectBySlug } from "../../lib/data";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Hasnain Shahriar`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">

        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 text-xs font-mono">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] hover:underline"
          >
            <span>← Return to Projects</span>
          </Link>

          <span className="text-[var(--text-muted)]">
            PROJECT REF: {project.number} {"//"} {project.category}
          </span>
        </div>

        {/* Header Block */}
        <div>
          <div className="inline-block rounded bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 px-2.5 py-0.5 text-xs font-mono text-[var(--accent-primary)] mb-3">
            STATUS: {project.status}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
            {project.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[var(--accent-primary)]"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Detailed Sections */}
        <div className="space-y-6 border-t border-[var(--border-subtle)] pt-6">
          {project.target && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-1">
                <span className="font-mono text-[10px] uppercase text-[var(--accent-primary)]">Target Platform</span>
                <p className="font-display text-base font-semibold text-[var(--text-main)]">{project.target}</p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-1">
                <span className="font-mono text-[10px] uppercase text-[var(--accent-secondary)]">Assessment Activity</span>
                <p className="font-display text-base font-semibold text-[var(--text-main)]">{project.activity}</p>
              </div>
            </div>
          )}

          {project.methodology && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-1">
              <span className="font-mono text-[10px] uppercase text-[var(--accent-primary)]">Testing Methodology</span>
              <p className="text-sm text-[var(--text-main)]">{project.methodology}</p>
            </div>
          )}

          {project.longDescription && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-2">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                Project Scope &amp; Overview
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {project.longDescription}
              </p>
            </div>
          )}

          {project.objectives && project.objectives.length > 0 && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                Core Objectives
              </h2>
              <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex gap-2">
                    <span className="text-[var(--accent-primary)]">▸</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.approach && project.approach.length > 0 && (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-secondary)]">
                Testing Approach &amp; Methodology
              </h2>
              <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                {project.approach.map((app) => (
                  <li key={app} className="flex gap-2">
                    <span className="text-[var(--accent-secondary)]">▸</span>
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.findings && project.findings.length > 0 && (
            <div className="rounded-xl border border-[var(--accent-primary)]/20 bg-[var(--bg-card)] p-6 space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                Key Findings &amp; Outcomes
              </h2>
              <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                {project.findings.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-[var(--accent-primary)]">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Back Link */}
        <div className="pt-8 border-t border-[var(--border-subtle)] text-center font-mono text-xs">
          <Link
            href="/#projects"
            className="inline-block rounded border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-6 py-2.5 font-semibold text-[var(--bg-main)] hover:bg-[var(--accent-secondary)] hover:border-[var(--accent-secondary)]"
          >
            ← Back to Projects Showcase
          </Link>
        </div>

      </div>
    </main>
  );
}