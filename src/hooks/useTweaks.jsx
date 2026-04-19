import React, { createContext, useContext, useEffect, useState } from 'react';

const TweaksCtx = createContext(null);

const DEFAULTS = {
  accentHue: 28,
  motion: true,
  heroVariant: 'A',
  shapeDensity: 3,
  panelOpen: true,
};

export function TweaksProvider({ children }) {
  const [t, setT] = useState(() => {
    try {
      const saved = localStorage.getItem('orbit_tweaks');
      return saved ? { ...DEFAULTS, ...JSON.parse(saved) } : DEFAULTS;
    } catch { return DEFAULTS; }
  });

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-h', t.accentHue);
    document.body.classList.toggle('no-motion', !t.motion);
    try { localStorage.setItem('orbit_tweaks', JSON.stringify(t)); } catch {}
  }, [t]);

  const update = (partial) => setT(prev => ({ ...prev, ...partial }));

  return <TweaksCtx.Provider value={{ t, update }}>{children}</TweaksCtx.Provider>;
}

export function useTweaks() { return useContext(TweaksCtx); }
