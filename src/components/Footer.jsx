import React from 'react';

export default function Footer(){
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-columns">
        <div>
          <h3 style={{fontFamily:'Playfair Display, serif',letterSpacing:'.12em'}}>SSFE</h3>
          <p style={{opacity:.9}}>A professional society convening researchers, practitioners and policy-makers to mainstream sustainability in finance.</p>
        </div>
        <div>
          <h4 style={{color:'var(--gold-accent)',marginBottom:'.5rem'}}>Quick links</h4>
          <ul style={{listStyle:'none',padding:0}}>
            <li><a href="#about" style={{color:'rgba(255,255,255,0.9)'}}>About</a></li>
            <li><a href="#membership" style={{color:'rgba(255,255,255,0.9)'}}>Membership</a></li>
            <li><a href="#events" style={{color:'rgba(255,255,255,0.9)'}}>Events</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{color:'var(--gold-accent)',marginBottom:'.5rem'}}>Contact</h4>
          <div style={{color:'rgba(255,255,255,0.9)'}}>info@ssfe.org</div>
        </div>
      </div>
      <div style={{maxWidth:1200,margin:'1.25rem auto 0',display:'flex',justifyContent:'space-between',alignItems:'center',gap:16}}>
        <div style={{opacity:.9}}>© {new Date().getFullYear()} Society for Sustainable Finance & Economics</div>
        <div style={{display:'flex',gap:8}}>
          <a style={{width:36,height:36,display:'inline-flex',alignItems:'center',justifyContent:'center',borderRadius:999,background:'rgba(255,255,255,0.06)'}}>IG</a>
          <a style={{width:36,height:36,display:'inline-flex',alignItems:'center',justifyContent:'center',borderRadius:999,background:'rgba(255,255,255,0.06)'}}>LI</a>
        </div>
      </div>
    </footer>
  );
}
