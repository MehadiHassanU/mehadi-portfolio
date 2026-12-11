"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { ProjectPlate } from "./ProjectPlate";
import type { ProjectSummary } from "@/lib/projects";

/**
 * The floating plate preview that trails the cursor over the archive.
 * Fine pointers only; reduced motion and touch get the inline
 * focus/expand plate instead — the preview is never the only path
 * to the information.
 */
export function ProjectPreview({
  project,
  x,
  y,
}: {
  project: ProjectSummary | null;
  x: ReturnType<typeof useSpring>;
  y: ReturnType<typeof useSpring>;
}) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  if (!project || !finePointer || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[85] hidden lg:block"
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-[300px] shadow-[10px_10px_0_0_var(--swiss-red)]">
        <ProjectPlate
          project={{
            slug: project.slug,
            number: project.number,
            title: project.title,
            discipline: project.discipline,
            year: project.year,
          }}
          variant="thumb"
        />
      </div>
    </motion.div>
  );
}
