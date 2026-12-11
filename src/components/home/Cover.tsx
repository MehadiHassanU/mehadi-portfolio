"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, GitBranch, Link as LinkIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { DisplayHeading } from "../DisplayHeading";
import { AuthorPlate } from "./AuthorPlate";
import { InkRule } from "../motion/InkRule";
import { issue, profile } from "@/lib/site";

const contents = [
  { n: "01", label: "Selected Work", href: "#work" },
  { n: "02", label: "Now", href: "#now" },
  { n: "03", label: "Practice", href: "#practice" },
  { n: "04", label: "Off the Clock", href: "#beyond" },
  { n: "05", label: "The Letter", href: "#letter" },
] as const;

const academic = [
  { label: "Degree", value: profile.degree },
  { label: "Major", value: profile.major },
  { label: "Institution", value: profile.institution },
  { label: "Graduation", value: profile.graduation },
] as const;

/**
 * The cover. Name and headline set like type, the monogram plate as the
 * portrait, a serif statement for the personal voice, and an "In this
 * issue" contents column. Entrance is staged once, on load.
 */
export function Cover() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const rise = (delay: number) => ({
    initial: prefersReducedMotion ? (false as const) : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay },
  });

  return (
    <section className="relative flex min-h-screen items-center pt-16 lg:pt-20" aria-labelledby="hero-heading">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--cool-gray) 1px, transparent 1px), linear-gradient(90deg, var(--cool-gray) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="editorial-grid relative z-10 py-16 lg:py-24">
        {/* Masthead rule — cover only */}
        <motion.div {...rise(0)} className="col-span-12 mb-10 flex items-center gap-4 lg:mb-14">
          <span className="h-3 w-12 shrink-0 bg-accent" aria-hidden="true" />
          <span className="h-px flex-1 bg-charcoal" aria-hidden="true" />
          <span className="truncate font-mono text-[11px] uppercase tracking-[0.2em] text-slate">
            {issue.title} — {issue.number} / {issue.year}
          </span>
        </motion.div>

        {/* Name + headline */}
        <motion.div {...rise(0.1)} className="col-span-12 lg:col-span-4">
          <DisplayHeading lines={["MD. MEHADI", "HASSAN"]} size="md" stagger={0.08} />
          <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-slate">
            Computer Science · AI · Data · Business
          </p>
        </motion.div>

        <motion.div {...rise(0.3)} className="col-span-12 mt-10 lg:col-span-8 lg:col-start-5 lg:mt-0">
          <DisplayHeading
            id="hero-heading"
            as="h1"
            lines={[...profile.headline]}
            size="lg"
            stagger={0.1}
            className="text-balance"
          />
        </motion.div>

        {/* Portrait plate + statement/CTAs + contents */}
        <motion.div {...rise(0.45)} className="col-span-12 mt-12 sm:col-span-8 lg:col-span-4 lg:mt-14">
          <AuthorPlate />
        </motion.div>

        <motion.div {...rise(0.6)} className="col-span-12 mt-10 lg:col-span-4 lg:col-start-5 lg:mt-14">
          <span className="mb-5 block h-[3px] w-10 bg-accent" aria-hidden="true" />
          <p className="max-w-md font-serif text-serif-xl italic leading-snug text-charcoal">
            {profile.statement}
          </p>
          <p className="mt-5 max-w-md font-body text-body text-slate">
            Curious about emerging technologies, driven by the possibilities they create, and
            constantly building to understand how technology can solve meaningful real-world
            problems.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/#work"
              className="inline-flex items-center justify-between gap-3 bg-charcoal px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-swiss transition-colors hover:bg-accent"
            >
              <span>Read the Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-between gap-3 border border-charcoal px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-accent hover:text-accent"
            >
              <span>Write to Me</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.15em] text-slate">
            {profile.availability}
          </p>
        </motion.div>

        <motion.nav
          {...rise(0.7)}
          aria-label="In this issue"
          className="col-span-12 mt-12 lg:col-span-4 lg:col-start-9 lg:mt-14"
        >
          <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" /> In this issue
          </p>
          <ul>
            {contents.map((c) => (
              <li key={c.n} className="border-b border-silver">
                <Link
                  href={c.href}
                  className="group flex items-baseline gap-4 py-3"
                >
                  <span className="font-mono text-[11px] text-accent">{c.n}</span>
                  <span className="font-display text-body-lg font-medium text-charcoal transition-colors group-hover:text-accent">
                    {c.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>

        {/* Academic colophon strip */}
        <motion.div {...rise(0.8)} className="col-span-12 mt-14">
          <InkRule className="mb-0" />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 pt-6 lg:grid-cols-4">
            {academic.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
                  {item.label}
                </dt>
                <dd className="mt-1.5 font-body text-body-sm font-medium text-charcoal">{item.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Social row */}
        <motion.div
          {...rise(0.9)}
          className="col-span-12 mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-charcoal pt-6"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:text-accent"
            aria-label="GitHub (external)"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:text-accent"
            aria-label="LinkedIn (external)"
          >
            <LinkIcon className="h-4 w-4" aria-hidden="true" /> LinkedIn
          </a>
          <span className="ml-auto hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-charcoal sm:flex">
            Scroll
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
