import React from 'react';
import Person from './Person';

export default function Leadership(){
  return (
    <section id="leadership" className="container" style={{padding:'3rem 1rem'}}>
      <h2 className="section-title">Leadership</h2>
      <p className="small">Office bearers as on official letterhead.</p>

      <div className="style-grid" style={{marginTop:'1rem'}}>
        <Person name="Prof Bhagirath Panda" role="President"/>
        <Person name="Dr. Purna Chandra Parida" role="Vice President"/>
        <Person name="Dr. Naresh Chandra Sahu" role="Secretary"/>
        <Person name="Dr. Avishek Bhandari" role="Joint Secretary"/>
        <Person name="Dr. Sayel Basel" role="Treasurer"/>
        <div className="style-card">
          <div className="kicker">Executive Members</div>
          <ul style={{marginTop:'.6rem',color:'rgba(10,30,20,0.75)'}}>
            <li>Dr. Thirthankar C Patnaik</li>
            <li>Dr. Pabitra Kumar Jena</li>
            <li>Dr. Shahnawaz Ahmed</li>
            <li>Dr. Aswathy Rachel Varughese</li>
            <li>Dr. Renbini Kikon</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
