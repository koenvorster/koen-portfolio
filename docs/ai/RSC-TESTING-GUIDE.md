# React Server Component Testing Guide

**Purpose:** Uitleggen hoe Server Components (RSC) en Client Components getest worden in dit project.

---

## Kernprincipe

| Type | Definitief kenmerk | Teststrategie |
|------|-------------------|---------------|
| Server Component | Geen `'use client'`, geen state/events/browser API | Integration test via build of `next/server` |
| Client Component | `'use client'` bovenaan | RTL unit test |
| API Route | `src/app/api/**/route.ts` | Directe fetch + msw mock |

> **Regel:** Probeer een Server Component NIET te unit-testen met RTL. RSC draaien op de server — `render()` werkt niet zonder de Next.js server context.

---

## Server Components testen

### Optie A — Build Smoke Test (eenvoudigst)

Controleer dat de build slaagt en de pagina rendert zonder fouten:

```bash
npm run build   # Gate A
npm run start &
curl -f http://localhost:3000 | grep -q "Koen Vorsters"  # smoke check
```

### Optie B — Next.js `experimental.serverActions` test helper

```typescript
// src/tests/integration/home-page.test.ts
import { render } from '@testing-library/react'
import { unstable_generateParams } from 'next/dist/server/app-render/entry-base'

// Voor Page Server Components: test via integration render
// Dit vereist Next.js ≥ 14.2 + experimental config
```

> **Status:** Next.js RSC unit testing tooling is nog experimenteel (2025). Gebruik **build smoke tests** als primaire strategie.

### Optie C — Data-laag isoleren en apart testen

De data-ophaallogica in Server Components (`src/content/`) is gewone TypeScript en **wél** unit-testbaar:

```typescript
// src/tests/content/projects.test.ts
import { getProjects, getFeaturedProjects } from '@/content/projects'

describe('Projects content', () => {
  it('returns all projects', () => {
    const projects = getProjects()
    expect(projects.length).toBeGreaterThan(0)
  })

  it('featured projects have required fields', () => {
    const featured = getFeaturedProjects()
    featured.forEach(p => {
      expect(p).toHaveProperty('id')
      expect(p).toHaveProperty('title')
      expect(p).toHaveProperty('summary')
      expect(p).toHaveProperty('stack')
      expect(p).toHaveProperty('featured', true)
    })
  })
})
```

---

## Client Components testen

Client Components (`'use client'`) werken normaal met RTL:

```typescript
// src/tests/components/forms/ContactForm.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ContactForm } from '@/components/forms/ContactForm'

// ContactForm MUST have 'use client' at the top (has state + events)

describe('ContactForm', () => {
  it('shows validation errors on empty submit', async () => {
    const user = userEvent.setup()
    render(<ContactForm />)
    await user.click(screen.getByRole('button', { name: /send/i }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })
})
```

---

## API Routes testen

```typescript
// src/tests/api/contact.test.ts
// Test de route handler direct — geen server nodig

import { POST } from '@/app/api/contact/route'
import { NextRequest } from 'next/server'

describe('POST /api/contact', () => {
  it('returns 422 for missing email', async () => {
    const req = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test', message: 'Hello' }),
    })
    const res = await POST(req)
    expect(res.status).toBe(422)
  })

  it('returns 200 for valid input', async () => {
    const req = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test', email: 'test@example.com', message: 'Hello' }),
    })
    const res = await POST(req)
    expect(res.status).toBe(200)
  })
})
```

---

## Beslisboom: welke teststrategie?

```
Component of feature →
  Heeft 'use client'?
    JA  → RTL unit test in src/tests/components/
    NEE → Is het een API route?
            JA  → Directe route handler test in src/tests/api/
            NEE → Is het pure data/content logica?
                    JA  → Unit test in src/tests/content/
                    NEE → Build smoke test + E2E (Playwright)
```

---

## Jest Configuratie voor Client Components

```typescript
// jest.config.ts
import type { Config } from 'jest'
import nextJest from 'next/jest'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  testEnvironment: 'jsdom',        // voor Client Components
  setupFilesAfterFramework: ['<rootDir>/src/tests/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  coverageThreshold: {
    global: { lines: 80, functions: 80, branches: 70, statements: 80 },
  },
}

export default createJestConfig(config)
```

```typescript
// src/tests/jest.setup.ts
import '@testing-library/jest-dom'
import { toHaveNoViolations } from 'jest-axe'
expect.extend(toHaveNoViolations)
```

---

## Referenties

- `REPO-CONVENTIONS.md` — Server/Client Component Policy
- `QA-SKILLS.md` — Form & Interaction Testing patterns
- `TEST-MATRIX.md` — Gate tagging per testfile
- [Next.js Testing Docs](https://nextjs.org/docs/app/building-your-application/testing)
