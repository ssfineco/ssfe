import React, { useEffect, useRef, useState, useCallback } from 'react';

// Global open API — any component can dispatch `window.dispatchEvent(new CustomEvent('ssfe:open-pdf'))`
// to open the brochure viewer. This avoids prop-drilling.
export const openPdfViewer = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ssfe:open-pdf'));
  }
};

const BROCHURE_URL = '/ICSF_2026_Brochure.pdf';

const DownloadIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const BookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z" />
    <path d="M4 16a4 4 0 0 1 4-4h10" />
  </svg>
);

export default function PdfViewer(){
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => {
      prevFocusRef.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener('ssfe:open-pdf', onOpen);
    return () => window.removeEventListener('ssfe:open-pdf', onOpen);
  }, []);

  useEffect(() => {
    if (!open) {
      // Restore focus to whatever triggered the open
      if (prevFocusRef.current && prevFocusRef.current.focus) {
        prevFocusRef.current.focus({ preventScroll: true });
      }
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    // Focus the close button so keyboard users can immediately dismiss
    const focusTimer = setTimeout(() => {
      if (closeBtnRef.current) closeBtnRef.current.focus({ preventScroll: true });
    }, 260);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      clearTimeout(focusTimer);
    };
  }, [open, close]);

  return (
    <div
      className={`pdf-modal ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="ICSF 2026 Conference Brochure"
      aria-hidden={!open}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="pdf-shell">
        <div className="pdf-topbar">
          <div className="pdf-topbar-title">
            <div className="mark"><BookIcon /></div>
            <div className="meta">
              <strong>ICSF 2026 · Conference Brochure</strong>
              <span>2nd International Conference · 04 – 06 December 2026</span>
            </div>
          </div>
          <div className="pdf-actions">
            <a
              className="pdf-btn"
              href={BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Open in new tab"
            >
              <ExternalIcon />
              <span className="label">Open</span>
            </a>
            <a
              className="pdf-btn pdf-btn-primary"
              href={BROCHURE_URL}
              download="ICSF_2026_Brochure.pdf"
              title="Download brochure"
            >
              <DownloadIcon />
              <span className="label">Download</span>
            </a>
            <button ref={closeBtnRef} className="pdf-close" onClick={close} aria-label="Close brochure" type="button">
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className="pdf-frame">
          {open && (
            <iframe
              src={`${BROCHURE_URL}#view=FitH&toolbar=1&navpanes=0`}
              title="ICSF 2026 Brochure"
              loading="lazy"
            />
          )}
        </div>
      </div>
    </div>
  );
}
