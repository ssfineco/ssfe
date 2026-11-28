import React from 'react';

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2.5"/>
    <path d="M3 6l9 7 9-7"/>
  </svg>
);

const PinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s-7-7.2-7-12a7 7 0 1 1 14 0c0 4.8-7 12-7 12z"/>
    <circle cx="12" cy="10" r="2.5"/>
  </svg>
);

export default function Contact(){
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">Contact</div>
            <h2 className="section-title">Let's start a conversation.</h2>
          </div>
          <p className="section-lede">
            For membership, events, media or research collaborations — our team
            usually responds within a few business days.
          </p>
        </div>

        <div
          style={{
            display:'grid',
            gridTemplateColumns:'1fr 1.1fr',
            gap:'clamp(1.5rem, 4vw, 3rem)',
            alignItems:'start'
          }}
          className="contact-grid"
        >
          <div className="contact-info reveal reveal-delay-1">
            <div className="contact-item">
              <div className="contact-icon"><MailIcon /></div>
              <div>
                <strong>General enquiries</strong>
                <a href="mailto:ssfineco@gmail.com">ssfineco@gmail.com</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon"><MailIcon /></div>
              <div>
                <strong>Secretary</strong>
                <a href="mailto:secretary@ssfineco.com">secretary@ssfineco.com</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon"><PinIcon /></div>
              <div>
                <strong>Registered address</strong>
                <div style={{color:'var(--ink-70)', fontSize:'.95rem', lineHeight:1.6}}>
                  Startup Garage, IIT Bhubaneswar Research and<br />
                  Entrepreneurship Park, C/O IIT Bhubaneswar,<br />
                  Samantapuri, Bhubaneswar, Odisha 751013
                </div>
              </div>
            </div>
          </div>

          <form
            className="form reveal reveal-delay-2"
            onSubmit={(e)=>{
              // No backend: hand the message to the visitor's own mail app, addressed to SSFE.
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const name = String(f.get('name') || '').trim();
              const body = `${String(f.get('message') || '').trim()}\n\n— ${name}\n${String(f.get('email') || '').trim()}`;
              window.location.href = `mailto:ssfineco@gmail.com?subject=${encodeURIComponent(`Website enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
            }}
          >
            <input name="name" placeholder="Full name" required aria-label="Full name" autoComplete="name" />
            <input name="email" placeholder="Email" required type="email" aria-label="Email" autoComplete="email" />
            <textarea name="message" placeholder="Your message" rows="5" aria-label="Message" required />
            <div className="form-row">
              <button className="btn btn-primary" type="submit">
                <span>Send via email</span>
                <span className="btn-arrow" aria-hidden="true"></span>
              </button>
              <button
                type="reset"
                className="btn btn-ghost"
                style={{padding:'.85rem 1.2rem'}}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px){
          .contact-grid{ grid-template-columns: 1fr !important }
        }
      `}</style>
    </section>
  );
}
