import React, { useState } from 'react';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#" className="brand" onClick={close}>
          <span className="brand-mark" />
          <span>Orbit Coffee</span>
        </a>
        <div className="nav-right">
          <div className="nav-links">
            <a href="#menu">Menu</a>
            <a href="#seasonal">Seasonal</a>
            <a href="#visit">Visit</a>
          </div>
          <a href="#" className="nav-cta">Order ahead</a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>
        {open && (
          <div className="nav-mobile-panel">
            <a href="#menu" onClick={close}>Menu</a>
            <a href="#seasonal" onClick={close}>Seasonal</a>
            <a href="#visit" onClick={close}>Visit</a>
          </div>
        )}
      </div>
    </nav>
  );
}
