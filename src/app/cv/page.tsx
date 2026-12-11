import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PrintButton } from "@/components/PrintButton";
import { getProjectSummaries } from "@/lib/projects";
import { skillCategories } from "@/lib/skills";
import { issue, practice, profile } from "@/lib/site";
import "./print.css";

export const metadata: Metadata = {
  title: "CV — MD. Mehadi Hassan",
  description:
    "Curriculum vitae of MD. Mehadi Hassan — IT Executive, founder, and Computer Science & Engineering student at East West University.",
  alternates: { canonical: "/cv" },
};

const contactRows = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, aria: `Email ${profile.email}` },
  { label: "Phone", value: profile.phoneDisplay, href: profile.phoneHref, aria: `Phone ${profile.phoneDisplay}` },
  { label: "GitHub", value: "github.com/MehadiHassanU", href: profile.github, aria: "GitHub github.com/MehadiHassanU" },
  { label: "LinkedIn", value: "linkedin.com/in/mehadihassanu", href: profile.linkedin, aria: "LinkedIn linkedin.com/in/mehadihassanu" },
] as const;

function CvSectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="mb-6 border-b-2 border-charcoal pb-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal"
    >
      {children}
    </h2>
  );
}

/**
 * The tear-out: a print-first CV set like a broadsheet. Experience copy
 * comes from the shared site record (short `summary` variant) so the
 * homepage and this page can never disagree about a role.
 */
export default function CvPage() {
  const projects = getProjectSummaries();

  return (
    <>
      <Header projects={projects} />
      <main id="main-content" className="flex-1 pt-20 pb-24">
        <div className="mx-auto w-full max-w-3xl px-6">
          <header className="print-block">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[3px] w-10 shrink-0 bg-accent" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate">
                Curriculum Vitae — Tear Out · {issue.number} {issue.year}
              </span>
            </div>
            <h1 className="font-display text-display-lg font-medium leading-[0.95] text-charcoal">
              {profile.name}
            </h1>
            <p className="mt-4 font-serif text-serif-md italic text-slate">
              Computer Science &amp; Engineering student, major in Data Science. Building software
              that runs in production and models that hold up to a metric.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2 font-body text-body-sm sm:grid-cols-2">
              {contactRows.map((row) => (
                <div key={row.label} className="flex gap-3">
                  <dt className="w-20 shrink-0 uppercase text-slate">{row.label}</dt>
                  <dd>
                    <a
                      href={row.href}
                      className="transition-colors hover:text-accent"
                      aria-label={row.aria}
                      {...(row.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {row.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="no-print mt-10">
              <PrintButton />
            </div>
          </header>

          <section className="print-block mt-16" aria-labelledby="cv-education">
            <CvSectionHeading id="cv-education">Education</CvSectionHeading>
            <div className="space-y-5 font-body text-body-sm">
              <div>
                <p className="text-body font-medium text-charcoal">
                  {profile.degree} — Major in {profile.major}
                </p>
                <p className="text-slate">{profile.institution} · 2023 – Ongoing</p>
                <p className="text-slate">
                  GPA {profile.gpa} · Expected graduation mid-2027 · {profile.ielts}
                </p>
              </div>
            </div>
          </section>

          <section className="print-block mt-12" aria-labelledby="cv-experience">
            <CvSectionHeading id="cv-experience">Experience</CvSectionHeading>
            <div className="space-y-5 font-body text-body-sm">
              {practice.map((item) => (
                <div key={item.company}>
                  <p className="text-body font-medium text-charcoal">
                    {item.role} — {item.company}
                  </p>
                  <p className="text-slate">{item.period}</p>
                  <p className="mt-1 text-graphite">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="print-block mt-12" aria-labelledby="cv-projects">
            <CvSectionHeading id="cv-projects">Projects</CvSectionHeading>
            <ul className="space-y-3 font-body text-body-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <span className="font-medium text-charcoal">{project.title}</span>
                  <span className="text-slate"> — {project.subtitle}</span>
                  <span className="text-slate">
                    {" "}
                    · {project.tech.slice(0, 4).join(", ")} · {project.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="print-block mt-12" aria-labelledby="cv-skills">
            <CvSectionHeading id="cv-skills">Skills</CvSectionHeading>
            <dl className="space-y-3 font-body text-body-sm">
              {skillCategories.map((group) => (
                <div key={group.category} className="flex gap-3">
                  <dt className="w-32 shrink-0 uppercase text-slate">{group.category}</dt>
                  <dd className="text-graphite">{group.skills.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
