"use client";

import { Activity, ArrowUpRight, BarChart3, Blocks, Mic2, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, portfolio } from "@/data/portfolio";

const artworkIcons: Record<string, LucideIcon> = {
  security: ShieldCheck,
  platform: Blocks,
  voice: Mic2,
  analytics: BarChart3,
  monitoring: Activity,
};

function ProjectArtwork({ kind, number }: { kind: string; number: string }) {
  const Icon = artworkIcons[kind];

  return (
    <div className={`project-art project-art--${kind}`} aria-hidden="true">
      <div className="project-art__meta"><span>PROJECT / {number}</span><span>FIG. {number}</span></div>
      {kind === "security" ? (
        <div className="security-visual">
          <div className="security-visual__rings"><span /><span /><span /></div>
          <div className="security-visual__core"><Icon size={30} strokeWidth={1.4} /></div>
          <div className="security-visual__side security-visual__side--left"><i /><i /><i /></div>
          <div className="security-visual__side security-visual__side--right"><b>SCAN</b><span>CODE INPUT</span><span>REPORT</span></div>
          <div className="security-visual__sweep" />
        </div>
      ) : null}
      {kind === "platform" ? (
        <div className="platform-visual">
          <div className="platform-visual__nav"><i /><i /><i /><i /></div>
          <div className="platform-visual__window">
            <div className="platform-visual__heading"><span>Applications</span><i /></div>
            <div className="platform-visual__tiles"><span /><span /><span /></div>
            <div className="platform-visual__row"><i /><span /><b>STUDENT</b></div>
            <div className="platform-visual__row"><i /><span /><b>COMPANY</b></div>
            <div className="platform-visual__row"><i /><span /><b>ADMIN</b></div>
          </div>
          <div className="platform-visual__badge"><Icon size={16} /> one shared workspace</div>
        </div>
      ) : null}
      {kind === "voice" ? (
        <div className="voice-visual">
          <div className="voice-visual__orb"><span /><span /><span /><Icon size={25} strokeWidth={1.5} /></div>
          <div className="voice-visual__wave" aria-hidden="true">
            {[15, 28, 19, 42, 61, 34, 72, 44, 28, 58, 80, 47, 29, 64, 37, 21, 48, 71, 33, 19, 42, 27, 55, 34, 18].map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="voice-visual__caption"><span>VOICE INPUT</span><span>NLP</span></div>
        </div>
      ) : null}
      {kind === "analytics" ? (
        <div className="analytics-visual">
          <div className="analytics-visual__header"><span>JOB MARKET DATA</span><span>TREND VIEW <i>↗</i></span></div>
          <div className="analytics-visual__chart">
            <div className="analytics-visual__axis"><span>100</span><span>50</span><span>0</span></div>
            <div className="analytics-visual__bars">{[35, 52, 42, 72, 58, 89, 67, 96, 77, 84, 62, 100].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
          </div>
          <div className="analytics-visual__legend"><span /><span>TECHNOLOGY TRENDS</span><b>OVERVIEW</b></div>
        </div>
      ) : null}
      {kind === "monitoring" ? (
        <div className="monitor-visual">
          <div className="monitor-visual__top"><div><span className="monitor-visual__pulse" /> API STATUS</div><b>HEALTH CHECK VIEW</b></div>
          <div className="monitor-visual__chart">
            <span className="monitor-visual__guide monitor-visual__guide--one" />
            <span className="monitor-visual__guide monitor-visual__guide--two" />
            <svg viewBox="0 0 480 120" preserveAspectRatio="none">
              <defs><linearGradient id="monitorFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".22" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
              <path className="monitor-visual__area" d="M0 92 C25 91 31 77 54 79 S82 94 104 79 133 54 156 62 179 82 202 66 229 48 251 58 275 83 299 62 327 39 348 49 373 72 397 51 424 31 444 38 462 44 480 21 V120 H0Z" />
              <path className="monitor-visual__line" d="M0 92 C25 91 31 77 54 79 S82 94 104 79 133 54 156 62 179 82 202 66 229 48 251 58 275 83 299 62 327 39 348 49 373 72 397 51 424 31 444 38 462 44 480 21" />
            </svg>
          </div>
          <div className="monitor-visual__bottom"><span>AVAILABILITY</span><span>RESPONSE TIME</span><span>HEALTH CHECKS</span></div>
        </div>
      ) : null}
      <span className="project-art__orb project-art__orb--one" />
      <span className="project-art__orb project-art__orb--two" />
    </div>
  );
}

export function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section-shell section--projects" id="projects" aria-labelledby="projects-title">
      <div className="page-container">
        <div className="projects-heading-row">
          <SectionHeading
            id="projects-title"
            index="03"
            eyebrow="Selected work"
            title="Things I've Built"
            description="A few ways I like to turn complex problems into thoughtful, working software."
          />
          <Reveal>
            <a className="text-link projects-all-link" href={portfolio.githubUrl} target="_blank" rel="noreferrer">
              View all projects <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal className={`project-card-wrap ${index === 0 ? "project-card-wrap--featured" : ""}`} key={project.number} delay={index === 0 ? 0 : (index % 2) * 0.07}>
              <motion.article
                className={`project-card ${index === 0 ? "project-card--featured" : ""}`}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <ProjectArtwork kind={project.artwork} number={project.number} />
                <div className="project-card__content">
                  <div className="project-card__meta"><span>{project.category}</span><span>{project.number} / 05</span></div>
                  <h3>{project.title}</h3>
                  <p className="project-card__description">{project.description}</p>
                  <ul className="project-tech-list" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <div className="project-card__links">
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}>
                      <span>Source code</span><ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    {project.demoUrl ? (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer"><span>Live demo</span><ArrowUpRight size={15} aria-hidden="true" /></a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
        <div className="projects-bottom-line"><span>END OF SELECTION</span><span>05 projects <i /></span></div>
      </div>
    </section>
  );
}
