# AI Agent Quick Reference

Purpose: fastest possible operational entry point.

---

## Start Order

1. Check `AI-EXECUTION-BOARD.md`
2. Check `REPO-CONVENTIONS.md`
3. Use `PROMPT-LIBRARY.md`
4. Report with `AGENT-OUTPUT-CONTRACT.md`

If you want the readable overview first, open `docs/README.md`.

---

## Main Files

- `.github/copilot-instructions.md`: global quality rules
- `AI-EXECUTION-BOARD.md`: live task board
- `PROMPT-LIBRARY.md`: prompt templates
- `AGENT-OUTPUT-CONTRACT.md`: response contract
- `REPO-CONVENTIONS.md`: local coding and structure rules
- `RELEASE-CHECKLIST.md`: release and rollback
- `DECISIONS.md`: durable decisions

Skill files:
- `FRONTEND-SKILLS.md`
- `DESIGN-SKILLS.md`
- `QA-SKILLS.md`
- `BACKEND-SKILLS.md`

Readable docs:
- `docs/human/START-HERE.md`
- `docs/ai/AI-START-HERE.md`
- `docs/ops/DOC-MAP.md`

---

## Default Task Flow

1. Pick one ready task.
2. Assign one primary owner.
3. Reuse a prompt from `PROMPT-LIBRARY.md`.
4. Execute under `REPO-CONVENTIONS.md`.
5. Return output using `AGENT-OUTPUT-CONTRACT.md`.
6. Update `AI-EXECUTION-BOARD.md`.

---

## Sprint 0 Commands

### Kickoff
```text
Objective: Launch the Koen Vorsters portfolio in 10 working days.
Constraints: TypeScript strict, WCAG 2.1 AA, Lighthouse >95 categories, mobile-first, App Router under src/app.
Definition of Done: CI green, Gate A/B/C passed, deploy verified.
```

### Frontend Setup
```text
Frontend Agent:
Initialize the project foundation with Next.js, TypeScript, Tailwind, ESLint, and Prettier.
Deliverables: app shell, folder structure, typed content stubs, validation scripts.
```

### Design Baseline
```text
Design Agent:
Create the token baseline and visual rules for Header, Hero, project cards, and contact section.
```

### QA Baseline
```text
QA Agent:
Define Gate A/B/C checklists and severity rules for reusable audits.
```

---

## When in Doubt

- Need status: `AI-EXECUTION-BOARD.md`
- Need rules: `REPO-CONVENTIONS.md`
- Need a prompt: `PROMPT-LIBRARY.md`
- Need output format: `AGENT-OUTPUT-CONTRACT.md`
- Need explanation in plain language: `docs/human/START-HERE.md`
