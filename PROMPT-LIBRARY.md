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
