import React, { useEffect, useRef, useState } from 'react';
import { openPdfViewer } from './PdfViewer';

const INSTAGRAM_URL = 'https://www.instagram.com/ssfineco/';
const LINKEDIN_URL  = 'https://www.linkedin.com/in/society-for-sustainable-finance-and-economics-ssfe-18b243393/';

const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const BookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z" />
    <path d="M4 16a4 4 0 0 1 4-4h10" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.73v20.54C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .78 23.2 0 22.22 0z" />
  </svg>
);

const ICSF_SECTIONS = [
  { num: '01', label: 'About the Conference',   href: '/icsf#icsf-about' },
  { num: '02', label: 'About IIT Bhubaneswar',   href: '/icsf#icsf-iitbbs' },
  { num: '03', label: 'Eminent Speakers',        href: '/icsf#icsf-speakers' },
  { num: '04', label: 'Themes',                  href: '/icsf#icsf-themes' },
  { num: '05', label: 'Call for Papers',         href: '/icsf#icsf-papers' },
  { num: '06', label: 'Important Dates',         href: '/icsf#icsf-dates' },
  { num: '07', label: 'Registration',            href: '/icsf#icsf-registration' },
  { num: '08', label: 'Best Paper Award',        href: '/icsf#icsf-award' },
  { num: '09', label: 'Committees',              href: '/icsf#icsf-committees' },
  { num: '10', label: 'Our Partners',            href: '/icsf#icsf-partners' },
  { num: '11', label: 'Sponsorship',             href: '/icsf#icsf-sponsorship' },
  { num: '12', label: 'Conference Contact',      href: '/icsf#icsf-contact' },
];

export default function Header({ menuOpen, setMenuOpen, route }) {
  const [scrolled, setScrolled] = useState(false);
  const [icsfOpen, setIcsfOpen] = useState(false);
  const icsfRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!icsfOpen) return;
    const onDown = (e) => {
      if (icsfRef.current && !icsfRef.current.contains(e.target)) setIcsfOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setIcsfOpen(false); };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [icsfOpen]);

  // Close dropdown when route changes
  useEffect(() => { setIcsfOpen(false); }, [route]);

  const handleBrochure = (e) => {
    e.preventDefault();
    setIcsfOpen(false);
    openPdfViewer();
  };

  const onIcsf = route === '/icsf';

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main">
      <div className="nav-inner">
        <div className="nav-left">
          <div className="nav-social" aria-label="Social links">
            <a
              className="social-icon"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow SSFE on Instagram"
              title="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              className="social-icon"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow SSFE on LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </div>

          <a href="/" className="logo">
            <img src="/logo_icon.png" alt="SSFE logo" />
            <span>SSFE</span>
          </a>
        </div>

        <div className="nav-links" role="menubar">
          <a className="nav-link" href="/#about">About</a>
          <a className="nav-link" href="/#leadership">Leadership</a>
          <a className="nav-link" href="/#membership">Membership</a>
          <a className="nav-link" href="/#events">Events</a>
          <a className="nav-link" href="/#contact">Contact</a>

          <div className={`nav-item ${icsfOpen ? 'is-open' : ''}`} ref={icsfRef}>
            <button
              className="nav-trigger"
              aria-haspopup="true"
              aria-expanded={icsfOpen}
              onClick={() => setIcsfOpen(s => !s)}
            >
              ICSF 26
              <ChevronDown />
            </button>

            <div className="mega-menu" role="menu">
              <div className="mega-head">
                <div>
                  <div className="mega-sub">2nd International Conference</div>
                  <a
                    href="/icsf"
                    className="mega-title"
                    onClick={() => setIcsfOpen(false)}
                    style={{textDecoration:'none', color:'inherit', display:'block'}}
                  >
                    Sustainable Finance &amp;<br />Circular Economy
                  </a>
                </div>
                <div className="mega-date">
                  <strong>04 – 06 Dec</strong>
                  2026 · IIT Bhubaneswar
                </div>
              </div>

              <div className="mega-grid">
                {ICSF_SECTIONS.map(s => (
                  <a
                    key={s.href}
                    href={s.href}
                    className="mega-link"
                    onClick={() => setIcsfOpen(false)}
                    role="menuitem"
                  >
                    <span className="num">{s.num}</span>
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>

              <div className="mega-actions">
                {!onIcsf && (
                  <a
                    className="btn btn-primary"
                    href="/icsf"
                    onClick={() => setIcsfOpen(false)}
                  >
                    <span>Enter conference page</span>
                    <span className="btn-arrow" aria-hidden="true"></span>
                  </a>
                )}
                <button className="btn btn-ghost" onClick={handleBrochure}>
                  <BookIcon />
                  <span>View brochure</span>
                </button>
                <a
                  className="btn btn-ghost"
                  href="https://conference.iitbbs.ac.in/icsf/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIcsfOpen(false)}
                >
                  <ExternalIcon />
                  <span>Official site</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <button className="mobile-toggle" aria-label="Open menu" onClick={() => setMenuOpen(s => !s)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}
