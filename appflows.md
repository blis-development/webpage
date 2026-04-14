# App Flows — Bliss Data

_Last updated: April 14, 2026_

---

## Site Map

### Public
- `/` — **Home**
- `/projects` — **Casos de Éxito** (editorial list with industry filter)
- `/projects/:id` — **Case Study Detail**
- `/blog` — **Ideas** (editorial list with category filter)
- `/blog/:slug` — **Article Detail**
- `/equipo` — **Team**
- `/ai-quotient` — **Mi AI Quotient** (20-question diagnostic)
- `/contact` — **Contact**

### Auth-gated (admin)
- `/login` — Magic Link (Supabase)
- `/dashboard`
- `/dashboard/add-project`
- `/dashboard/write-blog`

---

## Purpose of Each Page

- **Home** — orient with narrative: hero → marquee of keywords → bento grid of services → process carousel (4 phases) → case studies → quote carousel → CTA. Sets emotional tone and trust baseline.

- **Projects** — real transformations with metrics and visuals. Alternating editorial layout, one project per viewport.

- **Project Detail** — deep dive: Reto / Enfoque / Solución / Resultado + sidebar with metrics, technologies, duration, team size. Bottom card links to the next case study.

- **Blog (Ideas)** — thought leadership. Featured post prominent at top, grid of articles below. Category filter pills.

- **Blog Post** — editorial reading experience with generative SVG cover, author bar, prose styling, tags, next-article CTA.

- **Team** — founder cards with photo, role, bio, tags, LinkedIn + email. Bottom CTA to schedule a session.

- **AI Quotient** — 20-question diagnostic on AI maturity across 4 dimensions. Thinking-animation checkpoint every 5 questions. Partial reveal of results with blurred sections unlockable via contact CTA.

- **Contact** — conversation-first form. Success state shows check animation. Email + phone + location sidebar.

---

## User Roles

| Role | Access |
|---|---|
| Visitor | All public pages, can complete AI Quotient + contact form |
| Admin (Supabase auth) | Dashboard with stats + add project + write blog post |

---

## Primary User Journeys

### 1. Discovery → Conviction → Contact
Homepage narrative → click on case study → read full detail → CTA to contact.
*Use case:* "I want to see proof before I trust."

### 2. AI Quotient → Unlock → Contact
Home floating CTA → complete 20 questions → see partial results → unlock full analysis via contact.
*Use case:* "I want personalized insight before I commit."

### 3. Content → Trust → Contact
Blog article read → author credibility → navigate to case studies or contact.
*Use case:* "I'm exploring ideas, evaluating expertise."

### 4. Team → Direct Contact
Navbar → Equipo → specific founder profile → LinkedIn or direct email.
*Use case:* "I want to talk to a specific person."

---

## Scroll Behavior

- `ScrollToTop` component resets scroll on every route change.
- Process carousel section uses sticky positioning with scroll-driven 3D rotation.
- Interactive Grid on hero reacts to cursor globally (via window mousemove).
