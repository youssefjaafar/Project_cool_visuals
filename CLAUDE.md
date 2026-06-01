# CLAUDE.md — Portfolio Architecture

This file documents the architecture, design system, component patterns, and conventions of this project. It is the primary reference for any AI assistant or contributor working in this codebase.

---

## Project overview

Single-page portfolio site for **Youssef Jaafar**, Senior AI/ML Engineer specialising in Conversational AI & LLM Systems. The site is a scroll-driven, dark-themed SPA with no routing — all navigation is via smooth-scroll to section `id` anchors.

**Stack:** React 18 · Vite 5 · TypeScript · Tailwind CSS v3 · GSAP 3 · Framer Motion 11 · hls.js 1.5

---

## Running the project

```bash
npm install       # install dependencies
npm run dev       # dev server → http://localhost:5173
npm run build     # tsc type-check + Vite production build → dist/
npm run preview   # serve dist/ locally
```

---

## File structure

```
Project_cool_visuals/
├── index.html                        # Google Fonts (Inter + Instrument Serif), root div
├── vite.config.ts                    # Vite + @vitejs/plugin-react
├── tailwind.config.ts                # Custom tokens, fonts, animations, keyframes
├── tsconfig.json                     # Strict TS, bundler moduleResolution, noEmit
├── tsconfig.node.json                # Config for vite.config.ts itself
├── postcss.config.js                 # tailwindcss + autoprefixer
├── public/
│   └── vite.svg
└── src/
    ├── main.tsx                      # ReactDOM.createRoot entry point
    ├── App.tsx                       # Root — loading gate + ordered section list
    ├── index.css                     # Design tokens, Tailwind layers, keyframes
    └── components/
        ├── LoadingScreen.tsx         # Full-screen animated intro overlay
        ├── Navbar.tsx                # Fixed pill navbar, smooth-scroll links
        ├── HlsVideo.tsx              # Reusable hls.js video player (Safari fallback)
        ├── Hero.tsx                  # Full-viewport hero, GSAP entrance, cycling text
        ├── About.tsx                 # Bio, trait cards, experience timeline
        ├── Services.tsx              # 6-tile service grid with CTA
        ├── SelectedWorks.tsx         # 12-col bento grid of AI/ML projects
        ├── TechStack.tsx             # Tool categories + animated proficiency bars
        ├── Journal.tsx               # Horizontal pill blog post list
        ├── Research.tsx              # 300vh parallax scroll gallery + lightbox
        ├── Stats.tsx                 # Animated counters + ecosystem logo strip
        └── Contact.tsx               # Footer — HLS video, GSAP marquee, socials
```

---

## Design system

### CSS custom properties (`src/index.css`)

All colours are HSL channel values without the `hsl()` wrapper — Tailwind adds it via `hsl(var(--token))`.

| Token       | Value          | Usage                        |
|-------------|----------------|------------------------------|
| `--bg`      | `0 0% 4%`      | Page background (~#0a0a0a)   |
| `--surface` | `0 0% 8%`      | Cards, navbar, inputs        |
| `--text`    | `0 0% 96%`     | Primary text (~#f5f5f5)      |
| `--muted`   | `0 0% 53%`     | Secondary text, labels       |
| `--stroke`  | `0 0% 12%`     | Borders, dividers            |
| `--accent`  | `0 0% 96%`     | Reserved accent (same as text) |

### Tailwind custom colours (`tailwind.config.ts`)

```ts
bg:            "hsl(var(--bg))"
surface:       "hsl(var(--surface))"
text-primary:  "hsl(var(--text))"
muted:         "hsl(var(--muted))"
stroke:        "hsl(var(--stroke))"
accent:        "hsl(var(--accent))"
```

### Accent gradient

`linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)` — a cool steel-blue gradient.

Applied via the `.accent-gradient` CSS utility class. Used on:
- Navbar logo ring
- Button hover borders (via absolute `inset-[-2px]` span + `group-hover:opacity-100`)
- Loading screen progress bar
- TechStack proficiency bars
- Project card hover labels

### Gradient border pattern

Every interactive element that shows a gradient border on hover uses the same pattern:

```tsx
<div className="relative group">
  {/* gradient ring — sits behind at inset -2px */}
  <span className="absolute inset-[-2px] rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity accent-gradient -z-10" />
  {/* actual content on top */}
  <span className="relative z-10 bg-surface rounded-[inherit] ...">content</span>
</div>
```

### Typography

| Class          | Font                    | Use                          |
|----------------|-------------------------|------------------------------|
| `font-body`    | Inter (300–700)         | All body copy, UI labels     |
| `font-display` | Instrument Serif italic | Names, headings, decorative  |

Display font is always rendered `italic` — `font-display italic` together. Inline italic words in headings use `<em className="font-display italic not-italic">` to override the inherited italic reset from normalise.

### Custom keyframe animations

| Class                    | Keyframe           | Behaviour                                   |
|--------------------------|--------------------|---------------------------------------------|
| `.animate-scroll-down`   | `scroll-down`      | Gradient highlight travels down a line      |
| `.animate-role-fade-in`  | `role-fade-in`     | Text fades in from y+8px — reruns on `key=` |
| `.animate-gradient-shift`| `gradient-shift`   | Background-position shift for shimmer       |

---

## Animation strategy

Two animation libraries are used with a clear split of responsibility:

| Library          | Used for                                                                 |
|------------------|--------------------------------------------------------------------------|
| **GSAP**         | Timeline entrance animations, ScrollTrigger pinning, parallax, marquee  |
| **Framer Motion**| `whileInView` scroll reveals, `AnimatePresence` exit transitions, springs|

### GSAP patterns

All GSAP code is wrapped in `gsap.context(() => { ... }, ref)` and cleaned up with `ctx.revert()` in the `useEffect` return. This prevents animation leaks between React re-renders.

```ts
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.timeline({ ease: "power3.out" })
      .fromTo(".name-reveal", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2 })
      .fromTo(".blur-in",     { opacity: 0, filter: "blur(10px)", y: 20 },
                              { opacity: 1, filter: "blur(0px)",  y: 0, stagger: 0.12 }, "<");
  }, heroRef);
  return () => ctx.revert();
}, []);
```

`ScrollTrigger` is registered once per file that uses it (`gsap.registerPlugin(ScrollTrigger)`).

### Framer Motion patterns

Section reveal — used in every section except Hero and Research:

```tsx
const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] } },
};

<motion.div variants={fadeUp} initial="hidden" whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}>
```

`AnimatePresence mode="wait"` is used in `LoadingScreen` for the cycling word exit/enter transitions.

---

## Component reference

### `LoadingScreen`

**Props:** `onComplete: () => void`

Runs a `requestAnimationFrame` loop over 2700ms, advancing a 0–100 counter. A `setInterval` at 900ms cycles the centre word. On completion: 400ms delay → hides self → 400ms → calls `onComplete`. The parent (`App.tsx`) gates all sections behind this via `{isLoading && <LoadingScreen ... />}`.

### `HlsVideo`

**Props:** `src: string`, `className?: string`, `style?: React.CSSProperties`

Detects `Hls.isSupported()` first. Falls back to `video.canPlayType("application/vnd.apple.mpegurl")` for Safari native HLS. Starts with `startLevel: -1` (auto quality). Used in `Hero` and `Contact` (with `scaleY(-1)` inline style for the vertical flip).

### `Navbar`

Fixed pill centred at the top. Two states controlled by `scrollY > 100`:
- Default: no shadow
- Scrolled: `shadow-lg shadow-black/30`

Active link is tracked manually by click — there is no IntersectionObserver. Clicking a link calls `element.scrollIntoView({ behavior: "smooth" })`. The `pointer-events-none` on the outer wrapper + `pointer-events-auto` on the pill prevents the transparent nav area from blocking scroll.

### `Hero`

Owns the `Navbar` (rendered inside the section so it sits in the z-stack above the video). GSAP `.name-reveal` and `.blur-in` class selectors target DOM nodes scoped to `heroRef` via `gsap.context`. The cycling specialisation text uses React `key={specIndex}` to retrigger the `.animate-role-fade-in` CSS animation on every change.

### `About`

Uses `useInView` from Framer Motion (not `whileInView`) because multiple sub-elements share the same `inView` boolean. This avoids re-querying the viewport for each child.

### `Services`

Data-driven from a `SERVICES` array. The grid uses `gap-px bg-stroke/30` to produce hairline gutters between cells — the cells themselves are `bg-bg hover:bg-surface`.

### `SelectedWorks`

12-column CSS grid. Each card has two states:
- **Resting:** gradient overlay `from-bg/95`, project title + tags visible at bottom
- **Hover:** `bg-bg/80 backdrop-blur-sm` overlay + centered description + accent-gradient label

Column spans alternate: 7 / 5 / 5 / 7.

### `TechStack`

Category tags use `cursor-default` — they are not interactive. The proficiency bars animate their `width` from 0 via a Framer Motion `animate` on `inView`. `startLevel` timings are offset by `0.6s` so the categories appear before bars start filling.

### `Journal`

Pure display list — no state. Each pill links to `#` as a placeholder.

### `Research`

Three-layer scroll composition:
1. **Section** (`min-h-[300vh]`) — provides scroll distance
2. **Pinned centre** (GSAP `pin`, `pinSpacing: false`) — stays in viewport during scroll
3. **Parallax columns** (absolute, GSAP `scrub: 1.2`) — col 0 moves up, col 1 moves down

Lightbox state is `useState<Experiment | null>` — `AnimatePresence` handles the mount/unmount fade.

### `Stats`

Each number uses its own `requestAnimationFrame` loop triggered by `useInView`. The ease is a custom cubic: `1 - Math.pow(1 - progress, 3)` (ease-out cubic).

### `Contact`

GSAP marquee: `xPercent: -50, repeat: -1, ease: "none"` on a div containing 20 repetitions of the text string. The 20× repetition ensures seamless looping regardless of viewport width.

---

## Section render order

```
App
 ├── LoadingScreen      z-[9999]  mounts until counter reaches 100
 └── <main>
      ├── Hero           id="hero"       full-viewport, HLS video bg
      ├── About          id="about"      bio + timeline
      ├── Services       id="services"   6-service grid
      ├── SelectedWorks  id="work"       bento project grid
      ├── TechStack      id="stack"      tools + proficiency bars
      ├── Journal        id="journal"    article pill list
      ├── Research       id="research"   300vh parallax gallery
      ├── Stats          id="stats"      animated counters + logos
      └── Contact        id="contact"    footer + marquee + socials
```

---

## Key conventions

- **No routing** — single page, all navigation via `scrollIntoView`.
- **No global state** — each component is self-contained. Loading state lives in `App`.
- **GSAP scoped** — always use `gsap.context(fn, ref)` + `ctx.revert()`.
- **Framer Motion for React-owned transitions** — `whileInView` / `AnimatePresence` only.
- **Design tokens via CSS custom properties** — never hardcode colour hex values in components; use Tailwind token classes.
- **Gradient borders** — always the `absolute inset-[-2px] accent-gradient -z-10 group-hover:opacity-100` pattern, not `outline` or `box-shadow`.
- **No comments in components** — names and structure are the documentation.

---

## Contact / ownership

**Youssef Jaafar** · youssefjaafar2k@gmail.com · [youssefjaafar.com](https://youssefjaafar.com)
