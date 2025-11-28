import React from 'react';

export default function About(){
  return (
    <section id="about" className="container" style={{padding:'3rem 1rem'}}>
      <h2 className="section-title">About SSFE</h2>
      <p className="small" style={{maxWidth: '66ch'}}>
        The Society for Sustainable Finance &amp; Economics is a professional body focused on research, policy engagement and practitioner networks that mainstream sustainability into finance.
      </p>

      <div className="style-grid" style={{marginTop:'1.5rem'}}>
        <div className="style-card">
          <div className="kicker">Vision</div>
          <h3 style={{marginTop:'.6rem', marginBottom:'.6rem'}}>Mainstream sustainability</h3>
          <p className="small">Integrate climate and social resilience into public policy and market practice.</p>
        </div>

        <div className="style-card">
          <div className="kicker">Mission</div>
          <h3 style={{marginTop:'.6rem', marginBottom:'.6rem'}}>Research & capacity</h3>
          <p className="small">Build evidence, convene stakeholders, and design tools for climate-aligned economics.</p>
        </div>

        <div className="style-card">
          <div className="kicker">Activities</div>
          <h3 style={{marginTop:'.6rem', marginBottom:'.6rem'}}>Workshops & briefs</h3>
          <p className="small">Workshops, policy briefs, practitioner networks and certification programs.</p>
        </div>
      </div>
    </section>
  );
}
