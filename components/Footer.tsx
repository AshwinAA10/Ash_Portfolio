"use client";

import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolio } from "@/data/portfolio";
import { PixelLogo } from "./PixelLogo";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <PixelLogo className="h-4 w-4 text-[var(--accent)]" />
            <span>{portfolio.site.copyrightOwner}</span>
          </div>
          <p className="font-mono text-xs text-[var(--text-secondary)]">
            &copy; {year} {portfolio.site.copyrightOwner} &middot;{" "}
            {portfolio.footer.builtWith}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${portfolio.contact.email}`}
            aria-label="Email Ashwin A A."
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={portfolio.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ashwin A A. on GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolio.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ashwin A A. on LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>{portfolio.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
