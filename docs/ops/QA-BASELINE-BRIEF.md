# QA Baseline Brief

Purpose: define the first real QA baseline audit for the currently implemented portfolio application.

---

## Owner

- Primary owner: QA Agent
- Supporting owners: Frontend Agent, Design Agent, Backend Agent

---

## Objective

Audit the current implemented baseline and produce one structured QA report that establishes:
- current Gate A status
- current Gate B status
- current Gate C status
- blocking defects
- residual risks
- the single most important next remediation step

Use `AGENT-OUTPUT-CONTRACT.md` for the final output.

---

## Audit Scope

### Primary surfaces
- homepage under `src/app/page.tsx`
- layout and shared navigation/footer
- blog listing and blog detail routes
- admin dashboard route
- contact API route
- auth entry path and protected route behavior

### Code areas to review
- `src/app/`
- `src/components/common/`
- `src/components/sections/`
- `src/components/ui/`
- `src/components/blog/`
- `src/app/api/contact/route.ts`
- `middleware.ts`

### Test and validation areas
- Jest unit and integration tests
- Playwright E2E coverage under `e2e/`
- Storybook availability where relevant
- accessibility and performance readiness

---

## Required Checks

### Gate A
Run and evaluate:
- `npm run lint`
- `npm run type-check`
- `npm run test:ci`
- `npm run build`

### Gate B
Verify:
- responsive behavior on mobile, tablet, desktop
- navbar, homepage sections, and core interaction quality
- visual consistency of implemented sections
- auth state behavior in navigation if applicable

### Gate C
Verify:
- semantic structure and keyboard behavior
- contact path accessibility and error handling
- admin route protection behavior
- performance and release-readiness signals
- defect classification using critical, major, minor, note

If Lighthouse is not executed, state that clearly and identify what still blocks a trustworthy Gate C conclusion.

---

## Known Implemented Scope

Current implementation appears to include:
- homepage with Hero, About/Skills, Projects, LatestPosts, Contact
- blog routes and blog UI
- admin dashboard route
- auth route using NextAuth/Auth.js
- contact API route with validation and resend integration fallback
- testing infrastructure via Jest and Playwright

The goal of this QA pass is to validate this scope, not to rediscover whether the app exists.

---

## Expected Output

The QA Agent must return:
- PASS or FAIL per gate
- files reviewed or affected
- concrete findings with severity
- blockers with owner and unblock condition
- top risks if unresolved
- recommended next step assigned to one owner

Follow `AGENT-OUTPUT-CONTRACT.md` exactly.

---

## Priority of Findings

Prioritize findings in this order:
1. broken primary user path
2. accessibility failure on interactive flows
3. auth or admin protection issues
4. contact flow validation or failure-path issues
5. performance or release-readiness risks
6. visual consistency issues

---

## Exit Condition

This baseline audit is complete when one QA report exists that can be used by the manager to:
- update `AI-EXECUTION-BOARD.md`
- choose the next single prioritized feature or hardening slice
- assign remediation work without ambiguity
