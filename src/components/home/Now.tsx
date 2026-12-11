"use client";

import { useSyncExternalStore } from "react";
import { SectionLabel } from "../SectionLabel";
import { LineReveal } from "../motion/LineReveal";
import { Reveal } from "../motion/Reveal";
import { nowItems, profile } from "@/lib/site";

function formatDhakaTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: profile.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function subscribeToSecond(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/**
 * Live Dhaka time. useSyncExternalStore keeps SSR/hydration honest:
 * the server snapshot is null, the client supplies the ticking value.
 */
function DhakaClock() {
  const time = useSyncExternalStore(subscribeToSecond, formatDhakaTime, () => null);

  return (
    <span aria-label={time ? `Local time in Dhaka: ${time}` : undefined}>
      {time ?? "--:--:--"} <span className="text-slate">DHAKA</span>
    </span>
  );
}

/**
 * "Now" — the living page of the issue. Studying, building, exploring,
 * based. The clock is client-only with a mounted guard so SSR text never
 * mismatches hydration.
 */
export function Now() {
  return (
    <section id="now" className="section" aria-labelledby="now-heading">
      <div className="editorial-grid">
        <SectionLabel number="02" label="NOW" className="col-span-12 lg:col-span-3" />

        <div className="col-span-12 lg:col-span-9 lg:col-start-4">
          <LineReveal id="now-heading" as="h2" lines={["THE CURRENT", "ISSUE."]} className="mb-6" />
          <Reveal>
            <p className="max-w-xl font-body text-body-lg leading-relaxed text-slate">
              What I’m working on, learning, and where I’m doing it — updated as it changes.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {nowItems.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <article className="swiss-card-soft flex h-full flex-col p-6">
                  <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate">
                    <span className="h-2 w-2 bg-accent" aria-hidden="true" />
                    {item.label}
                  </p>
                  <h3 className="mb-3 font-serif text-serif-lg italic text-charcoal">{item.value}</h3>
                  <p className="font-body text-body-sm leading-relaxed text-slate">{item.note}</p>
                  {item.label === "Based" && (
                    <p className="mt-5 border-t border-silver pt-4 font-mono text-[13px] tracking-[0.08em] text-charcoal">
                      <DhakaClock />
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="mt-8 font-serif text-serif-md italic text-slate">
              This section changes as I do.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
