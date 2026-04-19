import React from 'react';
import { useReveal } from '../hooks/useReveal.js';

export default function Visit() {
  const r = useReveal();
  return (
    <section className="section" id="visit" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="cta-band reveal" ref={r}>
          <div className="cta-row">
            <h2>Come by. We'll pull you something bright.</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 240 }}>
              <div className="mono" style={{ fontSize: 12, color: 'rgba(255,253,248,0.7)', letterSpacing: '0.1em' }}>OPEN DAILY · 7:00 — 18:00</div>
              <div style={{ fontSize: 16 }}>204 Linden Street<br />Market District</div>
              <a href="#" className="btn btn-primary" style={{ marginTop: 14, alignSelf: 'flex-start' }}>Get directions <span className="arrow">↗</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
