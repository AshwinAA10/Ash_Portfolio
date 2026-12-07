"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock, Plus } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio, ProjectItem } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "./MotionPrimitives";
import { ProjectModal } from "./ProjectModal";

export function SelectedWork() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const featuredProjects = portfolio.work.projects.filter((p) => p.featured);

  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="border-b border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          label={portfolio.work.label}
          heading={portfolio.work.heading}
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-colors hover:border-[var(--border-strong)]"
            >
              {/* Project Preview Visual */}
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

              {/* Project Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>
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

                {/* Card Actions */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Project Details</span>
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

        {/* Bottom Section CTAs */}
        <FadeIn delay={0.12} className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href={portfolio.work.viewAllHref}
            className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] py-2 pl-2 pr-6 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--accent)]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>{portfolio.work.viewAllLabel}</span>
          </Link>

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
        </FadeIn>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
