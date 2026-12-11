"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { GitBranch, Link as LinkIcon, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EditionToggle } from "./edition/EditionToggle";
import { ScrollProgress } from "./motion/ScrollProgress";
import { issue, nav, profile } from "@/lib/site";
import type { ProjectSummary } from "@/lib/projects";

const CommandPalette = dynamic(
  () => import("./command/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);

interface HeaderProps {
  projects?: ProjectSummary[];
}

export function Header({ projects = [] }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Palette "Print CV": print only once /cv has actually arrived.
  useEffect(() => {
    if (pathname !== "/cv") return;
    try {
      if (sessionStorage.getItem("mehadi-print-cv") === "1") {
        sessionStorage.removeItem("mehadi-print-cv");
        window.print();
      }
    } catch {
      /* sessionStorage unavailable — print simply does not auto-fire */
    }
  }, [pathname]);

  // ⌘K / Ctrl-K opens the palette from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const closePalette = () => {
    setPaletteOpen(false);
    // The search trigger is hidden below sm — focusing a hidden button
    // drops focus to <body>. Fall back to the menu button where needed.
    const trigger = searchButtonRef.current;
    if (trigger && trigger.offsetParent !== null) {
      trigger.focus();
    } else {
      menuButtonRef.current?.focus();
    }
  };

  // Mobile menu: Escape closes, page behind must not scroll, focus is
  // trapped inside the panel and restored to the button on exit
  // (AnimatePresence.onExitComplete — restoring earlier gets undone).
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
      if (event.key === "Tab" && menuPanelRef.current) {
        const focusable = menuPanelRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])"
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuPanelRef.current?.querySelector<HTMLElement>("button")?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  // Palette: lock scroll and inert everything underneath — main,
  // header chrome and footer alike. The palette itself renders outside
  // <header> (sibling in the fragment), so it stays interactive.
  useEffect(() => {
    if (!paletteOpen) return;
    const inertables = [
      document.getElementById("main-content"),
      document.querySelector(".site-header"),
      document.querySelector(".site-footer"),
    ].filter((el): el is HTMLElement & { inert?: boolean } => el !== null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inertables.forEach((el) => {
      el.inert = true;
    });
    return () => {
      document.body.style.overflow = previousOverflow;
      inertables.forEach((el) => {
        el.inert = false;
      });
    };
  }, [paletteOpen]);

  return (
    <>
      <ScrollProgress />
      <header
        className={`site-header site-header-vt fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-swiss/95 backdrop-blur-sm border-b border-charcoal" : "bg-transparent"
        }`}
        role="banner"
      >
        <nav
          className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-6 md:px-12 lg:h-20 lg:px-16"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3"
            aria-label="MD. Mehadi Hassan — Home"
            transitionTypes={["nav-back"]}
          >
            <span className="h-3 w-3 shrink-0 bg-accent" aria-hidden="true" />
            <span className="whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal transition-colors group-hover:text-accent">
              {profile.shortName}
            </span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => {
              const route = item.href.split("#")[0] || "/";
              const isCurrent = route !== "/" && pathname === route;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  transitionTypes={["nav-forward"]}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`relative whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-accent after:transition-all hover:after:w-full ${
                    isCurrent ? "text-accent after:w-full" : "text-slate hover:text-accent after:w-0"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-4 sm:gap-5">
            <button
              ref={searchButtonRef}
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-haspopup="dialog"
              className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-slate transition-colors hover:text-accent sm:inline-flex"
            >
              <span className="sr-only">Open command palette</span>
              <Search className="h-4 w-4" aria-hidden="true" />
              <kbd className="border border-silver px-1.5 py-0.5 text-[10px]">⌘K</kbd>
            </button>
            <span className="hidden md:inline-block">
              <EditionToggle />
            </span>
            <span className="hidden items-center gap-4 lg:flex" aria-hidden={false}>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate transition-colors hover:text-accent"
                aria-label="GitHub"
              >
                <GitBranch className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate transition-colors hover:text-accent"
                aria-label="LinkedIn"
              >
                <LinkIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </span>
            <button
              ref={menuButtonRef}
              className="p-2 text-charcoal transition-colors hover:text-accent lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {paletteOpen && (
        <CommandPalette open={paletteOpen} onClose={closePalette} projects={projects} />
      )}

      <AnimatePresence onExitComplete={() => menuButtonRef.current?.focus()}>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            ref={menuPanelRef}
            className="fixed inset-0 z-[105] flex flex-col bg-swiss px-6 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Contents — navigation menu"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate">
                Contents · {issue.number} · {issue.year}
              </span>
              <button
                className="p-2 text-charcoal transition-colors hover:text-accent"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-8 w-8" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center gap-2">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    transitionTypes={["nav-forward"]}
                    className="group flex items-baseline gap-4 border-b border-silver py-4"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                    <span className="font-display text-display-md font-medium text-charcoal transition-colors group-hover:text-accent">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-charcoal pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setPaletteOpen(true);
                }}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-slate hover:text-accent"
              >
                <Search className="h-4 w-4" aria-hidden="true" /> Search · ⌘K
              </button>
              <EditionToggle />
              <div className="flex items-center gap-5">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-slate hover:text-accent" aria-label="GitHub">
                  <GitBranch className="h-6 w-6" aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate hover:text-accent" aria-label="LinkedIn">
                  <LinkIcon className="h-6 w-6" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
