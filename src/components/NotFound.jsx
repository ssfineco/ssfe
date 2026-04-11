import React from 'react';

export default function NotFound(){
  return (
    <section className="not-found">
      <div className="container">
        <div className="code">404</div>
        <h1 className="display-serif">Page not found</h1>
        <p>
          The page you are looking for may have moved, or never existed.
          Let's take you back to the Society for Sustainable Finance &amp; Economics.
        </p>
        <a className="btn btn-primary" href="/">
          <span>Return home</span>
          <span className="btn-arrow" aria-hidden="true"></span>
        </a>
      </div>
    </section>
  );
}
