import React from 'react';

export default function Events(){
  return (
    <section id="events" className="container" style={{padding:'3rem 1rem'}}>
      <h2 className="section-title">Events</h2>
      <p className="small">Events are yet to be announced. We are curating workshops, summits and certification programs for the coming year.</p>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'1rem', marginTop:'1rem'}}>
        <div className="style-card"><div className="kicker">Coming soon</div><div style={{marginTop:8,fontWeight:700}}>Annual Summit</div></div>
        <div className="style-card"><div className="kicker">Coming soon</div><div style={{marginTop:8,fontWeight:700}}>Webinar Series</div></div>
        <div className="style-card"><div className="kicker">Coming soon</div><div style={{marginTop:8,fontWeight:700}}>Workshops</div></div>
      </div>
    </section>
  );
}
