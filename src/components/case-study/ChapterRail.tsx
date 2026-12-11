"use client";

import { useEffect, useState } from "react";

export interface ChapterRef {
  id: string;
  label: string;
}

/**
 * Sticky chapter rail for case studies. Active chapter follows the
 * reader via IntersectionObserver. Desktop: vertical rail. Mobile: a
 * horizontal strip that sticks under the header.
 */
export function ChapterRail({ chapters }: { chapters: ChapterRef[] }) {
  const [active, setActive] = useState(chapters[0]?.id);

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [chapters]);

  if (chapters.length === 0) return null;

  const linkClass = (id: string) =>
    `flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
      active === id ? "text-accent" : "text-slate hover:text-charcoal"
    }`;

  return (
    <>
      <nav aria-label="Case study chapters" className="sticky top-24 hidden lg:block">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate">
          Chapters
        </p>
        <ol className="space-y-4">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className={linkClass(c.id)} aria-current={active === c.id ? "true" : undefined}>
                <span
                  className={`h-px transition-all duration-300 ${
                    active === c.id ? "w-8 bg-accent" : "w-4 bg-cool"
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {String(i + 1).padStart(2, "0")} · {c.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <nav
        aria-label="Case study chapters"
        className="sticky top-16 z-40 -mx-6 overflow-x-auto border-b border-silver bg-swiss/95 px-6 py-3 backdrop-blur-sm md:-mx-12 md:px-12 lg:hidden"
      >
        <ol className="flex min-w-max gap-6">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className={linkClass(c.id)} aria-current={active === c.id ? "true" : undefined}>
                {String(i + 1).padStart(2, "0")} · {c.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
