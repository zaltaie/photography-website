# CLAUDE.md

This file provides guidance for AI assistants working on the Zaltaie Photography website.

## Project Overview

A professional photography portfolio website targeting **real estate agents, Airbnb hosts, VRBO hosts, and luxury short-term rental (STR) property managers**. The goal is to showcase the photographer's work and convert visitors into paying clients through clear service descriptions, a filterable portfolio, transparent pricing, and a contact/booking form.

## Tech Stack

| Concern | Technology |
|---------|-----------|
| Markup  | Vanilla HTML5 (semantic, accessible) |
| Styling | Vanilla CSS3 (custom properties, grid, flexbox) |
| Scripting | Vanilla JavaScript ES5/ES6 (no framework, no build step) |
| Fonts   | Google Fonts – Playfair Display (headings) + Inter (body) |
| Images  | Placeholder images via picsum.photos; replace with real portfolio assets |
| Hosting | Static – deploy to Vercel, Netlify, GitHub Pages, or any CDN |

No build step, no bundler, no package manager is required. Open `index.html` directly in a browser.

## File Structure

```
photography-website/
├── CLAUDE.md             # This file
├── .gitignore
├── index.html            # Single-page website (all sections)
├── css/
│   └── style.css         # All styles – CSS custom properties + BEM-ish naming
├── js/
│   └── main.js           # All interactive JS – IIFE, no globals
└── images/               # Portfolio images (replace picsum.photos placeholders)
    └── .gitkeep
```

## Page Sections (in order)

| Section | ID | Purpose |
|---------|-----|---------|
| Navigation | `#nav` | Fixed top nav with scroll state + mobile hamburger |
| Hero | `#home` | Full-viewport with headline "Photos That Fill Your Calendar" |
| Stats bar | `#stats` | 4 animated counters (500+ properties, 4.9★, 48hr, 30%) |
| Platforms | — | Logos/text for Airbnb, VRBO, Zillow, Realtor.com, Booking.com, MLS |
| Services | `#services` | 6 service cards: Interior, Exterior, Airbnb Package, Drone, Twilight, Virtual Tours |
| Process | `#process` | 3-step: Book → Shoot & Edit → Receive & List |
| Portfolio | `#portfolio` | Filterable masonry grid (All / Airbnb·VRBO / Real Estate / Luxury / Aerial) |
| Pricing | `#pricing` | 3 tiers: Starter $299, Professional $449, Premium $699 |
| Testimonials | `#testimonials` | 4 client quotes (Airbnb Superhost, RE Agent, VRBO Host) |
| FAQ | `#faq` | 6 accordion questions |
| CTA Banner | — | Dark full-width banner with booking CTA |
| Contact | `#contact` | Split layout: contact details left, booking form right |
| Footer | — | Links, contact, copyright |

## CSS Conventions

- All design tokens live in `:root` as CSS custom properties (see top of `style.css`)
- Naming: BEM-inspired – `block__element--modifier` (e.g., `.services__card--featured`)
- Sections follow a consistent structure: section > .container > .section-header + content
- Responsive breakpoints: `1024px` (tablet), `900px`, `768px`, `640px`, `580px`, `520px`
- Mobile-first is NOT used here – desktop-first with max-width media queries
- Use `clamp()` for fluid typography on headings and hero text
- Prefer CSS Grid for 2D layouts; Flexbox for 1D / alignment

### Key CSS Custom Properties

```css
--color-gold:       #B8965A   /* primary brand accent */
--color-gold-hover: #9A7A45   /* hover state */
--color-gold-light: #E8D9BE   /* backgrounds / badges */
--color-dark:       #1C1C1E   /* headings, nav background */
--font-heading:     'Playfair Display', Georgia, serif
--font-body:        'Inter', system-ui, sans-serif
```

## JavaScript Conventions

- All JS is wrapped in a single IIFE: `(function() { 'use strict'; ... })();`
- No external libraries or frameworks
- Modules are separated by numbered comment blocks (1. NAV, 2. PORTFOLIO, etc.)
- Use `const`/`let`, arrow functions are acceptable but plain `function` preferred for readability
- DOM queries are cached in variables at the top of each module
- Event listeners use `{ passive: true }` for scroll events
- Accessibility: keyboard navigation supported for lightbox and FAQ; `aria-expanded` updated dynamically

## Accessibility Requirements

- All `<img>` tags must have descriptive `alt` text
- Interactive elements (portfolio items, FAQ) are keyboard navigable (`tabindex="0"`, keydown handlers)
- `aria-label` on icon buttons and nav
- `role="dialog"` + `aria-modal="true"` on lightbox
- Color contrast: all text meets WCAG AA (4.5:1 for body, 3:1 for large text)
- `prefers-reduced-motion` media query disables animations
- Semantic HTML: `<nav>`, `<section>`, `<article>`, `<figure>`, `<blockquote>`, `<footer>`

## Images

- **Portfolio images**: Currently using `https://picsum.photos/seed/<name>/<w>/<h>` as placeholders
  - Replace with actual portfolio photos stored in `images/` or a CDN (Cloudinary recommended)
  - Name pattern: `images/<category>-<description>-<size>.jpg` (e.g., `airbnb-living-room-800.jpg`)
- **Hero background**: Currently a CSS gradient (dark blue tones). To replace:
  ```css
  /* In .hero__bg, add: */
  background-image: url('../images/hero.jpg');
  background-size: cover;
  background-position: center;
  ```
- **CTA Banner background**: Same approach using `.cta-banner` class
- Never commit RAW, PSD, or TIFF files. Use Web-optimized JPEG/WebP only
- Target sizes: Hero 1920×1080px, Portfolio cards 800×600px (landscape), 600×900px (portrait wide)

## Content That Will Need Updating

| Item | Location | Current Placeholder |
|------|----------|-------------------|
| Phone number | `index.html` footer + contact | `(312) 555-0100` |
| Email | `index.html` footer + contact | `hello@zaltaie.photography` |
| Service area | Contact section | `Greater Chicago + Travel Nationwide` |
| Portfolio photos | Portfolio grid | picsum.photos placeholders |
| Property names in captions | Portfolio `figcaption` | `Downtown Loft · Chicago`, etc. |
| Stat numbers | Stats section | 500+, 4.9★, 48hr, 30% |
| Testimonial names & text | Testimonials section | Placeholder names |
| Pricing | Pricing section | $299 / $449 / $699 |

## Form Submission

The contact form currently simulates submission with a `setTimeout` (see `js/main.js` section 6). To connect it to a real backend:

1. **Formspree** (simplest): Add `action="https://formspree.io/f/<your-id>"` and `method="POST"` to the `<form>` tag, remove the custom JS submit handler
2. **Netlify Forms**: Add `data-netlify="true"` to the `<form>` tag
3. **Custom API**: Replace the `setTimeout` block with a `fetch()` POST to your endpoint

## Development Workflow

### Running Locally

No build step required:

```bash
# Option 1: Python
python3 -m http.server 8080

# Option 2: Node
npx serve .

# Option 3: VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

### Branch Strategy

- `main` – production-ready code
- `claude/<description>-<session-id>` – AI-assisted feature branches (required naming for pushes)
- `feature/<description>` – human-initiated feature work

### Commit Conventions

Conventional Commits format:

```
feat(portfolio): add drone photography filter tab
fix(nav): prevent body scroll when mobile menu is open
style(hero): increase heading size on large screens
docs: update CLAUDE.md with form submission instructions
```

### Pre-commit Checklist

- [ ] All images have `alt` text
- [ ] No placeholder phone/email left in production
- [ ] Test on mobile (375px) and desktop (1440px)
- [ ] Validate HTML at validator.w3.org (no errors)
- [ ] Check colour contrast for any new text/bg combinations
- [ ] Verify lightbox works with keyboard (Tab, Enter, Arrow keys, Esc)

## AI Assistant Guidelines

1. **Read before editing** – always read the file before modifying it
2. **Single-page architecture** – all content lives in `index.html`; avoid adding new HTML files without good reason
3. **No build step** – do not introduce npm/webpack/Vite unless explicitly requested; keep it deployable by opening `index.html`
4. **Design tokens first** – when adding colours, spacing, or fonts, define them as CSS custom properties in `:root`; never hardcode values in component rules
5. **Accessibility always** – any new interactive element needs keyboard support and ARIA attributes
6. **Image hygiene** – do not commit binary image files over 500 KB; use external CDN URLs or Git LFS
7. **Update this file** – if you change the stack, add a section, or alter the file structure, update `CLAUDE.md` to reflect it
8. **No secrets** – phone, email, API keys go in environment variables or are clearly marked as placeholders
9. **Test on mobile** – photography sites are heavily browsed on mobile; verify responsive layouts after changes
10. **Preserve animations** – the `prefers-reduced-motion` media query must always disable all animations/transitions

## Common Pitfalls

- Adding `overflow: hidden` to a parent inadvertently clipping the sticky nav
- Forgetting to update `buildLightboxItems()` call if portfolio markup changes
- Using `vh` units in the hero without `svh` fallback (causes mobile browser chrome issues)
- Committing `.env` or files containing real API keys
- Removing `aria-expanded` attribute updates from the FAQ or mobile menu toggle
- Hardcoding gold colour instead of using `var(--color-gold)`
