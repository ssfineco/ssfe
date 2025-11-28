import React, { useEffect, useState } from 'react';

export default function Header({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main">
      <div className="nav-inner">
        <a href="#top" className="logo">
          <img src="/logo_icon.png" alt="SSFE logo" />
          <span style={{fontSize:14, marginLeft:8}}>SSFE</span>
        </a>

        <div className="nav-links" role="menubar">
          <a className="nav-link" href="#about">About</a>
          <a className="nav-link" href="#leadership">Leadership</a>
          <a className="nav-link" href="#membership">Membership</a>
          <a className="nav-link" href="#events">Events</a>
          <a className="nav-link" href="#contact">Contact</a>
          <a className="cta-btn" href="#membership">Membership</a>
        </div>

        <button className="mobile-toggle" aria-label="Open menu" onClick={() => setMenuOpen(s => !s)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}
