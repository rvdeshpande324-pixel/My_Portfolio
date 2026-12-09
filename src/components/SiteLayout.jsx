import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation, profile } from '../content.js';

export function SiteLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" onClick={closeMenu} aria-label="Rudra Deshpande home">
            <span className="brand-mark" aria-hidden="true">RD</span>
            <span className="brand-name">Rudra Deshpande<span className="brand-period">.</span></span>
          </Link>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav id="primary-navigation" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={closeMenu} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                {item.label}
              </NavLink>
            ))}
            <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>
      <main id="main-content" className="main-content">{children}</main>
      <Footer />
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} Rudra Deshpande</p>
        <p className="footer-note">Designed with clarity. Built with curiosity.</p>
        <a className="back-top" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, description }) {
  return (
    <div className="page-intro">
      <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-description">{description}</p>}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, link }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {link}
    </div>
  );
}

export function ButtonLink({ to, href, children, variant = 'primary', external = false, ...props }) {
  const className = `button button-${variant}`;
  const content = <>{children}<ArrowUpRight size={16} aria-hidden="true" /></>;
  if (to) return <Link className={className} to={to} {...props}>{content}</Link>;
  return <a className={className} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} {...props}>{content}</a>;
}
