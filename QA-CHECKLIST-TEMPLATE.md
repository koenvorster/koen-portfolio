# QA Gate Checklist Template

This document provides the standard audit checklist for Gate A, B, and C as defined in the project operating model.

---

## Gate A: Technical Integrity (Developer/Agent)

**Required for**: Every PR and code change.

- [ ] **Linting**: `npm run lint` passes without errors.
- [ ] **Type-checking**: `npm run type-check` (tsc) passes without errors.
- [ ] **Build**: `npm run build` succeeds.
- [ ] **Test Coverage**: Critical logic and components have unit tests (if applicable).
- [ ] **Clean Code**: No `any` types, meaningful naming, follows `.instructions.md`.

---

## Gate B: Visual & UX Consistency (Design Agent)

**Required for**: UI components, layouts, and interaction changes.

- [ ] **Token Adherence**: Uses CSS variables/Tailwind classes from the design system.
- [ ] **Responsive**: Verified on Mobile (375px), Tablet (768px), and Desktop (1024px+).
- [ ] **Interaction**: Motion (Framer Motion) follows established easing and duration rules.
- [ ] **Dark Mode**: Colors and contrast verified in both light and dark themes.
- [ ] **Hierarchy**: Visual weight and spacing follow the design tokens.

---

## Gate C: Performance & Accessibility (QA Agent)

**Required for**: Integrated features and major releases.

- [ ] **Accessibility (A11y)**:
  - [ ] Semantic HTML used correctly (h1-h6, main, nav, etc.).
  - [ ] ARIA labels present where needed.
  - [ ] Keyboard navigation functional.
  - [ ] Color contrast > 4.5:1 (WCAG AA).
- [ ] **Performance**:
  - [ ] Lighthouse score > 95 in all categories.
  - [ ] Image optimization (Next Image) used for all assets.
  - [ ] No unnecessary re-renders.
- [ ] **Defect Severity**:
  - [ ] 0 Critical/Major defects.
  - [ ] Minor defects recorded in tracker.

---

## Severity Model

| Severity | Description | Action |
|---|---|---|
| **Critical** | Crashes, data loss, security vulnerability, broken primary path. | Immediate block. |
| **Major** | Visual regression on primary path, a11y failure on interactive element, perf bottleneck. | Block release. |
| **Minor** | Small visual inconsistency, typo, non-critical a11y warning. | Record and track. |
