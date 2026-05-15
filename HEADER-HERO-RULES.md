# Header & Hero Visual Rules

Implementation guidance for the primary navigation and landing section.

---

## Header (Global Navigation)

**Objective**: Persistent, lightweight navigation that anchors the professional brand.

### Visual Rules
- **Height**: `64px` (h-16).
- **Background**: `var(--secondary)` (White) with `90%` opacity and `backdrop-blur-md`.
- **Border**: `1px` bottom border, `var(--text-muted)` at `10%` opacity.
- **Layout**: 
  - Max-width: `1280px` (max-w-7xl).
  - Flexbox: `justify-between items-center`.
- **Typography**: 
  - Logo: `font-bold text-lg tracking-tight`.
  - Links: `text-sm font-medium hover:text-accent transition-colors`.

### Interaction
- **Sticky**: Remains at the top of the viewport.
- **Mobile**: Hamburger menu for screens `< 768px`.

---

## Hero (Landing Section)

**Objective**: High-impact introduction to Koen Vorsters' professional identity.

### Visual Rules
- **Height**: Minimum `80vh`.
- **Layout**: 
  - Centered content or 2-column split (Content | Image/Graphic).
  - Padding: `pt-32 pb-16` to account for sticky header.
- **Typography**:
  - Main Heading: `text-4xl md:text-6xl font-bold tracking-tight`. Use `var(--primary)`.
  - Subheading: `text-lg md:text-xl text-text-muted mt-6 max-w-2xl`.
- **CTA**: 
  - Primary: Button with `var(--primary)` background and `var(--secondary)` text.
  - Secondary: Ghost button with `var(--accent)` text.

### Motion (Framer Motion)
- **Entrance**: 
  - Heading: Fade in + Slide up (`y: 20 -> 0`, `duration: 0.6`).
  - Subheading: Delay `0.2s`.
  - CTA: Delay `0.4s`.
- **Hover**: Subtle scale on buttons (`scale: 1.05`).

---

## Technical Constraints
- All images must use `next/image` with `priority` attribute.
- Section must maintain `WCAG AA` contrast ratios.
