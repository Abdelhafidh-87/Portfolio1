import { BookOpen, BrainCircuit, Cloud, GitBranch, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { interests } from "@/data/portfolio";

const interestIcons: Record<string, LucideIcon> = {
  ai: BrainCircuit,
  opensource: GitBranch,
  cloud: Cloud,
  architecture: Workflow,
  learning: BookOpen,
};

export function Beyond() {
  return (
    <section className="section-shell section--beyond" aria-labelledby="beyond-title">
      <div className="page-container beyond-layout">
        <Reveal className="beyond-heading">
          <div className="section-kicker"><span className="section-kicker__index">05</span><span className="section-kicker__line" aria-hidden="true" /><span>Outside the code editor</span></div>
          <h2 id="beyond-title" className="section-title">Curiosity doesn&apos;t<br /><span className="text-accent">clock out.</span></h2>
          <p>Ideas and disciplines I keep coming back to.</p>
        </Reveal>
        <div className="interest-grid">
          {interests.map((interest, index) => {
            const Icon = interestIcons[interest.icon];
            return (
              <Reveal key={interest.title} delay={index * 0.045}>
                <div className="interest-card" tabIndex={0}>
                  <span className="interest-card__icon"><Icon size={18} strokeWidth={1.65} aria-hidden="true" /></span>
                  <span className="interest-card__title">{interest.title}</span>
                  <span className="interest-card__number">0{index + 1}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
