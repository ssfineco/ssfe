import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root');
if (!root) throw new Error('root element missing');
createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Reveal-on-scroll: adds `.is-visible` to any `.reveal` element once it enters
// the viewport. Set up once globally, observes nodes lazily via a MutationObserver
// so late-mounted components are picked up too.
if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );

  const observeAll = (root) => {
    root.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
  };

  const start = () => {
    observeAll(document);
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.classList && node.classList.contains('reveal')) io.observe(node);
          if (node.querySelectorAll) observeAll(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
}
