"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ProjectPlate } from "./work/ProjectPlate";
import type { ProjectSummary } from "@/lib/projects";

type ProjectRowProps = ProjectSummary;

/**
 * A Selected Work entry: generated plate beside an editorial blurb.
 * Hover/focus inverts the entry to ink-on-paper (charcoal/paper roles)
 * and lifts the plate with the red offset shadow.
 */
export function ProjectRow(project: ProjectRowProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { number, slug, title, subtitle, description, discipline, year, tech, github } = project;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group border border-charcoal bg-swiss transition-colors duration-300 hover:bg-charcoal focus-within:bg-charcoal"
      aria-labelledby={`project-${number}-title`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <Link
          href={`/work/${slug}`}
          transitionTypes={["nav-forward"]}
          className="block transition-transform duration-300 group-hover:-translate-y-1 lg:col-span-5"
        >
          <span className="sr-only">Read the {title} case study:</span>
          <ProjectPlate
            project={{ slug, number, title, discipline, year }}
            shared
            className="border-0"
          />
        </Link>

        <div className="flex flex-col px-6 py-6 sm:px-8 lg:col-span-7 lg:py-8">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-mono text-[11px] text-accent">{number}</span>
            <span className="h-[3px] w-8 bg-accent" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate transition-colors group-hover:text-silver group-focus-within:text-silver">
              {discipline} · {year}
            </span>
          </div>

          <h3 id={`project-${number}-title`} className="mb-1 font-display text-section font-medium text-charcoal transition-colors group-hover:text-swiss group-focus-within:text-swiss">
            <Link href={`/work/${slug}`} transitionTypes={["nav-forward"]} className="transition-colors hover:text-accent group-hover:hover:text-accent">
              {title}
            </Link>
          </h3>
          <p className="mb-3 font-body text-body-sm text-slate transition-colors group-hover:text-silver group-focus-within:text-silver">
            {subtitle}
          </p>
          <p className="mb-6 max-w-xl font-body text-body-sm leading-relaxed text-slate transition-colors group-hover:text-silver group-focus-within:text-silver">
            {description}
          </p>

          <ul className="mb-8 flex flex-wrap gap-2" aria-label={`Technologies used in ${title}`}>
            {tech.map((t) => (
              <li
                key={t}
                className="border border-silver px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slate transition-colors group-hover:border-cool group-hover:text-silver group-focus-within:border-cool group-focus-within:text-silver"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-3">
            <Link
              href={`/work/${slug}`}
              transitionTypes={["nav-forward"]}
              className="inline-flex items-center gap-2 bg-charcoal px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-swiss transition-colors hover:bg-accent group-hover:bg-accent group-focus-within:bg-accent"
            >
              <span>Case Study<span className="sr-only"> for {title}</span></span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-charcoal px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-charcoal transition-colors hover:border-accent hover:text-accent group-hover:border-swiss group-hover:text-swiss group-focus-within:border-swiss group-focus-within:text-swiss"
              >
                <span>Code<span className="sr-only"> for {title} on GitHub, opens in new tab</span></span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
