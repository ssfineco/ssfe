import { useState, useEffect, useCallback } from 'react';

// Minimal client-side router. Two routes: `/` and `/icsf`.
// - Uses history.pushState for clean URLs
// - Supports `/path#anchor` hash scrolling with a short defer after route change
// - App.jsx wires a global click interceptor so any <a href="/..."> uses this
//
// A vercel.json rewrite ensures deep links (e.g. /icsf) serve index.html in prod.

export function useRoute(){
  const [path, setPath] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPop = () => {
      const next = window.location.pathname;
      setPath(next);
      // Browser back/forward: honour any hash in the restored URL
      const hash = window.location.hash.slice(1);
      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, left: 0 });
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to) => {
    if (!to) return;

    // Fragment-only ("#foo"): scroll within current page
    if (to.startsWith('#')) {
      const id = to.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState({}, '', window.location.pathname + to);
      }
      return;
    }

    const [pathPart, hashPart] = to.split('#');
    const target = pathPart || '/';
    const current = window.location.pathname;
    const isRouteChange = target !== current;

    window.history.pushState({}, '', to);

    if (isRouteChange) {
      setPath(target);
      // Reset scroll on route change
      window.scrollTo({ top: 0, left: 0 });
    }

    if (hashPart) {
      // Wait longer when a new page has to mount before scrolling
      const delay = isRouteChange ? 520 : 60;
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, delay);
    }
  }, []);

  return { path, navigate };
}
