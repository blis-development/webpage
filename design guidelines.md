# Design Guidelines — Bliss Data

_Last updated: April 14, 2026_

---

## Philosophy

Dark-first, editorial, with cinematic polish. McKinsey-grade trust, Linear-grade precision, designed for enterprise decision-makers in LATAM. Every surface should feel intentional, every number should earn its size, every motion should serve comprehension.

**Voice:** confident, warm, technically precise. Spanish as first language. Cultural codes aware of Mexico and LATAM context.

---

## Color System

### Palette
- **Coral** `#FF9980` — primary action, warmth
- **Soft Blue** `#A3D4FF` — data, intelligence
- **Amarillo** `#FFE873` — energy, attention
- **Rosa** `#E1006F` — transformation, passion
- **Petroleo** `#004F73` — heritage, depth (legacy)

### Base (dark-first)
- Background: `hsl(230, 15%, 7%)` — deep near-black with warm navy tint
- Card: `hsl(230, 12%, 13%)` — subtly elevated
- Border: `hsl(230, 10%, 20%)` — default
- Muted foreground: `hsl(225, 10%, 62%)` — readable secondary text

### Alpha usage
- `white/8-12%` — default borders
- `white/40-55%` — secondary text
- `white/60-75%` — body text
- `white/85-95%` — primary text
- Color + `0A-14` (alpha hex) — subtle backgrounds
- Color + `30-50` — borders and glows on colored cards

---

## Typography

- **Display:** Space Grotesk (400-700) — h1/h2/h3, metrics, wordmarks, anywhere we want personality
- **Body:** Inter (300-900) — all running text, UI chrome
- Tracking:
  - Display: `-0.02em` to `-0.04em` on large sizes
  - Uppercase labels: `0.15em` to `0.25em`
- Display line-height: `0.9` to `1.05`
- Body line-height: `1.5` to `1.65`

### Hierarchy
- Hero: `clamp(3rem, 8vw, 7rem)` display bold
- Section titles: `text-4xl md:text-5xl` display bold
- Card titles: `text-xl` to `text-2xl` display bold
- Body: `text-base` (16px)
- Labels: `text-xs` uppercase with letter-spacing

---

## Motion Vocabulary

- **Page transitions:** 0.4-0.7s ease-out cubic bezier `[0.25, 0.1, 0.25, 1]`
- **Card hover:** scale 1.005-1.01, no more
- **Carousel auto-advance:** 8s for quotes
- **Ambient pulses:** 2-3.5s loops on glows and floating elements
- **Thinking loader:** braille spinner @ 90ms/frame
- **Scroll-driven:** sticky containers with 100vh+ scroll runway

### Animation principles
- Never animate more than 2-3 things simultaneously per element
- Glow pulses should breathe, not flash
- Text transitions: slide + blur + opacity stack
- Shimmer on cycling text via animated gradient

---

## Signature Effects

### `.gradient-border`
Every card in the system has:
- 1.5px multicolor gradient border (coral → blue → rosa → blue)
- Hover intensifies alpha from 0.3 → 0.5
- Plus 1px solid `white/8%` solid border beneath for structure
- Box shadow: `0 2px 24px rgba(0,0,0,0.35)` + inset top highlight

### Radial ambient glows
Each section has its own colored radial gradient in the background at 2-4% opacity, blurred ~150-180px.

### Noise texture
SVG fractal noise at 2% opacity fixed across viewport for filmic grain.

### Interactive grid
Canvas dot matrix on hero. Dots grow and brighten near cursor with connection lines drawn between active neighbors.

### Particle rain
Brand-color vertical streaks at 4-8% alpha falling slowly through non-hero sections.

---

## Component Patterns

### Section labels
Pattern: small colored line + uppercase label with wide tracking, followed by display title.

### Metric panel (Projects editorial)
- Square aspect ratio
- Dynamic font size based on headline length
  - ≤4 chars: `clamp(3rem, 7vw, 5rem)`
  - 5-7 chars: `clamp(2.25rem, 5.5vw, 4rem)`
  - 8+ chars: `clamp(1.75rem, 4vw, 3rem)`
- Text-shadow glow at 30-40% alpha of the project color

### Stat card on Home
- Logo (image or stylized wordmark) top-left, ~52px height
- Giant metric top-right with multi-layered text-shadow + radial halo behind
- Client name, title, brief challenge/solution
- Max 2 tags

### Button hierarchy
- Primary: gradient coral→rosa with 30% alpha shadow
- Secondary: `border-white/15` with muted text, hover bg `white/5`
- Ghost: text-only with hover color change

---

## Accessibility

- All interactive elements have `aria-label` or visible text
- Forms have `<label>` tied to inputs
- Focus states visible (inherit from Radix)
- Motion should respect `prefers-reduced-motion` (still to audit)
- High contrast: body text minimum `white/65` on dark base
- Keyboard nav works throughout

---

## Don't

- Don't use emoji in UI surfaces
- Don't use pure black `#000` (use the warm near-black base)
- Don't stack 4+ tags on a card
- Don't let headline numbers compete with each other
- Don't animate on page load more than 2 things in sequence
- Don't mix Inter and Space Grotesk on the same line

---

## Do

- Let whitespace carry weight — premium content earns air
- Pair every metric with context (sublabel)
- Anchor sections with glow from one color at a time
- Use shimmer on calculating/thinking states
- Trust motion to guide the eye
- Always provide a fallback for external/image assets
