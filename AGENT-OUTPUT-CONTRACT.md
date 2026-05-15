# Agent Output Contract

Purpose: standardize all agent outputs so handoffs are consistent, comparable, and actionable.

---

## Mandatory Response Shape

Every agent response must include these sections in this order.

```text
Status:
Owner:
Scope:
Summary:
Files Affected:
Validation Run:
Findings:
Blockers:
Risks:
Recommended Next Step:
```

Do not omit a section. If a section is empty, write `none`.

---

## Status Values

Allowed values:

- PASS
- FAIL
- BLOCKED
- INFO

Meaning:

- PASS: scope completed and no blocking issue remains
- FAIL: scope reviewed and at least one blocking issue exists
- BLOCKED: scope cannot proceed because of an external dependency or decision
- INFO: advisory or planning response only

---

## Severity Model

Use these severities for findings and blockers:

- critical: release blocker, broken core flow, or serious accessibility/performance issue
- major: important issue, should be fixed before merge
- minor: quality improvement, not blocking by itself
- note: informational only

---

## Section Rules

### Status
- One of the allowed values only.

### Owner
- Name the responding agent.

### Scope
- State the exact feature, page, or audit slice.

### Summary
- 2 to 5 lines only.
- Explain outcome, not process history.

### Files Affected
- List files changed or reviewed.
- If no files, write `none`.

### Validation Run
- Include the exact checks performed.
- Example: `lint`, `typecheck`, `build`, `responsive review`, `axe audit`, `Lighthouse`.

### Findings
Use this structure for each finding:

```text
- severity:
  area:
  issue:
  evidence:
  required fix:
```

### Blockers
Use this structure for each blocker:

```text
- blocker:
  owner:
  unblock condition:
```

### Risks
- Mention only future-facing risk, not current defects already listed above.

### Recommended Next Step
- One concrete action.
- Must be assignable to one owner.

---

## Gate-Specific Requirements

### Frontend Agent
Must include:
- whether Gate A is expected to pass
- whether code is ready for Design and QA review

### Design Agent
Must include:
- Gate B result
- visual consistency decision
- contrast or motion risk if present

### QA Agent
Must include:
- Gate A, Gate B, and Gate C outcome by scope
- blocker severities
- retest recommendation

### Backend Agent
Must include:
- input validation strategy
- failure path behavior
- abuse mitigation baseline

---

## Example Output

```text
Status: FAIL
Owner: QA Agent
Scope: Header and Hero baseline
Summary:
Core layout is functional, but Gate C does not pass yet.
Accessibility issues exist in heading hierarchy and focus visibility.
Performance impact is acceptable for current scope.
Files Affected:
- src/app/page.tsx
- src/components/sections/Hero.tsx
Validation Run:
- lint
- typecheck
- build
- responsive review
- axe audit
Findings:
- severity: major
  area: accessibility
  issue: missing visible focus state on primary CTA
  evidence: keyboard navigation shows no visible focus ring
  required fix: add visible focus style that meets contrast requirements
- severity: major
  area: semantics
  issue: page contains no single clear h1
  evidence: heading hierarchy check failed
  required fix: ensure a single page-level h1 exists in Hero
Blockers:
- blocker: Gate C failed for current scope
  owner: Frontend Agent
  unblock condition: focus state and heading hierarchy fixed, then retest
Risks:
- if the current pattern is reused, accessibility debt will spread across sections
Recommended Next Step:
- Frontend Agent fixes CTA focus styling and heading hierarchy, then QA reruns Gate C
```

---

## Manager Routing Rule

When multiple agents respond, the manager should prioritize resolution in this order:

1. critical and major QA findings
2. architectural blockers
3. performance risks
4. design consistency issues
5. minor cleanup work
