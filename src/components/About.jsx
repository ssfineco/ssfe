import React from 'react';

export default function About(){
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">About</div>
            <h2 className="section-title">
              A professional society for sustainable finance.
            </h2>
          </div>
          <p className="section-lede">
            The Society for Sustainable Finance &amp; Economics is a professional body focused on
            research, policy engagement and practitioner networks that mainstream sustainability
            into finance and economic decision-making.
          </p>
        </div>

        <div className="grid-3">
          <article className="card reveal reveal-delay-1">
            <div className="card-kicker">Vision</div>
            <h3 className="card-title">Mainstream sustainability</h3>
            <p className="card-body">
              Integrate climate and social resilience into public policy and market practice.
            </p>
          </article>

          <article className="card reveal reveal-delay-2">
            <div className="card-kicker">Mission</div>
            <h3 className="card-title">Research &amp; capacity</h3>
            <p className="card-body">
              Build evidence, convene stakeholders, and design tools for climate-aligned economics.
            </p>
          </article>

          <article className="card reveal reveal-delay-3">
            <div className="card-kicker">Activities</div>
            <h3 className="card-title">Workshops &amp; briefs</h3>
            <p className="card-body">
              Workshops, policy briefs, practitioner networks and certification programs.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
