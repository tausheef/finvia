# Finvia — Redefining Finance Through Innovation

> A high-performance, fully animated marketing website built with Next.js 14 (App Router), Tailwind CSS v4, and Framer Motion — faithfully executing the Finvia brand identity.

---

## 🚀 Getting Started

```bash
npm install
npm run dev
# → http://localhost:3000

npm run build   # production build
npm start       # serve production build
```

Deploy to **Vercel** (recommended) — zero-config, automatic CI/CD with every `git push`.

---

## 🏗️ Project Structure

```
finvia/
├── app/
│   ├── layout.tsx          # Root layout — metadata, fonts, global CSS
│   ├── page.tsx            # Home page (Server Component)
│   └── globals.css         # CSS custom properties, base resets
├── components/
│   ├── sections/
│   │   ├── Hero.tsx        # Parallax animated hero with sun motif
│   │   ├── Solutions.tsx   # 6-card product/feature grid
│   │   ├── About.tsx       # Brand story with concentric orbit animation
│   │   ├── Markets.tsx     # Live market table with sparklines
│   │   ├── Testimonials.tsx # Social proof grid (6 reviews)
│   │   ├── Pricing.tsx     # 3-tier pricing with monthly/yearly toggle
│   │   ├── Insights.tsx    # Ticker tape + editorial article cards
│   │   └── CTA.tsx         # Email capture + sign-up conversion
│   └── ui/
│       ├── Navbar.tsx      # Sticky nav — scroll-aware, mobile responsive
│       └── Footer.tsx      # Full sitemap footer
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

## 🧱 Architectural Decisions

### App Router (Next.js 14)
The project uses the **App Router** exclusively rather than Pages Router. Every section component that requires browser APIs (scroll events, `useInView`, animations) is explicitly marked `"use client"` — all other components are React Server Components by default. This means the critical path HTML is rendered on the server, keeping Time to First Byte (TTFB) fast, while interactive enhancements hydrate progressively on the client.

### Component Granularity
Each page section is its own isolated file under `components/sections/`. This keeps the root `page.tsx` declarative and readable, and makes it trivial to reorder, A/B test, or remove sections without side effects.

### No External State Library
The site has no global state beyond React's built-in `useState`. All scroll/animation state is local to each component via Framer Motion's `useInView` and `useScroll` hooks. This eliminates an entire dependency class and keeps the bundle lean.

---

## 🎨 Design Decisions

### Brand Palette
The Finvia brand guide specifies a warm, **sun-inspired Amber/Slate** palette. Every colour decision flows from this:

| Token | Hex | Usage |
|---|---|---|
| Amber 500 | `#f59e0b` | Primary brand, CTAs, icons |
| Orange 500 | `#f97316` | Accent, energy states |
| Gold 400 | `#fbbf24` | Highlights, secondary accents |
| Slate 950 | `#020617` | Page background (deep dark) |
| Slate 900 | `#0f172a` | Card surfaces |

The **dark background** was a deliberate choice — amber and gold achieve maximum contrast and visual warmth against deep slate, matching how sunlight reads against a dark sky. A light background would dilute the brand energy.

### Typography
- **Playfair Display** (serif, 400/700/900) — used for all headlines and the logotype. Conveys financial authority, heritage, and warmth. The italic variant adds expressive emphasis in key phrases.
- **DM Sans** (sans-serif, 300–600) — used for all body copy, labels, and UI text. High legibility at small sizes, modern without being cold.

These two faces create deliberate tension: the editorial serif headline arrests attention, the clean sans body builds trust through clarity.

### Sun Motif
The animated sun — present in the hero, the About orbit, the CTA, and the logo mark — is the single visual thread that runs through the entire page. It reinforces the brand name ("Fin**via**" — the path, illuminated) without being literal. The rays rotate slowly enough to feel alive without being distracting.

### Motion Philosophy
All animations follow three rules:
1. **Entrance only** — elements animate in once via `useInView`, never loop or distract during reading.
2. **Transform-only** — every animation uses CSS `transform` and `opacity`. No `width`, `height`, or `top` changes, which would trigger layout recalculation and hurt CLS.
3. **Staggered reveals** — sibling elements (cards, list items) stagger by 70–100ms, creating a sense of the page being revealed rather than popping in.

The one exception is the hero sun and CTA sun, which rotate continuously — but at 30–40s per rotation, well below the threshold of conscious distraction.

---

## ⚡ Performance & SEO Decisions

### Lighthouse Target: 95+

#### Performance
- **Server Components by default** — only sections with browser APIs use `"use client"`, reducing JS sent to the client.
- **`transform`-only animations** — zero Cumulative Layout Shift (CLS). All Framer Motion animations operate on the compositor thread.
- **`useInView` gating** — Framer Motion animations only activate when the element enters the viewport. Off-screen sections have zero animation overhead.
- **No image assets** — all visual decoration (sun, sparklines, decorative SVGs) is rendered in pure SVG/CSS, eliminating image fetch latency and LCP risk.
- **Fonts via `<link rel="preconnect">`** — the Google Fonts stylesheet is loaded with `preconnect` hints to minimise DNS and TLS overhead.

#### SEO
- **Semantic HTML throughout** — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`. No `<div>` soup.
- **Heading hierarchy** — single `<h1>` per page, `<h2>` per section, `<h3>` per card. Screen readers and crawlers get a clean outline.
- **Full metadata API** — title, description, `robots`, Open Graph (title, description, type, locale), and Twitter Card all set in `app/layout.tsx` via Next.js's native `Metadata` type.
- **Static generation** — the page is pre-rendered at build time (`○ Static` in build output). Search engines receive complete HTML on first byte with no client-side rendering wait.
- **Zero layout shift fonts** — `font-display: swap` via Google Fonts ensures text is visible immediately; no invisible text during font load.

#### Hydration Safety
An early hydration mismatch was identified and fixed: SVG ray coordinates computed via `Math.cos` / `Math.sin` produced floating-point values that differed by a single ULP between the Node.js SSR environment and the browser's V8. The fix was to replace dynamic `.map()` coordinate generation with pre-rounded string literals, making server and client HTML byte-identical.

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `next` | 15.x | Framework |
| `react` / `react-dom` | 19.x | UI runtime |
| `framer-motion` | latest | Animations |
| `lucide-react` | latest | Icon system |
| `tailwindcss` | v4 | Utility CSS |

No other runtime dependencies. The project intentionally avoids UI component libraries (shadcn, MUI, Radix) to keep full visual control over the brand expression.

---

## 🌐 Deployment

The project is optimised for **Vercel**:
- Zero configuration required
- Automatic static optimisation detected at build time
- Edge CDN distribution for global performance
- Preview deployments on every branch/PR

```bash
npm i -g vercel
vercel --prod
```

---

*Built for the Finvia Frontend Challenge · Next.js 14 · Tailwind CSS v4 · Framer Motion*