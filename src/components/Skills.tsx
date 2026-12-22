import { BrainCircuit, Code2, Database, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { skillGroups } from "@/data/portfolio";

const skillIcons: Record<string, LucideIcon> = {
  code: Code2,
  server: Server,
  database: Database,
  ai: BrainCircuit,
  tools: Wrench,
};

export function Skills() {
  return (
    <section className="section-shell section--skills" id="skills" aria-labelledby="skills-title">
      <div className="page-container">
        <div className="skills-heading-row">
          <SectionHeading
            id="skills-title"
            index="02"
            eyebrow="Tools of the trade"
            title="My Technical Arsenal"
            description="A working toolkit across application engineering, data, and the systems that bring them together."
          />
          <Reveal className="skills-aside">
            <span className="skills-aside__signal" />
            <span>Curated, not quantified</span>
          </Reveal>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon];
            return (
              <Reveal className={`skill-card-wrap skill-card-wrap--${index + 1}`} key={group.title} delay={index * 0.045}>
                <article className="skill-card">
                  <div className="skill-card__head">
                    <span className="skill-card__index">{group.index}</span>
                    <span className="skill-card__icon"><Icon size={19} strokeWidth={1.6} aria-hidden="true" /></span>
                  </div>
                  <h3>{group.title}</h3>
                  <div className="skill-card__divider" aria-hidden="true" />
                  <ul className="skill-chip-list" aria-label={`${group.title} skills`}>
                    {group.skills.map((skill) => <li className="skill-chip" key={skill}>{skill}</li>)}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="skills-footnote"><span>01—05</span><span>Built by practice. Expanded through curiosity.</span></div>
      </div>
    </section>
  );
}
