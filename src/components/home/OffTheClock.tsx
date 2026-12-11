"use client";

import { SectionLabel } from "../SectionLabel";
import { LineReveal } from "../motion/LineReveal";
import { Reveal } from "../motion/Reveal";

const listItems = [
  {
    n: "02",
    label: "Cars",
    description:
      "Car reviews, automotive design, engineering, and the stories behind interesting machines.",
  },
  {
    n: "03",
    label: "Travel",
    description: "Travel vlogs, discovering new places, and imagining future destinations.",
  },
  {
    n: "04",
    label: "Ideas",
    description:
      "Business ideas, product concepts, and the occasional late-night thought that might turn into something worth building.",
  },
] as const;

function VinylPlate() {
  return (
    <figure className="swiss-frame relative overflow-hidden bg-swiss" aria-label="Vinyl record plate">
      <div className="flex aspect-square items-center justify-center p-8">
        <svg viewBox="0 0 200 200" className="h-full w-full max-w-[280px]" role="img" aria-hidden="true">
          {[92, 78, 64, 50, 36, 24].map((r, i) => (
            <circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke={i === 0 ? "var(--swiss-charcoal)" : "var(--silver-gray)"}
              strokeWidth={i === 0 ? 1.5 : 1}
              className="plate-draw"
            />
          ))}
          <circle cx="100" cy="100" r="14" fill="var(--swiss-red)" />
          <circle cx="100" cy="100" r="3" fill="var(--swiss-white)" />
          <line x1="100" y1="100" x2="178" y2="44" stroke="var(--swiss-charcoal)" strokeWidth="1.25" />
        </svg>
      </div>
      <figcaption className="flex items-center justify-between border-t border-silver px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
          01 — Music, on loop
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">33⅓</span>
      </figcaption>
    </figure>
  );
}

/**
 * Off the Clock — the culture department. Music leads as a feature with
 * its plate; cars, travel and ideas follow as a numbered ledger.
 */
export function OffTheClock() {
  return (
    <section id="beyond" className="section" aria-labelledby="beyond-heading">
      <div className="editorial-grid">
        <SectionLabel number="04" label="OFF THE CLOCK" className="col-span-12 lg:col-span-3" />

        <div className="col-span-12 lg:col-span-9 lg:col-start-4">
          <LineReveal id="beyond-heading" as="h2" lines={["NOT ONLY", "CODE."]} className="mb-6" />
          <Reveal>
            <p className="max-w-xl font-body text-body-lg leading-relaxed text-slate">
              Technology is a big part of what I do, but it isn’t all I am.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <div className="project-plate">
                <VinylPlate />
              </div>
              <p className="mt-5 font-serif text-serif-md italic leading-relaxed text-charcoal">
                Singing, listening to music, and discovering new sounds.
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              {listItems.map((item, i) => (
                <Reveal key={item.n} delay={0.08 * (i + 1)}>
                  <article className="group border-t border-charcoal py-6 first:border-t-0 first:pt-0 lg:first:pt-0">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-accent">{item.n}</span>
                      <h3 className="font-display text-section font-medium text-charcoal transition-colors group-hover:text-accent">
                        {item.label}
                      </h3>
                    </div>
                    <p className="mt-2 max-w-md pl-9 font-body text-body-sm leading-relaxed text-slate">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
