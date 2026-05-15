# Setup Summary

Status: AI and project operating model ready. App implementation not started yet.

---

## What This File Is

This is the short setup source-of-truth for the project.

Use this file when you want to know:
- where the project stands
- what is already organized
- what happens next
- which file to open next

For the plain-language version, read `docs/human/START-HERE.md`.

---

## Current State

- Project: portfolio website for Koen Vorsters
- App code: not initialized yet
- Delivery model: AI-assisted, multi-agent, quality-gated
- Architecture baseline: fixed enough to start Sprint 0

Already ready:
- execution board
- repo conventions
- prompt library
- structured handoff contract
- release checklist
- decision log
- human and AI reading layer under `docs/`

---

## Working Model

Roles:
- Manager: scope, decisions, approval
- Frontend Agent: implementation owner
- Design Agent: visual system owner
- QA Agent: validation owner
- Backend Agent: contact flow and runtime safety

Principles:
1. Keep content separate from UI.
2. Freeze conventions before scaling implementation.
3. Use repo-local truth instead of chat-local truth.
4. Do not merge without quality gates.

---

## Source-of-Truth Files

Operational core:
- `AI-EXECUTION-BOARD.md`
- `REPO-CONVENTIONS.md`
- `AGENT-OUTPUT-CONTRACT.md`
- `PROMPT-LIBRARY.md`
- `RELEASE-CHECKLIST.md`
- `DECISIONS.md`

Specialist references:
- `FRONTEND-SKILLS.md`
- `DESIGN-SKILLS.md`
- `QA-SKILLS.md`
- `BACKEND-SKILLS.md`

Readable docs:
- `docs/README.md`
- `docs/human/START-HERE.md`
- `docs/human/PROJECT-STORY.md`
- `docs/ai/AI-START-HERE.md`

---

## Delivery Path

### Sprint 0
- initialize Next.js baseline
- freeze folder structure and naming
- freeze token baseline
- freeze QA gate checklist

### Sprint 1
- build app shell and core sections

### Sprint 2
- hardening: accessibility, performance, SEO, contact flow

### Sprint 3
- release readiness and launch

---

## Immediate Next Step

Open `AI-EXECUTION-BOARD.md` and complete Sprint 0 in order.

Before assigning work:
1. confirm the task is ready
2. use `PROMPT-LIBRARY.md`
3. require `AGENT-OUTPUT-CONTRACT.md`
4. follow `REPO-CONVENTIONS.md`

---

## Read Next

- Human: `docs/human/START-HERE.md`
- AI: `docs/ai/AI-START-HERE.md`
- Execution: `AI-EXECUTION-BOARD.md`
- Release: `RELEASE-CHECKLIST.md`
