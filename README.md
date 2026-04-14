# Bliss Data — Web

Strategic partner for organizations transforming through data, AI, and automation. Born in Mexico 2021.

> Contacto: `contacto@blissdata.com.mx` · `+52 (55) 5417-8156` · `blissdata.com.mx`

---

## Stack

- **Vite 7** + **React 19** + **TypeScript**
- **Tailwind CSS 3** + custom dark-first design system
- **shadcn/ui** (Radix primitives)
- **Framer Motion 12** for animations
- **React Router 7**
- **Supabase** (auth + Postgres + RLS) for contact form and CMS
- **Lucide React** for icons

## Getting started

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production bundle
npm run lint    # eslint
```

### Environment variables

Create `.env.local` with:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Database schema lives in `supabase_schema.sql`.

---

## Project structure

```
src/
├── App.tsx                  # Router setup with ScrollToTop
├── main.tsx
├── index.css                # Tailwind + design tokens + global effects
├── assets/
│   ├── founders/            # Team photos
│   ├── internal-logos/      # Bliss brand
│   └── project-logos/       # Client logos (Uber, PayPal, etc.)
├── components/
│   ├── scroll-to-top.tsx    # Router-level scroll reset
│   ├── layout/              # Navbar, Footer, Layout, DashboardLayout
│   └── ui/                  # Design system components
│       ├── interactive-grid.tsx
│       ├── particle-rain.tsx
│       ├── scroll-carousel.tsx    # Phase carousel (cover-flow 3D)
│       ├── quote-carousel.tsx     # Testimonials
│       ├── floating-cta.tsx       # AI Quotient entry point
│       ├── thinking-loader.tsx    # Claude Code-style spinner
│       ├── article-cover.tsx      # Per-slug generative SVG
│       ├── logo-mark.tsx          # Brand image + fallback
│       └── brand-mark.tsx         # Stylized text marks
├── context/
│   └── AuthContext.tsx
├── data/
│   ├── projects.ts          # 9 case studies with full detail
│   ├── blog.ts              # 5 articles with HTML content
│   └── ai-quotient.ts       # 20 questions + scoring
├── pages/
│   ├── Home.tsx
│   ├── Projects.tsx + ProjectDetails.tsx
│   ├── Blog.tsx + BlogPost.tsx
│   ├── Team.tsx
│   ├── AIQuotient.tsx
│   ├── Contact.tsx
│   ├── Login.tsx
│   └── dashboard/
│       ├── DashboardHome.tsx
│       ├── AddProject.tsx
│       └── WriteBlog.tsx
└── lib/
    ├── supabase.ts
    ├── seed.ts
    └── utils.ts
```

---

## Documentation

- [`masterplan.md`](./masterplan.md) — business positioning, tech stack, content inventory
- [`appflows.md`](./appflows.md) — site map, user journeys, roles
- [`design guidelines.md`](./design%20guidelines.md) — color system, typography, motion, component patterns
- [`implementation-plan.md`](./implementation-plan.md) — what's done, what's pending
- [`nextsteps.md`](./nextsteps.md) — immediate priorities

---

## Key features

- **Interactive cursor-reactive hero** with canvas dot matrix
- **Scroll-driven 3D carousel** for process phases (sticky section with cover-flow rotation)
- **Auto-advancing testimonial carousel** with procedural avatars
- **Floating AI Quotient CTA** with multi-layered animations
- **20-question AI maturity diagnostic** with Claude Code-style thinking animations and partial-reveal results
- **Editorial project detail pages** with alternating layouts
- **Generative SVG article covers** per blog post
- **Dark-first design system** with gradient borders, ambient glows, and noise texture
- **Full Supabase integration** for contact submissions and admin CMS
