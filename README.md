# Ninad Madhab — Portfolio

Interactive 3D portfolio for **Ninad Madhab**, Senior Solutions Architect (Physical AI, Edge Robotics & GenAI) at NVIDIA.

Built with **React + Vite + TypeScript**, **React Three Fiber / Three.js** (3D cyborg hero), and **tsParticles** (interactive constellation background).

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Structure

- `src/data.ts` — all portfolio content (experience, skills, work, publications)
- `src/components/HeroScene.tsx` — 3D hero (loads `public/models/cyborg.glb`)
- `src/components/ParticlesBg.tsx` — interactive particle background
- `src/App.tsx` — page layout

Deployed on Vercel.
