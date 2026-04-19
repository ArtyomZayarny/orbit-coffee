import React from 'react';

export default function Nav() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#" className="brand">
          <span className="brand-mark" />
          <span>Orbit Coffee</span>
        </a>
        <div className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#seasonal">Seasonal</a>
          <a href="#visit">Visit</a>
          <a href="#" className="nav-cta">Order ahead</a>
        </div>
      </div>
    </nav>
  );
}
