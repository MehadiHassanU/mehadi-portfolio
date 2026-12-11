"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ProjectPreview } from "./ProjectPreview";
import { ProjectPlate } from "./ProjectPlate";
import type { Discipline, ProjectSummary } from "@/lib/projects";

type Filter = "All" | Discipline;
export type DisciplineFilter = Filter;

const FILTERS: Filter[] = ["All", "Product", "Data & ML", "Systems", "Algorithms", "Research"];

/**
 * The Archive: a typographic index with discipline filtering, animated
 * reflow, a cursor-following plate preview on desktop, and tap-to-expand
 * rows on mobile. Filter counts are announced politely.
 */
export function ArchiveIndex({
  projects,
  initialFilter = "All",
}: {
  projects: ProjectSummary[];
  /** Seeded from ?discipline= by the server page when present. */
  initialFilter?: DisciplineFilter;
}) {
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const [preview, setPreview] = useState<ProjectSummary | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 260, damping: 30, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 30, mass: 0.5 });

  const counts = useMemo(() => {
    const map = new Map<Filter, number>();
    map.set("All", projects.length);
    for (const p of projects) map.set(p.discipline, (map.get(p.discipline) ?? 0) + 1);
    return map;
  }, [projects]);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.discipline === filter)),
    [projects, filter]
  );

  const movePreview = (clientX: number, clientY: number, snap = false) => {
    const maxX = window.innerWidth - 340;
    const maxY = window.innerHeight - 280;
    const targetX = Math.max(16, Math.min(clientX + 28, maxX));
    const targetY = Math.max(16, Math.min(clientY - 60, maxY));
    if (snap) {
      // Keyboard focus: appear at the row, don't spring in from off-screen.
      // Jump the springs themselves — jumping only the source leaves the
      // spring values behind at their -400 origin.
      rawX.jump(targetX);
      rawY.jump(targetY);
      x.jump(targetX);
      y.jump(targetY);
    } else {
      rawX.set(targetX);
      rawY.set(targetY);
    }
  };

  const onListMouseMove = (e: React.MouseEvent) => movePreview(e.clientX, e.clientY);

  const mirrorFilterToUrl = (next: Filter) => {
    const url = new URL(window.location.href);
    if (next === "All") url.searchParams.delete("discipline");
    else url.searchParams.set("discipline", next);
    window.history.replaceState(null, "", url.toString());
  };

  const selectFilter = (next: Filter) => {
    setFilter(next);
    setExpanded(null);
    mirrorFilterToUrl(next);
  };

  return (
    <div>
      <ProjectPreview project={preview} x={x} y={y} />

      {/* Filter bar */}
      <div className="mb-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by discipline">
        {FILTERS.filter((f) => (counts.get(f) ?? 0) > 0).map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => selectFilter(f)}
              className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${
                active
                  ? "border-charcoal bg-charcoal text-swiss hover:bg-accent hover:border-accent"
                  : "border-silver text-slate hover:border-charcoal hover:text-charcoal"
              }`}
            >
              {f} <span className={active ? "text-silver" : "text-slate"}>{counts.get(f)}</span>
            </button>
          );
        })}
        <p aria-live="polite" className="ml-auto font-mono text-[11px] uppercase tracking-[0.18em] text-slate">
          <span className="sr-only">Showing</span> {filtered.length} project{filtered.length === 1 ? "" : "s"}
          {filter !== "All" && <span className="text-accent"> · {filter}</span>}
        </p>
      </div>

      <ul
        ref={listRef}
        onMouseMove={onListMouseMove}
        onMouseLeave={() => setPreview(null)}
        className="border-t-2 border-charcoal"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => {
            const isExpanded = expanded === project.slug;
            return (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-charcoal"
                onMouseEnter={(e) => {
                  movePreview(e.clientX, e.clientY);
                  setPreview(project);
                }}
                onFocus={(e) => {
                  // Keyboard focus has no cursor coordinates — park the
                  // preview at the row's right edge, clamped on screen.
                  const rect = e.currentTarget.getBoundingClientRect();
                  movePreview(rect.right - 340, rect.top + 24, true);
                  setPreview(project);
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setPreview(null);
                }}
              >
                <div className="group flex items-center gap-4 px-1 py-5 transition-colors hover:bg-silver/20 sm:gap-6 sm:px-3">
                  <span className="w-8 shrink-0 font-mono text-[12px] text-accent">
                    {project.number}
                  </span>
                  <Link
                    href={`/work/${project.slug}`}
                    transitionTypes={["nav-forward"]}
                    className="min-w-0 flex-1"
                  >
                    <span className="block font-display text-section font-medium leading-tight text-charcoal transition-colors group-hover:text-accent">
                      {project.title}
                    </span>
                    <span className="mt-0.5 block truncate font-body text-body-sm text-slate">
                      {project.subtitle}
                      <span className="sr-only"> — read the case study</span>
                    </span>
                  </Link>
                  <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.15em] text-slate md:block">
                    {project.discipline}
                  </span>
                  <span className="hidden shrink-0 font-mono text-[11px] text-slate sm:block">
                    {project.year}
                  </span>
                  <button
                    type="button"
                    className="shrink-0 border border-silver p-2 text-charcoal lg:hidden"
                    aria-expanded={isExpanded}
                    aria-label={isExpanded ? `Hide details for ${project.title}` : `Show details for ${project.title}`}
                    onClick={() => setExpanded(isExpanded ? null : project.slug)}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <ArrowUpRight
                    className="hidden h-5 w-5 shrink-0 text-slate transition-all group-hover:translate-x-0.5 group-hover:text-accent lg:block"
                    aria-hidden="true"
                  />
                </div>

                {isExpanded && (
                  <div className="px-4 pb-6 lg:hidden">
                    <ProjectPlate
                      project={{
                        slug: project.slug,
                        number: project.number,
                        title: project.title,
                        discipline: project.discipline,
                        year: project.year,
                      }}
                      variant="thumb"
                      className="mb-4"
                    />
                    <p className="font-body text-body-sm leading-relaxed text-slate">{project.description}</p>
                    <Link
                      href={`/work/${project.slug}`}
                      transitionTypes={["nav-forward"]}
                      className="mt-4 inline-flex items-center gap-2 bg-charcoal px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-swiss"
                    >
                      Read the case study
                    </Link>
                  </div>
                )}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      {filtered.length === 0 && (
        <p className="border-b border-charcoal py-16 text-center font-body text-body text-slate">
          No projects in this discipline yet.{" "}
          <button type="button" onClick={() => selectFilter("All")} className="text-charcoal underline underline-offset-4 hover:text-accent">
            Show all
          </button>
        </p>
      )}
    </div>
  );
}
