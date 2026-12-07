"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Modal Panel */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl">
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">
              {project.number}
            </span>
            <span className="rounded-full border border-[var(--border-strong)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
              {project.category}
            </span>
            {project.isPrivateRepo ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Private repo
              </span>
            ) : null}
          </div>

          <h3
            id="project-modal-title"
            className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          {project.contribution ? (
            <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                My contribution
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {project.contribution}
              </p>
            </div>
          ) : null}

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Problem
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.problem}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Approach
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>Live Site</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {!project.isPrivateRepo && project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
