import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getProjectSummaries } from "@/lib/projects";

export const metadata = {
  title: "Page Not Found — MD. Mehadi Hassan",
};

export default function NotFound() {
  return (
    <>
      <Header projects={getProjectSummaries()} />
      <main id="main-content" className="flex-1 pt-20">
        <section className="flex min-h-[70vh] items-center">
          <div className="editorial-grid">
            <div className="col-span-12 py-20 lg:col-span-8 lg:col-start-3">
              <div className="swiss-frame p-8 lg:p-12">
                <div className="mb-8 flex items-center gap-4">
                  <span className="h-3 w-12 bg-accent" aria-hidden="true" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate">
                    Error 404 — Out of print
                  </p>
                </div>
                <p aria-hidden="true" className="font-display text-[clamp(5rem,14vw,9rem)] font-medium leading-none text-charcoal/15">
                  404
                </p>
                <h1 className="mb-6 mt-4 font-display text-display-lg font-medium text-charcoal">
                  OUT OF PRINT.
                </h1>
                <p className="mb-12 max-w-xl font-body text-body-lg leading-relaxed text-slate">
                  This page was never in the issue, or it moved to a later edition. Let’s get you
                  back to something worth reading.
                </p>
                <div className="flex flex-wrap gap-6">
                  <Link
                    href="/"
                    transitionTypes={["nav-back"]}
                    className="inline-flex items-center gap-3 border border-charcoal px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-accent hover:text-accent"
                  >
                    Back Home
                  </Link>
                  <Link
                    href="/work"
                    transitionTypes={["nav-forward"]}
                    className="inline-flex items-center gap-3 bg-charcoal px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-swiss transition-colors hover:bg-accent"
                  >
                    View the Archive
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
