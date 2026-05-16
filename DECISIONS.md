# Decisions

Purpose: maintain a lightweight decision log for architecture, workflow, and release-impacting choices.

---

## How to Use This File

For every important decision, record:

- ID
- Date
- Status
- Decision
- Context
- Consequences
- Alternatives considered

Allowed statuses:
- proposed
- accepted
- superseded
- rejected

---

## ADR-001

- Date: May 15, 2026
- Status: accepted
- Decision: Use Next.js App Router under `src/app` as the project routing model.
- Context: The setup referenced Next.js 14+, but earlier examples still implied a pages-based structure. A single routing model is needed before any implementation work starts.
- Consequences:
  - route composition should live under `src/app`
  - layout and metadata strategy should follow App Router conventions
  - older pages-style examples are advisory only and should be updated over time
- Alternatives considered:
  - Keep Pages Router for familiarity
  - Delay the decision until implementation starts

---

## ADR-002

- Date: May 15, 2026
- Status: accepted
- Decision: Use typed content-first portfolio data instead of hardcoding content in components.
- Context: Portfolio sites change often at the content layer. Hardcoding content inside UI components increases rework and makes reviews slower.
- Consequences:
  - project, skill, and site metadata should live in typed files under `src/content`
  - components should receive content as props or read from typed content modules
- Alternatives considered:
  - Inline content directly in each section component
  - Use untyped JSON blobs without shared interfaces

---

## ADR-003

- Date: May 15, 2026
- Status: accepted
- Decision: Enforce Gate A/B/C before merge for every meaningful feature slice.
- Context: The repo is designed around AI-assisted delivery. Without fixed quality gates, handoffs become inconsistent and regressions become harder to control.
- Consequences:
  - every feature must include validation evidence
  - QA sign-off becomes part of the normal delivery loop
  - merge speed may decrease slightly, but rework should decrease overall
- Alternatives considered:
  - Rely on final QA only
  - Make gates advisory instead of required

---

## ADR-004

- Date: May 15, 2026
- Status: accepted
- Decision: Tailwind CSS and Framer Motion remain the primary presentation stack.
- Context: Existing guidance, skills, and agent patterns already assume this stack. Replacing it now would create unnecessary setup churn.
- Consequences:
  - token and motion guidance should align to Tailwind and Framer Motion
  - styling work should avoid introducing parallel styling systems
- Alternatives considered:
  - CSS Modules
  - styled-components
  - custom CSS architecture first

---

## ADR-005

- Date: May 15, 2026
- Status: **accepted**
- Decision: Use Resend as the contact email provider with Zod input validation and Redis rate limiting.
- Context: The project needs a working contact path with baseline abuse mitigation. Resend was chosen for its Next.js-native API and simple DX.
- Consequences:
  - `RESEND_API_KEY` must be in `.env.local`
  - Zod schema validates all contact form fields server-side
  - Upstash Redis enforces rate limiting per IP
  - Input sanitisation is mandatory
- Alternatives considered:
  - EmailJS (client-side, less secure)
  - Custom SMTP relay
  - Build a custom backend before launch

---

## ADR-006

- Date: May 15, 2026
- Status: accepted
- Decision: The repository itself is the operational source of truth for execution, prompts, conventions, and decisions.
- Context: Session-local notes are useful, but they are not a durable operating model for a project that may evolve over multiple sessions.
- Consequences:
  - execution tracking, prompt templates, and release process live in repo files
  - agents should reference repo-local documents first
- Alternatives considered:
  - Keep primary planning outside the repository
  - Use conversation history as the main state layer

---

## ADR-007

- Date: May 15, 2026
- Status: **superseded by ADR-009**
- Decision: ~~Use NextAuth.js (Auth.js) with GitHub Provider for Admin authentication.~~
- Note: Superseded — project migrated to Keycloak self-hosted SSO (ADR-009). NextAuth.js adapter is retained but the provider is Keycloak, not GitHub.
- Original context: NextAuth.js is the standard for Next.js 14+ and provides easy integration with OAuth providers.
- Alternatives considered:
  - Keycloak (chosen in ADR-009)
  - Custom JWT-based auth

---

## ADR-009: Keycloak als Auth Provider

- Date: May 16, 2026
- Status: **accepted**
- Decision: Gebruik Keycloak (self-hosted SSO) als authenticatieprovider voor het admin dashboard, via de NextAuth.js Keycloak adapter.
- Context: Consistent met de VorstersNV-setup. Keycloak biedt enterprise-grade SSO, realm isolation, en volledige controle over gebruikersbeheer zonder vendor lock-in.
- Consequences:
  - `docker compose up -d` start Keycloak lokaal (port 8080)
  - `.env.local` bevat `KEYCLOAK_ID`, `KEYCLOAK_SECRET`, `KEYCLOAK_ISSUER`
  - Realm export staat in `keycloak/realm-export.json`
  - Custom login UI staat in `src/app/auth/signin/page.tsx`
  - Zie `docs/KEYCLOAK-SETUP.md` voor volledige setup-instructies
- Alternatives considered:
  - GitHub OAuth (ADR-007, te simpel voor productie SSO)
  - Auth0 (managed, maar vendor lock-in)
  - Custom JWT (meer onderhoud)

---

## ADR-008: 10-Agent Fleet Expansion

**Status**: Accepted  
**Date**: 2025-01-15

### Context
The portfolio has grown to require specialized expertise across testing, content editing, DevOps release management, and security review. The existing 6-agent fleet (manager, architect, frontend, design, QA, backend) cannot efficiently handle all dimensions of an enterprise-grade portfolio.

### Decision
Expand the agent fleet to 10 agents by adding:
1. `test_engineer.agent.md` — TDD specialist (Jest/RTL/Playwright, Red-Green-Refactor)
2. `content_editor.agent.md` — typed content agent (src/content/ MDX workflow)
3. `devops_release.agent.md` — CI/CD, Vercel deploy, branch strategy, rollback
4. `security_reviewer.agent.md` — NextAuth audit, Zod validation, OWASP Top 10

### Rationale
- Testing coverage was inconsistently owned — test_engineer provides clear accountability
- Blog content workflow needed structured ownership — content_editor enforces typed MDX
- Release management was manual — devops_release automates gate checks
- Security review was ad hoc — security_reviewer ensures systematic OWASP compliance

### Consequences
- All features must pass FEATURE-WORKFLOW.md 9-step pipeline before merge
- Each agent has explicit handoff criteria to prevent scope leakage
- Fleet overhead increases but quality consistency improves significantly
- New Prompt 10-13 in PROMPT-LIBRARY.md map to the new agents

---

## ADR-010: Productiehosting — Vercel

- Date: May 2026
- Status: **accepted**
- Decision: Gebruik Vercel als primaire productiehost voor de Next.js portfolio.
- Context: Vercel is de native hostingoplossing voor Next.js 15 met zero-config deployment, Edge Network en automatische preview deploys per branch. Keycloak wordt apart self-hosted (VorstersNV infra of eigen VPS).
- Consequences:
  - `NEXTAUTH_URL`, `KEYCLOAK_ISSUER`, `KEYCLOAK_ID`, `KEYCLOAK_SECRET`, `RESEND_API_KEY`, `UPSTASH_REDIS_REST_URL/TOKEN` moeten als Vercel env vars geconfigureerd worden.
  - Keycloak redirect URIs moeten worden uitgebreid met de Vercel productie-URL.
  - Preview deploys vereisen eigen `NEXTAUTH_URL` per branch (of protected via `VERCEL_URL`).
  - `vercel.json` bevat framework + region config.
- Alternatives considered:
  - Self-hosted VPS (meer controle, meer onderhoud)
  - Netlify (minder Next.js native)
  - Railway (eenvoudiger voor fullstack, maar duurder)

---

## ADR-011: PDF Export — react-pdf

- Date: May 2026
- Status: **proposed**
- Decision: Gebruik `@react-pdf/renderer` voor offertes PDF export vanuit het admin dashboard.
- Context: Admin gebruiker wil offertes kunnen exporteren als professionele PDF. `@react-pdf/renderer` is een React-native oplossing die server-side (API route) kan draaien zonder headless browser.
- Consequences:
  - API route `/api/admin/offertes/[id]/pdf` genereert PDF server-side.
  - PDF-template bevat VorstersNV branding, offerte-items, BTW-berekening.
  - Geen Puppeteer/headless Chrome nodig → lager bundle + sneller.
- Alternatives considered:
  - `html-to-pdf` (vereist Puppeteer, zwaar)
  - `jsPDF` (client-side, minder controle over layout)
  - Externe PDF service (vendor lock-in)

---

## ADR-012: RAG Chat Widget Stack — Ollama

- Date: May 2026
- Status: **accepted**
- Decision: Gebruik Ollama (llama3.2) als LLM backend voor de portfolio chat widget, via de OpenAI-compatible API (`/v1`).
- Context: De portfolio heeft reeds een `/api/chat` route die Ollama gebruikt via `@ai-sdk/openai` met een custom `baseURL`. Ollama biedt lokale inferentie zonder API-kosten, volledige data-privacy en is consistent met de bestaande portfolio-showcase van Ollama als AI-tool.
- Implementation:
  - `src/app/api/chat/route.ts` — Vercel AI SDK `streamText` + `createOpenAI` → Ollama
  - `OLLAMA_BASE_URL=http://localhost:11434/v1` (lokaal) of productie Ollama endpoint
  - `OLLAMA_MODEL=llama3.2` (configureerbaar via env var)
  - Rate limiting via Redis: 10 berichten/uur per IP
  - Zod validatie op alle inputs
- Consequences:
  - Productie vereist een draaiende Ollama-instantie (VPS of tunnel)
  - Fallback: als Ollama niet beschikbaar → 503 response met duidelijke boodschap
  - Chat widget komt in Sprint H als frontend component
- Alternatives considered:
  - Claude API (betaald per token, cloud-afhankelijk)
  - OpenAI API (meest gedocumenteerd, vendor lock-in, betaald)
  - Vercel AI SDK met meerdere providers (toekomstige uitbreiding mogelijk)

