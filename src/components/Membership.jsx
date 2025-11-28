import React from 'react';
import PriceCard from './PriceCard';

export default function Membership(){
  return (
    <section id="membership" className="container" style={{padding:'3rem 1rem'}}>
      <h2 className="section-title">Membership</h2>
      <p className="small"><strong>Membership applications are currently closed.</strong> Indicative prices shown (INR for Indians; USD for foreign nationals).</p>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'1rem',marginTop:'1rem'}}>
        <PriceCard title="Associate (individual)" inr="INR 3,500" usd="USD 45" />
        <PriceCard title="Professional" inr="INR 9,000" usd="USD 110" />
        <PriceCard title="Corporate" inr="INR 36,000" usd="USD 450" />
      </div>

      <div style={{marginTop:'1rem', padding:'1rem', border:'1px dashed rgba(10,30,20,0.06)', borderRadius:8}}>
        Membership opening: <strong>To be announced</strong>
      </div>
    </section>
  );
}
