import { portfolio } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          label={portfolio.about.label}
          heading={portfolio.about.heading}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Narrative Copy */}
          <FadeIn className="space-y-5 lg:col-span-8">
            {portfolio.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "text-lg font-medium leading-relaxed text-[var(--text-primary)] sm:text-xl"
                    : "text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]"
                }
              >
                {paragraph}
              </p>
            ))}
          </FadeIn>

          {/* Currently Callout Card */}
          <FadeIn delay={0.1} className="lg:col-span-4">
            <div className="card-notched h-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                  {portfolio.about.currentlyLabel}
                </span>
                <span
                  className="h-2 w-2 rounded-full bg-[var(--telemetry)]"
                  aria-hidden="true"
                />
              </div>
              <p className="text-base font-medium leading-relaxed text-[var(--text-primary)]">
                {portfolio.about.currentlyText}
              </p>

              <div className="mt-8 border-t border-[var(--border)] pt-5">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  LOCATION
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {portfolio.contact.location}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Defensible Stats Strip */}
        <FadeIn delay={0.14} className="mt-12">
          <div className="grid grid-cols-1 divide-y divide-[var(--border)] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {portfolio.about.stats.map((stat) => (
              <div
                key={stat.code}
                className="flex items-center justify-between gap-4 p-6"
              >
                <div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    /{stat.code}
                  </span>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {stat.label}
                  </p>
                </div>
                <span className="font-display text-4xl font-extrabold tracking-tight text-[var(--accent)]">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
