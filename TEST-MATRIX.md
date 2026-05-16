# Test Matrix — Gate Tagging

Elke testfile en test-categorie is getagd op Gate A, B, of C.

---

## Gate Definities

| Gate | Wanneer | Checks |
|------|---------|--------|
| **Gate A** | Elke commit (pre-push) | lint, typecheck, build, unit tests |
| **Gate B** | Elke PR | responsive E2E, visuele review, interactie flows |
| **Gate C** | Vóór merge naar main | axe 0 violations, Lighthouse ≥95, bundle <200KB |

CI commando's:
```bash
# Gate A
npm run lint && npm run type-check && npm run test:ci && npm run build

# Gate B
npm run e2e

# Gate C
npm run e2e -- --grep "@a11y"
npm run lighthouse
npm run perf:k6
```

---

## Unit Tests (Gate A)

| Testfile | Component | Gate | Prioriteit |
|----------|-----------|------|------------|
| `src/tests/components/ui/Button.test.tsx` | Button | A | hoog |
| `src/tests/components/ui/Input.test.tsx` | Input | A | hoog |
| `src/tests/components/ui/Card.test.tsx` | Card | A | hoog |
| `src/tests/components/sections/Header.test.tsx` | Header | A | hoog |
| `src/tests/components/sections/Hero.test.tsx` | Hero | A | hoog |
| `src/tests/components/sections/Skills.test.tsx` | Skills | A | medium |
| `src/tests/components/sections/Projects.test.tsx` | Projects | A | medium |
| `src/tests/components/forms/ContactForm.test.tsx` | ContactForm | A | hoog |
| `src/tests/components/sections/Footer.test.tsx` | Footer | A | medium |
| `src/tests/lib/validators.test.ts` | Form validators | A | hoog |
| `src/tests/lib/formatters.test.ts` | Formatters | A | laag |
| `src/tests/hooks/useContactForm.test.ts` | useContactForm hook | A | hoog |
| `src/tests/api/contact.test.ts` | API route /contact | A | hoog |

### Unit test categorieën per component

**Button (Gate A):**
- renders met elke variant
- isLoading toont loading tekst + aria-busy
- disabled state via aria-disabled
- onClick fires
- axe: geen violations

**ContactForm (Gate A):**
- lege submit toont validatiefouten
- geldig submit roept handler aan
- button disabled tijdens isSubmitting
- foutmeldingen hebben `role="alert"`
- axe: geen violations

**API /contact (Gate A):**
- 422 bij ontbrekende velden
- 422 bij ongeldig e-mailadres
- 429 bij rate limit overschrijding
- 200 bij geldige input + success response
- 400 bij ingevuld honeypot-veld

---

## Accessibility Tests (Gate C)

| Testfile | Scope | Gate | Tool |
|----------|-------|------|------|
| `e2e/accessibility.spec.ts` | alle pagina's | C | @axe-core/playwright |
| `src/tests/components/ui/Button.test.tsx` | Button axe check | A+C | jest-axe |
| `src/tests/components/forms/ContactForm.test.tsx` | Form axe check | A+C | jest-axe |

**Axe regels die altijd getest worden:**
- `color-contrast` — WCAG AA 4.5:1
- `heading-order` — correcte h1→h2→h3 hiërarchie
- `label` — alle form inputs hebben label
- `button-name` — alle buttons hebben accessible name
- `image-alt` — alle afbeeldingen hebben alt tekst
- `focus-trap` — geen keyboard traps
- `duplicate-id` — geen dubbele IDs

---

## E2E Tests (Gate B + C)

| Testfile | Flow | Gate | Viewports |
|----------|------|------|-----------|
| `e2e/navigation.spec.ts` | Navigatie + scroll | B | 375, 768, 1440 |
| `e2e/hero.spec.ts` | Hero CTA interactie | B | 375, 768, 1440 |
| `e2e/projects.spec.ts` | Project cards + filters | B | 375, 768, 1440 |
| `e2e/contact.spec.ts` | Contact form happy path | B | 375, 768, 1440 |
| `e2e/contact-error.spec.ts` | Contact form error states | B | 375 |
| `e2e/accessibility.spec.ts` | Axe audit alle routes | C | 1440 |
| `e2e/performance.spec.ts` | Lighthouse scores | C | 1440 |

### Responsive breakpoints per test

```typescript
// playwright.config.ts
projects: [
  { name: 'mobile', use: { viewport: { width: 375, height: 812 } } },
  { name: 'tablet', use: { viewport: { width: 768, height: 1024 } } },
  { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
]
```

---

## Server Component vs Client Component Testing

| Type | Teststrategie | Gate | Voorbeeld |
|------|--------------|------|-----------|
| Server Component | Integration via `next build` output of `next/server` test utilities | A | `src/app/page.tsx` |
| Client Component (`'use client'`) | RTL unit test | A | `ContactForm`, `ThemeToggle` |
| API Route (`route.ts`) | msw mock of directe fetch test | A | `src/app/api/contact/route.ts` |
| Layout | RTL render + heading check | A | `src/app/layout.tsx` |

> **Regel:** Enkel Client Components krijgen RTL unit tests. Server Components worden getest via build smoke checks of integration tests.

---

## Performance Budgets (Gate C)

| Metric | Budget | Test |
|--------|--------|------|
| Lighthouse Performance | ≥ 95 | `lhci autorun` |
| Lighthouse Accessibility | ≥ 95 | `lhci autorun` |
| Lighthouse Best Practices | ≥ 95 | `lhci autorun` |
| Lighthouse SEO | ≥ 95 | `lhci autorun` |
| LCP | < 2500ms | `.lighthouserc.json` |
| CLS | < 0.1 | `.lighthouserc.json` |
| TBT | < 200ms | `.lighthouserc.json` |
| JS Bundle (gzip) | < 200KB | `@next/bundle-analyzer` |
| Route smoke load stability | Geen fouten bij lichte load | `k6 run perf/k6/*.js` |

### K6 Performance Smoke

| Script | Scope | Gate | Doel |
|--------|-------|------|------|
| `perf/k6/homepage.js` | Homepage | C | lichte gelijktijdige request load |
| `perf/k6/contact-api.js` | Contact API | C | request stabiliteit en response tijd |

---

## CI Gate Mapping

```
Push → Gate A: lint + typecheck + unit-tests + build
PR   → Gate A + Gate B: + e2e (responsive + interaction)
Main → Gate A + Gate B + Gate C: + axe + lighthouse + bundle
```

Zie `.github/workflows/ci.yml` voor exacte job configuratie.
