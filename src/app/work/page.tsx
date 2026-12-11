import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArchiveIndex, type DisciplineFilter } from "@/components/work/ArchiveIndex";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { getDisciplines, getProjectSummaries } from "@/lib/projects";

export const metadata: Metadata = {
  title: "The Archive — MD. Mehadi Hassan",
  description:
    "All academic projects by MD. Mehadi Hassan, spanning full-stack application development, machine learning, computer architecture, and algorithms.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ discipline?: string }>;
}) {
  const projects = getProjectSummaries();
  const disciplines = getDisciplines();
  const requested = (await searchParams).discipline;
  const initialFilter: DisciplineFilter =
    requested && disciplines.some((d) => d.discipline === requested)
      ? (requested as DisciplineFilter)
      : "All";

  return (
    <>
      <Header projects={projects} />
      <main id="main-content" className="flex-1 pt-20">
        <section className="section" aria-labelledby="archive-heading">
          <div className="editorial-grid">
            <SectionLabel number="01" label="THE ARCHIVE" className="col-span-12 lg:col-span-3" />
            <div className="col-span-12 lg:col-span-9 lg:col-start-4">
              <LineReveal id="archive-heading" as="h1" lines={["ALL WORK."]} className="mb-6" />
              <Reveal>
                <p className="max-w-xl font-body text-body-lg leading-relaxed text-slate">
                  {projects.length} projects from the Computer Science degree — filter by
                  discipline, or follow a plate into the case study.{" "}
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate">
                    {disciplines.map((d) => `${d.discipline} ${d.count}`).join(" · ")}
                  </span>
                </p>
              </Reveal>
            </div>

            <div className="col-span-12 mt-12 lg:col-span-9 lg:col-start-4">
              <ArchiveIndex projects={projects} initialFilter={initialFilter} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
