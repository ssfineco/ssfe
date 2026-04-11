import React from 'react';

// Shared layout for all legal/policy pages: Privacy, Terms, Code of Conduct,
// Refund Policy, Accessibility. Provides a consistent hero, last-updated line
// and a readable article body with long-form typography.
export default function LegalPage({ eyebrow = 'Legal', title, subtitle, lastUpdated, effective, children }){
  return (
    <section className="legal-page">
      <div className="container">
        <div className="legal-head reveal">
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="legal-title">{title}</h1>
          {subtitle && <p className="legal-subtitle">{subtitle}</p>}
          <div className="legal-meta">
            {effective && <span>Effective: {effective}</span>}
            {effective && lastUpdated && <span className="sep"> · </span>}
            {lastUpdated && <span>Last updated: {lastUpdated}</span>}
          </div>
        </div>

        <article className="legal-body reveal reveal-delay-1">
          {children}
        </article>

        <div className="legal-footer reveal reveal-delay-2">
          <div className="eyebrow" style={{marginBottom:'.65rem'}}>Questions?</div>
          <p className="legal-sub">
            Write to the Secretary at{' '}
            <a href="mailto:secretary@ssfineco.com">secretary@ssfineco.com</a>
            {' '}or the general inbox at{' '}
            <a href="mailto:ssfineco@gmail.com">ssfineco@gmail.com</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
