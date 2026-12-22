import { BrainCircuit, BookOpenCheck, Server, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { highlights, portfolio, stats } from "@/data/portfolio";

const highlightIcons: Record<string, LucideIcon> = {
  backend: Server,
  ai: BrainCircuit,
  learning: BookOpenCheck,
};

export function About() {
  return (
    <section className="section-shell section--about" id="about" aria-labelledby="about-title">
      <div className="page-container">
        <div className="about-intro">
          <div>
            <SectionHeading id="about-title" index="01" eyebrow="A bit about me" title="A Little About Me" />
          </div>
          <Reveal className="about-copy-block">
            <div className="about-copy-mark" aria-hidden="true"><span /> <span /> <span /></div>
            <div className="about-copy">
              {portfolio.about.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <span className="about-copy__signature">CURIOUS BY DEFAULT <Sparkles size={13} aria-hidden="true" /></span>
          </Reveal>
        </div>

        <div className="about-stats" aria-label="Portfolio highlights">
          {stats.map((stat, index) => (
            <Reveal className="stat-card" key={stat.label} delay={index * 0.06}>
              <div className="stat-card__top"><span className="stat-card__index">0{index + 1}</span><span className="stat-card__dot" /></div>
              <p className="stat-card__value">{stat.value}<span>{stat.suffix}</span></p>
              <p className="stat-card__label">{stat.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="highlight-grid">
          {highlights.map((item, index) => {
            const Icon = highlightIcons[item.icon];
            return (
              <Reveal key={item.number} delay={index * 0.08}>
                <article className="highlight-card">
                  <div className="highlight-card__top">
                    <span className="highlight-card__number">{item.number} / 03</span>
                    <span className="highlight-card__icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="highlight-card__rule" aria-hidden="true" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
