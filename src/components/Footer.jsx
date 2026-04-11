import React from 'react';

const INSTAGRAM_URL = 'https://www.instagram.com/ssfineco/';
const LINKEDIN_URL  = 'https://www.linkedin.com/in/society-for-sustainable-finance-and-economics-ssfe-18b243393/';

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

export default function Footer(){
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-columns">
        <div>
          <h3>SSFE</h3>
          <p style={{opacity:.82, maxWidth:'44ch', lineHeight:1.7, marginTop:'.5rem'}}>
            A professional society convening researchers, practitioners and policy-makers
            to mainstream sustainability in finance and economics.
          </p>
          <p style={{opacity:.6, fontSize:'.78rem', marginTop:'1rem', lineHeight:1.6}}>
            c/o School of HSSM, IIT Bhubaneswar<br />
            Argul Campus, Bhubaneswar, Odisha 751013, India
          </p>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>
            <li><a href="/#about">About</a></li>
            <li><a href="/#leadership">Leadership</a></li>
            <li><a href="/#membership">Membership</a></li>
            <li><a href="/#events">Events</a></li>
            <li><a href="/#contact">Contact</a></li>
            <li><a href="/icsf">ICSF 2026</a></li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Use</a></li>
            <li><a href="/code-of-conduct">Code of Conduct</a></li>
            <li><a href="/refund-policy">Refund Policy</a></li>
            <li><a href="/accessibility">Accessibility</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:ssfineco@gmail.com">ssfineco@gmail.com</a></li>
            <li><a href="mailto:secretary@ssfineco.com">secretary@ssfineco.com</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div>© {new Date().getFullYear()} Society for Sustainable Finance &amp; Economics. All rights reserved.</div>
        <div className="socials">
          <a
            className="social-btn"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow SSFE on Instagram"
            title="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            className="social-btn"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow SSFE on LinkedIn"
            title="LinkedIn"
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
