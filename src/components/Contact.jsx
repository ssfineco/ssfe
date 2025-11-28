import React from 'react';

export default function Contact(){
  return (
    <section id="contact" className="container" style={{padding:'3rem 1rem'}}>
      <h2 className="section-title">Contact</h2>
      <p className="small">For membership, events or research collaborations, contact us at:</p>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem',marginTop:'1rem'}}>
        <div>
          <div style={{fontWeight:700,color:'var(--leaf-700)'}}>info@ssfe.org</div>
          <div style={{marginTop:8}}><strong>Address</strong>: Startup Garage, IIT Bhubaneswar Research and Entrepreneurship Park, C/O IIT Bhubaneswar, Samantapuri, Bhubaneswar, Odisha 751013</div>
        </div>

        <form onSubmit={(e)=>{ e.preventDefault(); alert('Thanks — we will get back to you'); }} style={{background:'var(--ivory)',padding:'1rem',borderRadius:8}}>
          <input placeholder="Full name" required style={{width:'100%',padding:8,borderRadius:6,border:'1px solid rgba(10,30,20,0.06)'}} />
          <input placeholder="Email" required type="email" style={{width:'100%',padding:8,borderRadius:6,border:'1px solid rgba(10,30,20,0.06)',marginTop:8}} />
          <textarea placeholder="Message" rows="4" style={{width:'100%',padding:8,borderRadius:6,border:'1px solid rgba(10,30,20,0.06)',marginTop:8}} />
          <div style={{marginTop:8,display:'flex',gap:8}}>
            <button className="cta-btn" type="submit">Send</button>
            <button type="reset" style={{padding:'.5rem 1rem',borderRadius:999,border:'1px solid rgba(10,30,20,0.06)',background:'transparent'}}>Reset</button>
          </div>
        </form>
      </div>
    </section>
  );
}
