import React from 'react';
import { openPdfViewer } from './PdfViewer';
import { InvitationShowcase, InvitationEdgeTab, InvitationViewer, openInvitation } from './InvitationGallery';

const CONFERENCE_URL = 'https://conference.iitbbs.ac.in/icsf/';
const IITBBS_URL = 'https://www.iitbbs.ac.in/index.php/international-conference-on-sustainable-finance/';

const THEMES = [
  'Core Sustainable Finance',
  'Derivatives & Risk Management',
  'Circular Economy & Entrepreneurship',
  'Technology & Innovation',
  'Institutions, Governance & Development',
];

// Programme at a glance (from the official invitation, November 2026).
const PROGRAMME = [
  { label: 'Inaugural ceremony',  date: '04 Dec 2026',      desc: 'Opening of ICSF 2026. Chief Guest: Dr. Michael Debabrata Patra, Former Deputy Governor, RBI.', major: true },
  { label: 'Conference sessions', date: '04 – 06 Dec 2026', desc: 'Keynotes, paper presentations, panel discussions and workshops at IIT Bhubaneswar.' },
  { label: 'Valedictory session', date: '06 Dec 2026',      desc: 'Chief Guest: Prof. Bhagirathi Panda. Best Paper Awards, certificates of appreciation and vote of thanks.', major: true },
];

// Guests confirmed in the official invitation.
const INAUGURAL = [
  { role: 'Chief Patron',    name: 'Prof. Shreepad Karmalkar',   affil: 'Director, IIT Bhubaneswar',                           img: 'karmalkar', lead: true },
  { role: 'Chief Guest',     name: 'Dr. Michael Debabrata Patra', affil: 'Former Deputy Governor, Reserve Bank of India',        img: 'patra', lead: true },
  { role: 'Guest of Honour', name: 'Prof. Binayak Rath',         affil: 'Former Vice Chancellor, Utkal University',            img: 'binayak-rath' },
  { role: 'Guest of Honour', name: 'Prof. Kulbhushan Balooni',   affil: 'Vice Chancellor, Birla Global University',            img: 'balooni' },
  { role: 'Keynote Speaker', name: 'Dr. Tirthankar Patnaik',     affil: 'Chief Economist, National Stock Exchange of India',   img: 'patnaik' },
  { role: 'Keynote Speaker', name: 'Mr. Debojyoti Dey',          affil: 'Vice President & Head of Research, Multi Commodity Exchange of India Ltd.', img: 'dey' },
];
const VALEDICTORY = [
  { role: 'Chief Guest',     name: 'Prof. Bhagirathi Panda',     affil: 'Director, Bandhan School of Business; Former Honorary Director, ICSSR-NERC', img: 'panda', lead: true },
  { role: 'Keynote Speaker', name: 'Dr. Sarat Chandra Dhal',     affil: 'Adviser & Chief General Manager, DEPR, Reserve Bank of India, Mumbai', img: 'dhal' },
  { role: 'Keynote Speaker', name: 'Prof. Surender Singh Mor',   affil: 'Bhagat Phool Singh Mahila Vishwavidyalaya (BPSMV), Sonipat, Haryana', img: 'mor' },
];

const RSVP = ['Dr. Naresh Chandra Sahu', 'Dr. Akshaya Kumar Rath', 'Dr. Avishek Bhandari', 'Dr. Sayel Basel'];
const RSVP_PHONES = ['+91 79780 14796', '+91 82503 62496'];

const ORGANISERS = [
  { role: 'Chief Patron',        name: 'Prof. Shreepad Karmalkar', affil: 'Director, IIT Bhubaneswar',            img: 'karmalkar', lead: true },
  { role: 'Conference Convener', name: 'Dr. Naresh Chandra Sahu',  affil: 'Associate Professor, IIT Bhubaneswar', img: 'sahu', tag: 'Secretary, SSFE', lead: true },
  { role: 'Conference Convener', name: 'Dr. Akshaya Kumar Rath',   affil: 'Associate Professor, IIT Bhubaneswar', img: 'rath' },
  { role: 'Co-Convener',         name: 'Dr. Sayel Basel',          affil: 'Assistant Professor, IIT Bhubaneswar', img: 'basel', tag: 'Treasurer, SSFE' },
  { role: 'Co-Convener',         name: 'Dr. Avishek Bhandari',     affil: 'Assistant Professor, IIT Bhubaneswar', img: 'bhandari', tag: 'Joint Secretary, SSFE' },
];

// Portrait card shared by the guest list and the committee; a monogram stands in when no photo is on file.
const initials = (name) => name.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, '').split(/\s+/).filter(w => w.length > 1).slice(0, 2).map(w => w[0]).join('');
function PersonCard({ p }){
  return (
    <div className={`spk ${p.lead ? 'is-lead' : ''}`}>
      {p.img
        ? <img src={`/icsf/people/${p.img}.webp`} alt="" loading="lazy" decoding="async" />
        : <span className="spk-mono" aria-hidden="true">{initials(p.name)}</span>}
      <div>
        <div className="spk-role">{p.role}</div>
        <div className="spk-name">{p.name}</div>
        <div className="spk-affil">{p.affil}</div>
        {p.tag && <div className="spk-tag">{p.tag}</div>}
      </div>
    </div>
  );
}

const PARTNERS = [
  { name: 'IIT Bhubaneswar',                                    role: 'Host Institute' },
  { name: 'School of HSSM',                                     role: 'Organiser' },
  { name: 'National Stock Exchange (NSE)',                      role: 'Collaborator' },
  { name: 'Society for Sustainable Finance & Economics (SSFE)', role: 'Collaborator' },
  { name: 'Multi Commodity Exchange of India (MCX)',            role: 'Collaborator' },
  { name: 'Birla Global University (BGU)',                      role: 'Collaborator' },
  { name: 'ICSSR – Eastern Regional Centre',                    role: 'Collaborator' },
  { name: 'Research & Entrepreneurship Park (REP)',             role: 'Collaborator' },
];

// Conference status in IST: days to go before 4 Dec, "Day n of 3" during, "Concluded" after.
const conferenceStatus = (now = Date.now()) => {
  const start = Date.parse('2026-12-04T00:00:00+05:30');
  const end   = Date.parse('2026-12-07T00:00:00+05:30');
  const DAY = 864e5;
  if (now < start) { const d = Math.ceil((start - now) / DAY); return { num: d, text: d === 1 ? 'day to go' : 'days to go' }; }
  if (now < end)   return { num: `Day ${Math.floor((now - start) / DAY) + 1}`, text: 'of 3 · happening now' };
  return { num: null, text: 'Concluded · thank you for joining us' };
};

const handleBrochure = (e) => { e.preventDefault(); openPdfViewer(); };

const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z" />
    <path d="M4 16a4 4 0 0 1 4-4h10" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function ConferenceICSF(){
  const status = conferenceStatus();

  return (
    <section id="icsf" className="conf-section" aria-label="ICSF 2026 Conference">
        <div className="container" style={{position:'relative'}}>
          {/* --- Conference head: title + big date card ------------------ */}
          <div className="conf-head">
            <div className="conf-head-left reveal">
              <div className="conf-eyebrow">
                <span className="dot" aria-hidden="true"></span>
                ICSF · 2nd International Conference
              </div>
              <h2 className="conf-title">
                Sustainable Finance<br />&amp; <em>Circular Economy.</em>
              </h2>
              <div className="conf-tagline">
                Entrepreneurial pathways for inclusive &amp; responsible growth.
              </div>
              <p className="conf-sub">
                A three-day international gathering of researchers, regulators and
                industry practitioners exploring the intersection of finance management,
                derivatives, ESG stocks and green bonds — through keynotes, panel
                discussions and interactive workshops.
              </p>
              <div className="conf-cta">
                <button className="btn btn-primary" onClick={() => openInvitation('a-issue')}>
                  <BookIcon />
                  <span>View the invitation</span>
                </button>
                <button className="btn btn-ghost" onClick={handleBrochure}>
                  <span>Brochure</span>
                </button>
                <a
                  className="btn btn-ghost"
                  href={CONFERENCE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalIcon />
                  <span>Conference website</span>
                </a>
              </div>
            </div>

            <div className="conf-datecard reveal reveal-delay-2" aria-label="Conference dates">
              <div className="conf-datecard-label">Save the dates</div>
              <div className="conf-datecard-dates">
                04 <span className="sep">–</span> 06
              </div>
              <div className="conf-datecard-month">December 2026</div>
              <div className="conf-datecard-venue">
                <strong>IIT Bhubaneswar</strong>
                School of HSSM · Argul Campus<br />Odisha, India
              </div>
              <div className="conf-countdown" aria-live="polite">
                {status.num !== null && <span className="num">{status.num}</span>}
                <span>{status.text}</span>
              </div>
            </div>
          </div>

          {/* --- The Invitation (three editions) ------------------------ */}
          <InvitationShowcase />

          {/* --- About the Conference ----------------------------------- */}
          <div id="icsf-about" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">01 · About the Conference</div>
            <h3 className="conf-sub-title">Responsible finance for a circular world.</h3>
            <p className="conf-sub-lede">
              In an era where financial markets are increasingly intertwined with
              environmental and social responsibilities, responsible finance management
              has never been more critical. This conference brings together experts,
              thought leaders and practitioners to explore innovative strategies,
              evolving regulations and the ethical dimensions of financial decision-making —
              with a special focus on ESG integration, green bonds, derivatives and the
              role of circular-economy thinking in finance.
            </p>
          </div>

          {/* --- About IIT Bhubaneswar ---------------------------------- */}
          <div id="icsf-iitbbs" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">02 · About IIT Bhubaneswar</div>
            <h3 className="conf-sub-title">A 936-acre campus in the foothills of Barunei.</h3>
            <div className="conf-two-col">
              <p className="conf-sub-lede" style={{marginTop:'.25rem'}}>
                Established in 2008 as one of eight second-generation IITs, IIT Bhubaneswar
                is a green campus spread over 936 acres of serene foothills near Argul.
                The School of Humanities, Social Sciences and Management (HSSM) convenes
                interdisciplinary research across Economics, English, Psychology and
                Philosophy, with doctoral programs and path-breaking collaborations that
                make it the natural home for a conference on sustainable finance.
              </p>
              <div className="info-card">
                <h4>Host institute at a glance</h4>
                <ul>
                  <li>Established 2008 · Ministry of Education, Government of India</li>
                  <li>Green 936-acre permanent campus at Argul, Odisha</li>
                  <li>Seven schools of study · UG, PG and PhD programs</li>
                  <li>Research &amp; Entrepreneurship Park incubating 50+ startups</li>
                </ul>
              </div>
            </div>
          </div>

          {/* --- Eminent Speakers --------------------------------------- */}
          <div id="icsf-speakers" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">03 · Eminent Speakers</div>
            <h3 className="conf-sub-title">Voices from academia, markets &amp; policy.</h3>
            <p className="conf-sub-lede">
              The inaugural ceremony on 4 December and the valedictory session on 6 December
              bring together leaders from the Reserve Bank of India, India&rsquo;s exchanges and
              universities.
            </p>
            {[['Inaugural ceremony · 04 Dec 2026', INAUGURAL], ['Valedictory session · 06 Dec 2026', VALEDICTORY]].map(([label, people]) => (
              <div className="spk-group" key={label}>
                <div className="spk-group-label">{label}</div>
                <div className="spk-grid">
                  {people.map(p => <PersonCard p={p} key={p.name} />)}
                </div>
              </div>
            ))}
          </div>

          {/* --- Themes ------------------------------------------------- */}
          <div id="icsf-themes" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">04 · Themes for the Conference</div>
            <h3 className="conf-sub-title">Five threads running through every session.</h3>
            <p className="conf-sub-lede">
              We invite original research papers, conceptual studies, policy analyses and
              case studies from scholars, industry professionals and policymakers. Submissions
              may address — but are not limited to — the following themes:
            </p>
            <div className="theme-chips">
              {THEMES.map(t => (
                <span key={t} className="theme-chip">{t}</span>
              ))}
            </div>
          </div>

          {/* --- Call for Papers ---------------------------------------- */}
          <div id="icsf-papers" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">05 · Call for Papers</div>
            <h3 className="conf-sub-title">Share your research with a global audience.</h3>
            <div className="conf-two-col">
              <p className="conf-sub-lede" style={{marginTop:'.25rem'}}>
                We welcome original research papers, conceptual studies, policy analyses
                and case studies aligned with the conference themes. Accepted papers are
                considered for presentation, publication opportunities and the Best Paper Award.
                Detailed submission guidelines and dates are published on the conference website.
              </p>
              <div className="info-card">
                <h4>What we look for</h4>
                <ul>
                  <li>Original, unpublished research aligned with the themes</li>
                  <li>Conceptual, empirical, policy and case-study formats</li>
                  <li>Clear contribution to sustainable finance &amp; economics</li>
                  <li>Submission via the official conference portal</li>
                </ul>
              </div>
            </div>
            <div style={{marginTop:'1.25rem'}}>
              <a
                className="btn btn-primary"
                href={CONFERENCE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Submit a paper</span>
                <span className="btn-arrow" aria-hidden="true"></span>
              </a>
            </div>
          </div>

          {/* --- Important Dates ---------------------------------------- */}
          <div id="icsf-dates" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">06 · Programme at a Glance</div>
            <h3 className="conf-sub-title">Three days at IIT Bhubaneswar.</h3>
            <p className="conf-sub-lede">
              ICSF 2026 runs from <strong style={{color:'var(--leaf-900)'}}>04 to 06 December 2026</strong> at
              IIT Bhubaneswar, Argul. Session-wise schedules are published on the conference website.
            </p>
            <div className="timeline">
              {PROGRAMME.map((d) => (
                <div key={d.label} className={`timeline-item ${d.major ? 'is-major' : ''}`}>
                  <div className="timeline-label">{d.label}</div>
                  <div className="timeline-date">{d.date}</div>
                  <div className="timeline-desc">{d.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* --- Registration ------------------------------------------- */}
          <div id="icsf-registration" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">07 · Registration</div>
            <h3 className="conf-sub-title">Secure your seat at ICSF 2026.</h3>
            <div className="conf-two-col">
              <p className="conf-sub-lede" style={{marginTop:'.25rem'}}>
                Registration is handled through the official conference portal, which lists
                the delegate, student and industry tiers and their fees. Papers accepted for
                presentation require at least one author to register.
              </p>
              <div className="info-card">
                <h4>Tiers at a glance</h4>
                <ul>
                  <li>Student delegates (presenting &amp; non-presenting)</li>
                  <li>Academic &amp; faculty delegates</li>
                  <li>Industry, policy &amp; regulatory delegates</li>
                  <li>International delegates</li>
                </ul>
              </div>
            </div>
            <div style={{marginTop:'1.25rem', display:'flex', gap:'.75rem', flexWrap:'wrap'}}>
              <a className="btn btn-primary" href={CONFERENCE_URL} target="_blank" rel="noopener noreferrer">
                <span>Register</span>
                <span className="btn-arrow" aria-hidden="true"></span>
              </a>
              <a className="btn btn-ghost" href={IITBBS_URL} target="_blank" rel="noopener noreferrer">
                IIT Bhubaneswar info page
              </a>
            </div>
          </div>

          {/* --- Best Paper Award --------------------------------------- */}
          <div id="icsf-award" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">08 · Best Paper Award</div>
            <h3 className="conf-sub-title">Recognising exceptional research.</h3>
            <p className="conf-sub-lede">
              The Best Paper Award recognises outstanding scholarly contributions to
              sustainable finance and circular-economy research. Eligible papers are
              evaluated by the Scientific Committee on originality, analytical rigour,
              policy relevance and clarity. Winners are announced at the valedictory
              session on 6 December 2026 and receive a citation, certificate and
              publication consideration.
            </p>
          </div>

          {/* --- Committees --------------------------------------------- */}
          <div id="icsf-committees" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">09 · Committees</div>
            <h3 className="conf-sub-title">The people behind ICSF 2026.</h3>
            <p className="conf-sub-lede">
              A distinguished organising and scientific committee of faculty and researchers
              from IITs, IIMs, central universities and policy institutes curates the
              conference programme. The full list is available on the conference website.
            </p>
            <div className="spk-grid">
              {ORGANISERS.map(p => <PersonCard p={p} key={p.name} />)}
            </div>
          </div>

          {/* --- Partners ----------------------------------------------- */}
          <div id="icsf-partners" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">10 · Our Partners</div>
            <h3 className="conf-sub-title">Organised &amp; collaborating institutions.</h3>
            <p className="conf-sub-lede">
              ICSF 2026 is organised by the School of HSSM, IIT Bhubaneswar in collaboration
              with leading institutions from market infrastructure, research and academia.
            </p>
            <div className="partners-row">
              {PARTNERS.map(p => (
                <div className="partner" key={p.name}>
                  <div className="partner-name">{p.name}</div>
                  <div className="partner-role">{p.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* --- Sponsorship -------------------------------------------- */}
          <div id="icsf-sponsorship" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">11 · Sponsorship Opportunity</div>
            <h3 className="conf-sub-title">Partner with a flagship sustainable-finance forum.</h3>
            <div className="conf-two-col">
              <p className="conf-sub-lede" style={{marginTop:'.25rem'}}>
                Sponsoring ICSF 2026 puts your brand in front of academic, policy and
                industry leaders shaping India&rsquo;s sustainable-finance agenda. Packages
                include keynote &amp; session sponsorships, exhibition stalls, media
                partnerships and CSR alignment opportunities.
              </p>
              <div className="info-card">
                <h4>Sponsorship benefits</h4>
                <ul>
                  <li>Branding across keynotes, panels &amp; collateral</li>
                  <li>Dedicated exhibition &amp; networking spaces</li>
                  <li>Access to delegate &amp; researcher networks</li>
                  <li>Recognition in proceedings &amp; post-event reports</li>
                </ul>
              </div>
            </div>
            <div style={{marginTop:'1.25rem'}}>
              <a className="btn btn-primary" href="mailto:ssfineco@gmail.com?subject=ICSF%202026%20Sponsorship%20Enquiry">
                <span>Enquire about sponsorship</span>
                <span className="btn-arrow" aria-hidden="true"></span>
              </a>
            </div>
          </div>

          {/* --- Conference Contact ------------------------------------- */}
          <div id="icsf-contact" className="conf-sub-section reveal">
            <div className="conf-sub-eyebrow">12 · Conference Contact</div>
            <h3 className="conf-sub-title">Reach the organising team.</h3>
            <div className="conf-two-col">
              <p className="conf-sub-lede" style={{marginTop:'.25rem'}}>
                For queries on paper submission, registration, sponsorship or general
                programme information, write to the organising team. For the most current
                details — dates, fees and speaker updates — visit the conference website.
              </p>
              <div style={{display:'grid', gap:'1rem'}}>
              <div className="info-card">
                <h4>RSVP for the ceremonies</h4>
                <ul>
                  {RSVP.map(n => <li key={n}>{n}</li>)}
                  <li>{RSVP_PHONES.map((ph, i) => (
                    <React.Fragment key={ph}>{i > 0 && ' · '}<a href={`tel:${ph.replace(/\s/g, '')}`} style={{color:'var(--leaf-700)', fontWeight:600}}>{ph}</a></React.Fragment>
                  ))}</li>
                  <li>Venue: IIT Bhubaneswar, Argul, Jatni, Odisha 752051</li>
                </ul>
              </div>
              <div className="info-card">
                <h4>Get in touch</h4>
                <ul>
                  <li>General: <a href="mailto:ssfineco@gmail.com" style={{color:'var(--leaf-700)', fontWeight:600}}>ssfineco@gmail.com</a></li>
                  <li>Secretary: <a href="mailto:secretary@ssfineco.com" style={{color:'var(--leaf-700)', fontWeight:600}}>secretary@ssfineco.com</a></li>
                  <li>Website: <a href={CONFERENCE_URL} target="_blank" rel="noopener noreferrer" style={{color:'var(--leaf-700)', fontWeight:600}}>conference.iitbbs.ac.in/icsf</a></li>
                  <li>Host: School of HSSM, IIT Bhubaneswar</li>
                </ul>
              </div>
              </div>
            </div>
          </div>

        </div>
        <InvitationEdgeTab />
        <InvitationViewer />
      </section>
  );
}
