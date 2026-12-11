import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "../SectionLabel";
import { LineReveal } from "../motion/LineReveal";
import { Reveal } from "../motion/Reveal";
import { ProjectRow } from "../ProjectRow";
import type { ProjectSummary } from "@/lib/projects";

/**
 * Selected Work on the cover: the featured three as large entries,
 * the rest acknowledged in a compact archive list so nothing is hidden
 * and an unfinished case study is not promoted as flagship work.
 */
export function SelectedWork({
  featured,
  rest,
  total,
}: {
  featured: ProjectSummary[];
  rest: ProjectSummary[];
  total: number;
}) {
  return (
    <section id="work" className="section" aria-labelledby="selected-heading">
      <div className="editorial-grid">
        <SectionLabel number="01" label="SELECTED WORK" className="col-span-12 lg:col-span-3" />

        <div className="col-span-12 lg:col-span-9 lg:col-start-4">
          <LineReveal id="selected-heading" as="h2" lines={["A FEW THINGS", "I’VE BUILT."]} className="mb-6" />
          <Reveal>
            <p className="max-w-xl font-body text-body-lg leading-relaxed text-slate">
              Projects from my Computer Science degree — full-stack products, machine learning,
              computer architecture, and algorithms, each followed from problem to outcome.
            </p>
          </Reveal>
        </div>

        <div className="col-span-12 mt-12 space-y-8 lg:col-span-9 lg:col-start-4">
          {featured.map((project) => (
            <ProjectRow key={project.slug} {...project} />
          ))}
        </div>

        {rest.length > 0 && (
          <div className="col-span-12 mt-14 lg:col-span-9 lg:col-start-4">
            <Reveal>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate">
                Also in the archive
              </p>
              <ul>
                {rest.map((p) => (
                  <li key={p.slug} className="border-b border-silver">
                    <Link
                      href={`/work/${p.slug}`}
                      transitionTypes={["nav-forward"]}
                      className="group flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3"
                    >
                      <span className="font-mono text-[11px] text-accent">{p.number}</span>
                      <span className="font-display text-body-lg font-medium text-charcoal transition-colors group-hover:text-accent">
                        {p.title}
                      </span>
                      <span className="font-body text-body-sm text-slate">{p.subtitle}</span>
                      <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                        {p.discipline} · {p.year}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        )}

        <div className="col-span-12 mt-10 lg:col-span-9 lg:col-start-4">
          <Reveal>
            <Link
              href="/work"
              transitionTypes={["nav-forward"]}
              className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:text-accent"
            >
              <span className="h-[2px] w-8 bg-accent" aria-hidden="true" />
              All {total} projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
