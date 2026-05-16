# Project Knowledge

Purpose: compact project knowledge base for AI systems and analysts.

This file captures the distilled patterns that should survive across sessions.

---

## Core Working Model

The repository is designed around four layers:

1. strategy and setup
2. execution control
3. implementation rules
4. release discipline

This means the project should not be driven by ad hoc prompts alone.

---

## Distilled Practices

These are the most useful patterns carried into this setup.

### 1. Freeze the working model before scaling feature work
Do not let multiple agents improvise structure while the architecture is still moving.

### 2. Prefer repo-local truth over chat-local truth
Important rules belong in files inside the repository.

### 3. Keep content separate from presentation
Portfolio data changes more often than layout code.

### 4. Require structured handoffs
Freeform outputs are hard to compare and easy to misread.

### 5. Reduce doc sprawl with reading layers
Use short docs for entry, detailed docs for governance.

### 6. Track decisions where they are made
Architecture, workflow, and release decisions must be durable.

### 7. Treat release as part of development
Rollback and smoke testing are not optional extras.

---

## Project Assumptions

- Next.js 15 (App Router) — `src/app`
- TypeScript strict — geen `any`, geen `React.FC<Props>`
- Tailwind CSS v4 — design tokens in globals.css
- Content-first — data in `src/content/`, nooit hardcoded in componenten
- Auth: Keycloak self-hosted SSO via NextAuth.js adapter (ADR-009)
- E-mail: Resend + Upstash Redis rate limiting (ADR-005)
- Testing: Jest + RTL + jest-axe (unit) + Playwright (E2E)
- AI assistance expected throughout the lifecycle

---

## Current Tech Stack (actueel — mei 2026)

| Concern | Keuze |
|---------|-------|
| Framework | Next.js 15 (App Router) |
| Auth | Keycloak (self-hosted) + NextAuth.js |
| Styling | Tailwind CSS v4 + Framer Motion |
| Blog/Howtos | MDX + next-mdx-remote + Shiki |
| E-mail | Resend |
| AI chat | Vercel AI SDK + OpenAI |
| Analytics | Vercel Analytics |
| Caching/Rate limiting | Upstash Redis |
| Tests | Jest + RTL + jest-axe + Playwright |
| Visual diff | Storybook + Chromatic |
| CI/CD | GitHub Actions (Gate A/B/C) |

---

## File Locations (verplicht na ADR-002)

| Type | Pad |
|------|-----|
| Route pages | `src/app/` |
| Componenten | `src/components/` |
| Content data | `src/content/` |
| Utilities | `src/lib/` |
| Hooks | `src/hooks/` |
| Types | `src/types/` |
| Tests (shared) | `src/tests/` |
| E2E | `e2e/` |
| Agent gems | `.github/agents/` |

**NOOIT**: `src/data/`, `src/utils/`, `src/pages/`

---

## Documentation Model

Use these layers:

- `docs/`: short reading versions
- root docs: detailed source-of-truth operational files
- `.github/agents/`: agent-specific configuration

---

## If You Need to Analyze This Project

Start by answering these questions:

1. what phase is the project in?
2. what is the current blocker?
3. what document is the real source of truth for the decision you care about?
4. is the task ready, or is it underspecified?
5. what is the smallest next action that moves the project forward?

---

## Recommended AI Behavior

- read less, but read the right files first
- prefer conventions over invention
- keep summaries short
- update execution state when work materially changes
- avoid creating duplicate guidance in new files
