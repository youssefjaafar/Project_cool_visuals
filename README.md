# Portfolio — Youssef Jaafar

A single-page dark portfolio built with React, Vite, TypeScript, Tailwind CSS, GSAP, Framer Motion, and hls.js.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server with hot-module replacement |
| `npm run build` | Type-check and compile for production (`dist/`) |
| `npm run preview` | Serve the production build locally |

## Tech stack

| Library | Purpose |
|---|---|
| [Vite](https://vitejs.dev/) | Build tool and dev server |
| [React 18](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Static typing |
| [Tailwind CSS v3](https://tailwindcss.com/) | Utility-first styling |
| [GSAP](https://gsap.com/) | Scroll-driven animations and marquee |
| [Framer Motion](https://www.framer.com/motion/) | Declarative React animations |
| [hls.js](https://github.com/video-dev/hls.js/) | HLS video playback with native Safari fallback |

## Project structure

```
src/
├── main.tsx
├── App.tsx
├── index.css                 # Design tokens (CSS custom properties) and keyframes
└── components/
    ├── LoadingScreen.tsx     # Animated counter + word cycling overlay
    ├── Navbar.tsx            # Fixed pill navbar with gradient logo
    ├── HlsVideo.tsx          # Reusable HLS video player component
    ├── Hero.tsx              # Full-viewport hero with GSAP entrance
    ├── SelectedWorks.tsx     # 12-column bento grid
    ├── Journal.tsx           # Horizontal pill blog entries
    ├── Explorations.tsx      # 300vh parallax scroll gallery with lightbox
    ├── Stats.tsx             # Animated number counters
    └── Contact.tsx           # Footer with GSAP marquee and social links
```
