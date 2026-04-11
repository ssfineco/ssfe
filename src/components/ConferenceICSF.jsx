import React from 'react';
import { openPdfViewer } from './PdfViewer';

const CONFERENCE_URL = 'https://conference.iitbbs.ac.in/icsf/';
const IITBBS_URL = 'https://www.iitbbs.ac.in/index.php/international-conference-on-sustainable-finance/';

const THEMES = [
  'Core Sustainable Finance',
  'Derivatives & Risk Management',
  'Circular Economy & Entrepreneurship',
  'Technology & Innovation',
  'Institutions, Governance & Development',
];

// Conference dates (placeholder where official deadlines are not yet published).
const IMPORTANT_DATES = [
  { label: 'Paper submission',       date: 'To be announced', desc: 'Full-length paper deadline via the conference portal.' },
  { label: 'Notification',           date: 'To be announced', desc: 'Authors are notified of review decisions.' },
  { label: 'Early registration',     date: 'To be announced', desc: 'Discounted registration closes.' },
  { label: 'Conference',             date: '04 – 06 Dec 2026', desc: 'Three days of keynotes, panels and workshops at IIT Bhubaneswar.', major: true },
];

const ORGANISERS = [
  { role: 'Chief Patron',       name: 'Prof. Shreepad Karmalkar', affil: 'Director, IIT Bhubaneswar' },
  { role: 'Conference Convener', name: 'Dr. Naresh Chandra Sahu',  affil: 'Associate Professor, IIT Bhubaneswar' },
  { role: 'Conference Convener', name: 'Dr. Akshaya Kumar Rath',   affil: 'Associate Professor, IIT Bhubaneswar' },
  { role: 'Co-Convener',         name: 'Dr. Avishek Bhandari',     affil: 'Assistant Professor, IIT Bhubaneswar' },
  { role: 'Co-Convener',         name: 'Dr. Sayel Basel',          affil: 'Assistant Professor, IIT Bhubaneswar' },
];

const PARTNERS = [
  { name: 'IIT Bhubaneswar',                                    role: 'Host Institute' },
  { name: 'School of HSSM',                                     role: 'Organiser' },
  { name: 'National Stock Exchange (NSE)',                      role: 'Collaborator' },
  { name: 'Society for Sustainable Finance & Economics (SSFE)', role: 'Collaborator' },
  { name: 'Research & Entrepreneurship Park (REP)',             role: 'Collaborator' },
];

const daysUntil = (targetIso) => {
  try {
    const target = new Date(targetIso).getTime();
    const now = Date.now();
    const diff = Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
    return diff;
  } catch {
    return null;
  }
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
  const days = daysUntil('2026-12-04');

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
                <button className="btn btn-primary" onClick={handleBrochure}>
                  <BookIcon />
                  <span>View brochure</span>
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
              {days !== null && (
                <div className="conf-countdown" aria-live="polite">
                  <span className="num">{days}</span>
                  <span>days to go</span>
                </div>
              )}
            </div>
          </div>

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
            <h3 className="conf-sub-title">Voices from academia, industry &amp; policy.</h3>
            <p className="conf-sub-lede">
              The conference curates keynotes from leading scholars, central-bank economists,
              asset-management practitioners and policy thinkers working at the frontier of
              sustainable finance. The full speaker lineup is being finalised — register your
              interest via the conference website to be among the first to receive updates.
            </p>
            <div className="tile-grid">
              <div className="tile">
                <div className="tile-label">Keynote</div>
                <div className="tile-name">Academia</div>
                <div className="tile-body">
                  Thought-leaders from IITs, IIMs, global universities and policy schools.
                </div>
              </div>
              <div className="tile">
                <div className="tile-label">Keynote</div>
                <div className="tile-name">Industry</div>
                <div className="tile-body">
                  Practitioners from asset management, banking, ESG rating agencies and
                  market infrastructure.
                </div>
              </div>
              <div className="tile">
                <div className="tile-label">Keynote</div>
                <div className="tile-name">Policy &amp; Regulation</div>
                <div className="tile-body">
                  Economists and regulators shaping India&rsquo;s sustainable-finance framework.
                </div>
              </div>
            </div>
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
            <div className="conf-sub-eyebrow">06 · Important Dates</div>
            <h3 className="conf-sub-title">A timeline to plan around.</h3>
            <p className="conf-sub-lede">
              Confirmed dates for paper submission, notification and early-bird registration
              will be published by the organising committee. The conference itself runs from
              <strong style={{color:'var(--leaf-900)'}}> 04 to 06 December 2026</strong> at
              IIT Bhubaneswar.
            </p>
            <div className="timeline">
              {IMPORTANT_DATES.map((d) => (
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
                Registration is handled through the official conference portal. Delegate,
                student and industry tiers will be announced along with early-bird windows.
                Papers accepted for presentation require at least one author to register.
                Visit the conference website to complete registration and view fee details.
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
              policy relevance and clarity. Winners are announced during the closing
              plenary and receive a citation, certificate and publication consideration.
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
            <div className="tile-grid">
              {ORGANISERS.map(p => (
                <div className="tile" key={p.name}>
                  <div className="tile-label">{p.role}</div>
                  <div className="tile-name">{p.name}</div>
                  <div className="tile-body">{p.affil}</div>
                </div>
              ))}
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
      </section>
  );
}
