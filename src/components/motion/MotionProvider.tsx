"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * One place that decides how motion behaves for the whole site.
 * `reducedMotion="user"` makes every Motion animation respect
 * prefers-reduced-motion automatically; the CSS backstop in globals.css
 * covers the rest (ticker, view transitions, hover drift).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
