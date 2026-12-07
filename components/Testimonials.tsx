import { Quote } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "./MotionPrimitives";

export function Testimonials() {
  // Hidden by default when portfolio.testimonials.items is empty
  if (portfolio.testimonials.items.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="border-b border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          label={portfolio.testimonials.label}
          heading={portfolio.testimonials.heading}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolio.testimonials.items.map((item, idx) => (
            <FadeIn key={`${item.author}-${idx}`} delay={idx * 0.05}>
              <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
                <div>
                  <Quote
                    className="mb-4 h-5 w-5 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <p className="text-base leading-relaxed text-[var(--text-primary)]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-[var(--border)] pt-4">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {item.author}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-secondary)]">
                    {item.role}
                  </p>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
