# AI Start Here

Use this file as the shortest possible onboarding document for any AI joining the repository.

---

## Project in One Paragraph

This repository currently contains the operating system for building Koen Vorsters' portfolio website. The actual app code does not exist yet. The repo is already opinionated about architecture, execution flow, quality gates, and release discipline, so new work should follow those documents instead of inventing new patterns.

---

## Read in This Order

1. `REPO-CONVENTIONS.md`
2. `AI-EXECUTION-BOARD.md`
3. `AGENT-OUTPUT-CONTRACT.md`
4. `PROMPT-LIBRARY.md`
5. `SETUP-SUMMARY.md`

Optional deeper references:
- `AI-ORCHESTRATION.md`
- `FRONTEND-SKILLS.md`
- `DESIGN-SKILLS.md`
- `QA-SKILLS.md`
- `BACKEND-SKILLS.md`
- `DECISIONS.md`

---

## Non-Negotiables

- Use Next.js App Router under `src/app`
- Use TypeScript strict mode
- Keep portfolio content typed and separate from UI
- Respect Gate A, Gate B, and Gate C before merge
- Use structured handoffs from `AGENT-OUTPUT-CONTRACT.md`
- Do not introduce new architecture without updating `DECISIONS.md`

---

## Current Reality

- Project setup exists
- Governance exists
- Control layer exists
- App implementation has not started

Immediate priority:
complete Sprint 0 foundation before building broad feature scope.

---

## Typical Mistakes to Avoid

- building features before conventions are frozen
- hardcoding content into components
- skipping structured output in handoffs
- treating root docs as optional suggestions
- creating more docs without improving clarity

---

## What Good Looks Like

A good contribution in this repo:
- follows repo conventions
- updates the execution board when relevant
- keeps docs short and useful
- produces one clear next step for the next agent or manager
