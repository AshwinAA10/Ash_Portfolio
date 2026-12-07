"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolio } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please enter a brief message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("submitting");

    try {
      const response = await fetch(portfolio.contact.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.error || "Unable to send your message right now. Please try email directly."
        );
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email ashwinaa1006@gmail.com directly."
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
              (07)
            </span>
            <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              {portfolio.contact.label}
            </span>
            <div className="hidden h-px flex-1 bg-[var(--border)] sm:block" />
            <span
              className="hidden h-1.5 w-1.5 rotate-45 bg-[var(--accent)] sm:inline-block"
              aria-hidden="true"
            />
          </div>

          <h2
            id="contact-heading"
            className="font-display text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl"
          >
            {portfolio.contact.heading}
          </h2>
          <p className="mt-3 text-xl font-semibold text-[var(--accent)] sm:text-2xl">
            {portfolio.contact.sub}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details & Mailto CTA */}
          <FadeIn className="flex flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {portfolio.contact.description}
              </p>

              <dl className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${portfolio.contact.email}`}
                        className="text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {portfolio.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GitHubIcon
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      GitHub
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={portfolio.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {portfolio.contact.githubLabel}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <LinkedInIcon
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      LinkedIn
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={portfolio.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        {portfolio.contact.linkedinLabel}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                      {portfolio.contact.location}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-[var(--border)] pt-6">
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[var(--accent)] py-2.5 pl-3 pr-6 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)] sm:w-auto"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--accent)]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{portfolio.contact.ctaLabel}</span>
              </a>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.08} className="lg:col-span-7">
            <div className="card-notched border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-8">
              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2
                    className="h-11 w-11 text-[var(--telemetry)]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
                    Message received
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
                    Thanks for reaching out. Your note has been submitted, and
                    I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-full border border-[var(--border-strong)] px-5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-[var(--accent)]"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-[var(--accent)]"
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      placeholder="Tell me about your idea, project, or opportunity..."
                      className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-[var(--accent)]"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {status === "error" && serverError ? (
                    <p
                      role="alert"
                      className="rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-3 text-xs text-[var(--accent)]"
                    >
                      {serverError}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Direct reply to {portfolio.contact.email}
                    </span>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {status === "submitting" ? "Sending..." : "Send Message"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
