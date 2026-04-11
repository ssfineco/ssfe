import React from 'react';

export default function Hero(){
  return (
    <section className="hero" id="top" aria-label="Hero">
      <div className="hero-inner container">
        <div className="hero-left reveal">
          <div className="eyebrow">Society for Sustainable Finance &amp; Economics</div>
          <h1 className="hero-title">
            Shaping sustainable finance<br />
            <span className="accent">for resilient economies.</span>
          </h1>
          <p className="hero-desc">
            We convene researchers, policy-makers and practitioners to integrate
            environmental and social resilience into finance and economic decision-making.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="/#membership">
              <span>Membership</span>
              <span className="btn-arrow" aria-hidden="true"></span>
            </a>
            <a className="btn btn-primary" href="/icsf">
              <span>ICSF 2026</span>
              <span className="btn-arrow" aria-hidden="true"></span>
            </a>
          </div>
        </div>

        <div className="hero-pillars reveal reveal-delay-2">
          <div className="pillar">
            <span className="pillar-num">01</span>
            <div>
              <div className="pillar-title">Research</div>
              <div className="pillar-sub">Evidence for policy and markets</div>
            </div>
          </div>
          <div className="pillar">
            <span className="pillar-num">02</span>
            <div>
              <div className="pillar-title">Policy</div>
              <div className="pillar-sub">Climate-aligned economics</div>
            </div>
          </div>
          <div className="pillar">
            <span className="pillar-num">03</span>
            <div>
              <div className="pillar-title">Practice</div>
              <div className="pillar-sub">Practitioner networks and tools</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
