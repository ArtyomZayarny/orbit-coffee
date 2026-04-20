import React, { useState } from 'react';
import { useTweaks } from '../hooks/useTweaks.jsx';

const SWATCHES = [28, 58, 120, 162, 200, 340];

export default function Tweaks() {
  const { t, update } = useTweaks();
  const [open, setOpen] = useState(false);

  return (
    <div className="tweaks-root">
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'fixed', left: 24, top: 96, zIndex: 119,
          width: 40, height: 40, borderRadius: '50%',
          border: '1px solid var(--line-2)', background: 'var(--color-milk)',
          cursor: 'pointer', fontSize: 14, boxShadow: '0 10px 20px -10px rgba(34,24,17,0.25)'
        }}
        aria-label="Tweaks"
        title="Tweaks"
      >⚙</button>
      {open && (
        <div className="tweaks">
          <h4>Tweaks <span>orbit.dev</span></h4>
          <div className="tweak-row">
            <label>Accent hue</label>
            <input type="range" min={0} max={360} value={t.accentHue} onChange={e => update({ accentHue: +e.target.value })} />
          </div>
          <div className="tweak-row">
            <label>Preset</label>
            <div className="swatches">
              {SWATCHES.map(h => (
                <span key={h} className="sw" onClick={() => update({ accentHue: h })}
                      style={{ background: `oklch(0.66 0.14 ${h})` }} />
              ))}
            </div>
          </div>
          <div className="tweak-row">
            <label>Hero variant</label>
            <select value={t.heroVariant} onChange={e => update({ heroVariant: e.target.value })}>
              <option value="A">A · Oversized type</option>
              <option value="B">B · Full-bleed image</option>
              <option value="C">C · Split + stat card</option>
            </select>
          </div>
          <div className="tweak-row">
            <label>Motion</label>
            <select value={String(t.motion)} onChange={e => update({ motion: e.target.value === 'true' })}>
              <option value="true">On</option>
              <option value="false">Off</option>
            </select>
          </div>
          <div className="tweak-row">
            <label>Decor discs</label>
            <input type="range" min={1} max={4} value={t.shapeDensity} onChange={e => update({ shapeDensity: +e.target.value })} />
          </div>
        </div>
      )}
    </div>
  );
}
