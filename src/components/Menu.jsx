import React from 'react';
import { useReveal } from '../hooks/useReveal.js';

const ITEMS = [
  { drink: 'espresso', name: 'Espresso', origin: 'Guji · honey · stone fruit', price: '$4.20', size: '30ml' },
  { drink: 'latte', name: 'Flat White', origin: 'House blend · whole milk', price: '$5.60', size: '6oz' },
  { drink: 'cold', name: 'Cold Brew', origin: 'Kenyan AA · 18h steep', price: '$5.80', size: '12oz' },
  { drink: 'matcha', name: 'Matcha Latte', origin: 'Uji · ceremonial grade', price: '$6.40', size: '8oz' },
];

export default function Menu() {
  const a = useReveal(); const b = useReveal(); const c = useReveal();
  return (
    <section className="section" id="menu">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-label reveal" ref={a}>The daily four</div>
            <h2 className="section-title reveal" ref={b}>A short menu,<br/>done exceptionally.</h2>
          </div>
          <p className="section-desc reveal" ref={c}>We pour four drinks a day. Everything else is a variation. Simplicity means every detail earns its place — grind, water, milk, time.</p>
        </div>
        <div className="menu-grid">
          {ITEMS.map(it => <MenuCard key={it.drink} {...it} />)}
        </div>
      </div>
    </section>
  );
}

function MenuCard({ drink, name, origin, price, size }) {
  const r = useReveal();
  return (
    <div className="menu-card reveal" ref={r}>
      <div className="menu-visual" data-drink={drink} />
      <h3>{name}</h3>
      <div className="origin">{origin}</div>
      <div className="row">
        <span className="price">{price}</span>
        <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{size}</span>
      </div>
    </div>
  );
}
