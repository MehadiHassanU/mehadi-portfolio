"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Sets a heading line-by-line with a mask, like type being laid into the
 * measure. The inner span carries bottom padding so Instrument Serif
 * descenders (used elsewhere) are never clipped by the mask.
 */
export function LineReveal({
  lines,
  as = "h2",
  id,
  sizeClass = "text-display-lg",
  className = "",
  stagger = 0.1,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  id?: string;
  sizeClass?: string;
  className?: string;
  stagger?: number;
}) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const Tag = motion[as] as typeof motion.h2;

  return (
    <Tag
      id={id}
      className={`${sizeClass} font-display font-medium text-charcoal leading-[0.98] ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : stagger } },
      }}
    >
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="block"
            variants={{
              hidden: { opacity: 0, y: prefersReducedMotion ? 0 : "110%" },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {line as ReactNode}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
