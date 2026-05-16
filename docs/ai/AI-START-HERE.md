# AI Start Here

Use this file as the shortest possible onboarding document for any AI joining the repository.

---

## Project in One Paragraph

This repository contains both the portfolio application and the operating system used to build it with an AI agent fleet. The app baseline already exists, and the repo is opinionated about architecture, execution flow, quality gates, and release discipline, so new work should follow those documents instead of inventing new patterns.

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
- App implementation exists and is actively evolving

Immediate priority:
validate the current implementation, keep status docs synchronized, and choose the next focused slice.

---

## Typical Mistakes to Avoid

- adding new features while board, docs, and implementation are out of sync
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
