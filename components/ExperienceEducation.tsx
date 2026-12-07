import { Award, Briefcase, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

export function ExperienceEducation() {
  return (
    <section
      id="experience"
      aria-label="Experience, Education, and Certifications"
      className="border-b border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          label={portfolio.experience.label}
          heading={portfolio.experience.heading}
        />

        {/* Experience Block */}
        <div className="space-y-6">
          {portfolio.experience.items.map((exp) => (
            <FadeIn key={`${exp.role}-${exp.company}`}>
              <article className="card-notched border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Experience</span>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                      {exp.role} – {exp.company}
                    </h3>
                  </div>
                  <span className="inline-flex w-fit rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-1 font-mono text-xs text-[var(--text-primary)]">
                    CRM Product Team
                  </span>
                </div>

                <p className="mt-5 text-base font-medium text-[var(--text-primary)]">
                  {exp.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16">
          <FadeIn className="mb-6 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {portfolio.education.label}
            </span>
            <div className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
          </FadeIn>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {portfolio.education.items.map((edu, idx) => (
              <FadeIn key={edu.degree} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    /{edu.code}
                  </span>
                  <div className="mt-3">
                    <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">
                      {edu.statusOrInstitution}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Certifications Badge Grid */}
        <div className="mt-14">
          <FadeIn className="mb-6 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              <Award className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {portfolio.certifications.label}
            </span>
            <div className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
          </FadeIn>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.certifications.items.map((cert, idx) => (
              <FadeIn key={cert.title} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {cert.code}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
