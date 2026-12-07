import { portfolio } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

export function TechStack() {
  return (
    <section
      id="stack"
      aria-label="My Tech Stack"
      className="border-b border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          label={portfolio.stack.label}
          heading={portfolio.stack.heading}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.stack.categories.map((group, idx) => (
            <FadeIn key={group.category} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)]">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-bold tracking-tight text-[var(--text-primary)]">
                      {group.category}
                    </h3>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      /{group.code}
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
