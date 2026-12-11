"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Reading-progress hairline pinned to the top of the viewport. */
export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[95] h-[2px] origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}
