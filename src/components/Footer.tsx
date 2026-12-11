import { GitBranch, Link as LinkIcon, Mail, Phone } from "lucide-react";
import { EditionToggle } from "./edition/EditionToggle";
import { BackToTop } from "./BackToTop";
import { colophon, issue, profile } from "@/lib/site";

const socials = [
  { href: profile.github, label: "GitHub", icon: GitBranch, external: true },
  { href: profile.linkedin, label: "LinkedIn", icon: LinkIcon, external: true },
  { href: profile.phoneHref, label: "Phone", icon: Phone, external: false },
  { href: `mailto:${profile.email}`, label: "Email", icon: Mail, external: false },
] as const;

export function Footer() {
  return (
    <footer className="site-footer border-t border-charcoal" role="contentinfo">
      <div className="h-1 bg-accent" aria-hidden="true" />

      <div className="editorial-grid items-start py-10 lg:py-12">
        <div className="col-span-12 lg:col-span-4">
          <div className="mb-2 flex items-center gap-3">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal">
              {profile.shortName}
            </p>
          </div>
          <p className="font-body text-body-sm text-slate">
            Computer Science · AI · Data · Business
          </p>
        </div>

        <div className="col-span-12 mt-8 lg:col-span-4 lg:col-start-6 lg:mt-0">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-slate">
            {issue.title} — {issue.number} · {issue.year}
            <br />
            {issue.setIn}
            <br />
            {colophon.builtWith}
          </p>
        </div>

        <div className="col-span-12 mt-8 flex flex-wrap items-center gap-3 lg:col-span-3 lg:col-start-10 lg:mt-0 lg:justify-end">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={`${s.label} — ${profile.name}`}
              className="flex h-10 w-10 items-center justify-center border border-charcoal text-slate transition-colors hover:border-accent hover:bg-accent hover:text-swiss"
            >
              <s.icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-silver">
        <div className="editorial-grid items-center py-5">
          <p className="col-span-12 font-mono text-[10px] uppercase tracking-[0.18em] text-slate lg:col-span-6">
            {colophon.rights.replace("{year}", String(new Date().getFullYear()))}
          </p>
          <div className="col-span-12 mt-4 flex items-center gap-5 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:justify-end">
            <EditionToggle />
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
