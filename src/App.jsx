import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ConferenceICSF from './components/ConferenceICSF';
import ConferenceStrip from './components/ConferenceStrip';
import ICSFLoader from './components/ICSFLoader';
import About from './components/About';
import Leadership from './components/Leadership';
import Membership from './components/Membership';
import Events from './components/Events';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PdfViewer from './components/PdfViewer';
import Privacy from './components/legal/Privacy';
import Terms from './components/legal/Terms';
import CodeOfConduct from './components/legal/CodeOfConduct';
import Refund from './components/legal/Refund';
import Accessibility from './components/legal/Accessibility';
import NotFound from './components/NotFound';
import { useRoute } from './router';
import { PAGES, SITE } from '../seo.pages.js';
import './index.css';

const LANDING_ROUTE = '/';
const ICSF_ROUTE = '/icsf';

const ROUTES = {
  '/privacy': Privacy,
  '/terms': Terms,
  '/code-of-conduct': CodeOfConduct,
  '/refund-policy': Refund,
  '/accessibility': Accessibility,
};

function LandingBody(){
  return (
    <main id="main-content">
      <ConferenceStrip />
      <Hero />
      <About />
      <Leadership />
      <Membership />
      <Events />
      <Contact />
    </main>
  );
}

function IcsfBody(){
  return (
    <main id="main-content">
      <ConferenceICSF />
    </main>
  );
}

function LegalBody({ Component }){
  return (
    <main id="main-content">
      <Component />
    </main>
  );
}

export default function App(){
  const { path, navigate } = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);

  // Loader plays when entering /icsf (either via navigation or direct load).
  // It plays once per browser session, and never for visitors who prefer reduced motion,
  // so people arriving from a shared link reach the content straight away on later visits.
  const loaderAllowed = () => {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      if (sessionStorage.getItem('icsf-loader-seen')) return false;
      sessionStorage.setItem('icsf-loader-seen', '1');
    } catch { /* storage blocked: still play */ }
    return true;
  };
  const [icsfLoading, setIcsfLoading] = useState(() =>
    typeof window !== 'undefined' && window.location.pathname === ICSF_ROUTE && loaderAllowed()
  );
  const prevPathRef = useRef(path);

  useEffect(() => { prevPathRef.current = path; }, [path]);

  useEffect(() => {
    const onPop = () => {
      if (window.location.pathname === ICSF_ROUTE && prevPathRef.current !== ICSF_ROUTE && loaderAllowed()) {
        setIcsfLoading(true);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const shouldLock = menuOpen || icsfLoading;
    document.body.style.overflow = shouldLock ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, icsfLoading]);

  // Auto-close the mobile drawer when crossing back to desktop
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(min-width: 821px)');
    const onChange = (e) => { if (e.matches) setMenuOpen(false); };
    if (mql.addEventListener) mql.addEventListener('change', onChange);
    else mql.addListener(onChange);
    return () => {
      if (mql.removeEventListener) mql.removeEventListener('change', onChange);
      else mql.removeListener(onChange);
    };
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest && e.target.closest('a');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href) return;
      if (!href.startsWith('/') && !href.startsWith('#')) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      e.preventDefault();

      const targetPath = href.split('#')[0] || '/';
      if (targetPath === ICSF_ROUTE && window.location.pathname !== ICSF_ROUTE && loaderAllowed()) {
        setIcsfLoading(true);
      }
      navigate(href);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  const handleLoaderComplete = useCallback(() => {
    setIcsfLoading(false);
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    }
  }, []);

  // Keep <head> in step with client-side navigation (pre-rendered HTML covers first load)
  useEffect(() => {
    const page = PAGES.find(p => p.path === path);
    const setMeta = (sel, attr, val) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
    let robots = document.querySelector('meta[name="robots"]');
    if (page) {
      document.title = page.title;
      setMeta('meta[name="description"]', 'content', page.description);
      setMeta('link[rel="canonical"]', 'href', `${SITE}${page.path}`);
      if (robots) robots.remove();
    } else {
      document.title = 'Page not found · SSFE';
      if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots); }
      robots.content = 'noindex';
    }
  }, [path]);

  // Decide which page body to render
  let body;
  if (path === LANDING_ROUTE) {
    body = <LandingBody />;
  } else if (path === ICSF_ROUTE) {
    body = <IcsfBody />;
  } else if (ROUTES[path]) {
    const Comp = ROUTES[path];
    body = <LegalBody Component={Comp} />;
  } else {
    body = (
      <main id="main-content">
        <NotFound />
      </main>
    );
  }

  return (
    <div>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} route={path} />
      {body}
      <Footer />
      <PdfViewer />
      {icsfLoading && <ICSFLoader onComplete={handleLoaderComplete} />}
    </div>
  );
}
