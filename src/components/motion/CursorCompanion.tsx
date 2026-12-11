"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * The red registration square that trails the pointer. Additive only —
 * the native cursor is never hidden, touch sees nothing, and reduced
 * motion removes it entirely.
 */
export function CursorCompanion() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 420, damping: 36, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 420, damping: 36, mass: 0.6 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest("a, button, input, [role='button'], [role='option']")));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReducedMotion, x, y]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120]"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 2.1 : 1,
          rotate: hovering ? 45 : 0,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-accent"
      />
    </motion.div>
  );
}
