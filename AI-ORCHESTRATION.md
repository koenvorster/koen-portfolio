# AI Orchestration

Purpose: short operating guide for how agents work together in this repository.

---

## What This File Covers

Use this file for the minimal orchestration rules:
- who owns what
- what the delivery loop is
- when to escalate
- which files control execution

For task prompts, use `PROMPT-LIBRARY.md`.
For live status, use `AI-EXECUTION-BOARD.md`.

---

## Ownership

- Manager / Orchestrator (`.github/agents/manager_orchestrator.agent.md`): scope, sequencing, acceptance, release approval
- AI Architect (`.github/agents/AI_architect.agent.md`): ADR decisions, structure, agent-fleet design
- Frontend Agent (`.github/agents/frontend_specialist.agent.md`): application setup and UI implementation
- Design Agent (`.github/agents/design_ux_specialist.agent.md`): tokens, visual rules, interaction quality
- QA Agent (`.github/agents/qa_performance.agent.md`): Gate A/B/C validation and defect severity
- Backend Agent (`.github/agents/backend_api.agent.md`): contact flow, NextAuth, validation, anti-abuse, failure behavior
- Test Engineer (`.github/agents/test_engineer.agent.md`): TDD-gedreven unit, integration en E2E tests, coverage bewaking
- Content Editor (`.github/agents/content_editor.agent.md`): typed content updates (projects, skills, experience, blog, site copy)
- DevOps & Release Engineer (`.github/agents/devops_release.agent.md`): CI/CD pipelines, Vercel deployment, env vars, release gates
- Security Reviewer (`.github/agents/security_reviewer.agent.md`): auth audits, input validatie, rate limiting, secrets scanning

Every task must have one clear primary owner.

---

## Control Files

- `AI-EXECUTION-BOARD.md`: active sprint work, blockers, dependencies
- `PROMPT-LIBRARY.md`: reusable brief templates
- `AGENT-OUTPUT-CONTRACT.md`: mandatory response shape
- `REPO-CONVENTIONS.md`: implementation rules
- `DECISIONS.md`: architecture and workflow decisions
- `FEATURE-WORKFLOW.md`: end-to-end feature pipeline (9 stappen, welke agent per stap)

---

## Standard Delivery Loop

1. Manager selects one ready task.
2. Primary agent executes the task.
3. Design reviews visual quality when relevant.
4. QA validates the required gates.
5. Primary agent fixes issues.
6. QA rechecks.
7. Manager accepts or rejects.

For full features: follow the 9-step pipeline in `FEATURE-WORKFLOW.md`.

Update either `AI-EXECUTION-BOARD.md` or the output handoff after each meaningful step.

---

## Quality Gates

- Gate A: lint, typecheck, build, unit tests
- Gate B: visual consistency, responsive behavior, interaction quality
- Gate C: accessibility, performance budget, defect severity

No meaningful feature is done until its required gates pass.

---

## Escalate When

Escalate to the manager if:
- the task is not ready
- a dependency is missing
- a decision is required
- the same gate fails twice
- scope or architecture starts drifting

Record important decisions in `DECISIONS.md`.

---

## Immediate Focus

The project is already in implementation.
Current priority is to stabilize the current baseline:
- run the first real QA baseline on implemented scope
- keep the execution board aligned with the actual repo state
- choose the next focused slice instead of opening broad parallel work

Do not expand scope further until validation and prioritization are aligned.
