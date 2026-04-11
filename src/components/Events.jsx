import React from 'react';
import { openPdfViewer } from './PdfViewer';

const handleBrochure = (e) => { e.preventDefault(); openPdfViewer(); };

export default function Events(){
  return (
    <section id="events" className="section section--alt">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">Events</div>
            <h2 className="section-title">Our calendar, at a glance.</h2>
          </div>
          <p className="section-lede">
            Our flagship gathering for 2026 is the <strong style={{color:'var(--deep-ink)'}}>2nd International Conference on Sustainable Finance &amp; Circular Economy</strong>.
            More workshops, summits and certification programs are curated through the year.
          </p>
        </div>

        {/* Featured event summary - links back to full ICSF section */}
        <div className="feature-card reveal reveal-delay-1">
          <div className="eyebrow" style={{marginBottom:'.8rem'}}>Flagship · 04 – 06 December 2026</div>
          <h3
            className="display-serif"
            style={{
              fontSize:'clamp(1.45rem, 2.4vw, 1.9rem)',
              color:'var(--leaf-900)',
              lineHeight:1.2,
              letterSpacing:'-0.01em',
              maxWidth:'28ch'
            }}
          >
            ICSF 2026 — Sustainable Finance &amp; Circular Economy
          </h3>
          <p className="small" style={{marginTop:'.9rem', maxWidth:'68ch', fontSize:'.98rem', lineHeight:1.7, color:'var(--ink-70)'}}>
            Three days of keynotes, panels and workshops at IIT Bhubaneswar — exploring
            ESG, green bonds, derivatives, risk management and the circular-economy
            pathways shaping responsible finance.
          </p>
          <div style={{marginTop:'1.3rem', display:'flex', gap:'.75rem', flexWrap:'wrap'}}>
            <a className="btn btn-primary" href="/icsf">
              <span>Full conference details</span>
              <span className="btn-arrow" aria-hidden="true"></span>
            </a>
            <button className="btn btn-ghost" onClick={handleBrochure}>
              View brochure
            </button>
          </div>
        </div>

        <div style={{marginTop:'2.5rem'}} className="reveal reveal-delay-2">
          <div className="eyebrow">Coming up later</div>
          <div className="grid-3" style={{marginTop:'1rem'}}>
            <div className="card">
              <div className="card-kicker">Coming soon</div>
              <div className="card-title">Annual Summit</div>
              <p className="card-body">A cross-sector convening of academia, industry and policy.</p>
            </div>
            <div className="card">
              <div className="card-kicker">Coming soon</div>
              <div className="card-title">Webinar Series</div>
              <p className="card-body">Monthly conversations with practitioners and regulators.</p>
            </div>
            <div className="card">
              <div className="card-kicker">Coming soon</div>
              <div className="card-title">Workshops</div>
              <p className="card-body">Hands-on training in ESG, green bonds and climate risk.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
