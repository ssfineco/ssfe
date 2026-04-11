import React, { useEffect, useState } from 'react';

// A 4.5s animated welcome-loader for the ICSF page.
// Layered animation:
//   0.0s  stage opens (fade in)
//   0.2s  outer ring starts drawing (3.0s duration)
//   0.6s  leaf blade draws (2.6s)
//   1.8s  vein draws (1.2s)
//   1.6s  eyebrow fades in
//   1.9s  title fades in
//   2.2s  tagline fades in
//   2.4s  progress bar appears and fills
//   4.5s  onComplete() — parent hides loader
//
// The SVG is deterministic and animates purely via CSS — no runtime math, no jank.

export default function ICSFLoader({ onComplete }){
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!onComplete) return;
    const t1 = setTimeout(() => setLeaving(true), 4300);
    const t2 = setTimeout(() => onComplete(), 4800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete]);

  return (
    <div
      className={`icsf-loader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading ICSF 2026"
    >
      {/* Background organic vines */}
      <svg className="loader-vines" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="vineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"  stopColor="#E8C870" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#4AC77F" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#E8C870" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path
          className="vine vine-1"
          d="M-50,700 Q200,500 350,620 T650,520 T950,600 T1250,480"
          fill="none"
          stroke="url(#vineGrad)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          className="vine vine-2"
          d="M-50,100 Q180,260 340,180 T620,240 T900,160 T1250,220"
          fill="none"
          stroke="url(#vineGrad)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          className="vine vine-3"
          d="M100,-50 Q200,200 120,380 T240,640 T160,820"
          fill="none"
          stroke="url(#vineGrad)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          className="vine vine-4"
          d="M1100,-50 Q980,220 1080,400 T940,660 T1020,820"
          fill="none"
          stroke="url(#vineGrad)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      {/* Floating drifting particles (seeds / leaves) */}
      <div className="loader-particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className={`particle particle-${i}`} />
        ))}
      </div>

      <div className="loader-center">
        {/* Central mark: rotating circle + growing leaf blade */}
        <svg
          className="loader-mark"
          viewBox="0 0 220 220"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"  stopColor="#7FC389" />
              <stop offset="100%" stopColor="#E8C870" />
            </linearGradient>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"  stopColor="#E8C870" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#4AC77F" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#E8C870" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Outer concentric rings - subtle circular-economy nod */}
          <circle className="ring ring-outer" cx="110" cy="110" r="96" />
          <circle className="ring ring-mid"   cx="110" cy="110" r="82" />

          {/* Animated drawing ring */}
          <circle className="ring-draw" cx="110" cy="110" r="96" />

          {/* Leaf blade */}
          <path
            className="leaf-shape"
            d="M110 30
               C 150 60, 180 105, 158 170
               C 142 200, 110 196, 110 196
               C 110 196, 78 200, 62 170
               C 40 105, 70 60, 110 30 Z"
          />

          {/* Main vein */}
          <path
            className="leaf-vein"
            d="M110 40 L110 188"
          />
          {/* Side veins */}
          <path className="leaf-vein-side vein-l1" d="M110 72 Q88 92 70 108" />
          <path className="leaf-vein-side vein-l2" d="M110 102 Q86 122 64 138" />
          <path className="leaf-vein-side vein-l3" d="M110 132 Q90 152 74 168" />
          <path className="leaf-vein-side vein-r1" d="M110 72 Q132 92 150 108" />
          <path className="leaf-vein-side vein-r2" d="M110 102 Q134 122 156 138" />
          <path className="leaf-vein-side vein-r3" d="M110 132 Q130 152 146 168" />

          {/* Flowing arrow / direction marker */}
          <path
            className="leaf-arrow"
            d="M82 110 L130 110 M120 100 L130 110 L120 120"
          />
        </svg>

        <div className="loader-eyebrow">
          2nd International Conference · 04 – 06 Dec 2026
        </div>
        <h1 className="loader-title">
          Welcome to <em>ICSF&nbsp;2026</em>
        </h1>
        <div className="loader-tagline">
          Sustainable Finance &amp; Circular Economy
        </div>
        <div className="loader-sub">
          Entrepreneurial pathways for inclusive &amp; responsible growth
        </div>

        <div className="loader-progress" aria-hidden="true">
          <div className="loader-bar" />
        </div>
      </div>
    </div>
  );
}
