import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
      <span className="rounded-full border border-[var(--border-strong)] px-3.5 py-1 font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
        ERROR // 404
      </span>

      <h1 className="mt-5 font-display text-[clamp(4.5rem,18vw,11rem)] font-extrabold leading-[0.88] tracking-tight text-[var(--text-primary)]">
        404.
      </h1>

      <p className="mt-4 max-w-lg text-lg text-[var(--text-secondary)]">
        This page could not be found. It may have moved, or the URL might be
        mistyped.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          View All Projects
        </Link>
      </div>
    </main>
  );
}
