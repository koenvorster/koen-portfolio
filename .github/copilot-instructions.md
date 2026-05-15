# Koen Vorsters Portfolio — Copilot Instructions

You are working on a production-quality portfolio website for Koen Vorsters. Read all referenced files before generating code. Violations of ADRs or REPO-CONVENTIONS will be rejected in Gate A.

---

## Quick Reference

| File | Purpose |
|------|---------|
| `REPO-CONVENTIONS.md` | Highest precedence — folder structure, naming, component rules |
| `DECISIONS.md` | Architecture Decision Records (ADR-001 to ADR-007) |
| `AI-ORCHESTRATION.md` | Agent fleet coordination model |
| `AI-EXECUTION-BOARD.md` | Active sprint status and blockers |
| `AGENT-OUTPUT-CONTRACT.md` | Mandatory response format for all agents |
| `PROMPT-LIBRARY.md` | Reusable prompts for common tasks |

---

## Architecture Decisions (Non-Negotiable)

| ADR | Decision | Impact |
|-----|----------|--------|
| ADR-001 | App Router under `src/app` — no Pages Router | All routes go in `src/app/` |
| ADR-002 | Typed content in `src/content` — never hardcoded in components | Data lives in `src/content/` |
| ADR-003 | Gate A/B/C required before merge | All features must pass all gates |
| ADR-004 | Tailwind CSS + Framer Motion only — no CSS modules, SCSS, styled-components | Styling via Tailwind classes |
| ADR-005 | Simple contact flow with abuse mitigation | Rate-limiting + honeypot required |
| ADR-006 | Repository is source of truth | No external planning tools |
| ADR-007 | NextAuth.js with GitHub Provider for Admin auth | `next-auth` package, secrets in `.env.local` |

---

## Project Structure (Strict — REPO-CONVENTIONS)

```
src/
  app/               ← App Router routes + layouts + metadata (ADR-001)
  components/
    common/          ← Header, Footer, Navbar
    sections/        ← Hero, Skills, Projects, Contact
    forms/           ← ContactForm
    ui/              ← Button, Input, Card, ProjectCard
  content/           ← typed portfolio data: projects, skills, config (ADR-002)
  lib/               ← helpers, formatters, integrations (NOT src/utils)
  hooks/             ← custom React hooks (useXxx naming)
  types/             ← shared TypeScript types
  styles/            ← globals, design tokens
  tests/             ← MSW handlers, render utilities, a11y helpers

.github/
  copilot-instructions.md     ← this file
  agents/                     ← Copilot agent gems
  workflows/                  ← CI/CD pipelines (ci.yml, quality.yml, release.yml)
```

---

## Agent Fleet

Each agent gem handles a specific domain. Always use the appropriate agent:

| Agent | File | Domain |
|-------|------|--------|
| Manager / Orchestrator | `manager_orchestrator.agent.md` | Sprint control, sequencing, release approval |
| AI Architect | `AI_architect.agent.md` | ADR decisions, structure, agent-fleet design |
| Frontend Specialist | `frontend_specialist.agent.md` | React/Next.js components, TypeScript, Tailwind |
| Design & UX | `design_ux_specialist.agent.md` | Tokens, visual quality, motion, Gate B |
| QA & Performance | `qa_performance.agent.md` | Gate A/B/C validation, tests, Lighthouse |
| Backend & API | `backend_api.agent.md` | Contact API, validation, anti-abuse |

---

## Component Rules (REPO-CONVENTIONS — enforced by Gate A)

```typescript
// ✅ CORRECT — plain function component, no React import needed
interface HeroProps {
  title: string;
  subtitle?: string;
}

export function Hero({ title, subtitle }: HeroProps) {
  return (
    <section aria-label="Hero">
      <h1 className="text-display font-bold">{title}</h1>
      {subtitle && <p className="text-body text-text-secondary">{subtitle}</p>}
    </section>
  );
}

// ❌ WRONG — React.FC is banned
export const Hero: React.FC<HeroProps> = ({ title }) => { ... }

// ❌ WRONG — import React not needed with Next.js JSX transform
import React from 'react';
```

**Rules:**
- Plain function components only — no `React.FC<T>`
- Server Components are the default — only add `'use client'` when required (state, events, browser APIs, Framer Motion)
- No `import React from 'react'` — not needed with Next.js automatic JSX transform
- One component per file, max ~200 lines
- Props interface declared directly above the component

---

## TypeScript Rules

- `"strict": true` — always
- No `any` — use `unknown` if needed
- Explicit return types on exported functions
- Typed imports for content from `src/content`

---

## Tailwind Rules

- Utility classes only — no inline `style={}` (except Framer Motion `animate` props)
- Semantic tokens from `tailwind.config.ts` — no hardcoded hex colors
- Mobile-first: base → `sm:` → `md:` → `lg:`
- 8px base spacing grid

---

## Motion Rules (Framer Motion)

- Only `opacity` and `transform` properties (GPU-composited, no CLS)
- Duration: 200ms–400ms interactions, max 600ms page entries
- Always include `prefers-reduced-motion` fallback for non-essential animations
- Stagger max 0.1s per list item

```typescript
const prefersReduced = useReducedMotion(); // from framer-motion
const variants = prefersReduced
  ? { hidden: {}, visible: {} }
  : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
```

---

## Form Validation Pattern (react-hook-form v7+)

```typescript
import { useForm } from 'react-hook-form';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    // Handle form submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', { required: 'Email verplicht' })} />
      {errors.email && <span role="alert">{errors.email.message}</span>}
    </form>
  );
}
```

---

## Quality Gates (Gate A/B/C — ADR-003)

### Gate A — Build Integrity (automated CI)
```bash
npm run lint          # ESLint 0 errors
npm run type-check    # TypeScript 0 errors
npm run build         # next build succeeds
npm run test:ci       # all unit tests green
```
Also: `node scripts/check-adr-compliance.js` and `node scripts/check-repo-conventions.js`

### Gate B — Experience Integrity (Design Agent review)
- Responsive at 375px / 768px / 1440px
- Design tokens used (no hardcoded values)
- Animations smooth, purposeful, CLS-safe

### Gate C — Trust Integrity (QA Agent + Lighthouse CI)
- axe audit: 0 violations
- Lighthouse all categories ≥ 95
- LCP < 2.5s, CLS < 0.1, TBT < 200ms, Bundle < 200KB gzip

---

## Accessibility (WCAG 2.1 AA — Gate C)

- One `<h1>` per page
- Semantic landmarks: `<main>`, `<nav>`, `<footer>`, `<section aria-label="...">`
- All interactive elements keyboard-reachable
- Visible focus states required
- Color never the only indicator
- `alt` on all informative images
- Form labels and error messages required

---

## Git Commit Format

```
feat: Add hero section with CTA
fix: Fix mobile navigation overflow
test: Add ContactForm unit tests
refactor: Move projects data to src/content
a11y: Add skip-to-content link
perf: Lazy-load below-the-fold sections
```

---

## Validation Scripts

Run before every commit:

```bash
node scripts/check-adr-compliance.js     # ADR-001 t/m ADR-007
node scripts/check-repo-conventions.js  # folder, naming, React.FC, content model
node scripts/validate-prompt-library.js # PROMPT-LIBRARY.md contract checks
node scripts/validate-agent-output.js --file output.txt  # agent output format
node scripts/release-check.js           # GO/NO_GO release audit
```

---

## Escalate When

- Architecture decision needed → AI Architect or update DECISIONS.md
- Same gate fails twice → Manager / Orchestrator
- Scope or ADR conflict → Manager escalation
- New dependency needed → ADR entry required first

**Output format for all agents: see `AGENT-OUTPUT-CONTRACT.md`**
