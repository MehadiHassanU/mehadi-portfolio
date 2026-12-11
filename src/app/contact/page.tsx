import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Letter } from "@/components/home/Letter";
import { getProjectSummaries } from "@/lib/projects";

export const metadata = {
  title: "Contact — MD. Mehadi Hassan",
  description:
    "Get in touch with MD. Mehadi Hassan — Computer Science student exploring AI, data, and technology. Open to internships, collaborations, and research conversations for 2026.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Header projects={getProjectSummaries()} />
      <main id="main-content" className="flex-1 pt-20">
        {/** Sole section on this route, so it is 01 rather than the homepage 05. */}
        <Letter number="01" headingAs="h1" />
      </main>
      <Footer />
    </>
  );
}
