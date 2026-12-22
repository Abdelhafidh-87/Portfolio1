import { BookOpen, BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { education, experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section className="section-shell section--experience" id="experience" aria-labelledby="experience-title">
      <div className="page-container">
        <SectionHeading
          id="experience-title"
          index="04"
          eyebrow="The path so far"
          title="Experience & Education"
          description="A growing foundation in software engineering. Only verified details are shown."
        />

        <div className="experience-grid">
          <div className="timeline-column">
            <div className="timeline-column__heading"><BookOpen size={17} aria-hidden="true" /><h3>Education</h3><span>01</span></div>
            <div className="timeline-list">
              {education.map((item) => (
                <Reveal className="timeline-entry" key={`${item.title}-${item.institution}`}>
                  <span className="timeline-entry__node" aria-hidden="true" />
                  <article className="timeline-card">
                    <div className="timeline-card__top"><span>ACADEMIC BACKGROUND</span>{item.dateRange ? <span><CalendarDays size={13} aria-hidden="true" />{item.dateRange}</span> : <span>DATE RANGE EDITABLE</span>}</div>
                    <h4>{item.title}</h4>
                    <p className="timeline-card__institution"><MapPin size={14} aria-hidden="true" />{item.institution}</p>
                    {item.description ? <p className="timeline-card__description">{item.description}</p> : <p className="timeline-card__editable">Add a verified date range and study description in <code>src/data/portfolio.ts</code>.</p>}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="timeline-column">
            <div className="timeline-column__heading"><BriefcaseBusiness size={17} aria-hidden="true" /><h3>Experience & contributions</h3><span>{String(experience.length).padStart(2, "0")}</span></div>
            {experience.length > 0 ? (
              <div className="timeline-list">
                {experience.map((item) => (
                  <Reveal className="timeline-entry" key={`${item.title}-${item.organization}`}>
                    <span className="timeline-entry__node" aria-hidden="true" />
                    <article className="timeline-card">
                      <div className="timeline-card__top"><span>{item.type.toUpperCase()}</span><span><CalendarDays size={13} aria-hidden="true" />{item.dateRange}</span></div>
                      <h4>{item.title}</h4>
                      <p className="timeline-card__institution">{item.organization}</p>
                      <p className="timeline-card__description">{item.description}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal className="experience-empty">
                <span className="experience-empty__icon"><BriefcaseBusiness size={18} aria-hidden="true" /></span>
                <span className="experience-empty__label">No entries configured</span>
                <p>Add verified internships, technical experience, certifications, or contributions in the portfolio data when ready.</p>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
