import React, { useEffect, useRef } from 'react';
import { useReveal } from '../hooks/useReveal.js';
import { useTweaks } from '../hooks/useTweaks.jsx';

export default function Hero({ onOpenChat }) {
  const { t } = useTweaks();
  const decoRef = useRef(null);

  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        decoRef.current?.querySelectorAll('[data-parallax]').forEach(d => {
          const f = parseFloat(d.dataset.parallax);
          d.style.transform = `translate3d(0, ${y * f}px, 0)`;
        });
        raf = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const discs = ['disc-1', 'disc-4', 'disc-2', 'disc-3'].slice(0, t.shapeDensity);
  const parallaxes = { 'disc-1': 0.2, 'disc-4': 0.35, 'disc-2': -0.15, 'disc-3': 0.5 };

  return (
    <header className="hero" id="hero" data-variant={t.heroVariant}>
      <div className="hero-deco" ref={decoRef}>
        {discs.map(c => <div key={c} className={`disc ${c}`} data-parallax={parallaxes[c]} />)}
      </div>
      <div className="container hero-inner">
        <Eyebrow />
        {t.heroVariant === 'A' && <VariantA onOpenChat={onOpenChat} />}
        {t.heroVariant === 'B' && <VariantB onOpenChat={onOpenChat} />}
        {t.heroVariant === 'C' && <VariantC onOpenChat={onOpenChat} />}
      </div>
      <Ticker />
    </header>
  );
}

function Eyebrow() {
  const r = useReveal();
  return (
    <div className="hero-eyebrow reveal" ref={r}>
      <span className="pulse" />
      <span>Roasting now · Ethiopia Guji, lot 03</span>
    </div>
  );
}

function Actions({ onOpenChat }) {
  const r = useReveal();
  return (
    <div className="hero-actions reveal" ref={r}>
      <a className="btn btn-primary" href="#menu">See the menu <span className="arrow">↗</span></a>
      <button className="btn btn-ghost" onClick={onOpenChat}>Talk to our barista AI</button>
    </div>
  );
}

function VariantA({ onOpenChat }) {
  const h = useReveal(); const s = useReveal(); const m = useReveal();
  return (
    <div className="hero-grid">
      <div>
        <h1 className="reveal" ref={h}>Coffee,<br/>quietly <em>considered</em>.</h1>
        <p className="hero-sub reveal" ref={s}>Small-batch roasts, slow pours, and a room that lets you think. Find your cup with a short conversation — no menu fatigue.</p>
        <Actions onOpenChat={onOpenChat} />
      </div>
      <div className="hero-media reveal" ref={m} />
    </div>
  );
}

function VariantB({ onOpenChat }) {
  const h = useReveal(); const s = useReveal(); const m = useReveal();
  return (
    <div className="hero-grid">
      <div style={{ maxWidth: 860 }}>
        <h1 className="reveal" ref={h}>A small room<br/>for <em>great coffee</em>.</h1>
        <p className="hero-sub reveal" ref={s}>Four drinks. One roaster. Eleven chairs. Come find the cup that fits your afternoon.</p>
        <Actions onOpenChat={onOpenChat} />
      </div>
      <div className="hero-bleed reveal" ref={m} />
    </div>
  );
}

function VariantC({ onOpenChat }) {
  const h = useReveal(); const s = useReveal(); const m = useReveal();
  return (
    <div className="hero-grid">
      <div>
        <h1 className="reveal" ref={h}>Made<br/>to <em>order</em>,<br/>built to<br/>linger.</h1>
        <p className="hero-sub reveal" ref={s}>Our menu is four drinks. Our ideas are many. Ask for a recommendation — or see what's new this spring.</p>
        <Actions onOpenChat={onOpenChat} />
      </div>
      <div className="hero-media reveal" ref={m}>
        <div className="hero-card">
          <span className="dot" />
          <div>
            <div className="label">Roasting today</div>
            <div className="value">Ethiopia Guji · lot 03</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Ticker() {
  const items = ['Single origin', 'Roasted Tuesday', 'Oat, almond, whole milk', 'No sugar by default', 'Cups & beans to go', 'Open 7—6'];
  const r = useReveal();
  return (
    <div className="ticker reveal" ref={r}>
      <div className="ticker-track">
        {[...items, ...items].map((text, i) => (
          <span key={i}>{text} <span className="sep" /></span>
        ))}
      </div>
    </div>
  );
}
