"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle, Mail, Send } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolio } from "@/data/portfolio";

type FormStatus = {
  type: "idle" | "loading" | "success" | "error";
  message: string;
};

type ContactResponse = { message?: string; error?: string };

export function Contact() {
  const startedAt = useRef<number | null>(null);
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });

  function startFormTimer() {
    startedAt.current ??= Date.now();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ type: "loading", message: "Sending your note…" });

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
      formStartedAt: startedAt.current,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ContactResponse;

      if (!response.ok) throw new Error(result.error ?? "We couldn't send your message. Please try again.");

      setStatus({ type: "success", message: result.message ?? "Your message was sent. Thank you!" });
      form.reset();
      startedAt.current = Date.now();
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again or email me directly.",
      });
    }
  }

  return (
    <section className="section-shell section--contact" id="contact" aria-labelledby="contact-title">
      <div className="page-container">
        <div className="contact-heading-row">
          <SectionHeading
            id="contact-title"
            index="06"
            eyebrow="Start a conversation"
            title="Have an Interesting Project in Mind?"
            description={portfolio.contactDescription}
          />
          <Reveal className="contact-heading-mark" aria-hidden={true}><span>LET&apos;S</span><span>BUILD</span><span>WHAT&apos;S NEXT <ArrowUpRight size={17} /></span></Reveal>
        </div>

        <div className="contact-grid">
          <Reveal className="contact-aside">
            <div className="contact-aside__label"><span className="availability-card__ping" /> OPEN TO GOOD CONVERSATIONS</div>
            <h3>Make the first<br /><span className="text-accent">connection.</span></h3>
            <p>Choose a channel or send a note. If the form isn&apos;t configured yet, the direct email link is ready to use.</p>
            <a className="contact-email-link" href={`mailto:${portfolio.email}`}>
              <span className="contact-email-link__icon"><Mail size={17} aria-hidden="true" /></span>
              <span><small>EMAIL</small><strong>{portfolio.email}</strong></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <div className="contact-socials">
              <a href={portfolio.githubUrl} target="_blank" rel="noreferrer"><BrandIcon name="github" /><span>GitHub</span><ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href={portfolio.linkedinUrl} target="_blank" rel="noreferrer"><BrandIcon name="linkedin" /><span>LinkedIn</span><ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
            <div className="contact-aside__foot"><span>BACKEND + AI</span><span>OPEN TO OPPORTUNITIES <i /></span></div>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={0.08}>
            <div className="contact-form-wrap__top"><span>WRITE A MESSAGE</span><span>RESPONSE VIA EMAIL <i /></span></div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="contact-form__row">
                <div className="form-field">
                  <label htmlFor="contact-name">Your name <span>*</span></label>
                  <input id="contact-name" name="name" autoComplete="name" placeholder="Jane Smith" required minLength={2} maxLength={100} />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email address <span>*</span></label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" required maxLength={254} />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="contact-subject">Subject <span>*</span></label>
                <input id="contact-subject" name="subject" placeholder="What's on your mind?" required minLength={3} maxLength={150} />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Message <span>*</span></label>
                <textarea id="contact-message" name="message" placeholder="A little context goes a long way…" rows={5} required minLength={10} maxLength={5000} />
                <span className="form-field__hint">10–5,000 characters</span>
              </div>

              <div className="contact-form__submit-row">
                <button className="button button--primary contact-submit" type="submit" disabled={status.type === "loading"}>
                  {status.type === "loading" ? <><LoaderCircle className="spinner" size={16} aria-hidden="true" /> Sending</> : status.type === "success" ? <><Check size={16} aria-hidden="true" /> Sent</> : <>Send Message <Send size={15} aria-hidden="true" /></>}
                </button>
                <span className="contact-form__privacy">Your details stay private.<br />No mailing lists, ever.</span>
              </div>
              <div className={`form-status form-status--${status.type}`} role={status.type === "error" ? "alert" : "status"} aria-live={status.type === "error" ? "assertive" : "polite"}>
                {status.message || <span className="form-status__placeholder">&nbsp;</span>}
              </div>
            </form>
            <div className="contact-form-wrap__bottom"><span>SECURE FORM / SPAM PROTECTED</span><span>01 — 01</span></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
