import Link from "next/link";
import { notFound } from "next/navigation";
import { getResearchNoteBySlug, researchNotes } from "../../lib/data";

export function generateStaticParams() {
  return researchNotes.map((note) => ({ slug: note.slug }));
}

export default async function ResearchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getResearchNoteBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] py-16 px-4 sm:px-6 lg:px-8">
      <article className="mx-auto w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 text-xs font-mono">
          <Link
            href="/#research"
            className="inline-flex items-center text-[var(--accent-primary)] hover:underline"
          >
            ← Return to Research Notes
          </Link>
          <span className="text-[var(--text-muted)]">
            NOTE REF: {item.number} {"//"} {item.category}
          </span>
        </div>

        <div className="pt-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
            Technical Documentation
          </p>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-main)]">
            {item.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
            {item.description}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            Methodology &amp; Scope Note
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            This entry documents practical testing checklists, vulnerability classification principles, and research notes gathered through independent laboratory study and authorized security exercises.
          </p>
          <div className="pt-2 font-mono text-[11px] text-[var(--text-muted)]">
            FOCUS: Responsible Security Research &amp; Continuous Learning
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border-subtle)] text-center font-mono text-xs">
          <Link
            href="/#research"
            className="inline-block rounded border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-6 py-2.5 font-semibold text-[var(--bg-main)] hover:bg-[var(--accent-secondary)] hover:border-[var(--accent-secondary)]"
          >
            Back to Research Notes
          </Link>
        </div>
      </article>
    </main>
  );
}