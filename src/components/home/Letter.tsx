import { ArrowRight, ArrowUpRight, GitBranch, Mail, Phone } from "lucide-react";
import { SectionLabel } from "../SectionLabel";
import { LineReveal } from "../motion/LineReveal";
import { Reveal } from "../motion/Reveal";
import { CopyEmail } from "./CopyEmail";
import { letter, profile } from "@/lib/site";

/**
 * The Letter — the closing department. Serif voice, signature, P.S.,
 * and the practical contact row with a copy-email action.
 */
export function Letter({
  number = "05",
  headingAs = "h2",
}: {
  number?: string;
  headingAs?: "h1" | "h2";
}) {
  return (
    <section id="letter" className="section" aria-labelledby="letter-heading">
      <div className="editorial-grid">
        <SectionLabel number={number} label="THE LETTER" className="col-span-12 lg:col-span-3" />

        <div className="col-span-12 lg:col-span-9 lg:col-start-4">
          <LineReveal id="letter-heading" as={headingAs} lines={[...letter.heading]} className="mb-10" />

          <Reveal>
            <div className="max-w-2xl">
              {letter.paragraphs.map((p) => (
                <p key={p} className="mb-6 font-serif text-serif-md leading-relaxed text-charcoal">
                  {p}
                </p>
              ))}
              <p className="font-serif text-serif-lg italic text-charcoal">{letter.signature}</p>
              <p className="mt-8 font-body text-body text-slate">{letter.ps}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              <span className="h-2 w-2 animate-pulse bg-accent" aria-hidden="true" />
              {profile.availability}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="swiss-card flex h-full items-center gap-4 px-5 py-6 sm:gap-6 sm:px-8">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-charcoal text-slate">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
                    Email
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-words font-body text-body-sm text-charcoal underline-offset-4 hover:text-accent hover:underline"
                  >
                    {profile.email}
                  </a>
                </span>
                <CopyEmail email={profile.email} />
              </div>
            </Reveal>

            {[
              {
                label: "LinkedIn",
                value: "linkedin.com/in/mehadihassanu",
                href: profile.linkedin,
                icon: ArrowUpRight,
                external: true,
              },
              {
                label: "GitHub",
                value: "github.com/MehadiHassanU",
                href: profile.github,
                icon: GitBranch,
                external: true,
              },
              {
                label: "Phone",
                value: profile.phoneDisplay,
                href: profile.phoneHref,
                icon: Phone,
                external: false,
              },
            ].map((link, i) => (
              <Reveal key={link.label} delay={0.1 + i * 0.06}>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="swiss-card group flex h-full items-center gap-4 px-5 py-6 sm:gap-6 sm:px-8"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-charcoal text-slate transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-swiss">
                    <link.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-slate">
                      {link.label}
                    </span>
                    <span className="break-words font-body text-body-sm text-charcoal">
                      {link.value}
                      {link.external && <span className="sr-only"> (opens in new tab)</span>}
                    </span>
                  </span>
                  <ArrowRight
                    className="ml-auto h-5 w-5 shrink-0 text-slate transition-all group-hover:translate-x-1 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
