import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Cover } from "@/components/home/Cover";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Now } from "@/components/home/Now";
import { Practice } from "@/components/home/Practice";
import { OffTheClock } from "@/components/home/OffTheClock";
import { Letter } from "@/components/home/Letter";
import { getFeaturedProjects, getProjectSummaries } from "@/lib/projects";
import { profile } from "@/lib/site";

/**
 * The homepage is an issue of a personal magazine: cover, selected work,
 * now, practice, off the clock, and a closing letter. About, trajectory,
 * skills and education live at /background, the longer version.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Computer Science Student",
  description:
    "Computer Science student at East West University exploring AI, data, software development, and technology entrepreneurship.",
  email: profile.email,
  telephone: profile.phoneDisplay,
  url: "https://github.com/MehadiHassanU",
  sameAs: [profile.github, profile.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.institution },
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
};

export default function Home() {
  const projects = getProjectSummaries();
  const featured = getFeaturedProjects();
  const rest = projects.filter((p) => !p.featured);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header projects={projects} />
      <main id="main-content" className="flex-1 pt-16 lg:pt-20">
        <Cover />
        <SelectedWork featured={featured} rest={rest} total={projects.length} />
        <Now />
        <Practice />
        <OffTheClock />
        <Letter number="05" />
      </main>
      <Footer />
    </>
  );
}
