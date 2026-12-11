import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ChapterRail } from "./ChapterRail";
import { InkRule } from "../motion/InkRule";
import { Reveal } from "../motion/Reveal";
import { ProjectPlate } from "../work/ProjectPlate";
import { firstSentence, type ProjectMeta, type ProjectSummary } from "@/lib/projects";

interface CaseStudySpreadProps {
  meta: ProjectMeta;
  slug: string;
  number: string;
  previous?: ProjectSummary;
  next?: ProjectSummary;
}

const baseChapters = [
  { id: "problem", label: "Problem", title: "THE PROBLEM", key: "problem" },
  { id: "approach", label: "Approach", title: "THE APPROACH", key: "approach" },
  { id: "implementation", label: "Implementation", title: "IMPLEMENTATION", key: "implementation" },
  { id: "outcome", label: "Outcome", title: "THE OUTCOME", key: "outcome" },
  { id: "learning", label: "Learning", title: "WHAT IT TAUGHT ME", key: "learning" },
] as const;

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-silver py-3 last:border-b-0">
      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate">{label}</dt>
      <dd className="text-right font-body text-body-sm font-medium text-charcoal">{value}</dd>
    </div>
  );
}

/**
 * A case study as a magazine spread: spec sheet and generated plate up
 * top, a pull quote and (where real) a metric specimen, then chapters
 * with a sticky rail. Empty chapters are omitted entirely — no blank
 * spreads, no invented copy.
 */
export function CaseStudySpread({ meta, slug, number, previous, next }: CaseStudySpreadProps) {
  const chapters = baseChapters
    .map((c) => ({ ...c, content: meta[c.key as keyof typeof meta] as string }))
    .filter((c) => typeof c.content === "string" && c.content.trim().length > 0);

  const pullQuote = meta.pullQuote ?? firstSentence(meta.outcome || meta.learning || meta.description);
  const [cover, ...restImages] = meta.images ?? [];

  return (
    <article className="py-14 lg:py-20">
      <div className="editorial-grid">
        {/* Header: title block + plate */}
        <div className="col-span-12 lg:col-span-4">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate">
              <span className="text-accent">{number}</span> / Project — {meta.discipline ?? meta.category}
            </p>
            <h1 className="mt-4 break-words font-display text-display-md font-medium leading-[1.02] text-charcoal">
              {meta.title}
            </h1>
            <p className="mt-3 font-serif text-serif-md italic text-slate">{meta.subtitle}</p>
            <p className="mt-6 font-body text-body leading-relaxed text-slate">{meta.description}</p>

            <dl className="mt-8 border-t border-charcoal">
              <SpecRow label="Year" value={meta.year} />
              <SpecRow label="Discipline" value={meta.discipline ?? meta.category} />
              <SpecRow label="Category" value={meta.category} />
              <SpecRow label="Status" value={meta.featured ? "Featured" : "Completed"} />
              {meta.team && meta.team.length > 0 && (
                <SpecRow label="Team" value={meta.team.join(", ")} />
              )}
              <SpecRow label="Tech" value={meta.tech.join(", ")} />
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              {meta.github && (
                <a
                  href={meta.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-charcoal px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.15em] text-charcoal transition-colors hover:border-accent hover:text-accent"
                >
                  View on GitHub<span className="sr-only"> — {meta.title}, opens in new tab</span>{" "}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {meta.demo && (
                <a
                  href={meta.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-charcoal px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.15em] text-swiss transition-colors hover:bg-accent"
                >
                  Live Demo<span className="sr-only"> — {meta.title}, opens in new tab</span>{" "}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="col-span-12 mt-12 lg:col-span-8 lg:col-start-5 lg:mt-0">
          <div className="project-plate">
            <ProjectPlate
              project={{ slug, number, title: meta.title, discipline: meta.discipline ?? "Product", year: meta.year }}
              variant="hero"
              shared
            />
          </div>
          {cover && (
            <figure className="swiss-frame mt-6 overflow-hidden bg-swiss">
              <div className="relative aspect-[16/9]">
                <Image
                  src={cover}
                  alt={`${meta.title} — production interface`}
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="border-t border-silver px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                {meta.title} — production interface
              </figcaption>
            </figure>
          )}
          {restImages.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {restImages.map((src, i) => (
                <figure key={src} className="swiss-frame overflow-hidden bg-swiss">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={src}
                      alt={`${meta.title} — interface detail ${i + 2}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </figure>
              ))}
            </div>
          )}
        </Reveal>

        {/* Pull quote + metric specimen */}
        <div className="col-span-12 mt-16 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <blockquote className="border-l-[3px] border-accent pl-6 lg:pl-8">
              <p className="font-serif text-serif-xl italic leading-snug text-charcoal">“{pullQuote}”</p>
            </blockquote>
          </Reveal>
          {meta.metric && (
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="swiss-frame h-full bg-swiss p-6 lg:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate">
                  Result specimen
                </p>
                <p className="mt-3 font-display text-display-md font-medium leading-none text-charcoal">
                  {meta.metric.value}
                </p>
                <p className="mt-3 font-body text-body-sm leading-relaxed text-slate">{meta.metric.label}</p>
              </div>
            </Reveal>
          )}
        </div>

        {/* Chapters with rail inside one wrapper: the sticky rail (both
            the desktop rail and the mobile strip) can only travel while
            its parent box scrolls past it, so rail + chapters must share
            this container at every breakpoint. */}
        <div className="relative col-span-12 mt-16 grid grid-cols-1 lg:mt-24 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-3">
            <ChapterRail chapters={chapters.map((c) => ({ id: c.id, label: c.label }))} />
          </div>
          <div className="mt-10 space-y-20 lg:col-span-9 lg:col-start-4 lg:mt-0 lg:space-y-24">
          {chapters.map((chapter, i) => (
            <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-heading`}>
              <Reveal>
                <div className="mb-6 flex items-center gap-4">
                  <span className="font-mono text-[12px] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2
                    id={`${chapter.id}-heading`}
                    className="font-display text-section font-medium uppercase tracking-tight text-charcoal"
                  >
                    {chapter.title}
                  </h2>
                </div>
                <InkRule colorClass="bg-silver" className="mb-7" />
                <div className="max-w-3xl space-y-5">
                  {chapter.content.split(/\n{2,}/).map((para, pi) => (
                    <p key={pi} className="font-body text-body leading-relaxed text-slate">
                      {para}
                    </p>
                  ))}
                </div>
              </Reveal>
            </section>
          ))}
          </div>
        </div>

        {/* Previous / Next */}
        <nav
          aria-label="More projects"
          className="col-span-12 mt-24 border-t-2 border-charcoal pt-10 lg:col-span-10 lg:col-start-3"
        >
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate">
                Previous project
              </p>
              {previous ? (
                <Link
                  href={`/work/${previous.slug}`}
                  transitionTypes={["nav-back"]}
                  className="group inline-flex items-baseline gap-3 font-display text-section font-medium text-charcoal transition-colors hover:text-accent"
                >
                  <ArrowLeft className="h-6 w-6 shrink-0 self-center transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                  <span>
                    {previous.title}
                    <span className="block font-body text-body-sm font-normal text-slate sm:inline">
                      {" "}— {previous.subtitle}
                    </span>
                  </span>
                </Link>
              ) : (
                <Link
                  href="/work"
                  transitionTypes={["nav-back"]}
                  className="group inline-flex items-baseline gap-3 font-display text-section font-medium text-charcoal transition-colors hover:text-accent"
                >
                  <ArrowLeft className="h-6 w-6 shrink-0 self-center transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                  The Archive
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate">
                Next project
              </p>
              {next ? (
                <Link
                  href={`/work/${next.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="group inline-flex items-baseline gap-3 font-display text-section font-medium text-charcoal transition-colors hover:text-accent"
                >
                  <span>
                    {next.title}
                    <span className="block font-body text-body-sm font-normal text-slate sm:inline">
                      {" "}— {next.subtitle}
                    </span>
                  </span>
                  <ArrowRight className="h-6 w-6 shrink-0 self-center transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/work"
                  transitionTypes={["nav-forward"]}
                  className="group inline-flex items-baseline gap-3 font-display text-section font-medium text-charcoal transition-colors hover:text-accent"
                >
                  <span>
                    View all work
                    <span className="block font-body text-body-sm font-normal text-slate sm:inline"> — the full archive</span>
                  </span>
                  <ArrowRight className="h-6 w-6 shrink-0 self-center transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </nav>
      </div>
    </article>
  );
}
