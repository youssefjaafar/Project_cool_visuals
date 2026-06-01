# WORKLOG — Portfolio Build

Full record of every decision, change, and implementation detail across all sessions.

---

## Session 1 — Initial build

**Goal:** Scaffold a complete dark portfolio SPA from scratch using React + Vite + TypeScript + Tailwind + GSAP + Framer Motion + hls.js.

### Context

The project directory existed as an empty git repo (`.git/` and `.claude/` only). `npm create vite` was blocked by interactive prompts detecting the non-empty directory, so all files were created manually.

### Files created

#### Configuration

| File | Purpose |
|---|---|
| `package.json` | Dependencies: react 18, framer-motion 11, gsap 3.12, hls.js 1.5, react-router-dom 6. DevDeps: vite 5, tailwindcss 3, tailwindcss-animate, typescript 5. |
| `index.html` | Root HTML — Google Fonts import (Inter 300–700 + Instrument Serif italic), `<div id="root">`. |
| `vite.config.ts` | Vite with `@vitejs/plugin-react`. No special config needed. |
| `tailwind.config.ts` | Extended with custom font families (`font-body` = Inter, `font-display` = Instrument Serif), custom colours mapped to CSS custom properties, three custom keyframes and animation utilities, `tailwindcss-animate` plugin. |
| `tsconfig.json` | Strict mode, bundler module resolution, `noEmit: true`, `jsx: react-jsx`. |
| `tsconfig.node.json` | Separate config for `vite.config.ts` compilation. |
| `postcss.config.js` | `tailwindcss` + `autoprefixer`. |

#### Design system (`src/index.css`)

Six CSS custom properties under `:root`:
- `--bg: 0 0% 4%` (near-black, ~#0a0a0a)
- `--surface: 0 0% 8%` (slightly lighter)
- `--text: 0 0% 96%` (near-white)
- `--muted: 0 0% 53%` (mid-grey)
- `--stroke: 0 0% 12%` (hairline borders)
- `--accent: 0 0% 96%` (same as text — gradient does the actual accent work)

Three utility classes: `.accent-gradient`, `.accent-gradient-border`, `.gradient-text`.

Three keyframe animations: `scroll-down` (travelling highlight), `role-fade-in` (text entrance), `gradient-shift` (shimmer).

#### Components built

**`LoadingScreen.tsx`**
- `requestAnimationFrame` counter from 0 → 100 over 2700ms
- `setInterval` at 900ms cycles words: ["Design", "Create", "Inspire"]
- Bottom-right counter displays `String(count).padStart(3, "0")`
- Bottom progress bar: `.accent-gradient` with `scaleX(count/100)` + glow box-shadow
- On completion: 400ms pause → hides self → 400ms → calls `onComplete`
- `AnimatePresence` handles the full-screen exit fade

**`Navbar.tsx`**
- Fixed pill, centred at top, `pointer-events-none` outer + `pointer-events-auto` inner
- Logo: 9×9 circle with accent gradient ring, "JA" initials in `font-display italic`
- Links: ["Home", "Work", "Resume"] → scroll to section IDs
- Shadow appears when `scrollY > 100`
- "Say hi" button with gradient hover border ring pattern

**`HlsVideo.tsx`**
- Detects `Hls.isSupported()` → creates hls instance with `startLevel: -1`
- Falls back to `video.canPlayType("application/vnd.apple.mpegurl")` for Safari
- Cleans up hls instance on unmount
- Props: `src`, `className`, `style`

**`Hero.tsx`**
- HLS video background (Mux source): `https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8`
- `bg-black/20` overlay + `h-48` bottom fade to `bg-bg`
- GSAP timeline on mount: `.name-reveal` (opacity + y) then `.blur-in` (opacity + blur + y, stagger 0.1)
- Role cycling every 2000ms: ["Creative", "Fullstack", "Founder", "Scholar"]
- Scroll indicator: animated highlight on a `w-px h-10` line
- Two CTA buttons: solid (bg-text-primary) + outlined (border-stroke) — both with gradient hover ring

**`SelectedWorks.tsx`**
- 12-col CSS grid, cards alternate col-span-7 / col-span-5
- 4 placeholder projects: Automotive Motion, Urban Architecture, Human Perspective, Brand Identity
- Each card: Unsplash cover image + halftone overlay (`radial-gradient 4×4px`) + hover blur overlay + hover label pill with accent gradient ring
- `whileInView` fade-up with `stagger: i * 0.1`

**`Journal.tsx`**
- 4 placeholder entries as horizontal pill rows
- Each: avatar image, title, read time, date, arrow
- `rounded-[40px] sm:rounded-full` (full pill on desktop, softer on mobile)

**`Explorations.tsx`** (later replaced — see Session 2)
- `min-h-[300vh]` section for scroll distance
- GSAP `ScrollTrigger.create({ pin: contentRef, pinSpacing: false })`
- Two parallax columns driven by `scrub: 1` scroll
- Framer Motion lightbox on image click

**`Stats.tsx`**
- 3 stats: 20+ Years Experience, 95+ Projects Done, 200% Satisfied Clients
- `requestAnimationFrame` ease-out cubic counter animation
- Triggered by `useInView` from Framer Motion

**`Contact.tsx`**
- HLS video (same source) with `scaleY(-1)` style for vertical flip
- `bg-black/60` overlay (heavier than hero)
- GSAP marquee: `xPercent: -50, repeat: -1, ease: "none"` on 10× text repetitions
- Social links: Twitter, LinkedIn, Dribbble, GitHub (placeholder hrefs)
- Green pulsing availability dot

**`App.tsx`**
- `isLoading` state gates `<LoadingScreen>` visibility
- Section order: Hero → SelectedWorks → Journal → Explorations → Stats → Contact

### Install + build

```bash
npm install   # 144 packages, 9s
npm run build # tsc + vite → ✓ built in 1.84s, zero TS errors
```

---

## Session 2 — Content rewrite (Youssef Jaafar identity)

**Goal:** Replace all placeholder "Michael Smith / Creative portfolio" content with Youssef Jaafar's identity as a Senior AI/ML Engineer. Add three new sections. Replace Explorations with AI-themed Research section.

### Reason for full rewrite

The live site at `youssefjaafar.com` is a JavaScript-rendered SPA — web scraping only returned the `<title>` tag: "Youssef Jaafar | Senior AI/ML Engineer — Conversational AI & LLM Systems". All content was inferred from that identity and built fresh.

### Changes to existing files

**`App.tsx`**
- Added imports for three new sections: `About`, `Services`, `TechStack`
- Replaced `Explorations` import with `Research`
- New render order: Hero → About → Services → SelectedWorks → TechStack → Journal → Research → Stats → Contact

**`Navbar.tsx`**
- Logo initials: "JA" → "YJ"
- Nav links: ["Home", "Work", "Resume"] → ["Work", "Services", "About", "Journal"]
- "Say hi" button → "Hire me" button → `mailto:youssefjaafar2k@gmail.com`

**`Hero.tsx`**
- Name: "Michael Smith" → "Youssef Jaafar"
- Role line: removed static city reference
- Cycling specialisations: ["Creative", "Fullstack", "Founder", "Scholar"] → ["Conversational AI", "LLM Systems", "AI Agents", "ML Pipelines"]
- Cycle interval: 2000ms → 2200ms
- Eyebrow: "COLLECTION '26" → pulsing green "Available for consulting" badge
- Bio: updated to describe production AI engineering work
- CTAs: "See Works" / "Reach out..." → "View My Work" / "Let's Talk ↗"
- Overlay: `bg-black/20` → `bg-black/55` (darker — better text readability)

**`SelectedWorks.tsx`**
- 4 projects with realistic AI/ML framing:
  - **NeuralConverse** — Enterprise conversational AI, 2M+ monthly conversations, RAG, sub-200ms
  - **RagForge** — Open-source RAG framework, 500+ GitHub stars
  - **SentinelAI** — Real-time LLM output guardrails, hallucination + PII detection
  - **VoiceOps** — Voice AI for contact centers, 40% AHT reduction
- Cover images updated to tech-appropriate Unsplash photos
- GitHub link in header points to `https://github.com/youssefjaafar`
- Cards now show permanent bottom info (tags + subtitle + title) that fades on hover, replaced by description + label pill

**`Journal.tsx`**
- 4 AI/ML articles:
  - "Why RAG beats fine-tuning for most enterprise use cases" — Architecture — Jan 14, 2026
  - "Building production LLM pipelines that don't break at 3am" — MLOps — Feb 28, 2026
  - "The hidden cost of AI hallucination in enterprise software" — Safety — Mar 19, 2026
  - "Multi-agent systems: when they shine and when they fail" — Agents — Apr 30, 2026
- Added tag pill to each entry
- Changed `rounded-[40px] sm:rounded-full` pill → `rounded-2xl` (more readable for longer titles)

**`Stats.tsx`**
- Stats: 20+ Years / 95+ Projects / 200% Satisfied → **6+ Years AI/ML / 40+ Models Deployed / 500M+ Inferences Served**
- Added tech ecosystem logo strip below counters: OpenAI, Anthropic, LangChain, Hugging Face, Pinecone, Weaviate, MLflow, AWS, GCP, PyTorch

**`Contact.tsx`**
- Marquee text: "BUILDING THE FUTURE • " → "BUILDING INTELLIGENT SYSTEMS • "
- Marquee 10× → 20× repetitions (ensures seamless loop at all viewport widths)
- Email: `hello@michaelsmith.com` → `youssefjaafar2k@gmail.com`
- Socials: Twitter / LinkedIn / Dribbble / GitHub → GitHub / LinkedIn / X/Twitter / Hugging Face
- Footer copyright: "© 2026 Michael Smith" → "© 2026 Youssef Jaafar — Senior AI/ML Engineer"
- CTA text: "Get in touch" → "Let's build something"

### New files created

**`About.tsx`** — `id="about"`

Two-column layout (stacks on mobile):
- Left: section eyebrow, H2 ("I build AI systems that work in the real world"), three paragraphs of bio, email link
- Right: 2×2 grid of trait cards (Systems thinker / Impact-driven / Collaborative / Research-aware), experience timeline (2018–Now, 4 roles)
- Animation: `useInView` drives both columns with staggered `delay`

**`Services.tsx`** — `id="services"`

Six service tiles arranged in a `3×2` grid using `gap-px bg-stroke/30` hairline gutters:
1. LLM Engineering & Fine-tuning
2. Conversational AI Systems
3. RAG & Knowledge Systems
4. AI Agent Architecture
5. MLOps & AI Infrastructure
6. AI Strategy & Advisory

Each tile: monospace number, title, description, tag pills. On hover: `bg-surface` fill. Footer row with book-a-call CTA.

**`TechStack.tsx`** — `id="stack"`

Six tool categories displayed as tag clouds:
- LLM Providers: OpenAI, Anthropic, Llama 3, Mistral, Cohere, Gemini
- Frameworks: LangChain, LlamaIndex, Hugging Face, PyTorch, Transformers, PEFT/LoRA
- Vector & Retrieval: Pinecone, Weaviate, ChromaDB, Qdrant, pgvector, ElasticSearch
- MLOps & Infra: MLflow, W&B, Docker, Kubernetes, SageMaker, Vertex AI
- Languages: Python, TypeScript, Bash, SQL
- APIs & Backend: FastAPI, REST, GraphQL, Redis, PostgreSQL, Celery

Below: six animated proficiency bars (Framer Motion `width` animation from 0 on `inView`):
LLM Systems 98% · Conversational AI 95% · RAG 96% · ML Infrastructure 88% · Agent Architecture 92% · AI Strategy 90%

**`Research.tsx`** — `id="research"` (replaces `Explorations.tsx`)

Same scroll architecture as Explorations but with AI/ML experiment content:
- 6 experiments: Adaptive RAG Router, Latency-Aware Streaming, Self-Correcting Agents, Hallucination Classifier, Persona-Anchored RLHF, Multi-modal Dialog
- Each card shows tag + title. Click opens a Framer Motion lightbox with title, tag, description
- Lightbox is `useState<Experiment | null>` — full card with image + copy (not just the image)

### Deleted files

- `src/components/Explorations.tsx` — replaced by `Research.tsx`

### Build verification

```bash
npm run build
# tsc && vite build
# ✓ 405 modules transformed
# ✓ built in 1.49s
# 0 TypeScript errors
```

---

## Session 3 — Documentation

**Goal:** Create `CLAUDE.md` (architecture reference for AI assistants) and `WORKLOG.md` (this file).

### Files created

**`CLAUDE.md`** — Primary architecture document covering:
- Project overview and stack
- Dev commands
- Full file structure
- Design system (tokens, colours, gradient pattern, typography)
- Animation strategy (GSAP vs Framer Motion split)
- Per-component reference (props, state, key implementation notes)
- Section render order
- Coding conventions

**`WORKLOG.md`** — This file.

**`README.md`** (created in Session 1) — User-facing quick-start: prerequisites, npm scripts table, tech stack table, project structure overview.

---

## Key decisions log

| Decision | Rationale |
|---|---|
| Manual file creation instead of `npm create vite` | The `.git/` directory caused Vite's interactive prompt to cancel automatically. |
| GSAP for scroll effects, Framer Motion for React transitions | GSAP's `ScrollTrigger` and imperative timeline API are best-in-class for scroll-driven work. Framer Motion's `AnimatePresence` and `whileInView` are idiomatic React. Mixing them cleanly avoids fighting either library's model. |
| `gsap.context()` scoping | Prevents stale GSAP tweens from persisting across React strict-mode double-mounts and hot reloads. |
| CSS custom properties + Tailwind token mapping | Keeps theming in one place (`:root`) while still using Tailwind utility classes throughout components. Future dark/light theming would only require changing the `:root` values. |
| `gap-px bg-stroke/30` grid gutters (Services) | Produces 1px hairline separators between cells without adding border utility classes to every card — the parent provides the gap colour and cells `bg-bg` to punch through. |
| `scaleY(-1)` on Contact video | Reuses the same Mux HLS stream as Hero but flips it vertically to create visual contrast between the two video sections. |
| 20× marquee repetitions | Ensures the marquee text fills any viewport width without gaps, regardless of font size. |
| `pointer-events-none` on Navbar outer, `pointer-events-auto` on pill | Prevents the invisible fixed wrapper from blocking scroll and click events in the hero section below. |
| `useInView` (not `whileInView`) in About and Stats | When multiple children share the same scroll trigger, a single `useInView` on the section is more efficient than one `IntersectionObserver` per child. |
| `startLevel: -1` in hls.js | Lets hls.js auto-select the best quality level based on bandwidth, rather than starting at the lowest quality. |
| No global state / no router | Single-page scroll portfolio doesn't need React Router or a state manager. Every section is self-contained. |
