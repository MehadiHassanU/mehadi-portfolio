"use client";

import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./motion/Reveal";
import { skillCategories } from "@/lib/skills";

/**
 * Skills as an index, not cards: four ruled columns with mono headings
 * and numbered entries. Same data the CV tear-out prints.
 */
export function Skills({ number }: { number: string }) {
  return (
    <section id="skills" className="section" aria-label="Skills">
      <div className="editorial-grid">
        <SectionLabel number={number} label="SKILLS" className="col-span-12 lg:col-span-3" />

        <div className="col-span-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-9 lg:col-start-4 lg:grid-cols-4 lg:gap-8">
          {skillCategories.map((cat, catIndex) => (
            <Reveal key={cat.category} delay={catIndex * 0.08}>
              <div className="border-t-2 border-charcoal pt-5">
                <h3 className="mb-5 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal">
                  <span className="h-2 w-2 bg-accent" aria-hidden="true" />
                  {cat.category}
                </h3>
                <ol className="space-y-0">
                  {cat.skills.map((skill, i) => (
                    <li
                      key={skill}
                      className="flex items-baseline gap-3 border-b border-silver/60 py-2.5 last:border-b-0"
                    >
                      <span className="font-mono text-[10px] text-slate">
                        {catIndex + 1}.{i + 1}
                      </span>
                      <span className="font-body text-body-sm text-charcoal">{skill}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
