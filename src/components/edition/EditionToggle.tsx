"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export const THEME_STORAGE_KEY = "mehadi-edition";

/**
 * Night Edition toggle. The state lives on <html data-theme> (set before
 * paint by the inline script in the root layout), so this button only has
 * to flip the attribute, persist it, and announce the change. Chart/
 * plate colours are unaffected — they are the same seven colours.
 */
export function EditionToggle({ compact = false }: { compact?: boolean }) {
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const sync = () => setIsNight(document.documentElement.dataset.theme === "night");
    sync();
    window.addEventListener("edition-change", sync);
    return () => window.removeEventListener("edition-change", sync);
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme !== "night";
    if (next) {
      root.dataset.theme = "night";
      root.style.colorScheme = "dark";
    } else {
      delete root.dataset.theme;
      root.style.colorScheme = "light";
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "night" : "day");
    } catch {
      /* private mode — the toggle simply will not persist */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", next ? "#252525" : "#F7F7F5");
    window.dispatchEvent(new Event("edition-change"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isNight}
      aria-label={isNight ? "Switch to the day edition" : "Switch to the night edition"}
      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-slate hover:text-accent transition-colors"
    >
      {isNight ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
      {!compact && <span>{isNight ? "Day" : "Night"}</span>}
    </button>
  );
}
