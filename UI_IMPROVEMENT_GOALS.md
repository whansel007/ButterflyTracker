# ButterflyTracker UI Improvement Goals

## Context
- **App**: Butterfly Tracker — a Vue 3 + Bootstrap 5 web app for counting butterflies during field surveys (Project Rhize).
- **Primary users**: Surveyors walking transects, using phones one-handed, often in bright sunlight.
- **Current state**: Functional but bare-bones; uses default Bootstrap styling with minimal custom CSS.
- **Constraint**: Must remain simple, fast, and mobile-first. No heavy dependencies, no complex animations that drain battery or lag on older phones.

---

## Goals

### 1. Visual Polish (Low Effort, High Impact)
- **Color palette**: Define a small, nature-inspired palette (greens, earth tones, soft neutrals) and apply consistently via CSS custom properties. Replace raw `bg-success`, `text-light`, etc. with semantic tokens (e.g., `--color-primary`, `--color-surface`, `--color-on-primary`).
- **Typography**: Set a readable system font stack with clear hierarchy (headings, body, caption). Ensure minimum 16px base size for body text so zoom isn't needed.
- **Spacing rhythm**: Use a 4px/8px spacing scale via CSS variables; remove ad-hoc `padding: 10px` etc. in favor of utility classes or design tokens.
- **Rounded corners / elevation**: Subtle card elevation (`box-shadow`) and consistent border-radius (`--radius-md`, `--radius-lg`) for cards, buttons, inputs.

### 2. Mobile Usability Enhancements
- **Touch targets**: All interactive elements ≥ 44×44px (WCAG AA). Increase button padding, hit areas on cards.
- **Thumb-friendly navigation**: Keep the sticky bottom tab bar (or convert the top navbar to a bottom bar on mobile) so primary actions (Track, List, Details, Results) are reachable one-handed.
- **Safe-area handling**: Already using `env(safe-area-inset-bottom)` on the cards grid — extend to all full-bleed containers.
- **Input ergonomics**: Native date/time pickers already used; ensure `inputmode="numeric"` where appropriate, `autocomplete` hints, and large tap targets for selects.
- **Gesture affordance**: Butterfly cards respond to tap on image to increment — keep this, add subtle visual feedback (ripple / scale transform) so users know the tap registered.

### 3. Information Architecture & Layout
- **Tracker (Home)**: Cards grid — keep 2-col on mobile, 3-4 on wider screens. Add subtle dividers or spacing groups if butterfly list grows.
- **List View**: Replace dense Bootstrap table with a card-based list on mobile (stacked rows), each row showing name, counter widget inline, delete action. Table can remain on desktop.
- **Details View**: Group related fields into collapsible sections (Date/Time, Environment, Location, Notes) to reduce scroll. Use native `<details>`/`<summary>` for zero-JS collapse.
- **Results View**: Report text in a monospace card with copy button prominent. Reset flow: two-step confirmation already exists — keep, but make the destructive action visually distinct (red outline, not filled).

### 4. Accessibility (A11y)
- **Color contrast**: All text ≥ 4.5:1 against backgrounds. Test palette in bright sun (simulate with high-contrast media query).
- **Focus styles**: Visible, high-contrast focus rings on all interactive elements (`:focus-visible`).
- **ARIA labels**: Icon-only buttons (e.g., filter clear ❌, nav icons) need `aria-label`.
- **Semantic HTML**: Use `<main>`, `<section>`, `<header>`, `<footer>` landmarks. Ensure heading hierarchy (h1 → h2 → h3).

### 5. Performance & Simplicity
- **No new JS dependencies**. Use CSS for transitions (max 150ms, `prefers-reduced-motion` respected).
- **No build step changes**. Work within existing Vite + Vue + Bootstrap setup.
- **Images**: Butterfly images already local — ensure they're optimized (WebP, appropriate dimensions) and lazy-loaded.
- **Bundle size**: Keep CSS under ~15KB gzipped (currently minimal).

### 6. Delightful Details (Optional, Time-Permitting)
- **Empty states**: Friendly illustration + copy when no butterflies counted yet.
- **Micro-feedback**: Counter increments with a tiny "pop" animation (scale 1.1 → 1).
- **Offline hint**: Small indicator if Service Worker caches the app (future PWA).

---

## Non-Goals
- Redesigning the data model or stores.
- Adding charts, maps, or photo uploads.
- Switching UI frameworks (stay Bootstrap 5 + Vue 3).
- Desktop-first layouts — mobile remains the priority.

---

## Success Criteria
1. Surveyors can complete a full transect walk without zooming, mis-taps, or eye strain.
2. App loads and is interactive in < 2s on a 5-year-old phone (3G/4G).
3. Lighthouse Accessibility score ≥ 95.
4. Visual consistency across all 5 main views (Tracker, Butterfly, List, Details, Results).
5. No regression in existing functionality (counting, filtering, details entry, report copy/reset).

---

## Implementation Approach (for later)
1. **Tokens first**: Add `src/assets/design-tokens.css` with CSS custom properties for colors, spacing, radius, shadows, transitions.
2. **Global reset**: Light normalize in `main.css` (or `style.css`) applying tokens to base elements.
3. **Component pass**: Update each view/component to use tokens + semantic classes; replace inline styles.
4. **Mobile nav**: Convert `NavBar.vue` to a bottom tab bar on `< 768px` (CSS media query + minimal Vue logic).
5. **List view refactor**: Card layout on mobile via `@media (max-width: 767px)`.
6. **A11y audit**: Run axe / Lighthouse; fix findings.
7. **Test on device**: Real phone, bright sun, gloves optional.

---

## File to Create/Modify (Reference)
| File | Purpose |
|------|---------|
| `src/assets/design-tokens.css` | **New** — Central design tokens (colors, spacing, radius, shadows, transitions). |
| `src/assets/main.css` | **New/extend** — Global resets, base typography, focus styles, utility helpers. |
| `src/components/NavBar.vue` | Responsive bottom tab bar on mobile. |
| `src/views/TrackerView.vue` | Card grid polish, filter bar styling. |
| `src/views/ListView.vue` | Mobile card layout, desktop table. |
| `src/views/DetailsView.vue` | Collapsible sections, grouped fields. |
| `src/views/ResultsView.vue` | Report card, destructive action styling. |
| `src/components/ButterflyCard.vue` | Touch feedback, consistent card styling. |
| `src/components/CounterWidget.vue` | Larger touch targets, increment animation. |
| `index.html` | Viewport, theme-color, PWA meta (optional). |

---

## Notes for the Developer (Me Later)
- Bootstrap 5 already provides a utility API — extend it via `$utilities` in a custom SCSS if we add a build step, but for now plain CSS custom properties + scoped component styles is simpler and requires no toolchain change.
- The `ExperimentView.vue` is unrelated — ignore it.
- Pinia stores (`butterflies`, `details`) are solid — don't touch.
- Vercel deployment handles HTTPS, caching — no config changes needed.

---

*Document created: 2026-12-23*  
*Status: Goals defined. Awaiting go-ahead to implement.*