"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeader } from "./MotionPrimitives";

export function WhatIDo() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="disciplines"
      aria-label="What I Do"
      className="border-b border-[var(--border)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          label={portfolio.whatIDo.label}
          heading={portfolio.whatIDo.heading}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {portfolio.whatIDo.items.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)] sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-[var(--accent)]">
                    {item.number}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full bg-[var(--border-strong)] transition-colors group-hover:bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
