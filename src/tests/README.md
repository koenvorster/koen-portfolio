# Test Helpers

This directory contains shared test utilities per REPO-CONVENTIONS.md.

## Contents

| File | Purpose |
|------|---------|
| `msw-handlers.ts` | Mock Service Worker API handlers (EmailJS, etc.) |
| `render-helpers.tsx` | Custom RTL render with providers (theme, session) |
| `a11y-helpers.ts` | jest-axe + WCAG utilities |

## Usage

```typescript
import { renderWithProviders } from '@/tests/render-helpers';
import { server } from '@/tests/msw-handlers';
import { checkA11y } from '@/tests/a11y-helpers';
```

Gate tags: **Gate A** — all helpers used in unit tests.
