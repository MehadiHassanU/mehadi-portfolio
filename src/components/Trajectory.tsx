"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { SectionLabel } from "./SectionLabel";
import { Reveal } from "./motion/Reveal";

const stages = [
  { label: "COMPUTER SCIENCE", note: "The degree — B.Sc. CS&E at East West University." },
  { label: "DATA SCIENCE", note: "The major — models that hold up to a metric." },
  { label: "ARTIFICIAL INTELLIGENCE", note: "The fascination — agents, automation, applied ML." },
  { label: "REAL-WORLD PRODUCTS", note: "The habit — learning by building things that run." },
  { label: "TECHNOLOGY + BUSINESS", note: "The direction — systems that survive contact with a real business." },
] as const;

/**
 * Trajectory as a ruled timeline: a red line draws itself with scroll
 * progress down the left rail. Reduced motion renders it fully drawn.
 */
export function Trajectory({ number }: { number: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="trajectory" className="section" aria-label="Trajectory">
      <div className="editorial-grid">
        <SectionLabel number={number} label="TRAJECTORY" className="col-span-12 lg:col-span-3" />

        <div ref={ref} className="relative col-span-12 lg:col-span-9 lg:col-start-4">
          {/* Rail */}
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-silver" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent"
            style={{ scaleY: prefersReducedMotion ? 1 : scaleY }}
          />

          <ol className="relative">
            {stages.map((stage, index) => (
              <li key={stage.label} className="relative flex gap-6 pb-10 last:pb-0 sm:gap-8">
                <span
                  className={`relative z-10 mt-2 h-[15px] w-[15px] shrink-0 ${
                    index === stages.length - 1 ? "bg-accent" : "border-2 border-charcoal bg-swiss"
                  }`}
                  aria-hidden="true"
                />
                <Reveal delay={index * 0.05} className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                    <h3 className="font-display text-section font-medium leading-tight text-charcoal">
                      {stage.label}
                    </h3>
                    <span className="font-mono text-[11px] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1.5 font-body text-body-sm text-slate">{stage.note}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
