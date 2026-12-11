"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { setEditionNight } from "../edition/EditionToggle";

export const PRINT_CV_FLAG = "mehadi-print-cv";
import { ArrowUpRight, CornerDownLeft } from "lucide-react";
import { profile } from "@/lib/site";
import type { ProjectSummary } from "@/lib/projects";

export interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  projects: ProjectSummary[];
}

/**
 * A command list, not a search engine: routes, the seven projects, and a
 * handful of actions. No MDX prose ships to the client. Keyboard model is
 * the standard combobox one — arrows move, Enter runs, Escape closes,
 * focus returns to the trigger.
 */
export function CommandPalette({ open, onClose, projects }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const navigate = useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router]
  );

  const items = useMemo<PaletteItem[]>(() => {
    const go: PaletteItem[] = [
      { id: "go-home", group: "Go to", label: "Cover", hint: "Home", keywords: "home cover top start", run: () => navigate("/") },
      { id: "go-work", group: "Go to", label: "Selected Work", hint: "Home · 01", keywords: "work projects featured home", run: () => navigate("/#work") },
      { id: "go-archive", group: "Go to", label: "The Archive", hint: "All projects", keywords: "work archive all projects index", run: () => navigate("/work") },
      { id: "go-now", group: "Go to", label: "Now", hint: "Home · 02", keywords: "now current studying building exploring", run: () => navigate("/#now") },
      { id: "go-practice", group: "Go to", label: "Practice", hint: "Home · 03", keywords: "experience practice job founder synistic farabi hospital", run: () => navigate("/#practice") },
      { id: "go-offclock", group: "Go to", label: "Off the Clock", hint: "Home · 04", keywords: "beyond code music cars travel ideas hobbies", run: () => navigate("/#beyond") },
      { id: "go-letter", group: "Go to", label: "The Letter", hint: "Contact", keywords: "letter contact email talk hello", run: () => navigate("/#letter") },
      { id: "go-background", group: "Go to", label: "Background", hint: "The longer version", keywords: "background about trajectory skills education", run: () => navigate("/background") },
      { id: "go-cv", group: "Go to", label: "CV", hint: "Tear-out", keywords: "cv resume curriculum vitae print", run: () => navigate("/cv") },
      { id: "go-contact", group: "Go to", label: "Write to Me", hint: "Contact page", keywords: "contact email phone linkedin github", run: () => navigate("/contact") },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      group: "Projects",
      label: p.title,
      hint: `${p.number} · ${p.discipline} · ${p.year}`,
      keywords: `${p.slug} ${p.discipline} ${p.category} ${p.tech.join(" ")}`.toLowerCase(),
      run: () => navigate(`/work/${p.slug}`),
    }));

    const actions: PaletteItem[] = [
      {
        id: "act-edition",
        group: "Actions",
        label: "Toggle Night Edition",
        hint: "Paper / Ink",
        keywords: "night dark edition theme toggle paper ink",
        run: () => {
          onClose();
          setEditionNight(document.documentElement.dataset.theme !== "night");
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: "Copy Email Address",
        hint: profile.email,
        keywords: "copy email address clipboard mail",
        run: async () => {
          onClose();
          try {
            await navigator.clipboard.writeText(profile.email);
          } catch {
            window.location.href = `mailto:${profile.email}`;
          }
        },
      },
      {
        id: "act-print-cv",
        group: "Actions",
        label: "Print CV",
        hint: "A4 tear-out",
        keywords: "print cv pdf download resume",
        run: () => {
          onClose();
          // The header prints once /cv has actually arrived (see Header) —
          // never on a timer against a maybe-navigated page.
          try {
            sessionStorage.setItem(PRINT_CV_FLAG, "1");
          } catch {
            /* print flag is best-effort */
          }
          router.push("/cv");
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub",
        hint: "@MehadiHassanU",
        keywords: "github code repositories external",
        run: () => {
          onClose();
          window.open(profile.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        hint: "in/mehadihassanu",
        keywords: "linkedin profile social external",
        run: () => {
          onClose();
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-top",
        group: "Actions",
        label: "Back to Top",
        keywords: "top scroll start back",
        run: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ];

    return [...go, ...projectItems, ...actions];
  }, [projects, navigate, onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const words = q.split(/\s+/);
    return items.filter((item) => {
      const haystack = `${item.label} ${item.hint ?? ""} ${item.keywords}`.toLowerCase();
      return words.every((w) => haystack.includes(w));
    });
  }, [items, query]);

  // This component mounts fresh on every open (the header renders it
  // conditionally), so query/activeIndex already start reset. Resetting
  // the active row when the query changes uses the render-adjustment
  // pattern React recommends instead of an effect.
  const [prevQuery, setPrevQuery] = useState(query);
  if (query !== prevQuery) {
    setPrevQuery(query);
    setActiveIndex(0);
  }

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        // Single tabbable surface (the input; options are tabIndex=-1 and
        // driven by arrows). Keep focus inside the dialog, always.
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        filtered[activeIndex]?.run();
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, filtered, activeIndex, onClose]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  let lastGroup = "";

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <button
        type="button"
        aria-label="Close command palette"
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="swiss-card relative w-full max-w-xl shadow-[8px_8px_0_0_var(--swiss-red)]">
        <div className="flex items-center gap-3 border-b border-charcoal px-5 py-4">
          <span className="w-2.5 h-2.5 bg-accent shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Go to a section, a project, an action…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={filtered[activeIndex] ? `palette-${filtered[activeIndex].id}` : undefined}
            autoComplete="off"
            className="w-full bg-transparent font-body text-body text-charcoal placeholder:text-slate outline-none"
          />
          <kbd className="hidden sm:inline-block border border-silver px-1.5 py-0.5 font-mono text-[10px] text-slate">
            ESC
          </kbd>
        </div>

        <ul
          id="palette-list"
          ref={listRef}
          role="listbox"
          aria-label="Commands"
          className="max-h-[50vh] overflow-y-auto py-2"
        >
          {filtered.map((item, index) => {
            const isActive = index === activeIndex;
            const groupHeader =
              item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {groupHeader && (
                  <p className="px-5 pt-3 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate" role="presentation">
                    {groupHeader}
                  </p>
                )}
                <button
                  type="button"
                  id={`palette-${item.id}`}
                  data-index={index}
                  tabIndex={-1}
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => item.run()}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-2.5 text-left transition-colors ${
                    isActive ? "bg-charcoal text-swiss" : "text-charcoal"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="font-body text-body-sm truncate">{item.label}</span>
                    {isActive && <CornerDownLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  </span>
                  {item.hint && (
                    <span
                      className={`flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] shrink-0 ${
                        isActive ? "text-silver" : "text-slate"
                      }`}
                    >
                      {item.hint}
                      {item.id.startsWith("act-github") && <ArrowUpRight className="w-3 h-3" aria-hidden="true" />}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li className="px-5 py-8 text-center font-body text-body-sm text-slate" role="option" aria-selected="false">
              Nothing matches “{query}”. Try a project name or “cv”.
            </li>
          )}
        </ul>

        <p className="border-t border-silver px-5 py-3 font-mono text-[10px] uppercase tracking-[0.15em] text-slate">
          ↑↓ Navigate · ↵ Select · Esc Close
        </p>
      </div>
    </div>
  );
}
