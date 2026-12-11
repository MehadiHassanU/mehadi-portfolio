"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * A hairline that is drawn in, like ink being ruled across the page.
 * `scaleX` from the left edge; compositor-friendly only.
 */
export function InkRule({
  className = "",
  colorClass = "bg-charcoal",
  delay = 0,
}: {
  className?: string;
  colorClass?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${colorClass} ${className}`}
      initial={prefersReducedMotion ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay }}
    />
  );
}
