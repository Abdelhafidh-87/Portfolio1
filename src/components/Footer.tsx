import { ArrowUp, ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { navigation, portfolio } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="brand-mark footer-brand" href="#home" aria-label={`${portfolio.brand} — back to home`}>
              <span className="brand-mark__glyph" aria-hidden="true">a.</span><span>{portfolio.brand}</span>
            </a>
            <p>Thoughtful systems.<br />Useful software. A little orange.</p>
          </div>
          <div className="footer-nav-block">
            <span className="footer-label">EXPLORE</span>
            <nav aria-label="Footer navigation" className="footer-nav">
              {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
            </nav>
          </div>
          <div className="footer-connect-block">
            <span className="footer-label">CONNECT</span>
            <a className="footer-email" href={`mailto:${portfolio.email}`}>{portfolio.email}<ArrowUpRight size={14} aria-hidden="true" /></a>
            <div className="footer-socials">
              <a href={portfolio.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile"><BrandIcon name="github" /></a>
              <a href={portfolio.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><BrandIcon name="linkedin" /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {portfolio.name}. All rights reserved.</span>
          <span className="footer-made">Designed &amp; Built with passion <i>♥</i></span>
          <a className="back-to-top" href="#home"><span>Back to top</span><ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
