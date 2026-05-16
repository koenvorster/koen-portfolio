# AI Execution Board

Purpose: single source of truth for active work, ownership, blockers, decisions, and next actions.

---

## Operating Rules

1. Update this file at the start and end of each work block.
2. Every active task must have one owner.
3. A task cannot move to `in_progress` without meeting Definition of Ready.
4. A task cannot move to `done` without passing the required gates.
5. Blocked tasks must include blocker owner and unblock condition.

---

## Project Status

- Project: Koen Vorsters Portfolio
- Current phase: **Post-Sprint E — Sprint F Planning (Release Hardening)**
- Current objective: Valideren, releasen en groeien — E2E, Lighthouse, Vercel deploy, content
- Overall status: **feature complete — release-ready pending E2E + Lighthouse CI** ⚡
- Last updated: May 2026

---

## Sprint Overzicht

| Sprint | Naam | Status | Resultaat |
|--------|------|--------|-----------|
| Sprint 0 | Fundament | ✅ done | Next.js, testing infra, CI/CD, ADRs |
| Sprint 1 | Core UI + Tests | ✅ done | Alle componenten + 184 unit tests |
| Sprint 2 | Integratie & Auth | ✅ done | Contact API, Keycloak SSO, E2E specs |
| Sprint 3 | Kwaliteit & Visual | ✅ done | Lighthouse CI, Storybook, Chromatic |
| Sprint A | Kritieke fixes | ✅ done | Dark mode, Resend, 404, sitemap, JSON-LD |
| Sprint B | Features | ✅ done | Blog (MDX), admin dashboard, offertes |
| Sprint C | Admin & Auth | ✅ done | Keycloak custom UI, admin BI, boekhouding |
| Sprint D | AI Sectie | ✅ done | 6 AI howtos, HowTosClient, locale wrappers |
| Sprint E | Portfolio Depth | ✅ done | Project case studies, Testimonials, CV page, Blog RelatedPosts |
| **Sprint F** | **Release Hardening** | 🟡 planned | E2E validatie, Lighthouse ≥95, Vercel deploy, GO/NO_GO |
| **Sprint G** | **Content Growth** | ⏳ queued | Blog #5, Projects filtering, EN howtos, PDF export |
| **Sprint H** | **AI & Monitoring** | ⏳ queued | RAG chat widget, Sentry, Analytics dashboard, Newsletter |

---

## Testpyramide — Actueel

| Laag | Toestand |
|------|----------|
| 184 unit/component tests (19 suites) | ✅ groen |
| jest-axe accessibility checks | ✅ groen |
| 5 Playwright E2E spec files | ✅ geschreven — draaien met `npm run e2e` |
| Storybook stories | ✅ opgezet |
| Lighthouse CI | ✅ `.lighthouserc.json` aanwezig |

---

## Voltooide Task Board (selectie)

| ID | Taak | Status |
|----|------|--------|
| S0-01 | Next.js app initialiseren | ✅ done |
| S0-02 | Folder structuur + naming conventions | ✅ done |
| S0-03 | Design token baseline (Tailwind) | ✅ done |
| S1-01 | Hero, Navbar, Footer, Skills, Projects, Contact | ✅ done |
| S1-02 | Unit tests alle componenten + axe | ✅ done |
| S2-01 | Contact API route (Resend) | ✅ done |
| S2-02 | Keycloak SSO + NextAuth adapter | ✅ done |
| S2-03 | Custom login UI (/auth/signin) | ✅ done |
| S2-04 | Protected /admin/dashboard routes | ✅ done |
| S3-01 | Blog MDX + listing + detail pages | ✅ done |
| S3-02 | Admin dashboard: BI, offertes, boekhouding, messages | ✅ done |
| S3-03 | AI sectie met 6 howto guides | ✅ done |
| S3-04 | UI atoms: Button, Input, Card + 56 tests | ✅ done |
| S3-05 | Custom hooks: useTheme, useContactForm + 28 tests | ✅ done |
| SE-01 | Project case studies (/projects/[slug]) | ✅ done |
| SE-02 | Testimonials section (content + Server + Client) | ✅ done |
| SE-03 | CV/Resume page (/cv) with locale wrapper | ✅ done |
| SE-04 | Blog RelatedPosts component + integration | ✅ done |

---

## Definition of Ready

A task is ready when all of the following are true:

- Scope is limited to one feature or one clearly bounded slice.
- Primary owner is assigned.
- Dependencies are known.
- Acceptance criteria are written.
- Inputs exist or are explicitly marked missing.
- Expected validation is known.

---

## Definition of Done

A task is done when all of the following are true:

- Functional scope is complete.
- Required gates passed.
- Known blockers are resolved or explicitly accepted.
- Next affected task was updated.
- Evidence is linked in agent output.

---

## Gate Summary

- Gate A: lint, typecheck, build, unit tests
- Gate B: visual consistency, responsive behavior, interaction quality
- Gate C: accessibility, performance budget, defect severity check

---

## Blocker Log

| Blocker ID | Description | Status |
|------------|-------------|--------|
| B-01 | Foundation issue | ✅ closed |
| B-02 | t2-8 custom hooks (useTheme/useContactForm bestonden niet) | ✅ resolved — hooks aangemaakt |

---

## Decision Queue

| Decision ID | Topic | Status |
|-------------|-------|--------|
| D-01 | App Router vs Pages Router | ✅ accepted → App Router (ADR-001) |
| D-02 | Content source format | ✅ accepted → typed src/content/ (ADR-002) |
| D-03 | Contact form provider | ✅ accepted → Resend (ADR-005 updated) |
| D-04 | Analytics vendor | ✅ accepted → Vercel Analytics (ADR implemented) |
| D-05 | Auth provider | ✅ accepted → Keycloak SSO (ADR-009) |

---

## Mogelijke Volgende Stappen

| Prioriteit | Taak | Effort |
|-----------|------|--------|
| 🟡 medium | E2E tests draaien op localhost:3000 | klein |
| 🟡 medium | Blog post 5 toevoegen (MCP of Keycloak) | klein |
| 🟢 laag | Howtos EN-vertaling toevoegen | medium |
| 🟢 laag | Admin offertes PDF export | medium |
| 🟢 laag | HowTosClient unit test toevoegen | klein |

---

## Sprint F — Release Hardening (Actief)

**Doel**: Portfolio productie-klaar maken — alle gates groen, Vercel deploy, GO/NO_GO beslissing.

**Definition of Done Sprint F**: `node scripts/release-check.js` geeft GO, Vercel URL actief.

| ID | Taak | Owner | Status | Gate |
|----|------|-------|--------|------|
| SF-01 | E2E tests draaien op `localhost:3000` (5 Playwright specs) | QA Agent | 🟡 ready | Gate A |
| SF-02 | Lighthouse CI ≥95 op production build — 4 pagina's | QA Agent | ✅ config uitgebreid | Gate C |
| SF-03 | Axe accessibility — 0 violations op 5 pagina's | QA Agent | ✅ @a11y tags + 5 specs | Gate C |
| SF-04 | Bundle size analyse < 200KB gzip | DevOps Agent | 🟡 ready | Gate C |
| SF-05 | `node scripts/release-check.js` → GO/NO_GO | Manager | ⏳ blocked by SF-01/04 | all gates |
| SF-06 | Vercel project aanmaken + env vars configureren | DevOps Agent | ✅ vercel.json + VERCEL-DEPLOY.md | deploy |
| SF-07 | Custom domain configureren (koenvorsters.be of .com) | DevOps Agent | ⏳ blocked by SF-06 actie | deploy |
| SF-08 | ADR-010 schrijven: productiehost Vercel vs self-hosted | AI Architect | ✅ accepted (DECISIONS.md) | — |
| SF-09 | `NEXTAUTH_URL` + `KEYCLOAK_ISSUER` production env vars | DevOps Agent | ✅ gedocumenteerd VERCEL-DEPLOY.md | security |
| SF-10 | Security review: HSTS + OWASP admin routes scan | Security Reviewer | ✅ HSTS header toegevoegd | Gate A |

**Sprint F Voortgang**: 6/10 klaar ✅ — Openstaand: SF-01, SF-04, SF-05, SF-07 (vereisen draaiende server + Vercel account)

---

## Sprint G — Content Growth (Queued)

**Doel**: Portfolio inhoudelijk uitbreiden — meer content, betere UX, PDF-export.

**Definition of Done Sprint G**: 5+ blogposts, projecten filterable, howtos volledig EN/NL.

| ID | Taak | Owner | Status | Gate |
|----|------|-------|--------|------|
| SG-01 | Blog post #5 schrijven (MDX) — onderwerp: MCP of Keycloak | Content Editor | ⏳ queued | Gate A |
| SG-02 | Blog post #6 schrijven (MDX) — onderwerp: AI Fleet workflow | Content Editor | ⏳ queued | Gate A |
| SG-03 | Projects: tag-filtering UI (client-side filter op tags) | Frontend Agent | ⏳ queued | Gate B |
| SG-04 | Howtos EN-vertalingen invullen (6 how-tos volledige EN tekst) | Content Editor | ⏳ queued | Gate A |
| SG-05 | Admin: offertes PDF export (via react-pdf of html-to-pdf) | Backend Agent | ⏳ queued | Gate A |
| SG-06 | HowTosClient unit tests toevoegen (jest-axe + render) | Test Engineer | ⏳ queued | Gate A |
| SG-07 | Sitemap uitbreiden met /ai/howtos/[slug] routes | Frontend Agent | ⏳ queued | Gate A |
| SG-08 | JSON-LD schema uitbreiden: BlogPost + HowTo structured data | Frontend Agent | ⏳ queued | Gate C |
| SG-09 | OG image generator voor /blog/[slug] en /ai/howtos/[slug] | Frontend Agent | ⏳ queued | Gate B |
| SG-10 | ADR-011 schrijven: PDF export bibliotheek keuze | AI Architect | ⏳ queued | — |

---

## Sprint H — AI & Monitoring (Queued)

**Doel**: Geavanceerde features — RAG chat widget, monitoring, analytics, newsletter.

**Definition of Done Sprint H**: chat widget live, monitoring actief, analytics dashboard zichtbaar.

| ID | Taak | Owner | Status | Gate |
|----|------|-------|--------|------|
| SH-01 | RAG Portfolio Chat Widget — Ollama/Claude API, portfolio kennisbasis | AI Architect + Frontend | ⏳ queued | Gate B |
| SH-02 | ADR-012 schrijven: RAG stack keuze (Ollama lokaal vs Claude API) | AI Architect | ⏳ queued | — |
| SH-03 | Error monitoring integreren (Sentry.io of Vercel monitoring) | DevOps Agent | ⏳ queued | Gate A |
| SH-04 | ADR-013 schrijven: monitoring provider keuze | AI Architect | ⏳ queued | — |
| SH-05 | Admin analytics dashboard uitbreiden met Vercel Analytics data | Frontend + Backend | ⏳ queued | Gate B |
| SH-06 | Newsletter/waitlist integratie (Resend audience of Mailchimp) | Backend Agent | ⏳ queued | Gate A |
| SH-07 | ADR-014 schrijven: newsletter provider | AI Architect | ⏳ queued | — |
| SH-08 | Contact form honeypot + sterkere rate limiting | Backend Agent | ⏳ queued | Gate A |
| SH-09 | Internationalization: `/en/` prefix routing activeren (i18n-config) | Frontend Agent | ⏳ queued | Gate B |
| SH-10 | Performance: RSC streaming verbeteren, Partial Prerendering (PPR) | Frontend Agent | ⏳ queued | Gate C |

---

## End-of-Sprint Summary (Sprint D)

- Sprint health: **green** ✅
- Tests: **184/184 passing**
- TypeScript: **0 errors**
- Open blockers: **0**
- Todos SQL: **115/115 done**
- Grootste risico: E2E tests nog niet gevalideerd op echte server (playwright scripts bestaan wel)


---

## Definition of Ready

A task is ready when all of the following are true:

- Scope is limited to one feature or one clearly bounded slice.
- Primary owner is assigned.
- Dependencies are known.
- Acceptance criteria are written.
- Inputs exist or are explicitly marked missing.
- Expected validation is known.

---

## Definition of Done

A task is done when all of the following are true:

- Functional scope is complete.
- Required gates passed.
- Known blockers are resolved or explicitly accepted.
- Next affected task was updated.
- Evidence is linked in agent output.

---

## Gate Summary

- Gate A: lint, typecheck, build, unit tests
- Gate B: visual consistency, responsive behavior, interaction quality
- Gate C: accessibility, performance budget, defect severity check

---

## Blocker Log
