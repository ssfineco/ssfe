import React from 'react';

export default function Hero(){
  return (
    <section className="hero" id="top" aria-label="Hero">
      <div className="hero-inner container">
        <div className="hero-left">
          <div className="hero-sub display-serif">Society for Sustainable Finance & Economics</div>
          <h1 className="hero-title display-serif">Shaping sustainable finance for resilient economies</h1>
          <p className="hero-desc small">
            We convene researchers, policy-makers and practitioners to integrate environmental and social resilience into finance and economic decision-making.
          </p>
          <div className="hero-cta">
            <a className="cta-btn" href="#membership">Membership info</a>
            <a style={{ marginLeft: '0.75rem', padding:'.55rem 1rem', borderRadius:999, border:'1px solid rgba(10,30,20,0.06)', textDecoration:'none' }} href="#events">Events (coming soon)</a>
          </div>
        </div>
      </div>
    </section>
  );
}
