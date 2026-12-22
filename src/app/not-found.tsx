import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-page__glow" aria-hidden="true" />
      <Link className="brand-mark not-found-page__brand" href="/">
        <span className="brand-mark__glyph" aria-hidden="true">a.</span><span>{portfolio.brand}</span>
      </Link>
      <div className="not-found-content">
        <span className="not-found-kicker"><i /> ROUTE NOT FOUND</span>
        <p className="not-found-code">4<span>0</span>4</p>
        <h1>This page went<br /><span className="text-accent">off the stack.</span></h1>
        <p className="not-found-copy">The address may be out of date, or the page may have moved. Let&apos;s get you back to something useful.</p>
        <div className="not-found-actions">
          <Link href="/" className="button button--primary">Back to home <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/#projects" className="button button--secondary">Explore projects <ArrowDownRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="not-found-footer"><span>{portfolio.brand} / 404</span><span>THERE&apos;S ALWAYS A WAY BACK <i /></span></div>
    </main>
  );
}
