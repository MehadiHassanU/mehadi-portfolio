"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="inline-flex h-10 w-10 items-center justify-center border border-charcoal text-slate transition-colors hover:border-accent hover:bg-accent hover:text-swiss"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
