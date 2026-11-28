import React from 'react';

// Announcement strip shown on the landing page only. Links to /icsf.
export default function ConferenceStrip(){
  return (
    <div className="conf-strip" role="note">
      <span className="dot" aria-hidden="true"></span>
      <span><strong>ICSF 2026</strong> · 2nd Int'l Conference on Sustainable Finance &amp; Circular Economy</span>
      <span>·</span>
      <span>04 – 06 Dec 2026 · IIT Bhubaneswar</span>
      <span>·</span>
      <a href="/icsf#icsf-invitation">View the invitation &nbsp;→</a>
    </div>
  );
}
