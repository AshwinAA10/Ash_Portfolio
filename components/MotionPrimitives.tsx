"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function FadeIn({
  children,
  className = "",
  delay = 0,
  y = 18,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  label: string;
  heading: string;
  sub?: string;
}

export function SectionHeader({
  index,
  label,
  heading,
  sub,
}: SectionHeaderProps) {
  return (
    <FadeIn className="mb-10 md:mb-14">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
          ({index})
        </span>
        <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
          {label}
        </span>
        <div
          className="hidden h-px flex-1 bg-[var(--border)] sm:block"
          aria-hidden="true"
        />
        <span
          className="hidden h-1.5 w-1.5 rotate-45 bg-[var(--accent)] sm:inline-block"
          aria-hidden="true"
        />
      </div>
      <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {heading}
      </h2>
      {sub ? (
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          {sub}
        </p>
      ) : null}
    </FadeIn>
  );
}
