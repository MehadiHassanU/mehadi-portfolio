"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * The typographic portrait: an MH monogram made of registration dots,
 * drifting slowly against the scroll. No photograph needed — the name
 * is the portrait. Decorative; the person's name is in the heading.
 */
export function AuthorPlate() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [16, -16]);

  return (
    <motion.figure
      ref={ref}
      style={{ y }}
      className="swiss-frame relative overflow-hidden bg-swiss"
      aria-label="Typographic portrait plate"
    >
      <div className="flex aspect-[4/5] items-center justify-center px-6">
        <span
          aria-hidden="true"
          className="author-dots select-none font-display text-[clamp(5.5rem,14vw,9rem)] font-medium leading-none"
        >
          MH
        </span>
      </div>
      <figcaption className="flex items-center justify-between border-t border-silver px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
          Fig. 01 — The Author
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          Dhaka
        </span>
      </figcaption>
      <span className="sr-only">A dot-matrix monogram reading MH, the author’s initials.</span>
    </motion.figure>
  );
}
