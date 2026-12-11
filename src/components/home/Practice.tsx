"use client";

import { SectionLabel } from "../SectionLabel";
import { LineReveal } from "../motion/LineReveal";
import { Reveal } from "../motion/Reveal";
import { practice } from "@/lib/site";

/**
 * Practice — the professional context behind the work, set as an
 * asymmetric editorial spread rather than a card stack. Reads the shared
 * `site.ts` record (long copy + tags); the CV uses the short summary.
 */
export function Practice() {
  return (
    <section id="practice" className="section" aria-labelledby="practice-heading">
      <div className="editorial-grid">
        <SectionLabel number="03" label="PRACTICE" className="col-span-12 lg:col-span-3" />

        <div className="col-span-12 lg:col-span-9 lg:col-start-4">
          <LineReveal id="practice-heading" as="h2" lines={["WORK, OUTSIDE", "THE DEGREE."]} className="mb-14" />

          {practice.map((role, i) => (
            <div key={role.company}>
              {i === 1 && (
                <Reveal>
                  <blockquote className="my-14 border-l-[3px] border-accent pl-6 lg:pl-8">
                    <p className="max-w-2xl font-serif text-serif-lg italic leading-snug text-charcoal">
                      “Technology only matters when it survives contact with a real business.”
                    </p>
                  </blockquote>
                </Reveal>
              )}

              <Reveal delay={0.05}>
                <article className="border-t-2 border-charcoal pt-8 pb-14 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                    <h3 className="font-display text-display-md font-medium leading-tight text-charcoal">
                      {role.role}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate">
                      {role.period}
                    </p>
                  </div>
                  <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.18em] text-accent">
                    {role.company}
                  </p>
                  <p className="mt-5 max-w-2xl font-body text-body leading-relaxed text-slate">
                    {role.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Highlights at ${role.company}`}>
                    {role.highlights.map((h) => (
                      <li
                        key={h}
                        className="border border-silver bg-swiss px-2.5 py-1 font-mono text-[11px] text-slate"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
