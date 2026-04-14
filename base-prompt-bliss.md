# Base Prompt — Bliss Data

_Last updated: April 14, 2026_

Reference document capturing the original product brief, now updated to match the built state.

---

## Mission Statement

Build a **strategic services site** that helps **decision-makers orchestrate AI and data transformations** with trust and clarity.

The experience should feel **premium**, **warm**, and **technically intelligent** — like partnering with a capable ally in your digital journey.

## Project Identity

- **Name:** Bliss Data
- **Tagline:** *"Soluciones personalizadas para un mundo cada vez más digital."*
- **Positioning:** Strategic partner for data, AI, and automation transformation in LATAM.
- **Origin:** Mexico, 2021.

## Target Audience

- CTOs, CDOs, innovation leaders at mid-to-large enterprises in LATAM
- Leaders facing AI adoption complexity but motivated by measurable impact
- Personas: The Builder, The Skeptic, The Overwhelmed

## What's Built (April 2026)

### Public experience
- **Home** — narrative arc: sovereign positioning → services bento → process carousel → case studies → testimonials → CTA
- **Projects** — 9 editorial case studies (Uber, PayPal, Fonatur, Ping, Consubanco, ANPASA, Gayatri, GAYA, Pequeña Constructora)
- **Ideas (Blog)** — 5 current articles on agents, Karpathy, the OpenAI/Anthropic race, augmented work
- **Equipo** — 4 founders with real photos, LinkedIn and email
- **AI Quotient** — 20-question diagnostic with Claude Code-style thinking animations and partial-reveal results
- **Contact** — form with Supabase backing

### Signature interactive elements
- Cursor-reactive canvas dot grid on hero
- Scroll-driven 3D cover-flow process carousel
- Auto-advancing testimonial carousel with procedural avatars
- Floating AI Quotient CTA with multi-layer animations
- Generative SVG covers per blog article
- Particle rain, gradient borders, ambient colored glows

### Admin layer
- Magic link auth (Supabase)
- Dashboard to add projects and write blog posts with real-time stats

---

## Design Voice

**Confident. Warm. Technically precise.**

- Dark-first aesthetic with cinematic polish
- Spanish as primary language
- Editorial typography (Space Grotesk display + Inter body)
- Color palette: Coral, Soft Blue, Amarillo, Rosa, Petroleo
- Every metric earns its size; every animation serves comprehension

See [`design guidelines.md`](./design%20guidelines.md) for full reference.

---

## Primary CTA Strategy

- **Let's Talk / Hablemos** — always visible in navbar (coral gradient pill)
- **AI Quotient** — floating CTA as top-of-funnel magnet, leading to partial-reveal diagnostic → unlock via contact

## What's Next

See [`nextsteps.md`](./nextsteps.md) and [`implementation-plan.md`](./implementation-plan.md) for priorities: production deployment, SEO, analytics, real client headshots, and AI Quotient funnel optimization.
