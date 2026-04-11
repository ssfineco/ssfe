import React from 'react';
import PriceCard from './PriceCard';

export default function Membership(){
  return (
    <section id="membership" className="section">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">Membership</div>
            <h2 className="section-title">Join a community shaping sustainable finance.</h2>
          </div>
          <p className="section-lede">
            Membership applications are currently closed. Indicative annual fees are shown
            below (INR for Indian nationals · USD for international members).
          </p>
        </div>

        <div className="grid-3 reveal reveal-delay-1">
          <PriceCard title="Associate (individual)" inr="INR 3,500" usd="USD 45" />
          <PriceCard title="Professional" inr="INR 9,000" usd="USD 110" />
          <PriceCard title="Corporate" inr="INR 36,000" usd="USD 450" />
        </div>

        <div
          className="reveal reveal-delay-2"
          style={{
            marginTop: '2rem',
            padding: '1.1rem 1.4rem',
            borderRadius: 14,
            border: '1px dashed var(--hairline-strong)',
            background: 'var(--mist)',
            display: 'flex',
            alignItems: 'center',
            gap: '.75rem',
            flexWrap: 'wrap',
            color: 'var(--ink-70)',
            fontSize: '.95rem'
          }}
        >
          <span
            style={{
              fontSize: '.72rem',
              textTransform: 'uppercase',
              letterSpacing: '.16em',
              color: 'var(--leaf-700)',
              fontWeight: 600,
              padding: '.3rem .65rem',
              border: '1px solid var(--leaf-300)',
              borderRadius: 999
            }}
          >
            Status
          </span>
          Membership opening — <strong style={{color:'var(--deep-ink)'}}>to be announced.</strong>
        </div>
      </div>
    </section>
  );
}
