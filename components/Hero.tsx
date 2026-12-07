"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { PixelLogo } from "./PixelLogo";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const fullRole = portfolio.hero.roleLine;
  const [typedLength, setTypedLength] = useState<number>(fullRole.length);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let current = 0;
    let intervalId: number | undefined;

    const startTimeout = window.setTimeout(() => {
      setTypedLength(0);
      intervalId = window.setInterval(() => {
        current += 1;
        setTypedLength(current);
        if (current >= fullRole.length && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      }, 28);
    }, 60);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [fullRole, prefersReducedMotion]);

  const displayedRole = prefersReducedMotion
    ? fullRole
    : fullRole.slice(0, typedLength);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border)] pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      {/* Atmospheric Radial Glow inspired by the Yelena hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full blur-[110px]"
        style={{ background: "var(--hero-glow)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[-8%] h-[360px] w-[360px] rounded-full blur-[120px]"
        style={{ background: "var(--hero-glow-secondary)" }}
      />
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Metadata & Editorial Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Notched Callout Card (mirrors the (N°004) reference card) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="card-notched relative flex h-full flex-col justify-between border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 p-6 backdrop-blur-sm sm:p-7">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {portfolio.hero.calloutCode}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]">
                    <span
                      className="h-2 w-2 rounded-full bg-[var(--telemetry)]"
                      aria-hidden="true"
                    />
                    {portfolio.hero.availabilityBadge}
                  </span>
                </div>

                <p className="text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-[1.65rem]">
                  {portfolio.hero.calloutHeading}{" "}
                  <span className="text-[var(--highlight)]">
                    {portfolio.hero.calloutHighlight}
                  </span>
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {portfolio.hero.calloutBody}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {portfolio.hero.locationTag}
                </span>
                <Link
                  href={portfolio.hero.primaryCta.href}
                  aria-label="Scroll to Selected Work"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] transition-transform hover:scale-105 hover:bg-[var(--accent-hover)]"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Lead & Technical Telemetry */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-8 lg:pl-4"
          >
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  <PixelLogo className="h-3 w-3 text-[var(--accent)]" />
                  <span>Portfolio · 2026</span>
                </div>
                <span className="font-mono text-xs text-[var(--telemetry)]">
                  {portfolio.hero.coordinates}
                </span>
              </div>

              {/* Typing/Role Line */}
              <p
                className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)] sm:text-sm"
                aria-label={fullRole}
              >
                <span aria-hidden="true">
                  {displayedRole}
                  {!prefersReducedMotion && typedLength < fullRole.length ? (
                    <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[var(--accent)] align-middle" />
                  ) : null}
                </span>
                <span className="sr-only">{fullRole}</span>
              </p>

              {/* Verbatim Primary Statement */}
              <p className="max-w-2xl text-2xl font-bold leading-[1.2] tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-[2.15rem]">
                {portfolio.hero.primaryStatement}
              </p>

              {/* Verbatim Secondary Statement */}
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {portfolio.hero.secondaryStatement}
              </p>
            </div>

            {/* Reference-inspired Horizontal Divider + Mini Topographic Wireframe Card */}
            <div className="mt-8 grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rotate-45 bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div className="h-px flex-1 bg-[var(--border-strong)]" />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--text-secondary)]">
                  <span>{"// FULL-STACK"}</span>
                  <span>{"// BACKEND SYSTEMS"}</span>
                  <span>{"// GENERATIVE AI"}</span>
                </div>
              </div>

              {/* Compact Generative Wave Wireframe Panel */}
              <div className="sm:col-span-5">
                <div className="relative overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                    <span>SYS.MESH</span>
                    <span className="text-[var(--telemetry)]">ACTIVE</span>
                  </div>
                  <svg
                    viewBox="0 0 220 56"
                    fill="none"
                    aria-hidden="true"
                    className="h-12 w-full text-[var(--telemetry)]"
                  >
                    <path
                      d="M0 40 C 35 12, 65 50, 105 26 C 145 4, 175 46, 220 18"
                      stroke="currentColor"
                      strokeOpacity="0.85"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M0 46 C 40 20, 70 54, 110 32 C 150 10, 180 50, 220 26"
                      stroke="currentColor"
                      strokeOpacity="0.5"
                      strokeWidth="1"
                    />
                    <path
                      d="M0 32 C 30 6, 62 42, 100 18 C 140 -2, 172 38, 220 10"
                      stroke="currentColor"
                      strokeOpacity="0.32"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Oversized Editorial Name Lockup (Mirrors YELENA.™) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12"
        >
          <div className="flex items-start gap-2">
            <h1
              id="hero-heading"
              className="font-display text-[clamp(3.6rem,14vw,10.2rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-[var(--text-primary)]"
            >
              <span className="bg-gradient-to-r from-[var(--text-primary)] via-[var(--text-primary)] to-[var(--accent)] bg-clip-text text-transparent">
                {portfolio.hero.name}
              </span>
            </h1>
            <span className="mt-1 rounded border border-[var(--border-strong)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--highlight)] sm:mt-3 sm:text-xs">
              DEV
            </span>
          </div>
        </motion.div>

        {/* Contrasting Bottom Action Strip (Mirrors the bottom alabaster bar) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={portfolio.hero.primaryCta.href}
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] py-2 pl-2 pr-6 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--accent)] transition-transform group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{portfolio.hero.primaryCta.label}</span>
            </Link>

            <Link
              href={portfolio.hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{portfolio.hero.secondaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            <div className="flex flex-col gap-1.5 w-32" aria-hidden="true">
              <div className="h-px bg-[var(--border-strong)]" />
              <div className="h-px bg-[var(--border)]" />
              <div className="h-px bg-[var(--border)]" />
            </div>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              {portfolio.contact.location}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
