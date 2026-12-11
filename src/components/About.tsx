"use client";

import { SectionLabel } from "./SectionLabel";
import { LineReveal } from "./motion/LineReveal";
import { Reveal } from "./motion/Reveal";

const lead =
  "I'm a Computer Science student fascinated by how quickly technology is evolving. My curiosity has gradually taken me from software development and data to Artificial Intelligence, automation, and the possibilities of building technology-driven businesses.";

const pull =
  "I enjoy learning by building — turning ideas into working systems, experimenting with new technologies, and understanding how technical solutions can create value beyond the code itself.";

const tail =
  "I'm particularly interested in AI agents, data analytics, automation, machine learning applications, and the intersection between technology and business.";

/**
 * About as a magazine column: drop-cap lead, a serif pull quote, and a
 * closing measure. Same words as before, set like an article.
 */
export function About({ number }: { number: string }) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="editorial-grid">
        <SectionLabel number={number} label="ABOUT" className="col-span-12 lg:col-span-3" />

        <div className="col-span-12 lg:col-span-9 lg:col-start-4">
          <LineReveal id="about-heading" as="h2" lines={["A LITTLE", "ABOUT ME."]} className="mb-12" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="drop-cap font-body text-body-lg leading-relaxed text-charcoal">{lead}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <blockquote className="border-l-[3px] border-accent pl-6">
                <p className="font-serif text-serif-md italic leading-relaxed text-charcoal">“{pull}”</p>
              </blockquote>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <p className="mt-10 max-w-3xl font-body text-body-lg leading-relaxed text-slate">{tail}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
