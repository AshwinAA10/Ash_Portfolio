import { Compass, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

export function ExploringBeyond() {
  return (
    <section
      aria-label="Beyond the Screen and Currently Exploring"
      className="border-b border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          label={portfolio.beyondScreen.label}
          heading={portfolio.beyondScreen.heading}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Beyond the Screen */}
          <FadeIn>
            <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{portfolio.beyondScreen.label}</span>
              </div>
              <p className="text-base font-semibold text-[var(--text-primary)]">
                {portfolio.beyondScreen.intro}
              </p>
              <ul className="mt-5 space-y-3">
                {portfolio.beyondScreen.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Currently Exploring */}
          <FadeIn delay={0.08}>
            <div className="card-notched h-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--telemetry)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{portfolio.currentlyExploring.label}</span>
              </div>
              <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                {portfolio.currentlyExploring.heading}
              </h3>
              <ul className="mt-5 space-y-3">
                {portfolio.currentlyExploring.items.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                  >
                    <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
