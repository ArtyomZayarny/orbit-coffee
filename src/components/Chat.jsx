import React, { useEffect, useRef, useState } from 'react';

const DRINKS = {
  focus:    { name: 'Espresso, Guji',    note: 'Clean, sharp, 30ml of go.',              a:'#4A2F1E', b:'#1C0E06' },
  bright:   { name: 'Citrus & Pressure', note: 'Espresso tonic with lemon oil.',         a:'#D8B97A', b:'#A87A3A' },
  cozy:     { name: 'Toasted Oat Flat',  note: 'House blend, toasted oat milk.',         a:'#E4CDA8', b:'#B98A5C' },
  calm:     { name: 'Apricot White Tea', note: 'Honeybush & apricot, caffeine-light.',   a:'#EED9A4', b:'#C9A46E' },
  surprise: { name: 'Soft Nitro',        note: 'Kenyan cold brew, nitrogen pour.',       a:'#6B4028', b:'#2B150A' },
  default:  { name: 'Flat White',        note: 'House classic, 6oz, always right.',      a:'#E4CDA8', b:'#B98A5C' },
};

function classify(q) {
  const s = q.toLowerCase();
  if (/focus|sluggish|tired|wake|study|work/.test(s)) return DRINKS.focus;
  if (/bright|refresh|citrus|light|summer|hot/.test(s)) return DRINKS.bright;
  if (/cozy|rain|cold|warm|comfort|hug/.test(s)) return DRINKS.cozy;
  if (/calm|anxi|sleep|night|relax|no caffeine|caffeine-free/.test(s)) return DRINKS.calm;
  if (/surprise|whatever|idk|anything/.test(s)) return DRINKS.surprise;
  return DRINKS.default;
}

async function askBarista(q) {
  // Swap this with fetch() to your own AI backend if needed.
  if (typeof window !== 'undefined' && window.claude?.complete) {
    try {
      const reply = await window.claude.complete(
        `You are "Orbit", a minimalist coffee shop's barista. Menu: Espresso (Guji, $4.20), Flat White ($5.60), Cold Brew (Kenyan AA, $5.80), Matcha Latte (Uji, $6.40); seasonal: Citrus & Pressure, Toasted Oat, Soft Nitro, Apricot Tea, Late Bloom. Customer said: "${q}". In one warm sentence under 22 words, recommend ONE drink and why it fits their mood. No emoji.`
      );
      return reply.trim();
    } catch {}
  }
  const pick = classify(q);
  return `Try the ${pick.name} — ${pick.note}`;
}

export default function Chat({ open, setOpen }) {
  const [msgs, setMsgs] = useState([{ who: 'bot', text: "Morning. I'm Orbit's barista AI — tell me your mood, the weather, or what you had yesterday, and I'll find your cup." }]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' }); }, [msgs, typing]);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 300); }, [open]);

  async function send(q) {
    if (!q) return;
    setMsgs(m => [...m, { who: 'user', text: q }]);
    setTyping(true);
    const reply = await askBarista(q);
    setTyping(false);
    setMsgs(m => [...m, { who: 'bot', text: reply }, { who: 'reco', pick: classify(q) }]);
  }

  const suggest = [
    { q: "I'm sluggish and need focus", label: 'Need focus' },
    { q: 'Something bright and refreshing', label: 'Bright & refreshing' },
    { q: 'I want something cozy', label: 'Cozy' },
    { q: 'Surprise me', label: 'Surprise me' },
  ];

  return (
    <>
      <button className="chat-fab" aria-label="Open chat" onClick={() => setOpen(o => !o)}>
        <span className="chat-dot" />
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      </button>
      <aside className={`chat-panel${open ? ' open' : ''}`} role="dialog" aria-label="Barista AI chat">
        <div className="chat-head">
          <div className="chat-avatar" />
          <div>
            <div className="h-title">Barista AI</div>
            <div className="h-sub">online · replies in a breath</div>
          </div>
          <button className="x" aria-label="Close" onClick={() => setOpen(false)}>✕</button>
        </div>
        <div className="chat-body" ref={bodyRef}>
          {msgs.map((m, i) => {
            if (m.who === 'reco') return (
              <div className="reco-card" key={i}>
                <div className="reco-visual" style={{ '--rv-a': m.pick.a, '--rv-b': m.pick.b }} />
                <div className="rc-body"><h4>{m.pick.name}</h4><p>{m.pick.note}</p></div>
              </div>
            );
            return <div key={i} className={`msg ${m.who}`}>{m.text}</div>;
          })}
          {typing && <div className="msg bot typing"><i /><i /><i /></div>}
        </div>
        <div className="suggest">
          {suggest.map(s => <button key={s.q} onClick={() => send(s.q)}>{s.label}</button>)}
        </div>
        <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(input.trim()); setInput(''); }}>
          <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="How are you feeling today?" autoComplete="off" />
          <button type="submit" aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </form>
      </aside>
    </>
  );
}
