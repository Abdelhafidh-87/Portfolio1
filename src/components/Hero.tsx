"use client";

import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Cpu,
  Mail,
  Terminal,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { BrandIcon } from "@/components/BrandIcon";
import { portfolio } from "@/data/portfolio";

const socialLinks = [
  { label: "GitHub", href: portfolio.githubUrl, brand: "github" as const },
  { label: "LinkedIn", href: portfolio.linkedinUrl, brand: "linkedin" as const },
  { label: "Email", href: `mailto:${portfolio.email}`, brand: null },
];

const codeLines = [
  { line: "01", content: <><span className="code-purple">async function</span>{" "}<span className="code-blue">buildSystem</span>{"() {"}</> },
  { line: "02", content: <>  <span className="code-purple">const</span> <span className="code-light">signal</span> = <span className="code-green">&quot;an idea&quot;</span>;</> },
  { line: "03", content: <>  <span className="code-purple">const</span> <span className="code-light">solution</span> = <span className="code-orange">await</span> engineer(signal);</> },
  { line: "04", content: <>  <span className="code-purple">return</span> <span className="code-light">solution</span>;</> },
  { line: "05", content: "}" },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const hidden = { opacity: 0, y: shouldReduceMotion ? 0 : 18 };
  const visible = { opacity: 1, y: 0 };

  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero__ambient hero__ambient--one" aria-hidden="true" />
      <div className="hero__ambient hero__ambient--two" aria-hidden="true" />
      <div className="hero__grid-texture" aria-hidden="true" />
      <div className="hero__layout page-container">
        <motion.div
          className="hero__copy"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.11,
                delayChildren: shouldReduceMotion ? 0 : 0.16,
              },
            },
          }}
        >
          <motion.div className="hero__eyebrow" variants={{ hidden, visible }} transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}>
            <span className="hero__eyebrow-dot" />
            <span>{portfolio.heroEyebrow}</span>
          </motion.div>
          <motion.h1 id="hero-title" className="hero__title" variants={{ hidden, visible }} transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}>
            {portfolio.heroHeadline.map((line, index) => (
              <span className="hero__title-line" key={`${line.before}-${index}`}>
                <span>{line.before}</span>{" "}
                <span className="text-accent">{line.accent}</span>
              </span>
            ))}
          </motion.h1>
          <motion.p className="hero__description" variants={{ hidden, visible }} transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}>
            {portfolio.heroDescription}
          </motion.p>
          <motion.div className="hero__actions" variants={{ hidden, visible }} transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}>
            <a className="button button--primary" href="#projects">
              Explore My Work <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a className="button button--secondary" href="#contact">
              Get In Touch <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
          <motion.div className="hero__social-row" variants={{ hidden, visible }} transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}>
            <span className="hero__social-caption">Find me elsewhere</span>
            <span className="hero__social-divider" aria-hidden="true" />
            <div className="hero__social-links">
              {socialLinks.map(({ label, href, brand }) => (
                <a
                  className="social-icon-link"
                  key={label}
                  href={href}
                  aria-label={label}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noreferrer"}
                >
                  {brand ? <BrandIcon name={brand} /> : <Mail size={17} strokeWidth={1.7} aria-hidden="true" />}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-art"
          role="group"
          aria-label="Animated developer terminal illustration for backend and AI development"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16, scale: shouldReduceMotion ? 1 : 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.95, delay: shouldReduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-art__orbit hero-art__orbit--outer" aria-hidden="true" />
          <div className="hero-art__orbit hero-art__orbit--inner" aria-hidden="true" />
          <motion.div
            className="floating-chip floating-chip--api"
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Braces size={14} aria-hidden="true" /> <span>API /v1</span>
          </motion.div>
          <motion.div
            className="floating-chip floating-chip--ml"
            animate={shouldReduceMotion ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          >
            <Cpu size={14} aria-hidden="true" /> <span>ML pipeline</span>
          </motion.div>
          <div className="hero-console">
            <div className="hero-console__topbar">
              <div className="hero-console__lights" aria-hidden="true"><i /><i /><i /></div>
              <div className="hero-console__filename"><Terminal size={12} aria-hidden="true" /> systems.ts</div>
              <span className="hero-console__language">TypeScript</span>
            </div>
            <div className="hero-console__body" aria-hidden="true">
              {codeLines.map((line) => (
                <div className="code-line" key={line.line}>
                  <span className="code-line__number">{line.line}</span>
                  <code>{line.content}</code>
                </div>
              ))}
              <div className="code-line code-line--cursor">
                <span className="code-line__number">06</span><code><span className="terminal-cursor" /></code>
              </div>
            </div>
            <div className="hero-console__footer">
              <span><span className="console-status-dot" /> Process ready</span>
              <span>main <span className="code-orange">●</span></span>
            </div>
          </div>
          <div className="hero-art__signature" aria-hidden="true">
            <Activity size={14} /> <span>systems / ideas / impact</span>
          </div>
          <div className="availability-card">
            <span className="availability-card__ping" />
            <span>{portfolio.availability}</span>
          </div>
          <span className="hero-art__spark hero-art__spark--one" aria-hidden="true" />
          <span className="hero-art__spark hero-art__spark--two" aria-hidden="true" />
          <span className="hero-art__spark hero-art__spark--three" aria-hidden="true" />
        </motion.div>
      </div>
      <div className="hero__scroll-cue page-container" aria-hidden="true">
        <span>Scroll to explore</span><span className="hero__scroll-line" />
      </div>
      <div className="hero__index" aria-hidden="true">01 — 05</div>
    </section>
  );
}
