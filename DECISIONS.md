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
- Status: proposed
- Decision: Start with a simple provider-backed contact flow with baseline abuse mitigation, then revisit if production needs grow.
- Context: The project needs a working contact path, but complexity should stay low in the first release.
- Consequences:
  - input validation and graceful failure handling are mandatory
  - abuse mitigation must exist from day one
  - vendor choice can remain open until Sprint 2
- Alternatives considered:
  - Build a custom backend before launch
  - Ship without a contact flow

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
- Status: accepted
- Decision: Use NextAuth.js (Auth.js) with GitHub Provider for Admin authentication.
- Context: The user requested an Admin/Login feature similar to VorstersNV. NextAuth.js is the standard for Next.js 14+ and provides easy integration with OAuth providers.
- Consequences:
  - `.env.local` must contain GitHub OAuth secrets (not committed)
  - Admin routes will be protected via middleware or server-side session checks
  - Session provider must be wrapped in a client-side layout component
- Alternatives considered:
  - Keycloak (used in VorstersNV, but higher setup overhead for a simple portfolio)
  - Custom JWT-based auth
