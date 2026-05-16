# Prompt Library

Purpose: reusable copy-paste prompts for the most common portfolio delivery tasks.

---

## Usage Rules

1. Use one primary owner per prompt.
2. Keep scope to one feature or one audit slice.
3. Always include acceptance criteria.
4. Always reference the relevant skill file and repo conventions.
5. Require structured output using AGENT-OUTPUT-CONTRACT.md.

---

## Prompt 1: Sprint Kickoff

```text
Objective: Launch the Koen Vorsters portfolio in 10 working days.
Constraints: TypeScript strict, WCAG 2.1 AA, Lighthouse >95 categories, mobile-first, App Router under src/app.
Definition of Done: CI green, Gate A/B/C passed, deploy verified.

Report blockers immediately using the AGENT-OUTPUT-CONTRACT.md format.
```

---

## Prompt 2: Frontend Feature Build

```text
Frontend Agent:
Build [FEATURE NAME].

Objective:
[One measurable outcome]

Requirements:
- Use TypeScript strict mode
- Follow REPO-CONVENTIONS.md
- Use design tokens and motion rules already approved
- Keep accessibility and keyboard navigation intact

Acceptance Criteria:
- Functional behavior complete
- Responsive on mobile, tablet, desktop
- No lint, typecheck, or build errors
- Ready for Design and QA review

References:
- FRONTEND-SKILLS.md
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 3: Design Review

```text
Design Agent:
Review [FEATURE NAME] for visual and interaction quality.

Focus Areas:
- token consistency
- typography hierarchy
- spacing rhythm
- contrast safety
- motion quality
- responsive aesthetics

Expected Output:
- PASS or FAIL for Gate B
- exact issues found
- exact changes recommended
- risk level for release if unchanged

References:
- DESIGN-SKILLS.md
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 4: QA Gate Audit

```text
QA Agent:
Run Gate A, Gate B, and Gate C checks for [FEATURE NAME or PAGE].

Validate:
- build integrity
- responsive behavior
- accessibility requirements
- performance budget impact
- defect severity classification

Expected Output:
- PASS or FAIL per gate
- blocking defects with severity
- retest plan
- recommended next step

References:
- QA-SKILLS.md
- AI-ORCHESTRATION.md
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 5: Performance Optimization Pass

```text
Frontend Agent or QA Agent:
Run a focused performance pass on [SCOPE].

Goals:
- improve LCP
- reduce JS cost
- reduce image weight
- protect CLS and TBT budgets

Expected Output:
- top 3 bottlenecks identified
- likely root cause for each
- expected impact of each fix
- implementation priority order

Output Requirements:
- top 3 bottlenecks
- likely root cause for each
- expected impact of each fix
- order of implementation

References:
- QA-SKILLS.md
- FRONTEND-SKILLS.md
- RELEASE-CHECKLIST.md
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 6: SEO and Metadata Pass

```text
QA Agent or Frontend Agent:
Run an SEO and metadata pass on [PAGE OR APP SHELL].

Validate:
- page title and description
- Open Graph
- structured data
- heading hierarchy
- crawlability basics
- mobile readiness

Expected Output:
- current gaps
- required metadata changes
- release impact if not fixed

References:
- QA-SKILLS.md
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 7: Contact Flow Integration

```text
Backend Agent:
Design and implement the contact flow integration for the portfolio.

Requirements:
- validate user input safely
- define anti-abuse baseline
- define failure behavior and fallback messaging
- keep implementation simple and production-safe

Acceptance Criteria:
- happy path works end-to-end
- invalid input is handled cleanly
- abuse mitigation baseline exists
- deployment requirements documented

References:
- REPO-CONVENTIONS.md
- RELEASE-CHECKLIST.md
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 8: Release Readiness Review

```text
QA Agent:
Run final release readiness review.

Check:
- Gate A/B/C complete
- unresolved defects by severity
- smoke paths complete
- release checklist complete
- rollback notes present

Expected Output:
- GO or NO_GO
- blockers
- residual risks
- post-release monitoring priorities

References:
- RELEASE-CHECKLIST.md
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
- AI-EXECUTION-BOARD.md
```

---

## Prompt 9: Decision Request

```text
Manager:
A decision is required for [TOPIC].

Options:
1. [Option A]
2. [Option B]
3. [Option C]

Decision Criteria:
- impact on delivery timeline
- impact on maintainability
- impact on performance and accessibility
- migration cost later

Expected Output:
- recommended option
- reasoning
- tradeoffs
- decision entry for DECISIONS.md

References:
- DECISIONS.md
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 10: Feature End-to-End Pipeline

```text
Manager & Agent Fleet:
Start de end-to-end pipeline voor feature: [FEATURE NAAM].

Beschrijving:
[Wat moet de feature doen — functioneel]

Gebruikerswaarde:
[Waarom heeft Koen of een bezoeker dit nodig]

Scope:
- In scope: [wat WEL]
- Out of scope: [wat NIET]

Acceptatiecriteria:
- [ ] [criterium 1]
- [ ] [criterium 2]
- [ ] [criterium 3]

Pipeline volgorde (FEATURE-WORKFLOW.md):
1. Manager → Feature brief gereed (dit prompt)
2. AI Architect → ADR compliance check + architectuurplan
3. Backend Agent → API route(s) implementeren (indien van toepassing)
4. Frontend Specialist → UI component(en) bouwen
5. Design Agent → Gate B review
6. QA Agent → Gate A/B/C validatie
7. Test Engineer → TDD test suite + coverage check
8. Security Reviewer → Auth/input/secrets audit (indien API of auth raakt)
9. DevOps Agent → Release go/no-go + deployment

Verwachte Output per Agent:
- Gestructureerde handoff conform AGENT-OUTPUT-CONTRACT.md
- Status update in AI-EXECUTION-BOARD.md na elke stap
- Blokkerende issues onmiddellijk escaleren naar Manager

References:
- FEATURE-WORKFLOW.md
- AI-ORCHESTRATION.md
- DECISIONS.md
- AGENT-OUTPUT-CONTRACT.md
- REPO-CONVENTIONS.md
```

---

## Prompt 11: Admin Dashboard Feature

```text
Frontend Specialist (+ Backend Agent indien API nodig):
Bouw een nieuwe admin dashboard pagina/feature: [FEATURE NAAM].

Route:
src/app/admin/dashboard/[pad]/page.tsx

Functionele Vereisten:
- [Vereiste 1]
- [Vereiste 2]
- [Vereiste 3]

Design Token Vereisten (VERPLICHT — admin uniformiteit):
- Tekst primair: text-text-primary-light dark:text-text-primary-dark
- Tekst secundair: text-text-secondary-light dark:text-text-secondary-dark
- Achtergrond kaart: bg-secondary-light dark:bg-secondary-dark
- Rand: border-border-light dark:border-border-dark
- Accent kleur: bg-accent-light dark:bg-accent-dark
- Accent tekst: text-accent-light dark:text-accent-dark

Layout Vereisten:
- Gebruik de bestaande admin layout (src/app/admin/dashboard/layout.tsx)
- Geen nieuwe layout aanmaken zonder AI Architect goedkeuring
- Breadcrumb navigatie toevoegen indien diepere pagina

API Vereisten (indien data ophalen):
- API route: src/app/api/admin/[feature]/route.ts
- Auth check verplicht: getServerSession(authOptions)
- Zod validatie op alle inputs
- Rate limiting op alle POST/PUT/DELETE routes

Acceptatiecriteria:
- [ ] Pagina laadt en toont data correct
- [ ] Responsive op 375px / 768px / 1440px
- [ ] Design tokens consistent met andere admin pagina's
- [ ] Auth: niet toegankelijk zonder sessie
- [ ] Gate A: lint + typecheck + build groen

References:
- FRONTEND-SKILLS.md
- BACKEND-SKILLS.md (indien API)
- REPO-CONVENTIONS.md
- DECISIONS.md (ADR-007 auth)
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 12: Test-First Development (TDD)

```text
Test Engineer:
Schrijf TDD tests voor [COMPONENT/FEATURE/API ROUTE].

Red Phase — schrijf EERST de volgende falende tests:

Unit Tests (Jest + RTL):
- [ ] Happy path: [beschrijving verwacht gedrag]
- [ ] Error path: [beschrijving foutgeval]
- [ ] Edge case: [beschrijving grensgeval]
- [ ] Accessibility: keyboard navigatie + aria

Integration Tests (MSW):
- [ ] API call succesvol → correcte data getoond
- [ ] API call faalt → foutmelding getoond
- [ ] Loading state → skeleton of spinner zichtbaar

E2E Tests (Playwright):
- [ ] User flow: [stap-voor-stap beschrijving]
- [ ] Accessibility flow: @accessibility tag

TDD Werkwijze:
1. RED: schrijf falende tests, commit als 'test: [feature] red phase'
2. Geef de test code aan Frontend/Backend Agent voor implementatie
3. GREEN: verifieer dat alle tests slagen na implementatie
4. REFACTOR: verbeter tests zonder gedrag te breken

Test Locaties:
- Unit: src/components/[Component].test.tsx
- Integration: src/tests/[feature].integration.test.ts
- E2E: e2e/flows/[feature].spec.ts
- MSW handlers: src/tests/msw/handlers/[feature].handlers.ts

Verboden Patronen:
- GEEN fireEvent (gebruik userEvent)
- GEEN brede snapshot tests
- GEEN getFID metric (gebruik getINP)
- GEEN any in test code

Coverage Targets:
- Components: ≥ 80%
- API routes: ≥ 90%
- Lib helpers: ≥ 90%

References:
- docs/ai/RSC-TESTING-GUIDE.md
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
```

---

## Prompt 13: Security Review

```text
Security Reviewer:
Voer een security review uit voor [FEATURE/PAGINA/API ROUTE].

Review Scope:
[Welke bestanden en routes worden beoordeeld]

Authentication & Authorisation Check:
- Zijn alle admin routes beschermd via middleware?
- Zijn server-side session checks aanwezig (niet alleen client-side)?
- Is NEXTAUTH_SECRET voldoende sterk (≥ 32 tekens)?

Input Validatie Audit:
- Hebben alle POST/PUT/PATCH routes Zod validatie?
- Zijn er max() limieten op alle string velden?
- Worden inputs getrimmed (.trim())?

Rate Limiting Check:
- Publieke API endpoints: max 5 req/minuut per IP
- Auth endpoints: max 10 attempts/5 minuten per IP
- Zijn 429 responses correct geïmplementeerd?

Secrets Scan:
- Geen secrets in src/ bestanden
- .env.local in .gitignore
- Geen NEXT_PUBLIC_ prefix voor geheime waarden
- process.env alleen in server-side code

HTTP Security Headers:
- Strict-Transport-Security aanwezig
- X-Frame-Options: SAMEORIGIN
- X-Content-Type-Options: nosniff
- Content-Security-Policy aanwezig

OWASP Top 10 relevante checks:
- A01: Broken Access Control (admin routes)
- A03: Injection (user input sanitisation)
- A07: Auth & Session Failures (session expiry)

Verwachte Output:
- PASS (klaar voor release) of FAIL (critical/major findings)
- Exacte bestandspaden + regelnummers voor findings
- Required fixes vóór productie
- Risico-inschatting voor elke bevinding

References:
- DECISIONS.md (ADR-005, ADR-007)
- REPO-CONVENTIONS.md
- AGENT-OUTPUT-CONTRACT.md
```
