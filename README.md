# Orbit Coffee — React + Vite

A warm, minimal coffee shop site with smooth animations, a seasonal menu slider, and an AI barista chat.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build
```

## Structure

```
src/
  main.jsx              # React entry
  App.jsx               # Composition root
  index.css             # Tokens, typography, shared styles
  hooks/
    useReveal.js        # IntersectionObserver scroll reveals
    useTweaks.js        # Accent hue / variant / motion state
  components/
    Nav.jsx
    Hero.jsx
    Menu.jsx
    Slider.jsx
    Visit.jsx
    Footer.jsx
    Chat.jsx
    Tweaks.jsx
```

## AI chat

The `Chat` component calls `window.claude.complete` when available and otherwise
falls back to a local keyword classifier. To wire a real backend, replace the
`askBarista` helper in `src/components/Chat.jsx` with a fetch to your own API
(OpenAI, Anthropic, etc.) — keep the prompt style the same.

## Deploy

- **Netlify**: `npm run build` then drag `dist/` onto app.netlify.com/drop
- **Vercel**: `vercel` in this folder
- **GitHub Pages**: push + enable Pages pointing at `dist/`
