import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CaseStudySpread } from "@/components/case-study/CaseStudySpread";
import {
  getAllProjects,
  getProjectBySlug,
  getProjectNeighbours,
  getProjectSummaries,
} from "@/lib/projects";
import { profile } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found — MD. Mehadi Hassan" };
  }

  const { meta } = project;
  const title = `${meta.title} — MD. Mehadi Hassan`;
  const description = meta.description;

  return {
    title,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      siteName: profile.name,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { current, previous, next } = getProjectNeighbours(slug);
  const number = current?.number ?? "01";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.meta.title,
      description: project.meta.description,
      author: { "@type": "Person", name: profile.name },
      dateCreated: project.meta.year,
      keywords: project.meta.tech.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${getSiteUrl()}/` },
        { "@type": "ListItem", position: 2, name: "The Archive", item: `${getSiteUrl()}/work` },
        {
          "@type": "ListItem",
          position: 3,
          name: project.meta.title,
          item: `${getSiteUrl()}/work/${slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header projects={getProjectSummaries()} />
      <main id="main-content" className="flex-1 pt-20">
        <CaseStudySpread
          meta={project.meta}
          slug={slug}
          number={number}
          previous={previous}
          next={next}
        />
      </main>
      <Footer />
    </>
  );
}
