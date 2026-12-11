import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { DisplayHeading } from "@/components/DisplayHeading";
import { About } from "@/components/About";
import { Trajectory } from "@/components/Trajectory";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Letter } from "@/components/home/Letter";
import { Footer } from "@/components/Footer";
import { getProjectSummaries } from "@/lib/projects";
import { profile } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Computer Science Student",
  email: profile.email,
  sameAs: [profile.github, profile.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.institution },
};

export const metadata: Metadata = {
  title: "Background — MD. Mehadi Hassan",
  description:
    "Background, trajectory and education of MD. Mehadi Hassan, Computer Science student at East West University.",
  alternates: { canonical: "/background" },
};

export default function BackgroundPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header projects={getProjectSummaries()} />
      <main id="main-content" className="flex-1 pt-20">
        <section className="section" aria-labelledby="background-heading">
          <div className="editorial-grid">
            <p className="col-span-12 font-mono text-[11px] uppercase tracking-[0.2em] text-slate lg:col-span-3">
              <span className="mr-2 inline-block h-2 w-2 bg-accent" aria-hidden="true" />
              Background — The Longer Version
            </p>
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <DisplayHeading
                lines={["The longer", "version."]}
                size="lg"
                as="h1"
                id="background-heading"
              />
              <p className="drop-cap mt-8 max-w-prose font-body text-body-lg leading-relaxed text-slate">
                Where the work came from — the degree, the years behind it, the
                tools, and the direction things are heading.
              </p>
              <nav aria-label="Background contents" className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {[
                  { href: "#about", label: "About" },
                  { href: "#trajectory", label: "Trajectory" },
                  { href: "#skills", label: "Skills" },
                  { href: "#education", label: "Education" },
                ].map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {l.label} ↓
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>

        <About number="01" />
        <Trajectory number="02" />
        <Skills number="03" />
        <Education number="04" />
        <Letter number="05" />
      </main>
      <Footer />
    </>
  );
}