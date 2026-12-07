"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock, Plus } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio, ProjectItem } from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "AI & RAG",
  "Full-Stack",
  "Backend & Systems",
  "Tools & UI",
];

export function ProjectsClient() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filtered =
    activeCategory === "All"
      ? portfolio.work.projects
      : portfolio.work.projects.filter((p) => p.category === activeCategory);

  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              (ARCHIVE // {portfolio.work.projects.length} PROJECTS)
            </span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              All Projects
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">
              {portfolio.work.heading}
            </p>
          </div>

          <a
            href={portfolio.work.githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>{portfolio.work.githubLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {filtered.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="rounded-full border border-white/20 bg-black/65 px-3 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm">
                  {project.number}
                </span>
                <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur-sm">
                  {project.category}
                </span>
              </div>
              {project.isPrivateRepo ? (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Private repo
                  </span>
                </div>
              ) : null}
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {project.summary}
                </p>

                {project.contribution ? (
                  <p className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    <span className="font-semibold text-[var(--text-primary)]">
                      My contribution:{" "}
                    </span>
                    {project.contribution}
                  </p>
                ) : null}

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((techItem) => (
                    <span
                      key={techItem}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Problem &amp; Approach</span>
                </button>

                <div className="flex items-center gap-2.5">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Live Link</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {!project.isPrivateRepo && project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
