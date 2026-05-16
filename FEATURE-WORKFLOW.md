# Feature Workflow Pipeline

Doel: gestandaardiseerd end-to-end proces voor het uitwerken van nieuwe features — van idee tot productie release. Elke stap heeft één primaire agent, verplichte validaties en duidelijke handoff criteria.

---

## Pipeline Overzicht

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    FEATURE WORKFLOW PIPELINE                                │
├──────────┬──────────┬──────────┬──────────┬──────────┬──────────┬──────────┤
│  Stap 1  │  Stap 2  │  Stap 3  │  Stap 4  │  Stap 5  │  Stap 6  │  Stap 7  │
│ Feature  │ Architect│ Backend  │ Frontend │  Design  │   QA     │  Tests   │  Release
│ Request  │   ADR    │   API    │    UI    │  Review  │  Gates   │   TDD    │
│ Manager  │Architect │ Backend  │ Frontend │  Design  │    QA    │  Test    │  DevOps
└──────────┴──────────┴──────────┴──────────┴──────────┴──────────┴──────────┘
```

---

## Stap 1: Feature Request — Manager / Orchestrator

**Agent**: `manager_orchestrator`
**Trigger**: Nieuwe feature behoefte geïdentificeerd
**Duur**: 30 minuten

### Activiteiten

1. Feature brief schrijven:
   - Functionele beschrijving (wat moet het doen)
   - Gebruikerswaarde (waarom is het nodig)
   - Scope grenzen (wat valt NIET in scope)
   - Acceptatiecriteria (hoe weten we dat het klaar is)

2. Dependency check:
   - Zijn er bestaande features die dit blokkeert?
   - Zijn er externe afhankelijkheden (API keys, third-party services)?
   - Is er al een relevante ADR?

3. Agent-toewijzing:
   - Primaire agent bepalen
   - Secundaire agents inplannen (Design, QA, Security indien relevant)

### Handoff Criteria naar Stap 2

- [ ] Feature brief volledig (beschrijving + waarde + scope + criteria)
- [ ] Geen onopgeloste dependencies
- [ ] Primaire agent toegewezen
- [ ] Feature toegevoegd aan `AI-EXECUTION-BOARD.md`

### Bestanden Geraakt

- `AI-EXECUTION-BOARD.md` — feature toegevoegd als taak
- `PROMPT-LIBRARY.md` — template gekozen

---

## Stap 2: Architect ADR Review — AI Architect

**Agent**: `AI_architect`
**Trigger**: Feature brief van Manager
**Duur**: 1-2 uur

### Activiteiten

1. ADR compliance check:
   - Conflicteert de feature met ADR-001 t/m ADR-007?
   - Is een nieuwe ADR nodig?
   - Welke bestaande ADRs zijn relevant?

2. Architectuuroverzicht opstellen:
   - Mappenstructuur voor nieuwe bestanden
   - Component boundaries en interfaces
   - API route structuur (indien van toepassing)
   - TypeScript type definities (interfaces)

3. ADR aanmaken indien nodig:
   - `DECISIONS.md` updaten met nieuwe ADR
   - Wacht op Manager goedkeuring voordat implementatie start

### Handoff Criteria naar Stap 3 / Stap 4

- [ ] ADR compliance: geen conflicten OF nieuwe ADR goedgekeurd
- [ ] Mappenstructuur gedocumenteerd
- [ ] TypeScript interfaces gedefinieerd
- [ ] Boundary tussen frontend en backend duidelijk

### Bestanden Geraakt

- `DECISIONS.md` — nieuwe ADR indien nodig
- `src/types/` — nieuwe of uitgebreide TypeScript interfaces
- `AI-EXECUTION-BOARD.md` — architectuurstatus geüpdatet

---

## Stap 3: Backend API — Backend & API Specialist

**Agent**: `backend_api`
**Trigger**: Architect handoff (indien API nodig)
**Parallel mogelijk met**: Stap 4 (Frontend UI) na API contract vastgelegd

### Activiteiten

1. API route implementatie:
   - Route aanmaken: `src/app/api/[feature]/route.ts`
   - Zod validatieschema definiëren
   - Error handling en failure modes
   - Rate limiting (indien publiek endpoint)

2. Beveiliging (ADR-005):
   - Input sanitisation
   - Auth check (indien admin endpoint: `getServerSession`)
   - Honeypot (indien contact/form endpoint)

3. Unit tests schrijven (samen met Test Engineer):
   - Happy path test
   - Validatiefout test
   - Rate limit test
   - Auth failure test

### Handoff Criteria naar Stap 4

- [ ] API endpoint functioneel (200/400/401/429/500 responses correct)
- [ ] Zod schema gedocumenteerd (contract voor frontend)
- [ ] Unit tests groen
- [ ] Geen hardcoded secrets
- [ ] Endpoint gedocumenteerd in `AI-EXECUTION-BOARD.md`

### Bestanden Geraakt

- `src/app/api/[feature]/route.ts`
- `src/lib/` — helpers indien gedeeld
- `src/app/api/[feature]/__tests__/route.test.ts`

---

## Stap 4: Frontend UI — Frontend Specialist

**Agent**: `frontend_specialist`
**Trigger**: API contract beschikbaar (of parallel na Stap 2 voor UI-only features)

### Activiteiten

1. Component bouwen:
   - Server Component (default) of Client Component (met `'use client'` motivatie)
   - Props interface gedefinieerd
   - Tailwind design tokens gebruikt (ADR-004)
   - Mobile-first responsive

2. Content integratie:
   - Content uit `src/content/` geladen (ADR-002)
   - Nooit content hardcoded in component

3. Toegankelijkheid:
   - Semantische HTML
   - Aria-labels
   - Keyboard navigeerbaar
   - Focus-states zichtbaar

4. Performance:
   - `next/image` voor afbeeldingen
   - `dynamic()` voor zware componenten
   - Bundle impact: < 10KB gzip per nieuw component

### Handoff Criteria naar Stap 5

- [ ] Component bouwen voltooid en visueel correct
- [ ] Responsive: 375px / 768px / 1440px
- [ ] Gate A verwachting: lint + typecheck + build groen
- [ ] Geen `any` types
- [ ] Klaar voor Design review

### Bestanden Geraakt

- `src/components/[subcategory]/[ComponentName].tsx`
- `src/app/[route]/page.tsx` of `layout.tsx`
- `src/content/` — indien nieuwe content types

---

## Stap 5: Design Review — Design & UX Specialist

**Agent**: `design_ux_specialist`
**Trigger**: Frontend implementatie gereed
**Duur**: 1-3 uur

### Activiteiten

1. Visuele consistentie check:
   - Design tokens correct gebruikt (geen hardcoded kleuren)
   - Typography hiërarchie klopt
   - Spacing ritme consistent (8px grid)
   - Dark mode correct

2. Interactie kwaliteit:
   - Animaties purposeful (Framer Motion)
   - `prefers-reduced-motion` gerespecteerd
   - Hover/focus states visueel duidelijk

3. Responsief gedrag:
   - 375px (mobile) — geen horizontale scroll
   - 768px (tablet) — layout correct
   - 1440px (desktop) — optimaal gebruik van ruimte

4. Gate B oordeel:
   - PASS: design klaar voor QA
   - FAIL: lijst van required fixes met severity

### Handoff Criteria naar Stap 6

- [ ] Gate B: PASS
- [ ] Geen major contrast failures
- [ ] Geen broken layouts op alle breakpoints

### Bestanden Geraakt

- Geen directe file changes (review only)
- `AI-EXECUTION-BOARD.md` — Gate B status geüpdatet

---

## Stap 6: QA Gates — QA & Performance Agent

**Agent**: `qa_performance`
**Trigger**: Design review PASS
**Duur**: 2-4 uur

### Activiteiten

#### Gate A Validatie

```bash
npm run lint              # ESLint clean
npm run type-check        # TypeScript strict
npm run test:ci           # Alle unit tests groen
npm run build             # Production build succeeds
node scripts/check-adr-compliance.js  # 0 violations
```

#### Gate B Validatie

```bash
npm run e2e               # Playwright flows groen
npm run e2e:ui            # Visuele check in UI mode (indien nodig)
```

#### Gate C Validatie

```bash
npm run lighthouse        # Alle categorieën ≥ 95
npm run e2e -- --grep "@accessibility"  # Axe: 0 violations
npm run perf:k6           # Load smoke: < 200ms P95
```

### Handoff Criteria naar Stap 7

- [ ] Gate A: PASS
- [ ] Gate B: PASS
- [ ] Gate C: PASS (of expliciet accepted risk gedocumenteerd)
- [ ] 0 critical defects
- [ ] 0 major defects (tenzij owner approved)

### Bestanden Geraakt

- `AI-EXECUTION-BOARD.md` — gate resultaten
- Bug fixes in relevante component bestanden

---

## Stap 7: Tests — Test Engineer

**Agent**: `test_engineer`
**Trigger**: Parallel met Stap 3/4 (TDD) OF na Stap 6 (coverage audit)
**Noot**: Ideaal start Test Engineer al in Stap 2 met failing tests (TDD-first)

### Activiteiten

1. Unit tests (Red-Green-Refactor):
   - Failing tests schrijven vóór implementatie
   - Tests groen na implementatie
   - Coverage gap analyse

2. Integration tests:
   - MSW handlers voor API routes
   - Component + API integratie flows

3. E2E tests (Playwright):
   - User flow voor elke nieuwe pagina/feature
   - Accessibility E2E flow (axe integration)

4. Coverage rapport:
   - Thresholds gehaald per scope
   - Coverage report als CI artifact

### Handoff Criteria naar Stap 8

- [ ] Unit tests: coverage ≥ target per scope
- [ ] Integration tests: happy path + error path gedekt
- [ ] E2E flow aanwezig voor elke nieuwe user-facing pagina
- [ ] `npm run test:ci` — 0 failures

### Bestanden Geraakt

- `src/components/[Component].test.tsx`
- `src/tests/[feature].integration.test.ts`
- `e2e/flows/[feature].spec.ts`
- `src/tests/msw/handlers/[feature].handlers.ts`

---

## Stap 8: Security Review — Security Reviewer

**Agent**: `security_reviewer`
**Trigger**: Vóór release (indien feature raakt auth, API, of form input)
**Duur**: 1-2 uur

### Activiteiten

1. Auth coverage check (indien admin feature):
   - Middleware beschermt alle nieuwe routes
   - Server-side session checks aanwezig

2. Input validatie audit:
   - Alle nieuwe API routes hebben Zod validatie
   - Geen user input in query strings of HTML zonder sanitisatie

3. Secrets scan:
   - Geen nieuwe secrets in code
   - `.env.local` niet committed

4. OWASP relevante checks:
   - Rate limiting op nieuwe publieke endpoints
   - HTTP security headers correct

### Handoff Criteria naar Stap 9

- [ ] 0 critical security findings
- [ ] Auth coverage volledig (alle admin routes beschermd)
- [ ] Geen gelekte secrets
- [ ] Rate limiting aanwezig op alle publieke API endpoints

### Bestanden Geraakt

- `middleware.ts` (indien update nodig)
- `src/app/api/[feature]/route.ts` (security fixes)
- `next.config.ts` (headers indien nodig)

---

## Stap 9: Release — DevOps & Release Engineer

**Agent**: `devops_release`
**Trigger**: Alle gates PASS + security review PASS

### Activiteiten

1. Release checklist uitvoeren:
   ```bash
   node scripts/release-check.js  # GO of NO_GO
   ```

2. Version bump:
   ```bash
   npm version patch  # of minor/major
   ```

3. Deployment:
   ```bash
   vercel --prod      # Productie deploy
   ```

4. Post-deploy verificatie:
   - Smoke test op productie URL
   - Lighthouse check op productie
   - Auth flow verificatie

### GO Criteria (alle verplicht)

- [ ] Gate A + B + C: PASS
- [ ] Security review: PASS
- [ ] 0 open critical defects
- [ ] `DECISIONS.md` actueel
- [ ] `AI-EXECUTION-BOARD.md` feature als "done" gemarkeerd
- [ ] Rollback plan gedocumenteerd

### Bestanden Geraakt

- `package.json` — version bump
- `AI-EXECUTION-BOARD.md` — feature done
- Vercel dashboard — deployment

---

## Pipeline Status Tracking

Gebruik `AI-EXECUTION-BOARD.md` voor live status per stap:

```
Feature: [naam]
Status: Stap [1-9] — [agent naam]
Gate A: PENDING | PASS | FAIL
Gate B: PENDING | PASS | FAIL
Gate C: PENDING | PASS | FAIL
Security: PENDING | PASS | FAIL
Release: PENDING | GO | NO_GO
```

---

## Snelreferentie — Agent per Stap

| Stap | Naam | Primaire Agent | Trigger | Output |
|------|------|---------------|---------|--------|
| 1 | Feature Request | Manager / Orchestrator | Nieuwe behoefte | Feature brief |
| 2 | ADR Review | AI Architect | Feature brief | Architectuurplan + ADR |
| 3 | Backend API | Backend & API Specialist | Architect handoff | API route + tests |
| 4 | Frontend UI | Frontend Specialist | API contract | Component + page |
| 5 | Design Review | Design & UX Specialist | Frontend gereed | Gate B oordeel |
| 6 | QA Gates | QA & Performance | Design PASS | Gate A/B/C resultaten |
| 7 | Tests TDD | Test Engineer | Parallel of na QA | Test suite + coverage |
| 8 | Security Review | Security Reviewer | Voor release | Security clearance |
| 9 | Release | DevOps & Release | Alle gates PASS | Productie deployment |

---

## Escalatie Regels

| Situatie | Escaleer naar | Actie |
|----------|--------------|-------|
| ADR conflict gedetecteerd | AI Architect | Stop pipeline, wacht op ADR beslissing |
| Gate faalt 2x voor zelfde issue | Manager | Scope aanpassen of unblock beslissing |
| Security finding critical | Security Reviewer + Manager | Blokkeer release |
| Deployment failure | DevOps Agent | Rollback procedure starten |
| Scope drift gedetecteerd | Manager | Stop feature, herscopen |

---

## Referentie Documenten

- `AI-ORCHESTRATION.md` — agent fleet coördinatie
- `AI-EXECUTION-BOARD.md` — actieve sprint status
- `PROMPT-LIBRARY.md` — prompt templates per stap
- `AGENT-OUTPUT-CONTRACT.md` — output formaat voor alle agents
- `DECISIONS.md` — ADR beslissingen
- `RELEASE-CHECKLIST.md` — release go/no-go criteria
