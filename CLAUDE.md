# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Orbit Coffee — a single-page React + Vite marketing site for a coffee shop. Pure client-side, no backend, no tests, no linter, no TypeScript.

## Commands

```bash
npm install
npm run dev        # Vite dev server on :5173, opens browser automatically (vite.config.js)
npm run build      # production build to dist/
npm run preview    # serve the built dist/
```

There is no test runner, no lint script, and no typecheck step — the `scripts` block in `package.json` only has `dev`/`build`/`preview`.

## Architecture

`App.jsx` is a flat composition root: `<TweaksProvider>` wraps a stack of section components (`Nav`, `Hero`, `Menu`, `Slider`, `Visit`, `Footer`) plus two overlays (`Chat`, `Tweaks`). Sections are anchored via `#menu`, `#seasonal`, `#visit` hash links from `Nav`.

Two cross-cutting patterns tie the components together:

**1. Tweaks context (`src/hooks/useTweaks.js`)** — global live-design state (`accentHue`, `heroVariant` A/B/C, `motion`, `shapeDensity`). Persisted to `localStorage` under key `orbit_tweaks`. The effect writes `--accent-h` to `document.documentElement` and toggles `body.no-motion`, so CSS reacts to tweaks without component rerenders down the tree. The `Tweaks.jsx` panel (gear button, fixed top-left) is the UI that mutates it. `Hero.jsx` reads `heroVariant` to switch between three layouts and `shapeDensity` to control how many parallax discs render.

**2. Reveal-on-scroll hook (`src/hooks/useReveal.js`)** — returns a ref; attach it to any element with the `reveal` class and `IntersectionObserver` adds the `in` class when it enters the viewport. Used liberally inside section components. Has a 400ms fallback for elements already above the fold.

## Styling

All CSS lives in a single `src/index.css` (~700 lines) organized by section with comment headers (`/* Nav */`, `/* Hero */`, etc.). Design tokens are CSS custom properties on `:root` — colors (`--cream`, `--milk`, `--ink`), `--accent` derived from `oklch(0.66 0.14 var(--accent-h))`, radii, and `--ease`. **When changing colors or spacing, edit tokens at the top of `index.css` rather than hardcoding values in components.**

Fonts (`Inter Tight`, `JetBrains Mono`) are loaded via `<link>` in `index.html`, not bundled.

## AI Chat integration

`src/components/Chat.jsx` calls `window.claude.complete(prompt)` if available (expects a Claude Code-style injected global). On failure or absence, it falls back to `classify()` — a local regex keyword-to-drink mapping in the same file. The `DRINKS` constant defines both the fallback copy and the gradient swatch colors (`a`, `b`) for the recommendation card. To swap in a real backend, replace the body of `askBarista()`; keep the same prompt shape so the tone stays consistent.

## Conventions

- JSX extensions are mandatory in imports (`./App.jsx`, not `./App`) — the project doesn't configure Vite to resolve extensionless paths.
- Components live in `src/components/*.jsx`. Hooks live in `src/hooks/` — use `.jsx` if the hook's module contains JSX (e.g. a Provider component, like `useTweaks.jsx`), `.js` if it's pure logic (`useReveal.js`). Vite 5 refuses to parse JSX out of a `.js` file.
- No state management library; `useState` + the single `TweaksProvider` context is the whole model.
