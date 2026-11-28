import React, { useEffect, useRef, useState } from 'react';
import { openPdfViewer } from './PdfViewer';

const INSTAGRAM_URL = 'https://www.instagram.com/ssfineco/';
const LINKEDIN_URL  = 'https://www.linkedin.com/in/society-for-sustainable-finance-and-economics-ssfe-18b243393/';

const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const BookIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z" />
    <path d="M4 16a4 4 0 0 1 4-4h10" />
  </svg>
);

const ExternalIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

const MAIN_LINKS = [
  { label: 'About',       href: '/#about' },
  { label: 'Leadership',  href: '/#leadership' },
  { label: 'Membership',  href: '/#membership' },
  { label: 'Events',      href: '/#events' },
  { label: 'Contact',     href: '/#contact' },
];

const ICSF_SECTIONS = [
  { num: '00', label: 'The Invitation',         href: '/icsf#icsf-invitation' },
  { num: '01', label: 'About the Conference',   href: '/icsf#icsf-about' },
  { num: '02', label: 'About IIT Bhubaneswar',   href: '/icsf#icsf-iitbbs' },
  { num: '03', label: 'Eminent Speakers',        href: '/icsf#icsf-speakers' },
  { num: '04', label: 'Themes',                  href: '/icsf#icsf-themes' },
  { num: '05', label: 'Call for Papers',         href: '/icsf#icsf-papers' },
  { num: '06', label: 'Programme',               href: '/icsf#icsf-dates' },
  { num: '07', label: 'Registration',            href: '/icsf#icsf-registration' },
  { num: '08', label: 'Best Paper Award',        href: '/icsf#icsf-award' },
  { num: '09', label: 'Committees',              href: '/icsf#icsf-committees' },
  { num: '10', label: 'Our Partners',            href: '/icsf#icsf-partners' },
  { num: '11', label: 'Sponsorship',             href: '/icsf#icsf-sponsorship' },
  { num: '12', label: 'Conference Contact',      href: '/icsf#icsf-contact' },
];

const LEGAL_LINKS = [
  { label: 'Privacy',        href: '/privacy' },
  { label: 'Terms',          href: '/terms' },
  { label: 'Code of Conduct', href: '/code-of-conduct' },
  { label: 'Refund',         href: '/refund-policy' },
  { label: 'Accessibility',  href: '/accessibility' },
];

export default function Header({ menuOpen, setMenuOpen, route }) {
  const [scrolled, setScrolled] = useState(false);
  const [icsfOpen, setIcsfOpen] = useState(false);               // desktop mega-menu
  const [mobileIcsfOpen, setMobileIcsfOpen] = useState(false);   // mobile ICSF accordion
  const icsfRef = useRef(null);
  const mobileToggleRef = useRef(null);
  const mobilePanelRef = useRef(null);
  const menuWasOpenRef = useRef(false);

  // Scroll state for glass navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Desktop mega-menu: outside-click + ESC to close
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

  // Close both menus when route changes
  useEffect(() => {
    setIcsfOpen(false);
    setMenuOpen(false);
    setMobileIcsfOpen(false);
  }, [route, setMenuOpen]);

  // Mobile menu: ESC to close + simple focus trap + restore focus on close
  useEffect(() => {
    if (menuOpen) menuWasOpenRef.current = true;

    if (!menuOpen) {
      if (menuWasOpenRef.current && mobileToggleRef.current) {
        mobileToggleRef.current.focus();
      }
      return;
    }

    // Focus first interactive element inside the panel when it opens
    const focusFirst = () => {
      const panel = mobilePanelRef.current;
      if (!panel) return;
      const first = panel.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    };
    const focusTimer = setTimeout(focusFirst, 260);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const panel = mobilePanelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      // Allow tabbing onto the hamburger (outside panel) so users can close.
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, setMenuOpen]);

  const handleBrochure = (e) => {
    e.preventDefault();
    setIcsfOpen(false);
    setMenuOpen(false);
    openPdfViewer();
  };

  const closeMobile = () => {
    setMenuOpen(false);
    setMobileIcsfOpen(false);
  };

  const onIcsf = route === '/icsf';

  return (
    <>
      {/* Skip link for keyboard/screen-reader users */}
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <nav
        className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}
        role="navigation"
        aria-label="Main"
      >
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

            <a href="/" className="logo" aria-label="SSFE home">
              <img src="/logo_icon.png" alt="" />
              <span>SSFE</span>
            </a>
          </div>

          <div className="nav-links" role="menubar">
            {MAIN_LINKS.map(l => (
              <a key={l.href} className="nav-link" href={l.href}>{l.label}</a>
            ))}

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

          <button
            ref={mobileToggleRef}
            className={`mobile-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(s => !s)}
            type="button"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        aria-hidden={!menuOpen}
        onClick={(e) => { if (e.target === e.currentTarget) closeMobile(); }}
      >
        <aside
          className="mobile-menu-panel"
          ref={mobilePanelRef}
          role="document"
          tabIndex={-1}
        >
          <div className="mobile-menu-scroll">
            <div className="mobile-menu-brand">
              <div className="mobile-menu-brand-eyebrow">Society for Sustainable Finance &amp; Economics</div>
              <div className="mobile-menu-brand-title">Menu</div>
            </div>

            <div className="mobile-menu-section">
              <div className="mobile-menu-eyebrow">Navigate</div>
              <a href="/" className="mobile-menu-link" onClick={closeMobile}>Home</a>
              {MAIN_LINKS.map(l => (
                <a key={l.href} href={l.href} className="mobile-menu-link" onClick={closeMobile}>
                  {l.label}
                </a>
              ))}
            </div>

            <div className="mobile-menu-section">
              <button
                type="button"
                className={`mobile-menu-accordion ${mobileIcsfOpen ? 'is-open' : ''}`}
                aria-expanded={mobileIcsfOpen}
                aria-controls="mobile-icsf-submenu"
                onClick={() => setMobileIcsfOpen(s => !s)}
              >
                <span className="mobile-menu-accordion-title">ICSF 2026</span>
                <span className="mobile-menu-badge">04 – 06 Dec</span>
                <ChevronDown />
              </button>
              <div
                id="mobile-icsf-submenu"
                className={`mobile-menu-submenu ${mobileIcsfOpen ? 'is-open' : ''}`}
              >
                {!onIcsf && (
                  <a href="/icsf" className="mobile-menu-submenu-home" onClick={closeMobile}>
                    <span>Conference home</span>
                    <span className="btn-arrow" aria-hidden="true"></span>
                  </a>
                )}
                <div className="mobile-menu-submenu-list">
                  {ICSF_SECTIONS.map(s => (
                    <a key={s.href} href={s.href} onClick={closeMobile}>
                      <span className="num">{s.num}</span>
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
                <div className="mobile-menu-submenu-actions">
                  <button type="button" className="btn btn-primary" onClick={handleBrochure}>
                    <BookIcon size={16} />
                    <span>View brochure</span>
                  </button>
                  <a
                    className="btn btn-ghost"
                    href="https://conference.iitbbs.ac.in/icsf/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobile}
                  >
                    <ExternalIcon size={16} />
                    <span>Official conference site</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mobile-menu-section">
              <div className="mobile-menu-eyebrow">Follow us</div>
              <div className="mobile-menu-socials">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow SSFE on Instagram"
                >
                  <InstagramIcon />
                  <span>Instagram</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow SSFE on LinkedIn"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="mobile-menu-section">
              <div className="mobile-menu-eyebrow">Legal</div>
              <div className="mobile-menu-legal">
                {LEGAL_LINKS.map(l => (
                  <a key={l.href} href={l.href} onClick={closeMobile}>{l.label}</a>
                ))}
              </div>
            </div>

            <div className="mobile-menu-contact">
              <a href="mailto:ssfineco@gmail.com">ssfineco@gmail.com</a>
              <a href="mailto:secretary@ssfineco.com">secretary@ssfineco.com</a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
