import React, { useCallback, useEffect, useRef, useState } from 'react';

// ICSF 2026 invitation: three editions of the same 3-page invitation.
//  - <InvitationShowcase/>  inline section (#icsf-invitation) with three hover "edition" cards
//  - <InvitationEdgeTab/>   slim tab fixed to the right edge of /icsf that slides out on hover
//  - <InvitationViewer/>    full-screen, sideways-scrolling magazine viewer
// Open the viewer from anywhere with openInvitation('b-nocturne') (fires `ssfe:open-invitation`).

const BASE = '/icsf/invitation';

export const EDITIONS = [
  {
    id: 'a-issue', letter: 'A', name: 'The Issue', kind: 'The inaugural · 4 December 2026',
    blurb: 'The conversation opens on 4 December, with Dr. Michael Debabrata Patra, Former Deputy Governor of the Reserve Bank of India, as our Chief Guest.',
    tone: '#f4f0e6', ink: '#0b2b1f',
  },
  {
    id: 'b-nocturne', letter: 'B', name: 'Nocturne', kind: 'Three days at Argul',
    blurb: 'Where capital meets conscience. Scholars, regulators and market leaders gather for three days of keynotes, papers and conversation.',
    tone: '#0b2b1f', ink: '#ecd28a',
  },
  {
    id: 'c-loop', letter: 'C', name: 'The Loop', kind: '4 – 6 December 2026',
    blurb: 'Finance that comes full circle. From the inaugural on 4 December to the valedictory on 6 December, we would be honoured by your presence.',
    tone: '#f7f5ef', ink: '#1a5c41',
  },
];

const PAGES = ['Cover', 'Distinguished Guests', 'Valedictory & RSVP'];
const page = (ed, i, sm) => `${BASE}/${ed}/page-${i}${sm ? '-sm' : ''}.webp`;

export function openInvitation(edition = 'a-issue'){
  window.dispatchEvent(new CustomEvent('ssfe:open-invitation', { detail: { edition } }));
}

/* ---------------------------------------------------------------------- */
export function InvitationShowcase(){
  return (
    <div id="icsf-invitation" className="conf-sub-section inv-showcase reveal">
      <div className="conf-sub-eyebrow">The Invitation</div>
      <h3 className="conf-sub-title">You are cordially invited.</h3>
      <p className="conf-sub-lede">
        Three days, one conversation on the future of finance. The School of HSSM, IIT Bhubaneswar,
        requests the pleasure of your company at the inaugural ceremony of the Second International
        Conference on Sustainable Finance &amp; Circular Economy, 4 to 6 December 2026.
      </p>
      <div className="inv-cards">
        {EDITIONS.map((e, k) => (
          <button key={e.id} type="button" className={`inv-card reveal reveal-delay-${k + 1}`}
                  onClick={() => openInvitation(e.id)} aria-label={`Open the invitation, edition ${e.letter}, ${e.name}`}>
            <span className="inv-stack" aria-hidden="true">
              {[3, 2, 1].map(i => (
                <img key={i} className={`inv-sheet s${i}`} src={page(e.id, i, true)} alt="" loading="lazy" decoding="async" />
              ))}
            </span>
            <span className="inv-card-meta">
              <span className="inv-card-tag">Edition {e.letter}</span>
              <span className="inv-card-name">{e.name}</span>
              <span className="inv-card-open">Open the invitation <span className="btn-arrow" aria-hidden="true"></span></span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
export function InvitationEdgeTab(){
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const on = () => setHidden(true), off = () => setHidden(false);
    window.addEventListener('ssfe:invitation-open', on);
    window.addEventListener('ssfe:invitation-close', off);
    return () => { window.removeEventListener('ssfe:invitation-open', on); window.removeEventListener('ssfe:invitation-close', off); };
  }, []);
  return (
    <button type="button" className={`inv-edge ${hidden ? 'is-hidden' : ''}`} onClick={() => openInvitation('a-issue')}
            aria-label="Open the ICSF 2026 invitation">
      <img src={page('a-issue', 1, true)} alt="" />
      <span className="inv-edge-label">The Invitation</span>
      <span className="inv-edge-more">You are invited</span>
    </button>
  );
}

/* ---------------------------------------------------------------------- */
export function InvitationViewer(){
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const startAt = useRef('a-issue');

  // flat list of slides: an edition title card followed by its three pages
  const slides = EDITIONS.flatMap(e => [
    { type: 'title', ed: e },
    ...[1, 2, 3].map(i => ({ type: 'page', ed: e, i })),
  ]);

  const go = useCallback((idx, smooth = true) => {
    const el = trackRef.current; if (!el) return;
    const n = Math.max(0, Math.min(slides.length - 1, idx));
    const child = el.children[n]; if (!child) return;
    el.scrollTo({ left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
  }, [slides.length]);

  // open / close events
  useEffect(() => {
    const onOpen = (ev) => {
      startAt.current = ev.detail?.edition || 'a-issue';
      lastFocus.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener('ssfe:open-invitation', onOpen);
    return () => window.removeEventListener('ssfe:open-invitation', onOpen);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new Event('ssfe:invitation-open'));
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const idx = slides.findIndex(s => s.ed.id === startAt.current);
    requestAnimationFrame(() => { go(idx, false); closeRef.current?.focus(); });
    return () => {
      document.body.style.overflow = prev;
      window.dispatchEvent(new Event('ssfe:invitation-close'));
      lastFocus.current?.focus?.();
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // keyboard
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(active + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(active - 1); }
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(slides.length - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, active, go, close, slides.length]);

  // vertical wheel scrolls the track sideways
  useEffect(() => {
    const el = trackRef.current; if (!open || !el) return;
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); el.scrollLeft += e.deltaY * 1.1; }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [open]);

  // the slide nearest the centre of the track is the active one
  useEffect(() => {
    const el = trackRef.current; if (!open || !el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0, bestD = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      setActive(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    measure();
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [open]);

  if (!open) return null;
  const cur = slides[active] || slides[0];
  const progress = slides.length > 1 ? active / (slides.length - 1) : 0;

  return (
    <div className="inv-viewer" role="dialog" aria-modal="true" aria-label="ICSF 2026 invitation">
      <header className="inv-bar">
        <div className="inv-bar-title"><span>ICSF 2026</span> The Invitation</div>
        <nav className="inv-bar-eds" aria-label="Editions">
          {EDITIONS.map(e => (
            <button key={e.id} type="button" className={cur.ed.id === e.id ? 'on' : ''}
                    onClick={() => go(slides.findIndex(s => s.ed.id === e.id))}>
              <b>{e.letter}</b> {e.name}
            </button>
          ))}
        </nav>
        <div className="inv-bar-right">
          <span className="inv-count mono-num">{String(active + 1).padStart(2, '0')} / {slides.length}</span>
          <button ref={closeRef} type="button" className="inv-close" onClick={close} aria-label="Close the invitation">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      </header>

      <div className="inv-track" ref={trackRef}>
        {slides.map((s, idx) => s.type === 'title' ? (
          <section key={`${s.ed.id}-t`} className={`inv-slide inv-title ${idx === active ? 'is-in' : ''}`} data-idx={idx} style={{ '--tone': s.ed.tone, '--tink': s.ed.ink }}>
            <p className="inv-title-k">Edition</p>
            <p className="inv-title-letter">{s.ed.letter}</p>
            <h2>{s.ed.name}</h2>
            <p className="inv-title-kind">{s.ed.kind}</p>
            <p className="inv-title-blurb">{s.ed.blurb}</p>
            <div className="inv-dl">
              <a href={`${BASE}/${s.ed.id}/ICSF2026-invitation.pdf`} download>Download the invitation</a>
              <a href={`${BASE}/${s.ed.id}/whatsapp-1080x1350.jpg`} download>Save the date</a>
            </div>
          </section>
        ) : (
          <figure key={`${s.ed.id}-${s.i}`} className={`inv-slide inv-page ${idx === active ? 'is-in' : ''}`} data-idx={idx}>
            <img src={page(s.ed.id, s.i)} alt={`Edition ${s.ed.letter}, ${s.ed.name}: page ${s.i}, ${PAGES[s.i - 1]}`}
                 loading={Math.abs(idx - active) < 4 ? 'eager' : 'lazy'} decoding="async" draggable="false" />
            <figcaption><b>{s.ed.letter} · {String(s.i).padStart(2, '0')}</b> {PAGES[s.i - 1]}</figcaption>
          </figure>
        ))}
      </div>

      <footer className="inv-foot">
        <button type="button" className="inv-nav" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous page">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <div className="inv-progress" aria-hidden="true"><span style={{ transform: `scaleX(${Math.max(0.03, progress)})` }} /></div>
        <button type="button" className="inv-nav" onClick={() => go(active + 1)} disabled={active === slides.length - 1} aria-label="Next page">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <p className="inv-hint">Scroll, swipe or use ← → · Esc to close</p>
      </footer>
    </div>
  );
}
