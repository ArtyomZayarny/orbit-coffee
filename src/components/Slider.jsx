import React, { useRef } from 'react';
import { useReveal } from '../hooks/useReveal.js';

const SLIDES = [
  { s: 1, kicker: '01 · Espresso tonic', title: 'Citrus & Pressure', meta: 'Guji honey over tonic · lemon oil', img: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=1000&q=80' },
  { s: 2, kicker: '02 · Milk drink',     title: 'Toasted Oat',      meta: 'House blend · toasted oat milk', img: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1000&q=80' },
  { s: 3, kicker: '03 · Cold',           title: 'Soft Nitro',        meta: 'Kenyan cold brew · nitrogen pour', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=1000&q=80' },
  { s: 4, kicker: '04 · Bottled',        title: 'Apricot Tea',       meta: 'White tea · apricot · honeybush', img: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=1000&q=80' },
  { s: 5, kicker: '05 · Pour over',      title: 'Late Bloom',        meta: 'Ethiopia natural · jasmine, peach', img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1000&q=80' },
];

export default function Slider() {
  const track = useRef(null);
  const a = useReveal(); const b = useReveal(); const c = useReveal();
  const step = () => (track.current?.querySelector('.slide')?.getBoundingClientRect().width || 520) + 24;

  return (
    <section className="section" id="seasonal" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-label reveal" ref={a}>Spring 26</div>
            <h2 className="section-title reveal" ref={b}>A season, in five cups.</h2>
          </div>
          <div className="reveal" ref={c}>
            <p className="section-desc">Every quarter we change the menu to follow what's arriving fresh from our roasters and farms. Here's what's pouring this spring.</p>
            <div className="slider-ctrl">
              <button className="sctrl" onClick={() => track.current?.scrollBy({ left: -step(), behavior: 'smooth' })} aria-label="Previous">←</button>
              <button className="sctrl" onClick={() => track.current?.scrollBy({ left: step(), behavior: 'smooth' })} aria-label="Next">→</button>
            </div>
          </div>
        </div>
      </div>
      <div className="container" style={{ position: 'relative' }}>
        <div className="slider" ref={track}>
          {SLIDES.map(sl => <Slide key={sl.s} {...sl} />)}
        </div>
      </div>
    </section>
  );
}

function Slide({ s, kicker, title, meta, img }) {
  const r = useReveal();
  return (
    <article className="slide reveal" data-s={s} ref={r} style={{ backgroundImage: `url(${img})` }}>
      <div className="slide-content">
        <span className="slide-kicker">{kicker}</span>
        <h3 className="slide-title">{title}</h3>
        <p className="slide-meta">{meta}</p>
      </div>
    </article>
  );
}
