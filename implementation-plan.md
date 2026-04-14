# Implementation Plan — Bliss Data

_Last updated: April 14, 2026_

Living document. Tracks what's done vs what's pending.

---

## Done (April 2026)

### Core experience
- [x] Dark-first design system with Space Grotesk + Inter + brand palette
- [x] Root layout with Navbar (glassmorphic with coral-bottom accent) and Footer
- [x] `ScrollToTop` on route change
- [x] Noise texture + ambient radial glows throughout

### Home
- [x] Hero with InteractiveGrid canvas + gradient heading "Datos. Transformación. Agentic AI."
- [x] Marquee of keywords (scrolling band)
- [x] Bento grid of services (Proyectos de Datos e IA + Capacitaciones + Diagnóstico + Modelos Predictivos + Cloud)
- [x] Scroll-driven cover-flow process carousel (4 phases: Diagnosticar → Diseñar → Implementar → Capacitar)
- [x] Case studies with client logos and metric highlights
- [x] Quote carousel (6 testimonials, auto-advance, DiceBear procedural avatars)
- [x] Closing CTA "Hagamos que tus datos trabajen para ti"
- [x] FloatingCTA → `/ai-quotient`

### Projects
- [x] Editorial alternating list (9 case studies)
- [x] Industry filter pills (6 groups)
- [x] Full detail page with Challenge / Approach / Solution / Outcome + sidebar
- [x] LogoMark uses real project logos with `brightness(0) invert(1)` treatment

### Ideas (Blog)
- [x] Featured post + grid layout
- [x] Category filter
- [x] 5 articles (Claude Managed Agents, Karpathy 2026, OpenAI vs Anthropic, Trabajo Aumentado, Agentes en Producción)
- [x] ArticleCover per-slug generative SVG artwork
- [x] Article detail with author bar, prose styles, tags, next-article CTA

### Team
- [x] `/equipo` page with 4 founder cards
- [x] Real founder photos
- [x] LinkedIn + email wired per person
- [x] Bliss icon in navbar alongside wordmark

### AI Quotient
- [x] `/ai-quotient` 20-question diagnostic
- [x] 4 dimensions (Estrategia, Datos, Equipo, Producto)
- [x] Thinking checkpoints every 5 questions with braille spinner + shimmer text
- [x] Partial-reveal result screen (2 dimensions unlocked, 2 blurred)
- [x] Contact CTA to unlock full analysis

### Contact
- [x] Supabase-backed form with success state
- [x] Real contact info (email, phone, location)

### Supabase (backend)
- [x] Schema with projects, posts, contact_submissions tables
- [x] Row-level security policies
- [x] Magic link auth
- [x] Admin dashboard (overview, add-project, write-blog)

---

## Pending / Backlog

### Production readiness
- [ ] Verify `prefers-reduced-motion` respected across all animations
- [ ] SEO meta tags per route (Open Graph, Twitter cards)
- [ ] Favicon + apple touch icons using bliss brand
- [ ] Robots.txt and sitemap.xml
- [ ] Analytics integration (Plausible or similar)
- [ ] Error tracking (Sentry)
- [ ] 404 page with friendly microcopy
- [ ] Deploy to Vercel/Cloudflare Pages

### Content
- [ ] Real client headshots for testimonial carousel (currently procedural avatars)
- [ ] Replace logo fallback wordmarks (Gayatri, Pequeña Constructora) with actual brand assets if/when available
- [ ] Additional blog content pipeline (monthly cadence)
- [ ] Photography for each case study hero

### Nice to have
- [ ] Light mode toggle
- [ ] English toggle (i18n)
- [ ] Full AI Quotient unlock flow: pre-fill contact form with score + prompt "Quiero desbloquear mi análisis completo"
- [ ] CRM sync for contact and AI Quotient submissions
- [ ] Gated downloadables (whitepapers)
- [ ] Case study export to PDF
- [ ] Page transitions between routes (not just scroll reset)

### Technical debt
- [ ] Bundle size optimization — currently 700+ KB, consider lazy-loading routes
- [ ] Convert rename of folders with spaces to absolute imports throughout

---

## Deployment Checklist

- [ ] Environment variables set (Supabase URL + anon key)
- [ ] Build passes: `npm run build`
- [ ] TypeScript passes: `tsc -b`
- [ ] Lint passes: `npm run lint`
- [ ] Lighthouse audit: performance, accessibility, SEO
- [ ] Test on mobile (iOS Safari, Android Chrome)
- [ ] Test tab navigation
- [ ] Test with slow 3G network throttling
