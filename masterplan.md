# Bliss Data — Master Plan

_Last updated: April 14, 2026_

---

## Elevator Pitch

Bliss is a strategic partner for organizations transforming through **data, AI, and automation**.
Born in Mexico 2021, we combine technical rigor, strategic vision, and careful implementation to generate solutions that elevate competitiveness and prepare enterprises for the future.

> *"Soluciones personalizadas para un mundo cada vez más digital."*

---

## Business Positioning

**Mission:** Design and deliver personalized analytics, AI, and digital products that elevate competitiveness of enterprises in Mexico and LATAM.

**Vision:** Become the strategic ally that drives enterprise digital transformation through responsible AI and data science.

**Three pillars of service:**

1. **Diagnóstico Digital Integral** — audit of digital maturity, identification of gaps and opportunities, roadmap definition.
2. **Proyectos de Datos e IA** — strategic consulting, ML models, process automation, cloud solutions (AWS/GCP/Azure).
3. **Capacitaciones Empresariales** — practical training on LLMs, automation, ethics, and big data for technical and business teams.

---

## Target Audience

CTOs, CDOs, and innovation leaders at mid-to-large enterprises — primarily in Mexico and LATAM, where there's technical talent but scattered strategic guidance.

**Personas:**
- **The Builder:** technically savvy, needs clarity to act
- **The Skeptic:** needs emotional trust and visual polish
- **The Overwhelmed:** wants a calm, expert ally

---

## Tech Stack (Current)

| Layer | Tech | Notes |
|---|---|---|
| Frontend | Vite 7 + React 19 + TypeScript | |
| Styling | Tailwind CSS 3 + custom design system | Dark-first, Space Grotesk display + Inter body |
| UI primitives | shadcn/ui + Radix | Button, Card, Input, Select, Textarea |
| Animation | Framer Motion 12 | Page transitions, carousels, scroll-driven |
| Routing | React Router 7 | Includes ScrollToTop on every navigation |
| Backend | Supabase (Auth, Postgres, RLS) | Contact form + optional content CMS |
| Icons | Lucide React | |
| Charts/Custom SVG | Inline SVG components | ArticleCover, BrandMark, InteractiveGrid, ParticleRain |

**Assets:**
- Real project logos in `src/assets/project-logos/` (Uber, PayPal, Fonatur, Ping, ANPASA, Consubanco, GAYA)
- Founder photos in `src/assets/founders/`
- Bliss icon in `src/assets/internal-logos/`

---

## Design System

### Color palette
- **Bliss Coral** `#FF9980` — primary accent, CTAs
- **Bliss Soft Blue** `#A3D4FF` — secondary accent
- **Bliss Amarillo** `#FFE873` — tertiary accent
- **Bliss Rosa** `#E1006F` — featured emphasis
- **Bliss Petroleo** `#004F73` — heritage blue
- Dark-first base: `hsl(230, 15%, 7%)` background, `hsl(230, 12%, 13%)` cards

### Typography
- **Display (Space Grotesk):** headings, metrics, wordmarks
- **Body (Inter):** all running text, UI chrome

### Signature effects
- **Gradient borders** — every card has a 1.5px multicolor gradient outline with hover brightening
- **Interactive grid** — canvas-based dot matrix that reacts to cursor on the hero
- **Particle rain** — subtle vertical streaks throughout non-hero sections
- **Section-specific radial glows** — each section has its own colored ambient light
- **Noise texture** — 2% opacity film grain across the full viewport
- **Text glow** on metrics — multi-layered `text-shadow` with dropshadow

---

## Site Architecture

### Public routes
- `/` — Home (hero + marquee + bento services + process carousel + case studies + quote carousel + CTA)
- `/projects` — Editorial alternating case studies with filter pills
- `/projects/:id` — Full case study detail (challenge/approach/solution/outcome + sidebar)
- `/blog` — "Ideas" editorial — featured post + grid of articles
- `/blog/:slug` — Article detail with generative SVG cover
- `/equipo` — Team page with founder cards
- `/ai-quotient` — 20-question AI maturity diagnostic with partial-reveal results
- `/contact` — Contact form + info

### Admin routes (auth-gated)
- `/login` — Magic link via Supabase
- `/dashboard` — Overview with live stats
- `/dashboard/add-project`
- `/dashboard/write-blog`

---

## Key Custom Components

- `InteractiveGrid` — canvas dot matrix with mouse interaction (hero background)
- `ParticleRain` — vertical streaks for non-hero sections
- `ScrollCarousel` — 3D cover-flow style phase carousel driven by scroll
- `QuoteCarousel` — auto-advancing testimonials with procedural avatars
- `FloatingCTA` — animated badge in top-right for AI Quotient
- `ThinkingLoader` — Claude Code-style braille spinner for calc animations
- `ArticleCover` — per-article generative SVG artwork
- `BrandMark` / `LogoMark` — stylized logos with image + fallback wordmarks
- `ScrollToTop` — router-level scroll reset on navigation

---

## Content Inventory

### Case studies (9 total)
1. **Uber** — +25% campaign effectiveness (segmentation with ML)
2. **PayPal** — 100% global visibility (data lake for compliance)
3. **Fonatur (Tren Maya)** — 5,000+ surveys analyzed (dashboard)
4. **Ping Solutions** — +35% productivity (data-driven transformation)
5. **Consubanco** — +200hrs saved (AI Navigator / Chief Intelligence Officer)
6. **ANPASA** — 360° cross-area visibility (digital transformation, 50-year-old company)
7. **Gayatri** — 5-week discovery sprint (AdTech startup)
8. **GAYA** — 30/60/90 rollout (Human-Led Agent-Operated assistants)
9. **Pequeña Constructora** — <20 min per quote (SaaS platform for small construction firms)

### Blog posts (5 total, April 2026)
1. Claude Managed Agents — José Incera
2. Karpathy 2026: vibe coding & LLM OS — Santiago Novoa
3. OpenAI vs Anthropic: why devs win in 2026 — Imanol García Urtiaga
4. Trabajo aumentado — Jacobo Calderón
5. Agentes en producción — José Incera

### Team
- **José Incera** — Estratega en Data Science & Ventas · Ex Rappi, Cornershop, Uber
- **Santiago Novoa** — Visionario en IA · Actuario, ex Uber
- **Jacobo Calderón** — Arquitecto de Datos · Lideró primer banco digital con licencia en México
- **Imanol García Urtiaga** — Especialista en LLMs · Agentic architectures, agent design, end-to-end automations

---

## Contact

- Email: `contacto@blissdata.com.mx`
- Phone: `+52 (55) 5417-8156`
- Web: `blissdata.com.mx`
- Location: Ciudad de México

---

## Future Expansion Ideas

- Full case study visual mode with diagrams, timelines, expandable impact visuals
- Spanish/English toggle (i18n)
- Light mode toggle
- CRM sync for contact and AI Quotient submissions
- Email drip after form submission
- Gated downloadables (whitepapers, playbooks)
- Analytics tuned for value over volume (e.g. Plausible)
