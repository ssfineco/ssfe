import React from 'react';
import Person from './Person';

export default function Leadership(){
  return (
    <section id="leadership" className="section section--alt">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">Leadership</div>
            <h2 className="section-title">Office bearers &amp; executive members.</h2>
          </div>
          <p className="section-lede">
            A diverse council of researchers, policy advisors and practitioners steering the
            society's work across research, education and public engagement.
          </p>
        </div>

        <div className="grid-auto">
          <div className="reveal reveal-delay-1"><Person name="Prof. Bhagirath Panda" role="President"/></div>
          <div className="reveal reveal-delay-1"><Person name="Dr. Purna Chandra Parida" role="Vice President"/></div>
          <div className="reveal reveal-delay-2"><Person name="Dr. Naresh Chandra Sahu" role="Secretary" img="/icsf/people/sahu.webp"/></div>
          <div className="reveal reveal-delay-2"><Person name="Dr. Avishek Bhandari" role="Joint Secretary" img="/icsf/people/bhandari.webp"/></div>
          <div className="reveal reveal-delay-3"><Person name="Dr. Sayel Basel" role="Treasurer" img="/icsf/people/basel.webp"/></div>

          <article className="card reveal reveal-delay-3">
            <div className="card-kicker">Executive Members</div>
            <ul style={{marginTop:'.7rem', paddingLeft:'1.05rem', color:'var(--ink-70)', fontSize:'.92rem', lineHeight:1.85}}>
              <li>Dr. Tirthankar Patnaik</li>
              <li>Dr. Pabitra Kumar Jena</li>
              <li>Dr. Shahnawaz Ahmed</li>
              <li>Dr. Aswathy Rachel Varughese</li>
              <li>Dr. Renbeni Kikon</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
